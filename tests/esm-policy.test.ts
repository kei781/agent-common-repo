import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

interface PackageJson {
  type?: string;
  main?: string;
  types?: string;
  exports?: Record<string, unknown>;
  scripts?: Record<string, string>;
}

interface TsConfig {
  compilerOptions?: {
    module?: string;
    moduleResolution?: string;
    target?: string;
    rootDir?: string;
    outDir?: string;
    declaration?: boolean;
    sourceMap?: boolean;
  };
}

const repoRoot = process.cwd();

function readJson<T>(path: string): T {
  return JSON.parse(readFileSync(join(repoRoot, path), "utf8")) as T;
}

function sourceFiles(dir: string): string[] {
  return readdirSync(join(repoRoot, dir), { withFileTypes: true }).flatMap(
    (entry) => {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) {
        return sourceFiles(path);
      }
      return entry.isFile() && path.endsWith(".ts") ? [path] : [];
    }
  );
}

describe("ESM-only package policy", () => {
  it("declares ESM package exports and required scripts", () => {
    const pkg = readJson<PackageJson>("package.json");

    expect(pkg.type).toBe("module");
    expect(pkg.main).toBe("./dist/index.js");
    expect(pkg.types).toBe("./dist/index.d.ts");
    expect(pkg.exports).toMatchObject({
      ".": {
        types: "./dist/index.d.ts",
        import: "./dist/index.js"
      },
      "./entrypoint/in-process": {
        types: "./dist/entrypoint/in_process.d.ts",
        import: "./dist/entrypoint/in_process.js"
      }
    });
    expect(pkg.scripts).toMatchObject({
      build: "tsc -p tsconfig.json",
      typecheck: "tsc --noEmit -p tsconfig.json",
      test: "vitest run",
      demo: "tsx src/app/app.ts",
      "start:in-process": "tsx src/entrypoint/in_process.ts"
    });
  });

  it("uses NodeNext TypeScript settings for ESM builds", () => {
    const tsconfig = readJson<TsConfig>("tsconfig.json");

    expect(tsconfig.compilerOptions).toMatchObject({
      target: "ES2022",
      module: "NodeNext",
      moduleResolution: "NodeNext",
      rootDir: "src",
      outDir: "dist",
      declaration: true,
      sourceMap: true
    });
  });

  it("uses .js specifiers for relative imports and exports", () => {
    const violations = sourceFiles("src")
      .concat(sourceFiles("tests"))
      .flatMap((file) => {
        const content = readFileSync(join(repoRoot, file), "utf8");
        const matches = [
          ...content.matchAll(
            /\b(?:import|export)\s+(?:type\s+)?(?:[^"']*?\s+from\s+)?["'](\.{1,2}\/[^"']+)["']/g
          )
        ];
        return matches
          .map((match) => match[1])
          .filter(
            (specifier): specifier is string =>
              specifier !== undefined &&
              !specifier.endsWith(".js") &&
              !specifier.endsWith(".json")
          )
          .map((specifier) => `${relative(repoRoot, join(repoRoot, file))}: ${specifier}`);
      });

    expect(violations).toEqual([]);
  });

  it("does not use CommonJS-only runtime patterns", () => {
    const violations = sourceFiles("src").flatMap((file) => {
      const content = readFileSync(join(repoRoot, file), "utf8");
      const patterns = [
        /\brequire\s*\(/,
        /\brequire\.main\b/,
        /\bmodule\.exports\b/,
        /\bexports\./
      ];
      return patterns
        .filter((pattern) => pattern.test(content))
        .map((pattern) => `${relative(repoRoot, join(repoRoot, file))}: ${pattern.source}`);
    });

    expect(violations).toEqual([]);
  });
});
