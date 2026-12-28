/** The side of a part of a ticket where the next part tears off. */
type Seam = 'left' | 'right' | 'top' | 'bottom';

interface TicketShape {
  readonly width: number;
  readonly height: number;
  readonly radius: number;
  readonly seam: Seam;
}

const CUT_OUT: number = 10;
const TOOTH: number = 6;
const TOOTH_DEPTH: number = 2;

/** An outline with round corners on the left, and with cut-outs and teeth along the right. */
const outline = (length: number, breadth: number, radius: number): string => {
  const straight = breadth - 2 * CUT_OUT;
  // A part that is hidden measures nothing.
  const teeth = Math.max(0, Math.floor((straight / TOOTH - 1) / 2));
  const rest = straight - (2 * teeth + 1) * TOOTH;
  const tooth = `v${TOOTH}h${-TOOTH_DEPTH}v${TOOTH}h${TOOTH_DEPTH}`;

  return [
    `M${radius} 0H${length - CUT_OUT}`,
    `a${CUT_OUT} ${CUT_OUT} 0 0 0 ${CUT_OUT} ${CUT_OUT}`,
    `v${rest / 2}`,
    tooth.repeat(teeth),
    `V${breadth - CUT_OUT}`,
    `a${CUT_OUT} ${CUT_OUT} 0 0 0 ${-CUT_OUT} ${CUT_OUT}`,
    `H${radius}`,
    `a${radius} ${radius} 0 0 1 ${-radius} ${-radius}`,
    `V${radius}`,
    `a${radius} ${radius} 0 0 1 ${radius} ${-radius}`,
    'z',
  ].join('');
};

/** Turns the outline so that its teeth are on the seam. */
const turns: Readonly<Record<Seam, (width: number, height: number) => string>> = {
  right: () => 'matrix(1 0 0 1 0 0)',
  left: (width) => `matrix(-1 0 0 1 ${width} 0)`,
  bottom: () => 'matrix(0 1 1 0 0 0)',
  top: (_, height) => `matrix(0 -1 1 0 0 ${height})`,
};

const ticketPath = ({ width, height, radius, seam }: TicketShape): string =>
  seam === 'left' || seam === 'right'
    ? outline(width, height, radius)
    : outline(height, width, radius);

const ticketTurn = ({ width, height, seam }: TicketShape): string => turns[seam](width, height);

export { ticketPath, ticketTurn, type Seam, type TicketShape };
