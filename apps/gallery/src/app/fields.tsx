import { useState, type FC } from 'react';

import {
  AddressField,
  Avatar,
  CodeField,
  Composer,
  FileField,
  IconButton,
  MentionField,
  PasswordField,
  passwordLevel,
  PhoneField,
  RecentSearches,
  SearchField,
  Select,
  SignatureField,
  TagsField,
  TextField,
  TokenSearch,
  UsernameField,
  useToast,
  type Address,
  type Attachment,
  type PhoneNumber,
  type PickedFile,
  type SearchToken,
  type Stroke,
} from '@everykit/ui';

import { Page, Section } from '@/components';
import { fieldLists, fieldsText, homeText, useFormats, useLanguage, useText } from '@/i18n';

type CupSize = 'small' | 'medium' | 'large';

const EMAIL: RegExp = /^\S+@\S+\.\S+$/;
const NOTE_LENGTH: number = 300;

const CUPS: readonly { readonly value: CupSize; readonly millilitres: number }[] = [
  { value: 'small', millilitres: 200 },
  { value: 'medium', millilitres: 300 },
  { value: 'large', millilitres: 450 },
];

const POTS = [
  { value: 'ramen', price: 32 },
  { value: 'small', price: 14 },
  { value: 'jug', price: 39 },
  { value: 'butter', price: 27 },
] as const;

const SHOP: string = 'kiln-and-clay';
const TAKEN_NAMES: readonly string[] = ['tomasz', 'keeper', 'captain'];

const Details: FC = () => {
  const { details: text } = useText(fieldsText);
  const lists = fieldLists[useLanguage()];
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>(text.typedEmail);
  const [shop, setShop] = useState<string>(SHOP);
  const [note, setNote] = useState<string>(text.typedNote);
  const [size, setSize] = useState<CupSize>('medium');
  const [country, setCountry] = useState<string>();
  const [phone, setPhone] = useState<PhoneNumber>(lists.phone);
  const [glazes, setGlazes] = useState<readonly string[]>(text.chosenGlazes);

  return (
    <Section title={text.title}>
      <TextField
        label={text.name}
        value={name}
        onChange={setName}
        autoComplete="name"
        placeholder={text.nameExample}
      />
      <TextField
        label={text.email}
        value={email}
        onChange={setEmail}
        icon="mail"
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
        error={EMAIL.test(email) ? undefined : text.wrongEmail}
      />
      <TextField
        label={text.shop}
        value={shop}
        onChange={setShop}
        autoCapitalize="none"
        autoCorrect={false}
        success={shop === SHOP ? text.shopIsFree : undefined}
      />
      <TextField label={text.language} value={text.ownLanguage} disabled />
      <PhoneField
        label={text.phone}
        countries={lists.dialCodes}
        value={phone}
        onChange={setPhone}
      />
      <Select
        label={text.size}
        options={CUPS.map(({ value, millilitres }) => ({
          value,
          label: text.sizes[value],
          detail: text.volume(millilitres),
        }))}
        value={size}
        onChange={setSize}
      />
      <Select
        label={text.country}
        options={lists.countries}
        value={country}
        onChange={setCountry}
        placeholder={text.chooseCountry}
      />
      <TagsField
        label={text.glazes}
        value={glazes}
        onChange={setGlazes}
        placeholder={text.addGlaze}
      />
      <TextField
        label={text.note}
        value={note}
        onChange={setNote}
        lines={3}
        maxLength={NOTE_LENGTH}
        hint={text.noteLength(note.length, NOTE_LENGTH)}
      />
    </Section>
  );
};

const SignIn: FC = () => {
  const { signIn: text } = useText(fieldsText);
  const showToast = useToast();
  const [username, setUsername] = useState<string>('tomasz');
  const [password, setPassword] = useState<string>('terracotta');
  const [newPassword, setNewPassword] = useState<string>('teapot42');
  const [code, setCode] = useState<string>('482');
  const isLongEnough = username.length >= 3;

  return (
    <Section title={text.title}>
      <UsernameField
        label={text.username}
        value={username}
        onChange={setUsername}
        status={isLongEnough ? (TAKEN_NAMES.includes(username) ? 'taken' : 'free') : undefined}
        suggestions={[`${username}.in.goal`, `${username}_11`, `just${username}`]}
        hint={text.usernameHint}
      />
      <PasswordField
        label={text.password}
        value={password}
        onChange={setPassword}
        strength={passwordLevel(password)}
      />
      <PasswordField
        label={text.newPassword}
        value={newPassword}
        onChange={setNewPassword}
        rules={[
          { label: text.rules.length, test: (typed) => typed.length >= 12 },
          { label: text.rules.number, test: (typed) => /\p{Nd}/u.test(typed) },
          { label: text.rules.sign, test: (typed) => /[^\p{L}\p{Nd}\s]/u.test(typed) },
        ]}
      />
      <CodeField
        label={text.code}
        value={code}
        onChange={setCode}
        onComplete={(whole) => showToast(text.checking(whole))}
        hint={text.codeHint}
      />
    </Section>
  );
};

const Searching: FC = () => {
  const { search: text } = useText(fieldsText);
  const { day, money } = useFormats();
  const filters: readonly SearchToken[] = [
    { ...text.filters.sender, icon: 'user' },
    { ...text.filters.photo, icon: 'image' },
    { name: text.filters.month, value: day('2027-06-01', { month: 'long' }), icon: 'calendar' },
  ];
  const [query, setQuery] = useState<string>(text.query);
  const [inboxQuery, setInboxQuery] = useState<string>('');
  const [tokens, setTokens] = useState<readonly SearchToken[]>(filters.slice(0, 1));
  const [trip, setTrip] = useState<string>('');
  const [recent, setRecent] = useState<readonly string[]>(text.trips);
  const found = POTS.map(({ value, price }) => ({
    value,
    label: text.pots[value],
    detail: money(price, text.currency),
  })).filter(({ label }) => label.toLowerCase().includes(query.toLowerCase()));

  return (
    <Section title={text.title}>
      <SearchField
        label={text.shop}
        value={query}
        onChange={setQuery}
        results={found}
        onPick={(pot) => setQuery(text.pots[pot])}
      />
      <TokenSearch
        label={text.inbox}
        value={inboxQuery}
        onChange={setInboxQuery}
        tokens={tokens}
        onTokensChange={setTokens}
        offers={filters}
      />
      <SearchField
        label={text.trip}
        value={trip}
        onChange={setTrip}
        trailing={<IconButton icon="mic" label={text.sayIt} size="small" variant="plain" />}
      />
      <RecentSearches
        label={text.recent}
        items={recent}
        onPick={setTrip}
        onRemove={(removed) => setRecent(recent.filter((other) => other !== removed))}
        onClear={() => setRecent([])}
      />
    </Section>
  );
};

const Writing: FC = () => {
  const { writing: text } = useText(fieldsText);
  const showToast = useToast();
  const [message, setMessage] = useState<string>(text.question);
  const [draft, setDraft] = useState<string>(text.draft);
  const [attachments, setAttachments] = useState<readonly Attachment[]>([
    { id: 'ticket', name: text.ticket, icon: 'ticket' },
  ]);
  const [files, setFiles] = useState<readonly PickedFile[]>([
    { id: 'sketch', name: text.sketch, size: 1_240_000 },
    { id: 'rim', name: text.rim, icon: 'image', progress: 0.6 },
    { id: 'film', name: text.film, icon: 'video', error: text.tooBig },
  ]);
  const [strokes, setStrokes] = useState<readonly Stroke[]>([]);
  const [signedName, setSignedName] = useState<string>('');

  return (
    <Section title={text.title}>
      <MentionField
        label={text.team}
        value={message}
        onChange={setMessage}
        people={text.squad.map((person) => ({
          ...person,
          leading: <Avatar name={person.name} size="small" />,
        }))}
      />
      <Composer
        label={text.friend}
        value={draft}
        onChange={setDraft}
        attachments={attachments}
        onRemoveAttachment={({ id }) =>
          setAttachments(attachments.filter((attachment) => attachment.id !== id))
        }
        onAttach={() =>
          setAttachments([
            ...attachments,
            { id: `timetable-${Date.now()}`, name: text.timetable, icon: 'file' },
          ])
        }
        onAddPhoto={() => showToast(text.opensPhotos)}
        onSend={() => {
          setDraft('');
          setAttachments([]);
          showToast(text.sent, { icon: 'check' });
        }}
      />
      <FileField
        label={text.drawings}
        files={files}
        onPick={() => showToast(text.opensFiles)}
        onRemove={({ id }) => setFiles(files.filter((file) => file.id !== id))}
        hint={text.drawingsHint}
      />
      <SignatureField
        label={text.signature}
        value={strokes}
        onChange={setStrokes}
        typedName={signedName}
        onTypedNameChange={setSignedName}
      />
    </Section>
  );
};

const Delivery: FC = () => {
  const { delivery: text } = useText(fieldsText);
  const lists = fieldLists[useLanguage()];
  const [address, setAddress] = useState<Address>({ ...lists.address, street: text.street });

  return (
    <Section title={text.title}>
      <AddressField
        label={text.address}
        countries={lists.countries}
        value={address}
        onChange={setAddress}
      />
    </Section>
  );
};

const FieldsScreen: FC = () => {
  const { pages } = useText(homeText);
  const language = useLanguage();

  return (
    <Page title={pages.fields}>
      <Details key={`details-${language}`} />
      <SignIn />
      <Searching key={`searching-${language}`} />
      <Writing key={`writing-${language}`} />
      <Delivery key={`delivery-${language}`} />
    </Page>
  );
};

export { FieldsScreen as default };
