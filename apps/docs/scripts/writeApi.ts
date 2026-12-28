import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

import { type ApiEntry, type ApiProp, type ApiType } from '../src/catalog/api.ts';

const DOCS: string = path.resolve(import.meta.dirname, '..');
const LIBRARY: string = path.resolve(DOCS, '../../packages/ui');
const SOURCE: string = path.join(LIBRARY, 'src');
const REFERENCE: string = path.join(DOCS, 'src/reference');

/** Unions up to this length replace their name in a table of props. */
const LONGEST_UNION: number = 8;
const IS_COMPONENT = /^[A-Z][a-z]/;
/** Too long to print. Their pages describe them. */
const DESCRIBED_ELSEWHERE: ReadonlySet<string> = new Set<string>(['IconName', 'Labels']);

const FORMAT: ts.TypeFormatFlags =
  ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope;

const readOptions = (): ts.CompilerOptions => {
  const file = path.join(LIBRARY, 'tsconfig.json');
  return ts.parseJsonSourceFileConfigFileContent(
    ts.readJsonConfigFile(file, ts.sys.readFile),
    ts.sys,
    LIBRARY,
  ).options;
};

const INDEX: string = path.join(SOURCE, 'index.ts');
const program: ts.Program = ts.createProgram([INDEX], readOptions());
const checker: ts.TypeChecker = program.getTypeChecker();

const isOurs = (node: ts.Node): boolean => node.getSourceFile().fileName.startsWith(SOURCE);

const resolved = (symbol: ts.Symbol): ts.Symbol =>
  (symbol.flags & ts.SymbolFlags.Alias) === 0 ? symbol : checker.getAliasedSymbol(symbol);

const describe = (symbol: ts.Symbol): string =>
  ts
    .displayPartsToString(symbol.getDocumentationComment(checker))
    .replace(/\s*\n\s*/g, ' ')
    .trim();

/** The names of our own types that a piece of code mentions. */
const typesIn = (root: ts.Node): readonly ts.Symbol[] => {
  const found: ts.Symbol[] = [];
  const visit = (node: ts.Node): void => {
    if (ts.isTypeReferenceNode(node) || ts.isExpressionWithTypeArguments(node)) {
      const name = ts.isTypeReferenceNode(node) ? node.typeName : node.expression;
      const symbol = checker.getSymbolAtLocation(name);
      if (symbol !== undefined) found.push(resolved(symbol));
    }
    node.forEachChild(visit);
  };
  visit(root);
  return found;
};

const typeDeclaration = (
  symbol: ts.Symbol,
): ts.InterfaceDeclaration | ts.TypeAliasDeclaration | undefined =>
  symbol.declarations?.find(
    (node) => ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node),
  );

/** The members of a short union of texts or numbers, such as the sizes of a button. */
const shortUnion = (symbol: ts.Symbol): string | undefined => {
  const node = typeDeclaration(symbol);
  if (node === undefined || !ts.isTypeAliasDeclaration(node)) return undefined;
  const type = checker.getTypeAtLocation(node.name);
  if (!type.isUnion() || type.types.length > LONGEST_UNION) return undefined;
  if (!type.types.every((part) => part.isStringLiteral() || part.isNumberLiteral())) {
    return undefined;
  }
  return type.types
    .map((part) => checker.typeToString(part).replace(/^"(.*)"$/, "'$1'"))
    .join(' | ');
};

const typeText = (node: ts.TypeNode): string => {
  const text = node
    .getText()
    .replace(/\s+/g, ' ')
    .replace(/ \| undefined$/, '');
  return typesIn(node).reduce((written, symbol) => {
    const union = shortUnion(symbol);
    return union === undefined || written !== symbol.name ? written : union;
  }, text);
};

/** Our own types that the props mention, and those that these mention in turn. */
const collectTypes = (start: readonly ts.Node[], own: string): readonly ApiType[] => {
  const seen = new Map<string, string>();
  const visit = (node: ts.Node): void => {
    for (const symbol of typesIn(node)) {
      const declaration = typeDeclaration(symbol);
      if (declaration === undefined || !isOurs(declaration)) continue;
      const { name } = symbol;
      if (name === own || seen.has(name) || DESCRIBED_ELSEWHERE.has(name)) continue;
      if (shortUnion(symbol) !== undefined) continue;
      seen.set(name, declaration.getText());
      visit(declaration);
    }
  };
  start.forEach(visit);
  return [...seen].map(([name, code]) => ({ name, code }));
};

/** The props of React Native that an interface takes over, such as those of `Pressable`. */
const inheritedFrom = (symbol: ts.Symbol): readonly string[] => {
  const node = typeDeclaration(symbol);
  if (node === undefined) return [];
  if (!isOurs(node)) {
    const isReactNative = node.getSourceFile().fileName.includes('/node_modules/react-native');
    return isReactNative && symbol.name.endsWith('Props') ? [symbol.name.slice(0, -5)] : [];
  }
  const clauses = ts.isInterfaceDeclaration(node) ? (node.heritageClauses ?? []) : [];
  // A few picked props are listed one by one.
  const parents = clauses
    .flatMap(({ types }) => types)
    .filter(({ expression }) => expression.getText() !== 'Pick');
  return [...new Set<string>(parents.flatMap(typesIn).flatMap(inheritedFrom))];
};

const isPropNode = (node: ts.Node): node is ts.PropertySignature =>
  ts.isPropertySignature(node) && isOurs(node);

/** What a component falls back to, read from `({ size = 'medium' })`. */
const defaultsIn = (file: ts.SourceFile, name: string): ReadonlyMap<string, string> => {
  const defaults = new Map<string, string>();
  const readParameter = (call: ts.ArrowFunction): void => {
    const pattern = call.parameters[0]?.name;
    if (pattern === undefined || !ts.isObjectBindingPattern(pattern)) return;
    for (const { name: local, propertyName, initializer } of pattern.elements) {
      if (initializer !== undefined && !ts.isIdentifier(initializer)) {
        defaults.set((propertyName ?? local).getText(), initializer.getText());
      }
    }
  };
  const visit = (node: ts.Node): void => {
    if (ts.isVariableDeclaration(node) && node.name.getText() === name) {
      const { initializer } = node;
      if (initializer !== undefined && ts.isArrowFunction(initializer)) readParameter(initializer);
      if (initializer !== undefined && ts.isCallExpression(initializer)) {
        initializer.arguments.filter(ts.isArrowFunction).forEach(readParameter);
      }
    }
    node.forEachChild(visit);
  };
  visit(file);
  return defaults;
};

const eitherOf = (types: readonly string[]): string =>
  types.length === 1
    ? types.join('')
    : types.map((text) => (text.includes('=>') ? `(${text})` : text)).join(' | ');

const propsOf = (type: ts.Type, defaults: ReadonlyMap<string, string>): readonly ApiProp[] =>
  type.getProperties().flatMap((symbol): readonly ApiProp[] => {
    const nodes = symbol.declarations?.filter(isPropNode) ?? [];
    const [node] = nodes;
    if (node === undefined) return [];
    const written = new Set<string>(
      nodes.flatMap(({ type: own }) => (own === undefined ? [] : [typeText(own)])),
    );
    const initial = defaults.get(symbol.name);
    return [
      {
        name: symbol.name,
        type: eitherOf([...written]),
        isOptional: nodes.some(({ questionToken }) => questionToken !== undefined),
        description: describe(symbol),
        ...(initial !== undefined && { initial }),
      },
    ];
  });

/** The props of a function component, also inside `memo` or a type that allows classes as well. */
const propsType = (type: ts.Type): ts.Type | undefined => {
  const parts = type.isUnion() ? type.types : [type];
  const parameter = parts
    .flatMap((part) => [...part.getCallSignatures(), ...part.getConstructSignatures()])
    .map((signature) => signature.parameters[0])
    .find((found) => found !== undefined);
  return parameter && checker.getTypeOfSymbol(parameter);
};

/** Something of React Native that the library passes on is described by the file that does so. */
const ownFile = (symbol: ts.Symbol): string => {
  const [node] = symbol.declarations ?? [];
  const isIndex = node?.getSourceFile().fileName.endsWith('/index.ts') ?? false;
  if (node === undefined) throw new Error(`${symbol.name} has no declaration`);
  const next = checker.getImmediateAliasedSymbol(symbol);
  return isIndex && next !== undefined ? ownFile(next) : node.getSourceFile().fileName;
};

const exampleOf = (group: string, name: string): string => {
  const start = name.charAt(0).toUpperCase() + name.slice(1);
  const file = path.join(REFERENCE, group, `${start}Example.tsx`);
  return existsSync(file) ? readFileSync(file, 'utf8').trim() : '';
};

const describeExport = (group: string, name: string, symbol: ts.Symbol): ApiEntry => {
  const target = resolved(symbol);
  const declaration = target.declarations?.[0];
  if (declaration === undefined) throw new Error(`${name} has no declaration`);
  const file = declaration.getSourceFile();
  const type = checker.getTypeOfSymbol(target);
  const shared = {
    description: isOurs(declaration) ? describe(target) : '',
    file: path.relative(path.resolve(LIBRARY, '../..'), ownFile(symbol)),
    example: exampleOf(group, name),
  };

  if (!isOurs(declaration)) return { ...shared, inherits: [name], props: [], types: [] };

  if (!IS_COMPONENT.test(name)) {
    const nodes = target.declarations ?? [];
    const signature = checker.typeToString(type, undefined, FORMAT);
    return { ...shared, signature, inherits: [], props: [], types: collectTypes(nodes, name) };
  }

  const props = propsType(type);
  if (props === undefined) return { ...shared, inherits: [], props: [], types: [] };
  const nodes = props.getProperties().flatMap(({ declarations = [] }) => declarations);
  const propsSymbol = props.aliasSymbol ?? props.getSymbol();
  return {
    ...shared,
    inherits: propsSymbol === undefined ? [] : inheritedFrom(propsSymbol),
    props: propsOf(props, defaultsIn(file, name)),
    types: collectTypes(nodes.filter(isPropNode), `${name}Props`),
  };
};

const libraryExports = (): ReadonlyMap<string, ts.Symbol> => {
  const file = program.getSourceFile(INDEX);
  const module = file && checker.getSymbolAtLocation(file);
  if (module === undefined) throw new Error('The library has no index');
  return new Map(checker.getExportsOfModule(module).map((symbol) => [symbol.name, symbol]));
};

/** Reads the names from the catalog without running it, as it imports with aliases. */
const namesIn = (group: string): readonly string[] => {
  const text = readFileSync(path.join(DOCS, `src/catalog/${group}.ts`), 'utf8');
  return Array.from(text.matchAll(/^ {4}(\w+): \{/gm), ([, name = '']) => name);
};

const writeGroup = (group: string, symbols: ReadonlyMap<string, ts.Symbol>): void => {
  const entries = namesIn(group).map((name): readonly [string, ApiEntry] => {
    const symbol = symbols.get(name);
    if (symbol === undefined) throw new Error(`${name} is in the catalog but not in the library`);
    return [name, describeExport(group, name, symbol)];
  });
  const code = [
    "import { type ApiEntry } from '@/catalog';",
    '',
    `const api: Readonly<Record<string, ApiEntry>> = ${JSON.stringify(Object.fromEntries(entries), null, 2)};`,
    '',
    'export { api };',
    '',
  ].join('\n');
  const file = path.join(REFERENCE, group, 'api.ts');
  if (!existsSync(file) || readFileSync(file, 'utf8') !== code) writeFileSync(file, code);
};

const symbols: ReadonlyMap<string, ts.Symbol> = libraryExports();
const groups: readonly string[] = readdirSync(REFERENCE);
const documented: ReadonlySet<string> = new Set<string>(groups.flatMap(namesIn));

for (const [name, symbol] of symbols) {
  const isValue = (resolved(symbol).flags & ts.SymbolFlags.Value) !== 0;
  if (isValue && !documented.has(name)) throw new Error(`${name} is not in the catalog`);
}

groups.forEach((group) => writeGroup(group, symbols));
