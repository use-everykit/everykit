import { fireEvent, render, screen } from '@testing-library/react-native';
import { type FC, type ReactElement } from 'react';
import { Text } from 'react-native';

import { Modal, ModalOutlet, ModalProvider } from '../Modal.macos';
import { useWindowSize } from '../windowSize.macos';

const Size: FC = () => {
  const { width, height } = useWindowSize();
  return <Text>{`${width} x ${height}`}</Text>;
};

describe('Modal on the Mac', () => {
  // It asks for the keyboard after a moment, which there is no native view for here.
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('shows its content in the outlet, and only while it is open', async () => {
    const page = (visible: boolean): ReactElement => (
      <ModalProvider>
        <Modal visible={visible} aria-label="Sort by">
          <Text>Newest</Text>
        </Modal>
        <ModalOutlet />
      </ModalProvider>
    );
    await render(page(true));
    expect(screen.getByLabelText('Sort by')).toContainElement(screen.getByText('Newest'));

    await screen.rerender(page(false));
    expect(screen.queryByText('Newest')).toBeNull();
  });

  it('closes with the escape key', async () => {
    const onClose = jest.fn<void, []>();
    await render(
      <ModalProvider>
        <Modal onRequestClose={() => onClose()} aria-label="Sort by" />
        <ModalOutlet />
      </ModalProvider>,
    );

    await fireEvent(screen.getByLabelText('Sort by'), 'keyDown', { nativeEvent: { key: 'a' } });
    expect(onClose).not.toHaveBeenCalled();

    await fireEvent(screen.getByLabelText('Sort by'), 'keyDown', {
      nativeEvent: { key: 'Escape' },
    });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('goes to the outer window from a second provider', async () => {
    await render(
      <ModalProvider>
        <ModalProvider>
          <Modal>
            <Text>Newest</Text>
          </Modal>
          <ModalOutlet />
        </ModalProvider>
        <ModalOutlet />
      </ModalProvider>,
    );

    expect(screen.getAllByText('Newest')).toHaveLength(1);
  });

  it('gives the size of the page in place of the screen', async () => {
    await render(
      <ModalProvider>
        <Size />
      </ModalProvider>,
    );
    const { parent } = screen.getByText(/ x /);
    if (parent === null) throw new Error('The page has nothing around it.');

    await fireEvent(parent, 'layout', { nativeEvent: { layout: { width: 1100, height: 818 } } });
    expect(screen.getByText('1100 x 818')).toBeOnTheScreen();
  });
});
