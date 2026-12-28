import { useServerDocumentContext } from 'expo-router/html';
import { type FC, type ReactNode } from 'react';

import { addressOf } from '@/catalog';
import { COLOR_CSS, SCHEME_SCRIPT } from '@/theme';

interface HtmlProps {
  readonly children: ReactNode;
}

const Html: FC<HtmlProps> = ({ children }) => {
  const { htmlAttributes, bodyAttributes, headNodes, bodyNodes } = useServerDocumentContext();

  return (
    <html {...htmlAttributes} lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content"
        />
        <link rel="icon" sizes="48x48" href={addressOf('/favicon.ico')} />
        <link rel="icon" type="image/svg+xml" href={addressOf('/favicon.svg')} />
        <link rel="apple-touch-icon" href={addressOf('/apple-touch-icon.png')} />
        <style dangerouslySetInnerHTML={{ __html: COLOR_CSS }} />
        <script dangerouslySetInnerHTML={{ __html: SCHEME_SCRIPT }} />
        {headNodes}
      </head>
      <body {...bodyAttributes}>
        {children}
        {bodyNodes}
      </body>
    </html>
  );
};

export { Html as default };
