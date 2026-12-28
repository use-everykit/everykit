import { render } from '@testing-library/react-native';
import { Platform, Text } from 'react-native';

import { ThemeProvider } from '../../theme';
import { Choice } from '../Choice';
import { FirstFocus } from '../firstFocus';
import { giveFocus } from '../remoteFocus';

jest.mock('../remoteFocus', () => ({
  giveFocus: jest.fn<void, []>(),
  rememberFocus: jest.fn<void, []>(),
}));

const renderChoices = async (chosen: readonly boolean[]): Promise<void> => {
  await render(
    <ThemeProvider>
      <FirstFocus>
        {chosen.map((checked, index) => (
          <Choice
            key={index}
            role="radio"
            label={`${index}`}
            checked={checked}
            onPress={jest.fn<void, []>()}
          >
            <Text>{index}</Text>
          </Choice>
        ))}
      </FirstFocus>
    </ThemeProvider>,
  );
};

afterEach(() => {
  jest.restoreAllMocks();
  jest.mocked(giveFocus).mockClear();
});

it('gives the focus to the first one that is chosen, once', async () => {
  jest.spyOn(Platform, 'isTV', 'get').mockReturnValue(true);
  await renderChoices([false, true, true]);
  expect(giveFocus).toHaveBeenCalledTimes(1);
});

it('leaves the focus alone when nothing is chosen', async () => {
  jest.spyOn(Platform, 'isTV', 'get').mockReturnValue(true);
  await renderChoices([false, false]);
  expect(giveFocus).not.toHaveBeenCalled();
});

it('leaves the focus alone where there is no remote', async () => {
  jest.spyOn(Platform, 'isTV', 'get').mockReturnValue(false);
  await renderChoices([true]);
  expect(giveFocus).not.toHaveBeenCalled();
});
