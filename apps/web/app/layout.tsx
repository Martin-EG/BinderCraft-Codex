import type { Metadata } from 'next';
import { createGlobalStyle } from 'styled-components';

import { tokens } from '@bindercraft/ui';

const GlobalStyle = createGlobalStyle`
  * { box-sizing: border-box; }
  body {
    margin: 0;
    background: ${tokens.colors.light.background};
    color: ${tokens.colors.light.textPrimary};
    font-family: Georgia, 'Times New Roman', serif;
  }
`;

export const metadata: Metadata = {
  title: 'BinderCraft',
  description: 'Plan, arrange and design your physical trading-card binder.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <GlobalStyle />
        {children}
      </body>
    </html>
  );
}
