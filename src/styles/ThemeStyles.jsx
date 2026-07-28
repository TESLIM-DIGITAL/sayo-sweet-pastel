import { theme, themeCssVariables } from '../config/theme';

const cssVariables = Object.entries(themeCssVariables)
  .map(([name, value]) => `  ${name}: ${value};`)
  .join('\n');

const themeStyleSheet = `
:root {
${cssVariables}
}

@media (max-width: ${theme.breakpoints.tablet}) {
  :root {
    --sayo-layout-page-inset: var(--sayo-layout-page-inset-compact);
    --sayo-typography-font-size-6xl: ${theme.typography.fontSize['5xl']};
    --sayo-typography-font-size-5xl: ${theme.typography.fontSize['4xl']};
    --sayo-typography-font-size-4xl: ${theme.typography.fontSize['3xl']};
  }
}
`;

/**
 * Makes the token configuration available to the global stylesheet.
 * Keeping this bridge separate allows theme values to remain in JavaScript
 * while CSS handles responsive and interaction states declaratively.
 */
function ThemeStyles() {
  return <style data-sayo-theme="true">{themeStyleSheet}</style>;
}

export default ThemeStyles;
