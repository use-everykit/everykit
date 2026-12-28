import { type Point } from './scales';

/** On the upper half of a circle, from the left at 0 to the right at 1. */
const pointOnDial = (center: Point, radius: number, share: number): Point => {
  const angle = Math.PI * (1 - share);
  return { x: center.x + radius * Math.cos(angle), y: center.y - radius * Math.sin(angle) };
};

const dialPath = (center: Point, radius: number, from: number, to: number): string => {
  const start = pointOnDial(center, radius, from);
  const end = pointOnDial(center, radius, to);
  return `M${start.x.toFixed(1)} ${start.y.toFixed(1)}A${radius} ${radius} 0 0 1 ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
};

export { dialPath, pointOnDial };
