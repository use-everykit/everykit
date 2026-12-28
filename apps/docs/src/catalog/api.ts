interface ApiProp {
  readonly name: string;
  readonly type: string;
  readonly isOptional: boolean;
  /** Empty when the library has no comment on it. */
  readonly description: string;
  readonly initial?: string;
}

interface ApiType {
  readonly name: string;
  readonly code: string;
}

/** What the types of the library say about one of its exports. */
interface ApiEntry {
  readonly description: string;
  /** From the root of the repository. */
  readonly file: string;
  /** The code of the example on the page. */
  readonly example: string;
  /** For hooks and helpers, which have no props. */
  readonly signature?: string;
  /** Components of React Native whose props it takes too. */
  readonly inherits: readonly string[];
  readonly props: readonly ApiProp[];
  readonly types: readonly ApiType[];
}

export { type ApiEntry, type ApiProp, type ApiType };
