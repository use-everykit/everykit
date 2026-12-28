import { ticketPath } from '../ticketShape';

const teethOf = (path: string): number => path.split('h-2v6h2').length - 1;

describe('ticketPath', () => {
  it('tears along the side where the other part is', () => {
    const size = { width: 100, height: 200, radius: 17 };
    expect(teethOf(ticketPath({ ...size, seam: 'left' }))).toBe(14);
    expect(teethOf(ticketPath({ ...size, seam: 'top' }))).toBe(6);
  });

  it('survives a part that measures nothing', () => {
    expect(teethOf(ticketPath({ width: 0, height: 0, radius: 17, seam: 'right' }))).toBe(0);
  });
});
