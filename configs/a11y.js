import { defineConfig } from 'eslint/config';
import jsxA11yX from 'eslint-plugin-jsx-a11y-x';

export default defineConfig({
  name: 'cheminfo/react/a11y',
  extends: [jsxA11yX.configs.recommended],
});
