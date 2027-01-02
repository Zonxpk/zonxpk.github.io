import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';
// Where the space-twin repository is checked out. By default, next to this one.
const twin = process.env.SPACE_TWIN_DIR || '../../../space-twin';
export default { plugins: [vue()], define: { 'process.env.NODE_ENV': '"production"', __VUE_OPTIONS_API__: 'false' }, server: { fs: { strict: false } },
  resolve: { alias: { '@twin': resolve(twin, 'frontend/src'), 'vue-router': resolve('router.js'), vue: resolve('node_modules/vue/dist/vue.runtime.esm-bundler.js') } },
  build: { outDir: 'out', emptyOutDir: false, lib: { entry: 'entry.js', name: 'SpaceTwinHero', formats: ['iife'], fileName: () => 'hunt.js', cssFileName: 'hunt' } } };
