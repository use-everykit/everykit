import { fireEvent, render, screen } from '@testing-library/react-native';
import { type FC } from 'react';
import { ScrollView } from 'react-native';

import { ScrollHeader } from '../ScrollHeader';
import { ScrollTitle } from '../ScrollTitle';
import { useHeaderScroll } from '../useHeaderScroll';

const Bread: FC = () => {
  const scroll = useHeaderScroll();
  return (
    <>
      <ScrollHeader title="Our bread" scroll={scroll} />
      <ScrollView {...scroll.listProps} testID="list">
        <ScrollTitle scroll={scroll}>Our bread</ScrollTitle>
      </ScrollView>
    </>
  );
};

describe('ScrollHeader', () => {
  it('takes the title over once the large one is gone', async () => {
    await render(<Bread />);
    const scrollTo = async (y: number): Promise<void> => {
      await fireEvent.scroll(screen.getByTestId('list'), { nativeEvent: { contentOffset: { y } } });
    };
    const { parent: title } = screen.getByText('Our bread');
    if (title === null) throw new Error('The title has nothing around it.');
    await fireEvent(title, 'layout', { nativeEvent: { layout: { height: 63 } } });

    await scrollTo(40);
    expect(screen.getAllByText('Our bread')).toHaveLength(1);
    await scrollTo(80);
    expect(screen.getAllByText('Our bread')).toHaveLength(2);
    await scrollTo(0);
    expect(screen.getAllByText('Our bread')).toHaveLength(1);
  });
});
