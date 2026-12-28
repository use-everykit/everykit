import { type CatalogGroup } from './types';

const overlays: CatalogGroup = {
  slug: 'overlays',
  title: 'Overlays',
  icon: 'expand',
  summary: 'Dialogs, sheets, menus, toasts and tours that open over a page.',
  entries: {
    Dialog: {
      summary:
        'A modal dialog in the middle of the screen, for a question or an important message.',
      keywords: 'modal popup alert window lightbox prompt',
    },
    Sheet: {
      summary:
        'A bottom sheet on phones that opens in the middle of the screen on tablets and desktops.',
      keywords: 'bottom sheet modal drawer panel actionsheet',
    },
    useToast: {
      summary:
        'Shows a short message that goes away by itself, with an undo button if you pass one.',
      keywords: 'toast snackbar notification message undo flash',
    },
    useConfirm: {
      summary: 'Asks a yes or no question in a dialog and waits for the answer with `await`.',
      keywords: 'confirm dialog alert are you sure delete',
    },
    useActionSheet: {
      summary: 'Opens an action sheet with a few choices and waits for the one that was picked.',
      keywords: 'action sheet bottom menu options picker ios',
    },
    ContextMenu: {
      summary: 'A menu that opens on a long press on phones and on a right click with a mouse.',
      keywords: 'long press right click menu popup peek',
    },
    Hint: {
      summary: 'A tooltip that opens when its icon is pressed, for a short explanation.',
      keywords: 'tooltip popover info help bubble',
    },
    FilterSheet: {
      summary:
        'A bottom sheet for search filters, with a button that shows how many results are left.',
      keywords: 'filter modal search refine results facets',
    },
    FilterSection: {
      summary: 'One titled filter inside a `FilterSheet`, such as chips for the kind of home.',
      keywords: 'filter group section heading facet',
    },
    CommandSearch: {
      summary: 'A command palette: type a few letters to find an action and run it with enter.',
      keywords: 'command palette cmdk spotlight quick search shortcuts',
    },
    SelectionToolbar: {
      summary: 'A dark toolbar for selected text, with buttons such as bold, italic and underline.',
      keywords: 'text formatting bubble menu rich text editor',
    },
    Tour: {
      summary: 'A guided tour that points at parts of the screen, one after the other.',
      keywords: 'onboarding walkthrough coach marks product tour spotlight',
    },
    WhatIsNew: {
      summary: 'Tells people what changed after an update, with one main feature and a short list.',
      keywords: 'changelog release notes update news version',
    },
    useUnsavedChanges: {
      summary: 'Asks before someone leaves a form with changes that are not saved.',
      keywords: 'unsaved changes form leave prompt beforeunload dirty',
    },
  },
};

export { overlays };
