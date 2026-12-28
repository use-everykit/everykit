import { type FC } from 'react';

import { CommandSearchExample } from './CommandSearchExample';
import { ContextMenuExample } from './ContextMenuExample';
import { DialogExample } from './DialogExample';
import { FilterSectionExample } from './FilterSectionExample';
import { FilterSheetExample } from './FilterSheetExample';
import { HintExample } from './HintExample';
import { SelectionToolbarExample } from './SelectionToolbarExample';
import { SheetExample } from './SheetExample';
import { TourExample } from './TourExample';
import { UseActionSheetExample } from './UseActionSheetExample';
import { UseConfirmExample } from './UseConfirmExample';
import { UseToastExample } from './UseToastExample';
import { UseUnsavedChangesExample } from './UseUnsavedChangesExample';
import { WhatIsNewExample } from './WhatIsNewExample';

const examples: Readonly<Record<string, FC>> = {
  Dialog: DialogExample,
  Sheet: SheetExample,
  useToast: UseToastExample,
  useConfirm: UseConfirmExample,
  useActionSheet: UseActionSheetExample,
  ContextMenu: ContextMenuExample,
  Hint: HintExample,
  FilterSheet: FilterSheetExample,
  FilterSection: FilterSectionExample,
  CommandSearch: CommandSearchExample,
  SelectionToolbar: SelectionToolbarExample,
  Tour: TourExample,
  WhatIsNew: WhatIsNewExample,
  useUnsavedChanges: UseUnsavedChangesExample,
};

export { examples };
