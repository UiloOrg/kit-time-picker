import { defineE2EConfig } from '@uilo/config/test/playwright';

export default defineE2EConfig({ port: 4182, webServerTimeout: 120 });
