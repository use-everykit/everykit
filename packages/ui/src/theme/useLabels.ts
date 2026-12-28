import { createContext, useContext } from 'react';

import { englishLabels } from './englishLabels';
import { type Labels } from './labels';

const LabelsContext = createContext<Labels>(englishLabels);

const useLabels = (): Labels => useContext(LabelsContext);

export { LabelsContext, useLabels };
