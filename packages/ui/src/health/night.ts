type SleepStage = 'awake' | 'dreams' | 'light' | 'deep';

interface SleepSpan {
  readonly stage: SleepStage;
  readonly minutes: number;
}

interface SleepBlock {
  /** Minutes since the start of the night. */
  readonly start: number;
  readonly minutes: number;
}

interface Night {
  readonly length: number;
  readonly asleep: number;
  readonly lanes: Readonly<Record<SleepStage, StageLane>>;
}

interface StageLane {
  readonly total: number;
  readonly blocks: readonly SleepBlock[];
}

/** Sorts the spans of a night by stage, each at the time it began. */
const nightOf = (spans: readonly SleepSpan[]): Night => {
  const blocks: Record<SleepStage, SleepBlock[]> = { awake: [], dreams: [], light: [], deep: [] };
  let length = 0;
  for (const { stage, minutes } of spans) {
    blocks[stage].push({ start: length, minutes });
    length += minutes;
  }
  const lane = (stage: SleepStage): StageLane => ({
    total: blocks[stage].reduce((sum, { minutes }) => sum + minutes, 0),
    blocks: blocks[stage],
  });
  const lanes = {
    awake: lane('awake'),
    dreams: lane('dreams'),
    light: lane('light'),
    deep: lane('deep'),
  };
  return { length, asleep: length - lanes.awake.total, lanes };
};

export { nightOf, type Night, type SleepBlock, type SleepSpan, type SleepStage };
