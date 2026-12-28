type AddressPart = 'street' | 'building' | 'district' | 'postcode' | 'town' | 'region';

type Address = Readonly<Partial<Record<AddressPart, string>>> & {
  /** Two letters, such as PT. */
  readonly country: string;
};

type AddressLayout = readonly (readonly AddressPart[])[];

const POSTCODE_FIRST: AddressLayout = [['street'], ['postcode', 'town']];
const REGION_AFTER_TOWN: AddressLayout = [
  ['street'],
  ['building'],
  ['town'],
  ['region', 'postcode'],
];
const POSTCODE_LAST: AddressLayout = [['street'], ['building'], ['town', 'postcode']];
const LARGEST_FIRST: AddressLayout = [['postcode', 'region'], ['town'], ['street'], ['building']];

/** The order in which an envelope has them. Most countries write the postcode before the town. */
const LAYOUTS: Readonly<Record<string, AddressLayout>> = {
  AU: REGION_AFTER_TOWN,
  BR: [['street'], ['district'], ['town', 'region'], ['postcode']],
  CA: REGION_AFTER_TOWN,
  CN: LARGEST_FIRST,
  GB: POSTCODE_LAST,
  IE: POSTCODE_LAST,
  IN: REGION_AFTER_TOWN,
  IT: [['street'], ['postcode', 'town'], ['region']],
  JP: LARGEST_FIRST,
  KR: LARGEST_FIRST,
  MX: [['street'], ['district'], ['postcode', 'town'], ['region']],
  US: REGION_AFTER_TOWN,
};

const addressLayout = (country: string): AddressLayout => LAYOUTS[country] ?? POSTCODE_FIRST;

export { addressLayout, type Address, type AddressLayout, type AddressPart };
