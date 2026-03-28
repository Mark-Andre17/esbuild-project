import * as esbuild from 'esbuild';

const entryPoints = [
  'build-hw/lib/index.ts',
  'build-hw/lib/math.ts',
  'build-hw/lib/string.ts',
];

const baseOptions: esbuild.BuildOptions = {
  entryPoints,
  bundle: true,
  external: ['react', 'lodash'],
  sourcemap: true,
  target: 'es2020',
};

// ESM
esbuild.build({
  ...baseOptions,
  outdir: 'build-hw/dist/esm',
  format: 'esm',
  splitting: false,
}).catch(() => process.exit(1));

// CommonJS
esbuild.build({
  ...baseOptions,
  outdir: 'build-hw/dist/cjs',
  format: 'cjs',
}).catch(() => process.exit(1));