/** The recipe on two pages: ticked off as a list, and cooked with timers. */
const plumTart = {
  en: {
    name: 'Plum tart',
    steps: {
      rub: 'Rub the butter into the flour until it looks like sand.',
      rest: 'Add the egg, press it together, rest it in the fridge.',
      roll: 'Roll it out, prick it, bake it blind.',
      fill: 'Plums in, sugar over, back in the oven.',
    },
    minutes: (count: number): string => `${count} min`,
  },
  ar: {
    name: 'فطيرة التين',
    steps: {
      rub: 'افرك الزبدة بالدقيق حتى يصبح الخليط كالرمل.',
      rest: 'أضف البيضة واجمع العجينة، ثم أرحها في الثلاجة.',
      roll: 'افرد العجينة واثقبها بالشوكة واخبزها دون حشوة.',
      fill: 'وزّع التين ورشّ السكر، ثم أعدها إلى الفرن.',
    },
    minutes: (count: number): string => `${count} د`,
  },
};

export { plumTart };
