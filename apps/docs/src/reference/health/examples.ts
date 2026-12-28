import { type FC } from 'react';

import { BodyMapExample } from './BodyMapExample';
import { BodyMeasuresExample } from './BodyMeasuresExample';
import { DoseFieldExample } from './DoseFieldExample';
import { LabResultExample } from './LabResultExample';
import { MedicineDayExample } from './MedicineDayExample';
import { NutritionLabelExample } from './NutritionLabelExample';
import { SetTableExample } from './SetTableExample';
import { SleepStagesExample } from './SleepStagesExample';

const examples: Readonly<Record<string, FC>> = {
  MedicineDay: MedicineDayExample,
  DoseField: DoseFieldExample,
  BodyMap: BodyMapExample,
  BodyMeasures: BodyMeasuresExample,
  LabResult: LabResultExample,
  SleepStages: SleepStagesExample,
  NutritionLabel: NutritionLabelExample,
  SetTable: SetTableExample,
};

export { examples };
