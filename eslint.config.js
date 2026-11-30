import { defineConfig } from 'eslint/config';
import ts from 'eslint-config-cheminfo-typescript';

import a11y from './configs/a11y.js';
import react from './configs/index.js';

export default defineConfig(ts, react, a11y);
