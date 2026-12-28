import { fireEvent, render, screen } from '@testing-library/react-native';

import { LightImage } from '../LightImage';
import { ScanFrame } from '../ScanFrame';

const PHOTO = { uri: 'https://example.com/harbour.jpg' };

describe('LightImage', () => {
  it('loads after a press, and again after a failure', async () => {
    await render(<LightImage source={PHOTO} label="Harbour" bytes={1_200_000} waits />);
    expect(screen.queryByRole('img')).toBeNull();
    expect(screen.getByText('1.2 MB')).toBeOnTheScreen();

    await fireEvent.press(screen.getByText('Harbour'));
    await fireEvent(screen.getByLabelText('Harbour'), 'error');
    await fireEvent.press(screen.getByText('Load again'));
    await fireEvent(screen.getByLabelText('Harbour'), 'load');
    expect(screen.queryByText('Loading')).toBeNull();
  });
});

describe('ScanFrame', () => {
  it('turns the torch on and has no button for what the device lacks', async () => {
    const onTorchChange = jest.fn<void, [boolean]>();
    await render(<ScanFrame camera={null} hint="Hold it still" onTorchChange={onTorchChange} />);
    await fireEvent.press(screen.getByRole('switch', { name: 'Flashlight' }));
    expect(onTorchChange).toHaveBeenCalledWith(true);
    expect(screen.queryByRole('button', { name: 'Choose a photo' })).toBeNull();
  });
});
