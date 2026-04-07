import * as esbuild from "esbuild";

const buildOptions: esbuild.BuildOptions = {
  entryPoints: ["build-hw/app/index.ts"],
  bundle: true,
  minify: true,
  sourcemap: true,
  outdir: "build-hw/dist",
  entryNames: "[name]",
  format: "esm",
  splitting: true,
  chunkNames: "chunks/[name]-[hash]",
};

esbuild.build(buildOptions).catch(() => process.exit(1));
