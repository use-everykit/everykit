interface Lift {
  readonly weight: number | undefined;
  readonly reps: number | undefined;
}

interface WorkoutSet extends Lift {
  readonly done: boolean;
  /** The same set last time. */
  readonly previous?: Lift | undefined;
}

/** The volume of a workout: weight times reps, added up over the sets. */
const liftedIn = (sets: readonly Lift[]): number =>
  sets.reduce((sum, { weight = 0, reps = 0 }) => sum + weight * reps, 0);

export { liftedIn, type Lift, type WorkoutSet };
