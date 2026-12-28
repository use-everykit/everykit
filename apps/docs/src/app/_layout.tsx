import { BricolageGrotesque_400Regular } from '@expo-google-fonts/bricolage-grotesque/400Regular';
import { BricolageGrotesque_600SemiBold } from '@expo-google-fonts/bricolage-grotesque/600SemiBold';
import { useFonts } from 'expo-font';
import { Slot } from 'expo-router';
import { type FC } from 'react';

import { EverykitProvider } from '@everykit/ui';

import { SiteShell } from '@/components';
import { siteTheme, useScheme } from '@/theme';

const RootLayout: FC = () => {
  const scheme = useScheme();
  useFonts({ BricolageGrotesque_400Regular, BricolageGrotesque_600SemiBold });

  return (
    <EverykitProvider theme={siteTheme} scheme={scheme}>
      <SiteShell>
        <Slot />
      </SiteShell>
    </EverykitProvider>
  );
};

export { RootLayout as default };
