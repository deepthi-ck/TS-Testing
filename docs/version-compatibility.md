# Version compatibility

Source: `Testable_Language_Version_Matrix_Verbatim_Fixed.xlsx` → **Tool Matrix by Language** → TypeScript **Supported Version** cells (verbatim).

The matrix lists exactly these nine TypeScript / Node.js identifiers. They match the requested list without renaming.

TypeScript in this repository is compiled with `target: ES2018` and `module: commonjs` so the emitted JavaScript can run on Node.js 12+. Newer TypeScript language features (`?.`, `??`, types, generics) exist in `.ts` source and are downleveled by `tsc`.

| Testable Version | Node.js Version | TypeScript Compatibility | Source/Project | Features |
|---|---|---|---|---|
| Node.js 12 | 12 | `tsconfig` target ES2018; Lizard / sonarjs / OSV / Grype / Dependabot / OTel / fast-check matrix rows | `src/compat/node12.ts` + Node-12-safe emit | classes, generics, async/await (downleveled) |
| Node.js 14 | 14 | biome + sonarjs + Lizard rows; optional chaining in TS source | `src/compat/node14.ts` | `?.` / `??` |
| Node.js 16 | 16 | biome + Lizard rows | `src/compat/node16.ts` | timeout Promise helper |
| Node.js 18 | 18 | jscpd, eslint-plugin-security, CI | `src/compat/node18.ts`; CI matrix | `fetch` probe |
| Node.js 20 | 20 | vitest, biome, eslint+sonarjs, Lizard, `.nvmrc` | `src/compat/node20.ts`, `.nvmrc` | primary local/CI runtime |
| Node.js 21 | 21 | jscpd, eslint-plugin-security, stryker, fast-check | `src/compat/node21.ts` | odd-line matrix evidence |
| Node.js 22 | 22 | vitest, biome, ncu, CI | `src/compat/node22.ts`; CI matrix | current |
| Node.js 24 | 24 | vitest, biome, eslint+sonarjs | `src/compat/node24.ts` | current |
| Node.js 26 | 26 | jscpd, biome, dependency-cruiser, stryker, vitest | `src/compat/node26.ts` | current |

## Runtime this repository targets

| Constraint | Value |
|---|---|
| TypeScript | 5.6 (`typescript` devDependency) |
| Emit | ES2018 CommonJS (`tsconfig.build.json`) |
| `.nvmrc` | `20` |
| `package.json` engines | `node >=12` (emit); tests run on Node 18+ |
| CI | Node 18, 20, 22 |
| Vitest 2 | Node 18+ (not claimed as a Node 12 test runner) |

Primary `src/` (except `src/compat/`) is compiled with ES2018 so older Lizard/Node parsers can still analyse emitted JS while Testable TypeScript tools analyse `.ts` source.
