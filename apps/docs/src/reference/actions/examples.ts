import { type FC } from 'react';

import { AddStepperExample } from './AddStepperExample';
import { AskButtonExample } from './AskButtonExample';
import { ButtonExample } from './ButtonExample';
import { BuyButtonExample } from './BuyButtonExample';
import { FloatingButtonExample } from './FloatingButtonExample';
import { FollowButtonExample } from './FollowButtonExample';
import { HoldButtonExample } from './HoldButtonExample';
import { IconButtonExample } from './IconButtonExample';
import { LinkExample } from './LinkExample';
import { MenuExample } from './MenuExample';
import { ProgressButtonExample } from './ProgressButtonExample';
import { ReactionsExample } from './ReactionsExample';
import { SignInExample } from './SignInExample';
import { SplitButtonExample } from './SplitButtonExample';
import { ToolbarExample } from './ToolbarExample';

const examples: Readonly<Record<string, FC>> = {
  Button: ButtonExample,
  IconButton: IconButtonExample,
  Link: LinkExample,
  Menu: MenuExample,
  SplitButton: SplitButtonExample,
  FloatingButton: FloatingButtonExample,
  Toolbar: ToolbarExample,
  ProgressButton: ProgressButtonExample,
  HoldButton: HoldButtonExample,
  AskButton: AskButtonExample,
  BuyButton: BuyButtonExample,
  AddStepper: AddStepperExample,
  FollowButton: FollowButtonExample,
  Reactions: ReactionsExample,
  SignIn: SignInExample,
};

export { examples };
