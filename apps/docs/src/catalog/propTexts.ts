/**
 * What props of the same name mean everywhere. A comment in the library or a text of the component
 * itself comes first.
 */
const PROP_TEXTS: Readonly<Record<string, string>> = {
  children: 'What it shows inside.',
  disabled: 'Grays it out and takes no presses.',
  hint: 'A line of help below.',
  icon: 'The name of one of the [icons](/guides/icons).',
  label: 'Names it on the page and for screen readers.',
  onBack: 'Runs when the back button is pressed.',
  onChange: 'Gets the new value. Keep it in your state and pass it back.',
  onClose: 'Runs when it wants to close, such as on escape, the back button or a press outside.',
  onPress: 'Runs when it is pressed.',
  open: 'Whether it shows.',
  placeholder: 'Shows while the field is empty.',
  ref: 'The native view, such as to give it the focus.',
  style: 'Added after its own styles.',
  title: 'The text at the top.',
  value: 'The current value.',
};

export { PROP_TEXTS };
