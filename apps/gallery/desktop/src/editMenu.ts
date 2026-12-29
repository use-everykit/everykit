import { Menu, type MenuItemConstructorOptions, type WebContents } from 'electron';

/** Electron has no menu of its own for a right click on text. */
const addEditMenu = (page: WebContents): void => {
  page.on(
    'context-menu',
    (_event, { editFlags, isEditable, misspelledWord, selectionText, dictionarySuggestions }) => {
      const spelling = dictionarySuggestions.map((word): MenuItemConstructorOptions => ({
        label: word,
        click: () => page.replaceMisspelling(word),
      }));
      const editing: MenuItemConstructorOptions[] = [
        { role: 'undo', enabled: editFlags.canUndo },
        { role: 'redo', enabled: editFlags.canRedo },
        { type: 'separator' },
        { role: 'cut', enabled: editFlags.canCut },
        { role: 'copy', enabled: editFlags.canCopy },
        { role: 'paste', enabled: editFlags.canPaste },
        { type: 'separator' },
        { role: 'selectAll', enabled: editFlags.canSelectAll },
      ];

      if (isEditable) {
        const suggestions: MenuItemConstructorOptions[] =
          misspelledWord === '' ? [] : [...spelling, { type: 'separator' }];
        Menu.buildFromTemplate([...suggestions, ...editing]).popup();
      } else if (selectionText.trim() !== '') {
        Menu.buildFromTemplate([{ role: 'copy' }]).popup();
      }
    },
  );
};

export { addEditMenu };
