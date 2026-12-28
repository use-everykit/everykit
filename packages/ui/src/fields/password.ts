type PasswordLevel = 0 | 1 | 2 | 3 | 4;

/** Characters needed for weak, fair, good and strong, each one counted at most twice. */
const LEVELS: readonly number[] = [5, 7, 9, 12];
const COMMON: RegExp = /^(password|qwerty|letmein|welcome|iloveyou|admin|\d+$)/i;

/**
 * A rough guess from the length, without counting the same character more than twice.
 * Check new passwords on the server as well.
 */
const passwordLevel = (password: string): PasswordLevel => {
  const seen = new Map<string, number>();
  for (const sign of password) seen.set(sign, Math.min(2, (seen.get(sign) ?? 0) + 1));
  const length = [...seen.values()].reduce((sum, times) => sum + times, 0);
  const level = LEVELS.filter((least) => length >= least).length;
  const most = COMMON.test(password) ? 1 : 4;
  const capped = Math.min(level, most);
  return capped === 0 || capped === 1 || capped === 2 || capped === 3 ? capped : 4;
};

export { passwordLevel, type PasswordLevel };
