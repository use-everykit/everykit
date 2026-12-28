import { ScrollViewStyleReset, useServerDocumentContext } from 'expo-router/html';
import { type FC, type ReactNode } from 'react';

interface HtmlProps {
  readonly children: ReactNode;
}

/** Pages are prerendered in English. Hides them for Arabic readers until React has rendered again. */
const RTL_SCRIPT = `if (localStorage.getItem('language') === 'ar') {
  document.documentElement.lang = 'ar';
  document.documentElement.dir = 'rtl';
  document.documentElement.style.visibility = 'hidden';
}`;

const Html: FC<HtmlProps> = ({ children }) => {
  const { htmlAttributes, bodyAttributes, headNodes, bodyNodes } = useServerDocumentContext();

  return (
    <html {...htmlAttributes} lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content"
        />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <ScrollViewStyleReset />
        {headNodes}
        <script dangerouslySetInnerHTML={{ __html: RTL_SCRIPT }} />
      </head>
      <body {...bodyAttributes}>
        {children}
        {bodyNodes}
      </body>
    </html>
  );
};

export { Html as default };
