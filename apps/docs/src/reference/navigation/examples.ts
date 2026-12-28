import { type FC } from 'react';

import { AccountSwitcherExample } from './AccountSwitcherExample';
import { BreadcrumbExample } from './BreadcrumbExample';
import { HeaderExample } from './HeaderExample';
import { IndexedListExample } from './IndexedListExample';
import { KeyboardBarExample } from './KeyboardBarExample';
import { LargeHeaderExample } from './LargeHeaderExample';
import { PageDotsExample } from './PageDotsExample';
import { PagerExample } from './PagerExample';
import { ProfileHeaderExample } from './ProfileHeaderExample';
import { ScrollHeaderExample } from './ScrollHeaderExample';
import { ScrollTitleExample } from './ScrollTitleExample';
import { SearchHeaderExample } from './SearchHeaderExample';
import { SelectionHeaderExample } from './SelectionHeaderExample';
import { SideMenuExample } from './SideMenuExample';
import { StepsExample } from './StepsExample';
import { TabBarExample } from './TabBarExample';
import { TabsExample } from './TabsExample';
import { UseHeaderScrollExample } from './UseHeaderScrollExample';
import { WelcomeSlidesExample } from './WelcomeSlidesExample';

const examples: Readonly<Record<string, FC>> = {
  Header: HeaderExample,
  LargeHeader: LargeHeaderExample,
  ScrollHeader: ScrollHeaderExample,
  ScrollTitle: ScrollTitleExample,
  useHeaderScroll: UseHeaderScrollExample,
  SearchHeader: SearchHeaderExample,
  SelectionHeader: SelectionHeaderExample,
  ProfileHeader: ProfileHeaderExample,
  TabBar: TabBarExample,
  Tabs: TabsExample,
  SideMenu: SideMenuExample,
  Breadcrumb: BreadcrumbExample,
  Pager: PagerExample,
  PageDots: PageDotsExample,
  Steps: StepsExample,
  WelcomeSlides: WelcomeSlidesExample,
  IndexedList: IndexedListExample,
  AccountSwitcher: AccountSwitcherExample,
  KeyboardBar: KeyboardBarExample,
};

export { examples };
