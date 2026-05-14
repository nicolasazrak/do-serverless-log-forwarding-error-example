import { cp, mkdir, rm } from "node:fs/promises";
import { resolve } from "node:path";

const functionDir = process.cwd();
const projectRoot = resolve(functionDir, "../../../");
const distDir = resolve(functionDir, "dist");
const distAssetsDir = resolve(distDir, "assets");
const sourceAssetPath = resolve(projectRoot, "assets/parisienne.ttf");
const targetAssetPath = resolve(distAssetsDir, "parisienne.ttf");

await mkdir(distAssetsDir, { recursive: true });
await rm(targetAssetPath, { force: true });
await cp(sourceAssetPath, targetAssetPath);
