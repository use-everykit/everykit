import { fireEvent, render, screen } from '@testing-library/react-native';
import { useState, type FC } from 'react';

import { type CardDetails } from '../card';
import { CardField } from '../CardField';
import { CodeField } from '../CodeField';
import { Composer } from '../Composer';
import { CouponField } from '../CouponField';
import { MentionField } from '../MentionField';
import { PasswordField } from '../PasswordField';
import { SearchField } from '../SearchField';
import { Select } from '../Select';
import { SignatureField } from '../SignatureField';
import { TagsField } from '../TagsField';
import { TokenSearch, type SearchToken } from '../TokenSearch';
import { UsernameField } from '../UsernameField';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
].map((label) => ({ value: label, label }));

const press = async (label: string): Promise<void> => {
  await fireEvent.press(screen.getByLabelText(label));
};

const type = async (label: string, text: string): Promise<void> => {
  await fireEvent.changeText(screen.getByLabelText(label), text);
};

describe('Select', () => {
  it('searches a long list and passes on the choice', async () => {
    const onChange = jest.fn<void, [string]>();
    await render(<Select label="Month" options={MONTHS} value={undefined} onChange={onChange} />);
    await press('Month');
    await type('Search', 'ju');
    expect(screen.queryByText('March')).toBeNull();
    await fireEvent.press(screen.getByRole('radio', { name: 'July' }));
    expect(onChange).toHaveBeenCalledWith('July');
    expect(screen.queryByText('June')).toBeNull();
  });
});

describe('CodeField', () => {
  it('keeps the digits and reports a complete code', async () => {
    const onChange = jest.fn<void, [string]>();
    const onComplete = jest.fn<void, [string]>();
    await render(
      <CodeField label="Code" length={4} value="" onChange={onChange} onComplete={onComplete} />,
    );
    await type('Code', '48');
    expect(onComplete).not.toHaveBeenCalled();
    await type('Code', '48-2137');
    expect(onChange).toHaveBeenLastCalledWith('4821');
    expect(onComplete).toHaveBeenCalledWith('4821');
  });
});

describe('TagsField', () => {
  it('splits at commas and skips what is there already', async () => {
    const onChange = jest.fn<void, [readonly string[]]>();
    await render(<TagsField label="Glazes" value={['Plum']} onChange={onChange} />);
    await type('Glazes', 'Oat, Plum, Moss,');
    expect(onChange).toHaveBeenCalledWith(['Plum', 'Oat', 'Moss']);
  });

  it('keeps what was typed when the field is left', async () => {
    const onChange = jest.fn<void, [readonly string[]]>();
    const onBlur = jest.fn<void, []>();
    await render(<TagsField label="Glazes" value={[]} onChange={onChange} onBlur={onBlur} />);
    await type('Glazes', 'Oat');
    await fireEvent(screen.getByLabelText('Glazes'), 'blur');
    expect(onChange).toHaveBeenCalledWith(['Oat']);
    expect(onBlur).toHaveBeenCalledTimes(1);
  });

  it('removes the last one with backspace, but only from an empty field', async () => {
    const onChange = jest.fn<void, [readonly string[]]>();
    await render(<TagsField label="Glazes" value={['Plum', 'Oat']} onChange={onChange} />);
    const backspace = { nativeEvent: { key: 'Backspace' } };
    await type('Glazes', 'M');
    await fireEvent(screen.getByLabelText('Glazes'), 'keyPress', backspace);
    expect(onChange).not.toHaveBeenCalled();
    await type('Glazes', '');
    await fireEvent(screen.getByLabelText('Glazes'), 'keyPress', backspace);
    expect(onChange).toHaveBeenCalledWith(['Plum']);
  });
});

describe('CardField', () => {
  it('reports the card once everything is there', async () => {
    const onComplete = jest.fn<void, [CardDetails]>();
    const Checkout: FC = () => {
      const [card, setCard] = useState<CardDetails>({ number: '', expiry: '', code: '' });
      return <CardField label="Card" value={card} onChange={setCard} onComplete={onComplete} />;
    };
    await render(<Checkout />);
    await type('Card number', '4242 4242 4242 4241');
    expect(screen.getByRole('alert')).toBeOnTheScreen();
    await type('Card number', '4242 4242 4242 4242');
    expect(screen.queryByRole('alert')).toBeNull();
    await type('Valid until, month and year', '8/30');
    await type('Security code', '12');
    expect(onComplete).not.toHaveBeenCalled();
    await type('Security code', '123');
    await type('Security code', '1234');
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(onComplete).toHaveBeenCalledWith({
      number: '4242424242424242',
      expiry: '0830',
      code: '123',
    });
  });
});

describe('PasswordField', () => {
  it('shows and hides the password', async () => {
    await render(
      <PasswordField label="Password" value="teapot" onChange={jest.fn<void, [string]>()} />,
    );
    expect(screen.getByLabelText('Password').props['secureTextEntry']).toBe(true);
    await press('Show the password');
    expect(screen.getByLabelText('Password').props['secureTextEntry']).toBe(false);
  });
});

describe('SearchField', () => {
  it('picks a result and clears the text', async () => {
    const onChange = jest.fn<void, [string]>();
    const onPick = jest.fn<void, [string]>();
    await render(
      <SearchField
        label="Search the shop"
        value="bow"
        onChange={onChange}
        results={[{ value: 'jug', label: 'Elbow jug' }]}
        onPick={onPick}
      />,
    );
    await press('Elbow jug');
    expect(onPick).toHaveBeenCalledWith('jug');
    await press('Clear');
    expect(onChange).toHaveBeenCalledWith('');
  });
});

describe('CouponField', () => {
  it('applies the code in capitals and ignores an empty one', async () => {
    const onApply = jest.fn<void, [string]>();
    await render(
      <CouponField
        label="Coupon"
        applied={undefined}
        onApply={onApply}
        onRemove={jest.fn<void, []>()}
      />,
    );
    await fireEvent.press(screen.getByText('Apply'));
    expect(onApply).not.toHaveBeenCalled();
    await type('Coupon', ' firstloaf ');
    await fireEvent.press(screen.getByText('Apply'));
    expect(onApply).toHaveBeenCalledWith('FIRSTLOAF');
  });
});

describe('UsernameField', () => {
  it('cleans the name and offers others when it is taken', async () => {
    const onChange = jest.fn<void, [string]>();
    await render(
      <UsernameField
        label="Name"
        value="tomasz"
        onChange={onChange}
        status="taken"
        suggestions={['tomasz_11']}
      />,
    );
    await type('Name', 'Tomasz Nowak!');
    expect(onChange).toHaveBeenLastCalledWith('tomasznowak');
    await fireEvent.press(screen.getByText('tomasz_11'));
    expect(onChange).toHaveBeenLastCalledWith('tomasz_11');
  });
});

describe('MentionField', () => {
  it('finishes the name that is being typed', async () => {
    const onChange = jest.fn<void, [string]>();
    await render(
      <MentionField
        label="Message"
        value="Ask @ho"
        onChange={onChange}
        people={[
          { id: 'milan', name: 'Milan Horvat' },
          { id: 'hanna', name: 'Hanna Lindqvist' },
        ]}
      />,
    );
    expect(screen.queryByLabelText('Hanna Lindqvist')).toBeNull();
    await press('Milan Horvat');
    expect(onChange).toHaveBeenCalledWith('Ask @Milan Horvat ');
  });
});

describe('Composer', () => {
  it('sends only when there is something to send', async () => {
    const onSend = jest.fn<void, []>();
    const composer = { label: 'Message', onChange: jest.fn<void, [string]>(), onSend };
    await render(<Composer {...composer} value="  " />);
    await press('Send');
    expect(onSend).not.toHaveBeenCalled();
    await screen.rerender(<Composer {...composer} value="On my way" />);
    await press('Send');
    expect(onSend).toHaveBeenCalledTimes(1);
  });
});

describe('TokenSearch', () => {
  it('offers only filters that fit and are not chosen yet', async () => {
    const onTokensChange = jest.fn<void, [readonly SearchToken[]]>();
    const from = { name: 'from', value: 'Amara' };
    const has = { name: 'has', value: 'a photo' };
    await render(
      <TokenSearch
        label="Search"
        value="photo"
        onChange={jest.fn<void, [string]>()}
        tokens={[from]}
        onTokensChange={onTokensChange}
        offers={[from, has, { name: 'before', value: 'June' }]}
      />,
    );
    expect(screen.queryByLabelText('from Amara')).toBeNull();
    expect(screen.queryByLabelText('before June')).toBeNull();
    await press('has a photo');
    expect(onTokensChange).toHaveBeenCalledWith([from, has]);
  });
});

describe('SignatureField', () => {
  it('takes back the last line', async () => {
    const onChange = jest.fn<void, [readonly unknown[]]>();
    const lines = [[{ x: 1, y: 1 }], [{ x: 9, y: 9 }]];
    await render(<SignatureField label="Signature" value={lines} onChange={onChange} />);
    await fireEvent.press(screen.getByText('Undo'));
    expect(onChange).toHaveBeenCalledWith(lines.slice(0, 1));
  });
});
