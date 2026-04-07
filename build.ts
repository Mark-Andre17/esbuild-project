import * as esbuild from "esbuild";
import fs from "fs/promises";
import path from "path";

const mode = process.argv.includes("--mode=production")
  ? "production"
  : "development";
const isProd = mode === "production";

const buildOptions: esbuild.BuildOptions = {
  entryPoints: ["build-hw/app/index.ts"],
  bundle: true,
  outdir: "build-hw/dist",
  entryNames: "[name]",
  sourcemap: true,
  minify: isProd,
  treeShaking: true,
  format: "esm",
  splitting: true,
  chunkNames: "chunks/[name]-[hash]",
};

async function build() {
  if (!isProd) {
    try {
      await fs.mkdir("build-hw/dist", { recursive: true });
      await fs.copyFile("index.html", "build-hw/dist/index.html");
      console.log("index.html copied to build-hw/dist");
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.warn("Could not copy index.html:", message);
      console.warn("Make sure index.html exists in the project root.");
    }

    const ctx = await esbuild.context(buildOptions);
    await ctx.watch();
    await ctx.serve({ servedir: "build-hw/dist", port: 3000 });
    console.log("Dev server running on http://localhost:3000");
  } else {
    await esbuild.build(buildOptions);
  }
}

build().catch(() => process.exit(1));
