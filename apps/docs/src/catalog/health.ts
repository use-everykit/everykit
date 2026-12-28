import { type CatalogGroup } from './types';

const health: CatalogGroup = {
  slug: 'health',
  title: 'Health',
  icon: 'heartbeat',
  summary: 'Medicine, sleep, body measures, lab results and training.',
  entries: {
    MedicineDay: {
      summary: 'The medicine to take today, grouped by time of day, with a checkbox for each dose.',
      keywords: 'medication tracker pills reminder checklist dose',
    },
    DoseField: {
      summary: 'Asks how many tablets to take and when, and warns when it is too much for a day.',
      keywords: 'dosage input tablets half pill medication schedule',
    },
    BodyMap: {
      summary: 'A drawing of the body, front and back, to mark where it hurts and how much.',
      keywords: 'pain map body diagram symptom picker anatomy',
    },
    BodyMeasures: {
      summary: 'Fields for weight and height in kilos and centimeters or in pounds and feet.',
      keywords: 'weight height bmi metric imperial units',
    },
    LabResult: {
      summary: 'Shows a blood test or other lab value on a bar with its usual range.',
      keywords: 'blood test reference range lab values bar',
    },
    SleepStages: {
      summary:
        'A sleep chart of one night, with a row each for awake, dreams, light and deep sleep.',
      keywords: 'sleep tracker hypnogram rem deep chart',
    },
    NutritionLabel: {
      summary: 'Nutrition facts for food, worked out for the portion that people choose.',
      keywords: 'nutrition facts calories serving food label',
    },
    SetTable: {
      summary:
        'A workout log for the sets of one exercise, with weight and reps next to last time.',
      keywords: 'workout log gym sets reps weight exercise',
    },
  },
};

export { health };
