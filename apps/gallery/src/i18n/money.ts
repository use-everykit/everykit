import { translated } from './translated';

const moneyText = translated({
  en: {
    amounts: {
      title: 'Amounts',
      amount: 'Amount',
      balance: '€512.40 in the account',
      tooMuch: 'That is more than you have',
      saving: 'Put aside each month',
    },
    sending: {
      title: 'Send to Amara',
      amount: 'Amount',
      left: (amount: string) => `${amount} stays in your account`,
      missing: (amount: string) => `${amount} more than you have`,
      send: 'Send',
      sent: 'Sent to Amara',
    },
    unlock: {
      title: 'Unlock',
      label: (pin: string) => `The code is ${pin}`,
      unlocked: 'You are in',
      wrong: 'Not that one, 2 tries left',
    },
    paying: {
      title: 'Paying',
      card: 'Card',
      cardHint: (number: string) => `Try ${number}`,
      cardDone: 'Card is complete',
      iban: 'Account to pay into',
      coupon: 'Coupon',
      discount: '15% off',
      discountDetail: '€3.60 less today',
      unknownCoupon: (code: string) => `We do not know this one. Try ${code}`,
    },
    tip: 'Tip',
    units: {
      title: 'Units',
      label: 'What to convert',
      kinds: { flour: 'Flour', oven: 'Oven', road: 'Road' },
      names: {
        flour: ['Cups', 'Grams'],
        oven: ['Fahrenheit', 'Celsius'],
        road: ['Miles', 'Kilometres'],
      },
      hint: 'Type on either side',
    },
    exchange: {
      title: 'Currency exchange',
      rate: (yen: number) => `1 EUR buys ${yen} JPY, checked at 09:40`,
    },
  },
  ar: {
    amounts: {
      title: 'المبالغ',
      amount: 'المبلغ',
      balance: 'في حسابك 512.40 €',
      tooMuch: 'المبلغ أكبر من رصيدك',
      saving: 'ادخار شهري',
    },
    sending: {
      title: 'إرسال المال إلى أمل',
      amount: 'المبلغ',
      left: (amount: string) => `يبقى في حسابك ${amount}`,
      missing: (amount: string) => `ينقصك ${amount}`,
      send: 'إرسال',
      sent: 'أُرسل المبلغ إلى أمل',
    },
    unlock: {
      title: 'فتح القفل',
      label: (pin: string) => `الرمز هو ${pin}`,
      unlocked: 'أهلًا بك',
      wrong: 'الرمز غير صحيح، بقيت محاولتان',
    },
    paying: {
      title: 'الدفع',
      card: 'البطاقة',
      cardHint: (number: string) => `جرّب ${number}`,
      cardDone: 'اكتملت بيانات البطاقة',
      iban: 'حساب المستلم',
      coupon: 'رمز الخصم',
      discount: 'خصم 15%',
      discountDetail: 'وفّرت اليوم 3.60 €',
      unknownCoupon: (code: string) => `لا نعرف هذا الرمز. جرّب ${code}`,
    },
    tip: 'الإكرامية',
    units: {
      title: 'الوحدات',
      label: 'ما الذي تريد تحويله',
      kinds: { flour: 'الطحين', oven: 'الفرن', road: 'الطريق' },
      names: {
        flour: ['أكواب', 'غرامات'],
        oven: ['فهرنهايت', 'مئوية'],
        road: ['أميال', 'كيلومترات'],
      },
      hint: 'اكتب في أي من الخانتين',
    },
    exchange: {
      title: 'تحويل العملات',
      rate: (yen: number) => `اليورو الواحد يساوي ${yen} ينًا، بسعر الساعة 9:40 ص`,
    },
  },
} as const);

export { moneyText };
