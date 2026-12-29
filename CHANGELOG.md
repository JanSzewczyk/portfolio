<!-- markdownlint-disable --><!-- textlint-disable -->
# 📓 Changelog
All notable changes to this project will be documented in this file. See
[Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [1.18.3](https://github.com/JanSzewczyk/portfolio/compare/v1.18.2...v1.18.3) (2026-12-29)

### Bug Fixes

* **contact:** log only the error code of a failed send ([c7192f7](https://github.com/JanSzewczyk/portfolio/commit/c7192f706f66fd8e12cbb72100b7c9a5f68594ca))

### Miscellaneous Chores

* **deps:** clean up package.json ([4f1becf](https://github.com/JanSzewczyk/portfolio/commit/4f1becf01cc0aa1788847a9060543c5eb55f2610))
* **deps:** resolve security audit findings ([a9f62e5](https://github.com/JanSzewczyk/portfolio/commit/a9f62e53e587a8e425e0c57bb4daedb87e9a80d5))
* remove the project rule files ([d5ecf73](https://github.com/JanSzewczyk/portfolio/commit/d5ecf73161bd2f3396a51c6ceab4b7fc7aee78fb))
* **sdd:** add the e2e command to the constitution ([d8a2751](https://github.com/JanSzewczyk/portfolio/commit/d8a2751d55a60113bbc006859691e52063965c75))
* **sdd:** build before the e2e command ([367657d](https://github.com/JanSzewczyk/portfolio/commit/367657d1f291f5c8c08986944d8775d5015bbee4))
* **sdd:** format capabilities.yml with biome ([2d8c84a](https://github.com/JanSzewczyk/portfolio/commit/2d8c84ae97d88704c90cfe13df578ae02fc57c86))
* **sdd:** update setup to sdd 2.13.1 ([2929c2a](https://github.com/JanSzewczyk/portfolio/commit/2929c2a8576af6d86effb62fce470c1fc5fda99a))
* **sdd:** upgrade setup to sdd 2.10.0 ([4cbfee5](https://github.com/JanSzewczyk/portfolio/commit/4cbfee5f4fdc502c2c0d33adedc37ec5be900838))

### Code Refactoring

* **logging:** replace LogLayer and Pino with LogTape ([374b5db](https://github.com/JanSzewczyk/portfolio/commit/374b5db5d53baf248bfc3e6bd505d40f02391fb3))

### Build System

* **deps-dev:** replace the TypeScript 6 alias with typescript 7.1.2 ([2c1e690](https://github.com/JanSzewczyk/portfolio/commit/2c1e690f082342877cce2fed70465ef08dc96bb1))
* **deps-dev:** update biome to 2.6.12, knip to 6.58.0 and semantic-release to 26.0.3 ([ad3156d](https://github.com/JanSzewczyk/portfolio/commit/ad3156d423fa5ca83e763c61a09eca998a859ea1))
* **deps-dev:** update playwright to 1.66.1 ([892b3b9](https://github.com/JanSzewczyk/portfolio/commit/892b3b95861684d9dc404785d2cb6cf136cf2ae6))
* **deps-dev:** update storybook to 11.1.0 and @chromatic-com/storybook to 5.6.2 ([89efde1](https://github.com/JanSzewczyk/portfolio/commit/89efde153d66e988edb0d7206a4f67c61c6b74a9))
* **deps:** migrate contact e-mail to the unified react-email package ([#208](https://github.com/JanSzewczyk/portfolio/issues/208)) ([ca1cef8](https://github.com/JanSzewczyk/portfolio/commit/ca1cef8eb70ef3354cdfca297d7b947aafc20bf9))
* **deps:** update @hookform/resolvers to 7.1.0 and knip to 6.59.0 ([1978332](https://github.com/JanSzewczyk/portfolio/commit/1978332a22659aef660addbdab79b3efccdb71a3))
* **deps:** update @szum-tech/design-system to 5.27.0 ([71943c8](https://github.com/JanSzewczyk/portfolio/commit/71943c84f6066e066eff682eb3df4184cd3cfe0a))
* **deps:** update @szum-tech/design-system to 5.28.0 ([69526d0](https://github.com/JanSzewczyk/portfolio/commit/69526d06853c63a9febd4fab1668d23d2f815582))
* **deps:** update @typescript/native to 7.1.2 and @types/react to 19.3.4 ([b60b1cf](https://github.com/JanSzewczyk/portfolio/commit/b60b1cf5b34f5472b8b79c7f2a9b58ca8105868e))
* **deps:** update next to 16.5.3 ([8d45461](https://github.com/JanSzewczyk/portfolio/commit/8d45461e4cc7de3db1b995f1a3567f94eff2e6df))
* **deps:** update react-hook-form to 7.94.0, @hookform/resolvers to 7.0.34 and resend to 6.51.2 ([4d0e219](https://github.com/JanSzewczyk/portfolio/commit/4d0e219f2ec3ad35515891fa9629d9cd7d889929))
* **deps:** update sanity and @sanity/vision to 7.1.0, next-sanity to 13.6.1, @sanity/ui to 4.4.17 and sanity-plugin-markdown to 10.0.3 ([6d51edb](https://github.com/JanSzewczyk/portfolio/commit/6d51edbf3ad27aafea7a53491b992385440cbdfe))
* **deps:** update storybook and [@storybook](https://github.com/storybook) addons to 11.1.2 ([d88b73d](https://github.com/JanSzewczyk/portfolio/commit/d88b73d2cbfb3b5ca8986b9847196c426149f842))
* **storybook:** add the storybook.lock written by Storybook 11.1.0 ([8157a46](https://github.com/JanSzewczyk/portfolio/commit/8157a4638cf461845da278788bd6a08ba9868193))

## [1.18.2](https://github.com/JanSzewczyk/portfolio/compare/v1.18.1...v1.18.2) (2026-12-27)

### Bug Fixes

* **projects:** keep the dialog description at body size ([348f34a](https://github.com/JanSzewczyk/portfolio/commit/348f34ac52ca8d501aff253fa6351fbee432c631))

### Documentation

* **storybook:** render docs canvas on the app background ([a8ca393](https://github.com/JanSzewczyk/portfolio/commit/a8ca3937cde944225ff15142f45fba28fa8830ab)), references [#f5f5f5](https://github.com/JanSzewczyk/portfolio/issues/f5f5f5)

### Build System

* **deps:** upgrade design system to 5.26.4 ([506e45b](https://github.com/JanSzewczyk/portfolio/commit/506e45b443d5a8a42ed7cd52286bbd637af8d8d2))
* set up design system agent tooling ([1b13ea8](https://github.com/JanSzewczyk/portfolio/commit/1b13ea8036fa72eaff3e87cefd8255b86a4b6ee1))

## [1.18.1](https://github.com/JanSzewczyk/portfolio/compare/v1.18.0...v1.18.1) (2026-12-13)

### Bug Fixes

* **sanity:** make rewriting a project draft safe ([676bcad](https://github.com/JanSzewczyk/portfolio/commit/676bcadc4b3c9fc13828b9c1f906aedf742105da))

### Documentation

* **sanity:** add writing rules to the project draft skill ([e8a1b2d](https://github.com/JanSzewczyk/portfolio/commit/e8a1b2da431e5806be4c941a4379d7e25cef6948))
* **sanity:** close the audit findings in the project draft skill ([83350b9](https://github.com/JanSzewczyk/portfolio/commit/83350b9a5e63b6b367cf341ed158f4ee3cbb26ee))

## [1.18.0](https://github.com/JanSzewczyk/portfolio/compare/v1.17.0...v1.18.0) (2026-12-13)

### Features

* **ui:** add Obsidian and uv icons to the icon registry ([31b0d28](https://github.com/JanSzewczyk/portfolio/commit/31b0d28be78fe3498029d9e6de07d72673bdf83c))

## [1.17.0](https://github.com/JanSzewczyk/portfolio/compare/v1.16.2...v1.17.0) (2026-12-13)

### Features

* **sanity:** add skill that drafts a project from a repository ([f1dbc94](https://github.com/JanSzewczyk/portfolio/commit/f1dbc948b079a56a7be3df697006223d8734d8cf))

### Bug Fixes

* **sanity:** validate the written documents in the project draft skill ([fb22d73](https://github.com/JanSzewczyk/portfolio/commit/fb22d739cb3c71c61cb0c35f184807242c3df56d))

### Documentation

* limit the sdd review rule to SDD features ([1d75e36](https://github.com/JanSzewczyk/portfolio/commit/1d75e366d55b7198fabe91aa9b6f9e878b97fcc7))

### Code Refactoring

* **sanity:** move project draft scripts into the skill ([10763ba](https://github.com/JanSzewczyk/portfolio/commit/10763ba1a60d0b100a6429fb783ea99117555061))

## [1.16.2](https://github.com/JanSzewczyk/portfolio/compare/v1.16.1...v1.16.2) (2026-12-13)

### Bug Fixes

* **ui:** keep social link button attributes in server rendering ([105bf50](https://github.com/JanSzewczyk/portfolio/commit/105bf5003a7f5c5f91cd6940bf33730c5f09fdbd))

## [1.16.1](https://github.com/JanSzewczyk/portfolio/compare/v1.16.0...v1.16.1) (2026-12-13)

### Bug Fixes

* **deps:** patch dependencies flagged by Dependabot ([0ce8571](https://github.com/JanSzewczyk/portfolio/commit/0ce85718f81efe56f7279d1d5b0396067628eeb6))

### Reverts

* Revert "ci(vercel): use the default install command again" ([6cd9131](https://github.com/JanSzewczyk/portfolio/commit/6cd9131c2d07a8073380f41d48fc20d46c2383da))

### Documentation

* update stack versions to match package.json ([5643737](https://github.com/JanSzewczyk/portfolio/commit/5643737859dfeb0e06d48f19ebcf415e3907fc86))

### Miscellaneous Chores

* **deps:** remove npm stub and clean up package.json ([861adcb](https://github.com/JanSzewczyk/portfolio/commit/861adcbfa2552364152bfd9b0831af14a66c5435))
* **deps:** update biome, knip and node types ([2f67ec3](https://github.com/JanSzewczyk/portfolio/commit/2f67ec3c95ee977be3b9d299fbecc762c99f781f))
* **deps:** update next, lucide-react, resend and react-hook-form ([60925ed](https://github.com/JanSzewczyk/portfolio/commit/60925edd1e22b71897232c3d0b3e8363bd89ecc9))
* **deps:** update sanity to v7 ([7600bd4](https://github.com/JanSzewczyk/portfolio/commit/7600bd45be13da8ca0b30d82815bba402c73e2dc))
* **deps:** update semantic-release and release config to v3 ([4e5186e](https://github.com/JanSzewczyk/portfolio/commit/4e5186ed1ecd71cabedebc8bf60ab36ac816173c))
* **deps:** update storybook ([b248e51](https://github.com/JanSzewczyk/portfolio/commit/b248e5192f14c883b9a6df99e17ada7cd9604c4c))
* **deps:** update vitest and playwright ([bad4874](https://github.com/JanSzewczyk/portfolio/commit/bad4874b147ab6afaa4512d5ba90b18b936ee389))
* **sanity:** regenerate types for Sanity 7 ([61aac14](https://github.com/JanSzewczyk/portfolio/commit/61aac1492faf4b1466cf8c5a8cb76a5bda8f2694))

### Tests

* **storybook:** provide placeholder Sanity env for story tests ([399203f](https://github.com/JanSzewczyk/portfolio/commit/399203f47fa30b46ddc10f96588fe49809c7c03c))

### Continuous Integration

* **vercel:** drop vercel.json ([c49234a](https://github.com/JanSzewczyk/portfolio/commit/c49234a6c707d30f4fd55914195daa54ae21bd16))
* **vercel:** install dependencies with npm ci ([8659032](https://github.com/JanSzewczyk/portfolio/commit/86590327efc48d8576652eb74403cc192a543659))
* **vercel:** use the default install command again ([fc646df](https://github.com/JanSzewczyk/portfolio/commit/fc646df7400cc076f06a0884e2fe3920dce700f8))

## [1.16.0](https://github.com/JanSzewczyk/portfolio/compare/v1.15.2...v1.16.0) (2026-12-12)

### Features

* **contact:** rate-limit contact form submissions per client ([2adbcab](https://github.com/JanSzewczyk/portfolio/commit/2adbcab87628c43760cc14811743ad0490596d57))

## [1.15.2](https://github.com/JanSzewczyk/portfolio/compare/v1.15.1...v1.15.2) (2026-12-12)

### Bug Fixes

* **studio:** use API version as Vision default fallback ([c53cfc3](https://github.com/JanSzewczyk/portfolio/commit/c53cfc3bc3bcfcb4d7e8225905283ece567474f4))

### Documentation

* list the environment variables the app validates ([5041aff](https://github.com/JanSzewczyk/portfolio/commit/5041affdcff9de70eba2ea63c9103c0ef76dc916))

## [1.15.1](https://github.com/JanSzewczyk/portfolio/compare/v1.15.0...v1.15.1) (2026-12-05)

### Bug Fixes

* **deps:** override tar used by skills to 8.x ([5c4a318](https://github.com/JanSzewczyk/portfolio/commit/5c4a318eea1bccbd5e1dfa6271917aef46a23ea2))
* **deps:** restore runtime packages to dependencies ([4b53975](https://github.com/JanSzewczyk/portfolio/commit/4b5397587393de833d6688dc885e52fc59f164e6))

### Documentation

* **claude-md:** refresh stack versions ([0435213](https://github.com/JanSzewczyk/portfolio/commit/0435213470aed985ddbae2a8b3f5283cfeea0e54))

### Miscellaneous Chores

* **deps:** bump zod to 4.6.7 ([db1b4df](https://github.com/JanSzewczyk/portfolio/commit/db1b4df29082a14577b4d022156d2e56dfe76bd9))
* **deps:** override typeid-js uuid dependency to fix audit finding ([02c38f4](https://github.com/JanSzewczyk/portfolio/commit/02c38f4d05dd7df31cee6f64afcfca1849e63482))
* **deps:** remove unused typeid-js override ([e919de5](https://github.com/JanSzewczyk/portfolio/commit/e919de51d5b59089d79b444549c0a0e5f3407156))
* **deps:** resolve security audit findings ([57d5e75](https://github.com/JanSzewczyk/portfolio/commit/57d5e7568775ca3c8e0016c9c651b807408239d2))
* **deps:** resolve security audit findings ([1933b61](https://github.com/JanSzewczyk/portfolio/commit/1933b610d34eecac60f0e573687c0e72d6dd75c1))
* **deps:** update @hookform/resolvers to 7.0.1 ([f80e191](https://github.com/JanSzewczyk/portfolio/commit/f80e191dea4e08021e5b8012e2ae2c7aab1f5d64))
* **deps:** update biome, knip and @types/node ([a3b0716](https://github.com/JanSzewczyk/portfolio/commit/a3b0716b6c2efafc71811915bcb857a63753b4ca))
* **deps:** update lucide-react and resend ([3878530](https://github.com/JanSzewczyk/portfolio/commit/3878530f02fec58d83894ef54fa521ce682b9103))
* **deps:** update next to 16.4.3 ([09cbe17](https://github.com/JanSzewczyk/portfolio/commit/09cbe1790329e2d4fe819744baac146cd32ae025))
* **deps:** update playwright to 1.64.1 ([dc7dd18](https://github.com/JanSzewczyk/portfolio/commit/dc7dd1879edb0603f55e13f41890344d319e6c07))
* **deps:** update react and react-dom to 19.3.1 ([c157a99](https://github.com/JanSzewczyk/portfolio/commit/c157a99ae4a57b9cc62ec8c0e72b03ac5a45c90c))
* **deps:** update react-hook-form and @hookform/resolvers ([d66ee60](https://github.com/JanSzewczyk/portfolio/commit/d66ee604b51f560280ea009c2e25a8da47e36e73))
* **deps:** update sanity, next-sanity and sanity plugins ([06682d8](https://github.com/JanSzewczyk/portfolio/commit/06682d8749d069dd665b4bc295e13869c328d5ee))
* **deps:** update storybook dependencies to 10.6.2 ([f3daa05](https://github.com/JanSzewczyk/portfolio/commit/f3daa05129b9cbce6073ddda3d7347c748d6c799))
* **deps:** update storybook dependencies to 10.6.5 ([798d6c9](https://github.com/JanSzewczyk/portfolio/commit/798d6c974865138e05c69166a50ee5409ce365e2))
* **deps:** update vitest and coverage to 5.0.4 ([c8eb726](https://github.com/JanSzewczyk/portfolio/commit/c8eb726358124fa1df774a943f66f9ac94f0cebc))
* **deps:** update vitest and coverage to 5.0.5 ([26d9c05](https://github.com/JanSzewczyk/portfolio/commit/26d9c05219607d20f73914fea26b81e613464c8d))

### Build System

* **deps:** update @testing-library/jest-dom to 8 ([fdb4d10](https://github.com/JanSzewczyk/portfolio/commit/fdb4d105cbf207098247a68fe709e37fa431bb56))
* **deps:** update biome, knip and serve ([8387e9d](https://github.com/JanSzewczyk/portfolio/commit/8387e9de7fe1b3334b52512ae42aa756864b44ba))
* **deps:** update next to 16.5.0 ([94f4d1d](https://github.com/JanSzewczyk/portfolio/commit/94f4d1dcf27de3f1cda5e7ee88b63773a0b72930))
* **deps:** update playwright to 1.65.2 ([824bfae](https://github.com/JanSzewczyk/portfolio/commit/824bfae4716a1e5896f82fd59dd7a16440cecdf1))
* **deps:** update react-hook-form and resolvers ([8d00e9f](https://github.com/JanSzewczyk/portfolio/commit/8d00e9ff4485b866cf291ce4b9deeb2baf6d9d47))
* **deps:** update runtime libraries ([62a3a6e](https://github.com/JanSzewczyk/portfolio/commit/62a3a6ebb427270d803495c29bf63856f100d4b7))
* **deps:** update sanity packages to 6.27.0 ([6a8223f](https://github.com/JanSzewczyk/portfolio/commit/6a8223fe585d95336b0ef2f5f50cce87eff0a799))
* **deps:** update sanity-plugin-markdown to 10 ([dc01db8](https://github.com/JanSzewczyk/portfolio/commit/dc01db81d61517fc61f616495c6986fb529bf47a))
* **deps:** update semantic-release to 26 ([ca5bfe8](https://github.com/JanSzewczyk/portfolio/commit/ca5bfe8684781dccc484b08696a66042c07839d4))
* **deps:** update storybook and biome and require node 26 ([49361f8](https://github.com/JanSzewczyk/portfolio/commit/49361f8fb4629ee85a224d9e85848dcc342b8e5e))
* **deps:** update tailwind to 4.3.5 ([691dae9](https://github.com/JanSzewczyk/portfolio/commit/691dae9ec960863235b8d04bac1642878f564de7))
* **deps:** update type definitions for node and react ([96f8770](https://github.com/JanSzewczyk/portfolio/commit/96f8770b4121910b9faf1334cef7c347aa6566b3))
* **deps:** upgrade to storybook 11 with server-side docgen ([ebcfa94](https://github.com/JanSzewczyk/portfolio/commit/ebcfa9417b04bf32e7bc03e0aeb52391467b90ec))

### Continuous Integration

* update node to v26 and harden pr-check workflow ([1f433ce](https://github.com/JanSzewczyk/portfolio/commit/1f433ce847a06f3045ea2c687ff45056fbe60eab))

## [1.15.0](https://github.com/JanSzewczyk/portfolio/compare/v1.14.3...v1.15.0) (2026-10-12)

### Features

* **tooling:** add Knip dead code detection ([8508e48](https://github.com/JanSzewczyk/portfolio/commit/8508e48b9714b6c8ba462d2f88a4394fcdf8897e))

### Bug Fixes

* **ui:** apply design-system tokens to error boundaries and fix React import style ([a7ac420](https://github.com/JanSzewczyk/portfolio/commit/a7ac4204d40b492389a68cbdefe276e0fecd395d))
* **ui:** use a type guard instead of an unsafe cast for currentTheme ([737d028](https://github.com/JanSzewczyk/portfolio/commit/737d0289c764840b85278ac026f3d3802ca04e1f))

### Reverts

* Revert "chore: drop explicit lucide-react, sonner and @sanity/ui dependencies" ([1364f9c](https://github.com/JanSzewczyk/portfolio/commit/1364f9ccf8437c89e885bfd916392a45a2d9d07a))

### Miscellaneous Chores

* **cleanup:** remove unused exports and types from portfolio page builder ([afed8ea](https://github.com/JanSzewczyk/portfolio/commit/afed8eacfaebcbbfff2b6a9904684f659c4e6af5))
* **deps:** bump biome, semantic-release, react-hook-form, styled-components ([4356a80](https://github.com/JanSzewczyk/portfolio/commit/4356a80759f92754d3e8d0eb294b46914b5a1146))
* **deps:** bump the github-dependencies group across 1 directory with 3 updates ([50bebf4](https://github.com/JanSzewczyk/portfolio/commit/50bebf40af00c9dc73a044dcf15fd8b228421a5b))
* **deps:** catch up shared dependencies with the nextjs-szumplate template ([f5f3857](https://github.com/JanSzewczyk/portfolio/commit/f5f38575dedc6701a6295fb32c10a8d0473e0f11))
* **deps:** update @types/node and undici-types to latest versions ([a6c0c9d](https://github.com/JanSzewczyk/portfolio/commit/a6c0c9d0b76267e299914250cc2fa220b6233925))
* **deps:** update @types/node to 26.1.1 ([ce277e7](https://github.com/JanSzewczyk/portfolio/commit/ce277e757d2bdbc220aafc126c3fd7a6629e5dfa))
* **deps:** update sanity and related packages ([d2cb278](https://github.com/JanSzewczyk/portfolio/commit/d2cb2784434d41532787a2994e76bfb499e89cf9))
* **deps:** update storybook dependencies to 10.5.2 ([1dffa88](https://github.com/JanSzewczyk/portfolio/commit/1dffa889eb65052e9585a986fa5e692d941d4ea2))
* **deps:** update tailwindcss and @tailwindcss/postcss to 4.3.3 ([8f2109f](https://github.com/JanSzewczyk/portfolio/commit/8f2109ffd2165c9304d979488ddc1a0020b5fb94))
* **docs:** update documentation for code style and feature architecture ([1048304](https://github.com/JanSzewczyk/portfolio/commit/10483044d92a5c2d3d6506603622932d6966abe9))
* drop explicit lucide-react, sonner and @sanity/ui dependencies ([234bc11](https://github.com/JanSzewczyk/portfolio/commit/234bc1165a64d5af1b26ab7b183ee8283bf7a36f))
* drop unused sonner dependency ([6fd69a4](https://github.com/JanSzewczyk/portfolio/commit/6fd69a40461627c042bb02290ca0c7518950412e))
* **knip:** remove ignoreExportsUsedInFile, de-export file-local helpers ([b183095](https://github.com/JanSzewczyk/portfolio/commit/b183095a4fe5b3fb92d04ef900a03fec2c4ea665))
* **knip:** remove unused exported types, use design-system toast ([cfcd3f8](https://github.com/JanSzewczyk/portfolio/commit/cfcd3f8e1b9171aa7de8724bcdd7faa0deaa4489))
* record template-sync anchor in .template-sync.json ([8874c9b](https://github.com/JanSzewczyk/portfolio/commit/8874c9bea06dd6a333be98ff85443b864a764a51))
* remove template-sync marker and knip rules override ([e4a19bc](https://github.com/JanSzewczyk/portfolio/commit/e4a19bc65158332d9e4ef14483a4af8006c2ea74))
* sync package-lock.json version to 1.14.3 ([b1dd17d](https://github.com/JanSzewczyk/portfolio/commit/b1dd17df794c8691460b8b1abf7b9adc219aa7ba))
* sync project with latest nextjs-szumplate template ([#172](https://github.com/JanSzewczyk/portfolio/issues/172)) ([e5235ec](https://github.com/JanSzewczyk/portfolio/commit/e5235ecb22e7537c7a04654fb9231d1e38913636))

## [1.14.3](https://github.com/JanSzewczyk/portfolio/compare/v1.14.2...v1.14.3) (2026-07-12)

### Bug Fixes

* **deps:** override smol-toml to 1.7.0 to resolve DoS vulnerability ([2e987b8](https://github.com/JanSzewczyk/portfolio/commit/2e987b88ecd951096e9d6b3b73e50787cbfb7cf1))

### Miscellaneous Chores

* **deps:** update @sanity/icons to 5.0.0 and migrate icon imports ([5963069](https://github.com/JanSzewczyk/portfolio/commit/596306972bd64227b7d8921d55c1635cc95fc53a))
* **deps:** update biome, semantic-release, styled-components and @types/node (patch) ([d1bd008](https://github.com/JanSzewczyk/portfolio/commit/d1bd008d0592589936ee9490277ccc0e22bee825))
* **deps:** update next to 16.2.10 ([0f8957c](https://github.com/JanSzewczyk/portfolio/commit/0f8957c5e33e72e826a255b925742a5d0bc1b58e))
* **deps:** update playwright to 1.61.1 ([dd240d4](https://github.com/JanSzewczyk/portfolio/commit/dd240d488f0476101a048d6334a251efdb7cbb27))
* **deps:** update react-hook-form to 7.81.0 and resend to 6.17.2 ([e824584](https://github.com/JanSzewczyk/portfolio/commit/e82458453bbe53b64817907b73cb16a9994f3a36))
* **deps:** update react-icons to 5.7.0 and replace removed OpenAI icon ([11002ff](https://github.com/JanSzewczyk/portfolio/commit/11002ff634d189d4768739a688f642aa7457ddaf))
* **deps:** update sanity and @sanity/vision to 6.4.0 ([ce200d6](https://github.com/JanSzewczyk/portfolio/commit/ce200d62bd7aa3ed52fb453d0f040092b8e6f779))
* **deps:** update sanity-plugin-markdown to 9.0.2 ([95eeda3](https://github.com/JanSzewczyk/portfolio/commit/95eeda3b96fa3d0ef81a17bbb896c6259efef785))
* **deps:** update storybook to 10.5 and vitest to 4.1.10 ([e4eb1f4](https://github.com/JanSzewczyk/portfolio/commit/e4eb1f453d302c7e6f388157b2a58c6fc69511f9))
* **deps:** update tailwindcss to 4.3.2 ([c08b99f](https://github.com/JanSzewczyk/portfolio/commit/c08b99fefde52a8c9c355bf82c4550a5148a0377))
* **docs:** update constitution.md to clarify logging practices for client components ([f2d81c8](https://github.com/JanSzewczyk/portfolio/commit/f2d81c8a9ca2ae5b527733f5794ebc2c9c66165f))

### Build System

* **deps:** sync deps ([6030def](https://github.com/JanSzewczyk/portfolio/commit/6030def27e5a4cd8564ed94d542fa953d3223594))

## [1.14.2](https://github.com/JanSzewczyk/portfolio/compare/v1.14.1...v1.14.2) (2026-06-21)

### Bug Fixes

* **config:** update routes type import path for development environment ([e025891](https://github.com/JanSzewczyk/portfolio/commit/e02589135a1b66358ae5b1828d95927e2be3701c))

## [1.14.1](https://github.com/JanSzewczyk/portfolio/compare/v1.14.0...v1.14.1) (2026-06-21)

### Bug Fixes

* **error-handling:** replace logger with console.error for client-side error logging ([4ace802](https://github.com/JanSzewczyk/portfolio/commit/4ace80241a6fed46fc7de5c223e84151e4475aa0))

### Build System

* **deps:** sync deps ([8d3a19c](https://github.com/JanSzewczyk/portfolio/commit/8d3a19ca3cd418936b36aef218164d07cefb6889))

## [1.14.0](https://github.com/JanSzewczyk/portfolio/compare/v1.13.9...v1.14.0) (2026-06-21)

### Features

* add maskable purpose to web app manifest icons ([c295fef](https://github.com/JanSzewczyk/portfolio/commit/c295fefa268d1b8aec139f191160929fc73f1bfa))
* add project capabilities and constitution documentation ([4c4326b](https://github.com/JanSzewczyk/portfolio/commit/4c4326baf9988fdd92344d2b77c786c04401e527))
* enhance project schema with highlights and images fields, migrate existing thumbnails ([1548020](https://github.com/JanSzewczyk/portfolio/commit/15480209065b5424942a404f199c0e007185875a))
* **projects-extended-details-dialog:** enhance Markdown component with className prop and update project details dialog styling ([252d0f9](https://github.com/JanSzewczyk/portfolio/commit/252d0f9d36be6258d98ad483b4d5c9fe7a00293f))
* **projects-extended-details-dialog:** implement extended project details dialog ([f26b5a2](https://github.com/JanSzewczyk/portfolio/commit/f26b5a2e68821270b21c11733a4dd46beeace416))
* **projects-extended-details-dialog:** synchronize current state with Embla callbacks for improved performance ([e807260](https://github.com/JanSzewczyk/portfolio/commit/e8072607c2fe0d3932a0c40ac9b18cbfd86cffaa))
* **projects-extended-details-dialog:** update project card interaction and enhance code style guidelines ([09b9029](https://github.com/JanSzewczyk/portfolio/commit/09b9029c4c3dcf58f9840a04b0073f70b3751807))
* **projects-extended-details-dialog:** update project details dialog layout and integrate Separator component ([0aaac47](https://github.com/JanSzewczyk/portfolio/commit/0aaac473c054d3f18d8d53751c8d0bd9111b3a6d))
* remove maskable purpose from web app manifest icons ([6a7fd56](https://github.com/JanSzewczyk/portfolio/commit/6a7fd56bcd3ee36e239106b897b51700d03d821a))
* update biome schema version to 2.5.0 and modify recommended settings ([a229a31](https://github.com/JanSzewczyk/portfolio/commit/a229a31a71c52fb81c1751880ee85fec68322582))

### Documentation

* implement extended project details dialog with enriched presentation ([f9474b8](https://github.com/JanSzewczyk/portfolio/commit/f9474b8ac829a0590b784d405d3ab33554417712))
* update constitution with tech stack details and architectural guidelines ([7d6ebb8](https://github.com/JanSzewczyk/portfolio/commit/7d6ebb84c7011f656019793997717c5e9cf79166))

## [1.13.9](https://github.com/JanSzewczyk/portfolio/compare/v1.13.8...v1.13.9) (2026-06-19)

### Bug Fixes

* enhance SEO defaults and add favicon icons to manifest ([dce99fd](https://github.com/JanSzewczyk/portfolio/commit/dce99fd52f8efa533f76eed5b7920dad8751a5a8))

## [1.13.8](https://github.com/JanSzewczyk/portfolio/compare/v1.13.7...v1.13.8) (2026-06-18)

### Bug Fixes

* exclude @sanity/visual-editing from optimized dependencies and update route types import ([bdcb11c](https://github.com/JanSzewczyk/portfolio/commit/bdcb11cb7588e83b43e62a7fb4a1919912c6e0db))

### Miscellaneous Chores

* **deps:** bump the project-dependencies group across 1 directory with 24 updates ([42541e1](https://github.com/JanSzewczyk/portfolio/commit/42541e19bf629c10a88f26b78de36062a5fbb98a))

## [1.13.7](https://github.com/JanSzewczyk/portfolio/compare/v1.13.6...v1.13.7) (2026-06-18)

### Bug Fixes

* add Google Search Console site verification to environment and layout ([2b70f8d](https://github.com/JanSzewczyk/portfolio/commit/2b70f8d1386c2504e81f7b41abe2e4b4d92d2848))
* add Speed Insights integration and update package version ([d548cec](https://github.com/JanSzewczyk/portfolio/commit/d548cec1c54659570ad34f48be03701495567fb7))
* update Open Graph image source and add web app manifest ([3e9ed90](https://github.com/JanSzewczyk/portfolio/commit/3e9ed90703bcb150ef2fe31974d9150c4241dee9))
* update route type imports and enhance manifest structure ([a81c0e2](https://github.com/JanSzewczyk/portfolio/commit/a81c0e213b64992efb2614805feb8ce43cb69f1e))

## [1.13.6](https://github.com/JanSzewczyk/portfolio/compare/v1.13.5...v1.13.6) (2026-06-11)

### Bug Fixes

* remove unused preconnect and dns-prefetch links from layout ([9f3d1f8](https://github.com/JanSzewczyk/portfolio/commit/9f3d1f8d5bac835feea96397e821a4e7119556b0))

## [1.13.5](https://github.com/JanSzewczyk/portfolio/compare/v1.13.4...v1.13.5) (2026-06-11)

### Bug Fixes

* enhance accessibility for hero section and improve SEO data handling ([db11401](https://github.com/JanSzewczyk/portfolio/commit/db11401157ff90c132123c695041d053a85884c0))

## [1.13.4](https://github.com/JanSzewczyk/portfolio/compare/v1.13.3...v1.13.4) (2026-06-11)

### Bug Fixes

* remove unused SEO index notification and clean up route revalidation logic ([583b131](https://github.com/JanSzewczyk/portfolio/commit/583b131b6f3f422d99ca89c91fa13bb121068cda))

## [1.13.3](https://github.com/JanSzewczyk/portfolio/compare/v1.13.2...v1.13.3) (2026-06-11)

### Bug Fixes

* add production URL environment variable and enhance sitemap last-modified logic ([8b8176f](https://github.com/JanSzewczyk/portfolio/commit/8b8176fd811d6b0929d89e2674f9d6c7e3876147))

## [1.13.2](https://github.com/JanSzewczyk/portfolio/compare/v1.13.1...v1.13.2) (2026-06-11)

### Bug Fixes

* update contact form field labels and improve email sending logic ([dc28392](https://github.com/JanSzewczyk/portfolio/commit/dc28392adc155e2eb23e2a3fb57564b771e1c475))

## [1.13.1](https://github.com/JanSzewczyk/portfolio/compare/v1.13.0...v1.13.1) (2026-06-11)

### Bug Fixes

* enhance accessibility for icons and update .gitignore ([33fed0c](https://github.com/JanSzewczyk/portfolio/commit/33fed0ce9e4dc48d9ce3a0e953f320ccc71cb8ee))

## [1.13.0](https://github.com/JanSzewczyk/portfolio/compare/v1.12.1...v1.13.0) (2026-06-10)

### Features

* add CVDropdown component with multiple download options and tests ([da412c0](https://github.com/JanSzewczyk/portfolio/commit/da412c01c551cac3613d7287c0bdde504f7d815a))
* add ReactIcon component with tests for known and unknown icon names ([65631e3](https://github.com/JanSzewczyk/portfolio/commit/65631e3e6c680de8dba79f0c911fcbb499140bff))
* add ReactIcon component with tests for known and unknown icon names ([b7473f2](https://github.com/JanSzewczyk/portfolio/commit/b7473f23c73e27f8b6c1b84308487a37a72bd038))
* enhance project card technology display with BadgeOverflow component ([8c8a5f5](https://github.com/JanSzewczyk/portfolio/commit/8c8a5f5b4ff42caf6771853bc9d9ef798f9034e9))
* implement top skills feature and update technology display in sections ([0f14870](https://github.com/JanSzewczyk/portfolio/commit/0f148709693337c9940cca54fc3f9720c743c2ec))
* update pr-check.yml to enhance permissions and simplify React Doctor step ([d82e6cb](https://github.com/JanSzewczyk/portfolio/commit/d82e6cbad2138ad9fceacab2e6fdd7a04fae9477))
* update pr-check.yml to simplify coverage reporting and adjust vitest.config.ts for GitHub Actions ([e91c359](https://github.com/JanSzewczyk/portfolio/commit/e91c3597523914c0f0446cc8ba73b97c7c7232a9))

### Bug Fixes

* add waitFor utility to about-section stories for improved async testing ([1942089](https://github.com/JanSzewczyk/portfolio/commit/194208950b449b12619394739315ce755b225a18))
* change default reporter in vitest.config.ts for consistency in reporting ([86e792b](https://github.com/JanSzewczyk/portfolio/commit/86e792bc04e4a2a1410a4c0950ea51e595154098))
* update pr-check.yml and vitest.config.ts for improved GitHub Actions support ([a6766d7](https://github.com/JanSzewczyk/portfolio/commit/a6766d76e3790e42a10dee69e0594ad8e4a1a6d0))
* update routes import path and add line clamping to project description ([91323d3](https://github.com/JanSzewczyk/portfolio/commit/91323d3673e00ac0c2c92b8b78a4b929b5dd9d76))

### Miscellaneous Chores

* **deps:** update @szum-tech/design-system to v3.21.6 ([ad7dbff](https://github.com/JanSzewczyk/portfolio/commit/ad7dbff1c224fb5ee449b1bee293cd9cb7dde902))
* **deps:** update @szum-tech/design-system to v3.21.7 ([6965302](https://github.com/JanSzewczyk/portfolio/commit/69653029a43f0678251572fc73ec3c3c06472a7c))
* **deps:** update next to v16.2.7 ([769e90a](https://github.com/JanSzewczyk/portfolio/commit/769e90a80613ddf58304960ab5b992093a5920b1))
* **deps:** update next-sanity and @szum-tech/design-system patch versions ([d3a343b](https://github.com/JanSzewczyk/portfolio/commit/d3a343ba72ba78730a01a4595c8f8c32c87f2e5b))
* **deps:** update react, react-dom and @types/react patch versions ([272cd8a](https://github.com/JanSzewczyk/portfolio/commit/272cd8a0194839312451b52d3c3276e765b70949))
* **deps:** update vitest and coverage to v4.1.8 ([42555fe](https://github.com/JanSzewczyk/portfolio/commit/42555fefcc7371f09ae1f504007aabadb19004b5))

### Code Refactoring

* remove console log for portfolio page data in HomePage component ([7305765](https://github.com/JanSzewczyk/portfolio/commit/7305765ef87d52aa19ea82064664593c344d2f31))
* update SanityLive component usage and improve draft mode handling ([5c97eba](https://github.com/JanSzewczyk/portfolio/commit/5c97ebafbb6805401a1712bcfd486ab550d76a92))

### Continuous Integration

* enable coverage reporting to PR in pr-check.yml ([a0d8fc8](https://github.com/JanSzewczyk/portfolio/commit/a0d8fc8baa868a006019808edfc09df0b806ffea))

## [1.12.1](https://github.com/JanSzewczyk/portfolio/compare/v1.12.0...v1.12.1) (2026-05-31)

### Bug Fixes

* update contact form to use useFormState for improved error handling ([522e552](https://github.com/JanSzewczyk/portfolio/commit/522e552ddae2da0de474fdb950ef9aefb8e9937e))

## [1.12.0](https://github.com/JanSzewczyk/portfolio/compare/v1.11.1...v1.12.0) (2026-05-31)

### Features

* add SiNodedotjs icon to the icon registry ([474efe7](https://github.com/JanSzewczyk/portfolio/commit/474efe7fa469bfb31a5480f3a8710db1e0f3b3f3))

### Miscellaneous Chores

* **deps:** bump @biomejs/biome to 2.4.16 ([064c416](https://github.com/JanSzewczyk/portfolio/commit/064c4163a154ce9b3ecf473bcc299f0b8949fa59))
* **deps:** update react-hook-form to 7.77.0 ([c304b8a](https://github.com/JanSzewczyk/portfolio/commit/c304b8a78b23d0be27bc5a70ec2a4d8c1600f4f6))
* **deps:** update sanity dependencies to 5.28.0 ([e6b8d52](https://github.com/JanSzewczyk/portfolio/commit/e6b8d52081e9d4dc4af790e804122fa972fb51d6))
* rename publish.yml to release.yml ([80461e1](https://github.com/JanSzewczyk/portfolio/commit/80461e1c1eb18d68e485bb46ed6223d09dac7ca8))
* simplify source path for design system in globals.css ([b36c222](https://github.com/JanSzewczyk/portfolio/commit/b36c222656af5dc588b9d0c35b9e4d77923d9830))
* update release.yml to add permissions for contents, issues, pull-requests, and id-token ([cb90df9](https://github.com/JanSzewczyk/portfolio/commit/cb90df9e1a6cbd8cd928314ca59878cae1d51e3f))

### Code Refactoring

* introduce animated stats and scroll button components; refactor about and skills sections for improved functionality ([7c03333](https://github.com/JanSzewczyk/portfolio/commit/7c03333b6364f801f635760fdc3ea86670b30c3d))
* reorder parameters and properties for improved consistency across components ([845bc50](https://github.com/JanSzewczyk/portfolio/commit/845bc501ba00622ad12379caf5ec5cc3f0f4454b))
* update publish workflow name and environment variable; streamline job permissions and steps ([956daf6](https://github.com/JanSzewczyk/portfolio/commit/956daf6922b759c04d4741f8733872220249d3b7))
* update type annotations for improved consistency and clarity ([dbbd437](https://github.com/JanSzewczyk/portfolio/commit/dbbd4373a1b2853ab77d932cfa418fba04c65a0e))

## [1.11.1](https://github.com/JanSzewczyk/portfolio/compare/v1.11.0...v1.11.1) (2026-05-28)

### Bug Fixes

* add "use client" directive to contact section for proper rendering ([a19a125](https://github.com/JanSzewczyk/portfolio/commit/a19a125f779201d3928415ab821e838c689617d7))

### Documentation

* add UI guidelines for @szum-tech/design-system components and semantic tokens ([1d7338a](https://github.com/JanSzewczyk/portfolio/commit/1d7338a0db1d81275e8d0deb77b4292336df8b05))

## [1.11.0](https://github.com/JanSzewczyk/portfolio/compare/v1.10.3...v1.11.0) (2026-05-28)

### Features

* enhance about section with bio tagline, markdown support, and CV download options ([7676115](https://github.com/JanSzewczyk/portfolio/commit/7676115ef42e338c6f47daa4749a3326f424756a))

### Tests

* refactor section heading tests for improved clarity and consistency ([94b7763](https://github.com/JanSzewczyk/portfolio/commit/94b7763f2d5d4925bc5f89fe02d12bc9f72b050f))

## [1.10.3](https://github.com/JanSzewczyk/portfolio/compare/v1.10.2...v1.10.3) (2026-05-27)

### Bug Fixes

* **deps:** update @szum-tech/design-system to version 3.21.4 and bump package version to 1.10.2 ([a064f54](https://github.com/JanSzewczyk/portfolio/commit/a064f543874f5a979a6267f7d20c8c0291f204b9))

## [1.10.2](https://github.com/JanSzewczyk/portfolio/compare/v1.10.1...v1.10.2) (2026-05-27)

### Bug Fixes

* refactor imports to use specific component paths from design system for improved clarity ([9c0777d](https://github.com/JanSzewczyk/portfolio/commit/9c0777d407859b366987ab7cd8985d926c05edb8))

## [1.10.1](https://github.com/JanSzewczyk/portfolio/compare/v1.10.0...v1.10.1) (2026-05-26)

### Bug Fixes

* lazy load SanityLive component to optimize initial bundle size and reduce LCP ([4e17799](https://github.com/JanSzewczyk/portfolio/commit/4e177991bec24f2700306313fa857911b2706ef9))

## [1.10.0](https://github.com/JanSzewczyk/portfolio/compare/v1.9.0...v1.10.0) (2026-05-26)

### Features

* optimize build process by enhancing icon imports and updating configuration files ([f74a74d](https://github.com/JanSzewczyk/portfolio/commit/f74a74d313ac78777b5ce17406f3bcdc70cdca0a))

### Miscellaneous Chores

* **deps:** bump the project-dependencies group across 1 directory with 10 updates ([40def15](https://github.com/JanSzewczyk/portfolio/commit/40def153ad872ff60ebd89b3e800cac1f36e96d0))
* **deps:** update dependencies to latest versions for improved stability ([b465277](https://github.com/JanSzewczyk/portfolio/commit/b465277c38615a68f8e280d189837bc8e6338982))

### Continuous Integration

* enhance CI workflow by optimizing coverage report generation and artifact handling ([46ddb01](https://github.com/JanSzewczyk/portfolio/commit/46ddb01ae4e7e22cf4af04eda1a2b7de5baa449e))

<!-- markdownlint-disable --><!-- textlint-disable -->

# 📓 Changelog

All notable changes to this project will be documented in this file. See
[Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [1.9.0](https://github.com/JanSzewczyk/portfolio/compare/v1.8.4...v1.9.0) (2026-05-20)

### Features

- enhance contact and education sections with detailed mock data and improve story structure ([0329867](https://github.com/JanSzewczyk/portfolio/commit/03298672f82c08f06ab67335a5a2045ce23410b0))

### Bug Fixes

- add console log for debugging in RootLayout component ([0c7e279](https://github.com/JanSzewczyk/portfolio/commit/0c7e27953b67080ac185a4bcd861a6d971d41443))
- add missing commas for consistent syntax across multiple files ([97672cb](https://github.com/JanSzewczyk/portfolio/commit/97672cb5bc956510eb0663ab956f8e8de3010ed9))
- add missing commas for consistent syntax across multiple files ([119f33b](https://github.com/JanSzewczyk/portfolio/commit/119f33b91caf4f971fa435ff8974d6483308d3f4))
- add missing commas in various files to ensure proper syntax ([cf6da1c](https://github.com/JanSzewczyk/portfolio/commit/cf6da1c5311b298ab68e6ffec63fa43f30d8a249))
- remove trailing commas in various files for consistent syntax ([247560f](https://github.com/JanSzewczyk/portfolio/commit/247560f7339aa2106376755dea08a05ad8e30331))
- remove unused dependencies and update configuration for Next.js and Playwright ([2ef3ded](https://github.com/JanSzewczyk/portfolio/commit/2ef3deda3b808b3a91041a8524454d088b017a38))
- remove vite-tsconfig-paths dependency and update configuration for TypeScript path resolution ([c59548c](https://github.com/JanSzewczyk/portfolio/commit/c59548cccb40d13457d4df55bb61780beb990a52))
- reorder exports and update import statements for consistency ([4ea26dd](https://github.com/JanSzewczyk/portfolio/commit/4ea26dddb4d45f07407d6bdfd4d70d45336421fc))
- update button roles to links for project navigation in education card and main page ([6c5eb0b](https://github.com/JanSzewczyk/portfolio/commit/6c5eb0b69b80abc326c0b95fd41111aade6d19f2))
- update import path for routes and change LinkedIn icon in portfolio page builder ([97f3513](https://github.com/JanSzewczyk/portfolio/commit/97f351353068aa284fbfa5643e1e219e250fb0b4))

### Miscellaneous Chores

- **deps:** bump actions/dependency-review-action ([14b8a2d](https://github.com/JanSzewczyk/portfolio/commit/14b8a2d750d4a97c7aedaf58b591e29cfff5dc87))
- **deps:** bump the project-dependencies group across 1 directory with 10 updates ([a426c16](https://github.com/JanSzewczyk/portfolio/commit/a426c1643859b357217ec033d92ed71b93b8a28e))

### Tests

- add unit tests for server-action type guards ([b285396](https://github.com/JanSzewczyk/portfolio/commit/b285396c03350dc80a8804c0b364f5d622be7cba))

### Build System

- **deps:** update dependencies in package.json and add bash.exe.stackdump to .gitignore ([1ec94cd](https://github.com/JanSzewczyk/portfolio/commit/1ec94cd4f983884c906951921ee90f29c8017c83))
- **deps:** update next-sanity and storybook dependencies in package.json; adjust routes import in next-env.d.ts ([0d996ab](https://github.com/JanSzewczyk/portfolio/commit/0d996abeefc7fb03fe02651e3e1372cee509baae))
- update test scripts in package.json for improved coverage reporting ([d9e53ea](https://github.com/JanSzewczyk/portfolio/commit/d9e53ea7f03446e8f5b18e411bb71a22dd15ccac))

### Continuous Integration

- enhance CI workflow with unit and Storybook test stages; add coverage reporting ([ee6efc9](https://github.com/JanSzewczyk/portfolio/commit/ee6efc9fe569d4fcdabddafcaa36d187de2d7be8))

## [1.8.4](https://github.com/JanSzewczyk/portfolio/compare/v1.8.3...v1.8.4) (2026-03-06)

### Bug Fixes

- rename action-types to server-action.types and update import paths ([aaf0e0f](https://github.com/JanSzewczyk/portfolio/commit/aaf0e0f0d57efc901a078e6a420c8a3e3e93a03a))
- update import paths and enhance client-side rendering in education card ([74ab86d](https://github.com/JanSzewczyk/portfolio/commit/74ab86d785d76d53c10a8c4ee537420bfd9b12c6))

## [1.8.3](https://github.com/JanSzewczyk/portfolio/compare/v1.8.2...v1.8.3) (2026-03-05)

### Bug Fixes

- update education card action buttons with tooltips and improved accessibility ([6476f45](https://github.com/JanSzewczyk/portfolio/commit/6476f4593ab647fab4046126978a2de1313abab8))

## [1.8.2](https://github.com/JanSzewczyk/portfolio/compare/v1.8.1...v1.8.2) (2026-03-04)

### Bug Fixes

- enhance button accessibility and styling in education card ([18f6857](https://github.com/JanSzewczyk/portfolio/commit/18f68577377b9d67cb9847539398e4f0c267104a))

## [1.8.1](https://github.com/JanSzewczyk/portfolio/compare/v1.8.0...v1.8.1) (2026-03-04)

### Bug Fixes

- restore schema-dts dependency in package.json and package-lock.json ([54ace7a](https://github.com/JanSzewczyk/portfolio/commit/54ace7a366e19243df8e3eab49bd8de8bc811f0c))
- update conditional rendering in education card and experience section for clarity ([6ee2d5a](https://github.com/JanSzewczyk/portfolio/commit/6ee2d5ae33d9620f9a1d2bd89c22b9cdbab7659a))
- update structured data handling and add schema-dts dependency ([46e0f9f](https://github.com/JanSzewczyk/portfolio/commit/46e0f9f99c862b01bf8f31f785bf4deec8302cb7))

## [1.8.0](https://github.com/JanSzewczyk/portfolio/compare/v1.7.0...v1.8.0) (2026-03-03)

### Features

- add description and icon fields to technology group schema ([9ef0e48](https://github.com/JanSzewczyk/portfolio/commit/9ef0e4879edbc01f6df77ec939fff8abe47fe7b6))
- add React Doctor workflow for enhanced code quality checks ([f7efc9f](https://github.com/JanSzewczyk/portfolio/commit/f7efc9fb45aa4362969fb9389e98e8e782c92e30))
- enhance technology group schema with description and icon fields ([fced057](https://github.com/JanSzewczyk/portfolio/commit/fced0572581244b970c271b41f5ab0ab21c688ae))

### Bug Fixes

- refactor about and project sections for improved structure and organization ([0712b9b](https://github.com/JanSzewczyk/portfolio/commit/0712b9bc8ee561b6cc65c71773de162ba7dac38e))
- update draft mode logic to use presentation tool hook ([3fa9aa1](https://github.com/JanSzewczyk/portfolio/commit/3fa9aa189bc5b85e6c87b2a026765f4e32788943))
- update key props in mapped lists for improved rendering and performance ([1a7e06c](https://github.com/JanSzewczyk/portfolio/commit/1a7e06c469ea3b7c5204bb8a52e2ba9a2f95b92c))
- update React Doctor name to use a different emoji for consistency ([5a781c3](https://github.com/JanSzewczyk/portfolio/commit/5a781c3e5fdf027ad32eb831e54f927ad2228aad))

### Miscellaneous Chores

- **deps:** bump actions/upload-artifact ([08f2fa1](https://github.com/JanSzewczyk/portfolio/commit/08f2fa104fa1d97b3db3eff8d406cb5ba4dab839))

## [1.7.0](https://github.com/JanSzewczyk/portfolio/compare/v1.6.0...v1.7.0) (2026-03-01)

### Features

- add education card component with thesis and project details ([ec98e81](https://github.com/JanSzewczyk/portfolio/commit/ec98e8113e0322db9095b23c11719c614d176b81))

### Miscellaneous Chores

- update dependencies and fix import paths in project files ([4d2654d](https://github.com/JanSzewczyk/portfolio/commit/4d2654d5248f145915614760e93e8791207048a8))

## [1.6.0](https://github.com/JanSzewczyk/portfolio/compare/v1.5.3...v1.6.0) (2026-03-01)

### Features

- Add location support to about section with map integration ([c1b5a13](https://github.com/JanSzewczyk/portfolio/commit/c1b5a1325c24a42f9501160060ff20bb9e6b4ad4))
- Create EducationCard component for displaying education details ([e94c0b7](https://github.com/JanSzewczyk/portfolio/commit/e94c0b76a21d9d9663945d0a6417fac1e2370756))

### Miscellaneous Chores

- remove `package-lock.json` file to switch to another package manager or lockfile system ([21f288e](https://github.com/JanSzewczyk/portfolio/commit/21f288ebb72b8ff98a0b455053bc8181f5871176))

## [1.5.3](https://github.com/JanSzewczyk/portfolio/compare/v1.5.2...v1.5.3) (2026-02-26)

### Bug Fixes

- Enable production source maps for improved debugging in production ([783f65c](https://github.com/JanSzewczyk/portfolio/commit/783f65c9792fb4e44025d4814823f98d00df9a41))

## [1.5.2](https://github.com/JanSzewczyk/portfolio/compare/v1.5.1...v1.5.2) (2026-02-26)

### Bug Fixes

- Update site URL retrieval for consistency and improve metadata handling ([b2cde03](https://github.com/JanSzewczyk/portfolio/commit/b2cde03b03cf1d97e369c4a3349e6870ae86946c))

## [1.5.1](https://github.com/JanSzewczyk/portfolio/compare/v1.5.0...v1.5.1) (2026-02-26)

### Bug Fixes

- Update manifest file to remove unused favicon and optimize icon references ([87fe8fc](https://github.com/JanSzewczyk/portfolio/commit/87fe8fc98f893e1a3ead16e9d540f18b366feeb5))

## [1.5.0](https://github.com/JanSzewczyk/portfolio/compare/v1.4.4...v1.5.0) (2026-02-26)

### Features

- Integrate Vercel Analytics for enhanced tracking and insights ([2f263e3](https://github.com/JanSzewczyk/portfolio/commit/2f263e37c5995388917363d7176bbf355e388522))

## [1.4.4](https://github.com/JanSzewczyk/portfolio/compare/v1.4.3...v1.4.4) (2026-02-26)

### Bug Fixes

- Clean up layout and manifest files by removing unused icons and optimizing image references for better performance ([822dddd](https://github.com/JanSzewczyk/portfolio/commit/822dddd50eb828ae427f43d00cdedabcf03cc0ec))

## [1.4.3](https://github.com/JanSzewczyk/portfolio/compare/v1.4.2...v1.4.3) (2026-02-26)

### Bug Fixes

- Update base URL retrieval in robots file for improved environment variable consistency ([f179aba](https://github.com/JanSzewczyk/portfolio/commit/f179abae8eede9a1f439445b99e1fbe9f98360ec))

## [1.4.2](https://github.com/JanSzewczyk/portfolio/compare/v1.4.1...v1.4.2) (2026-02-26)

### Bug Fixes

- Update base URL retrieval in sitemap for improved environment variable consistency ([25704a0](https://github.com/JanSzewczyk/portfolio/commit/25704a068c9c77760af8433e2482578b8e868165))

## [1.4.1](https://github.com/JanSzewczyk/portfolio/compare/v1.4.0...v1.4.1) (2026-02-26)

### Bug Fixes

- Remove unused sitemap entries for improved clarity and maintenance ([0a21f13](https://github.com/JanSzewczyk/portfolio/commit/0a21f1384a326c4980a570dd17574d33b006a33d))

## [1.4.0](https://github.com/JanSzewczyk/portfolio/compare/v1.3.0...v1.4.0) (2026-02-25)

### Features

- Add cached SEO data fetching and enhance structured data fields for improved SEO performance ([edccba4](https://github.com/JanSzewczyk/portfolio/commit/edccba41dbc2feb95101c8d8cbf0d377e17c7e39))

### Bug Fixes

- Update generator field in metadata to remove version for consistency ([fead9f1](https://github.com/JanSzewczyk/portfolio/commit/fead9f136298c59a68bb2cbdbdedac7ffc122d06))
- Update structured data fallback values for improved handling of missing SEO data ([c02acdb](https://github.com/JanSzewczyk/portfolio/commit/c02acdbdc156c5cb28f052df61e2be009fcece3a))

## [1.3.0](https://github.com/JanSzewczyk/portfolio/compare/v1.2.1...v1.3.0) (2026-02-23)

### Features

- Implement SEO data fetching and structured data generation ([0fb2c5f](https://github.com/JanSzewczyk/portfolio/commit/0fb2c5f0f515ff637f8087535477ab0500621699))
- Refactor SEO and portfolio data fetching functions for improved error handling ([73df5cc](https://github.com/JanSzewczyk/portfolio/commit/73df5ccd5ebc6df38c6472f63b15cc8f7f31e4d6))
- Update Sanity configuration and metadata building for improved environment variable handling ([5345aa1](https://github.com/JanSzewczyk/portfolio/commit/5345aa169265659aaec13e681e21b53affd08b6b))

## [1.2.1](https://github.com/JanSzewczyk/portfolio/compare/v1.2.0...v1.2.1) (2026-02-22)

### Bug Fixes

- Update imports and dependencies for improved compatibility ([37c5250](https://github.com/JanSzewczyk/portfolio/commit/37c525022fa4f02d5fa9dc38d58d1e6be4261513))

## [1.2.0](https://github.com/JanSzewczyk/portfolio/compare/v1.1.1...v1.2.0) (2026-02-22)

### Features

- Add custom 404 Not Found page with navigation back to home ([b683e10](https://github.com/JanSzewczyk/portfolio/commit/b683e10bad876e3f88b756110a088d497e7232c5))

### Bug Fixes

- Ensure HTTPS protocol for Vercel URL in layout, robots, and sitemap files ([04fc829](https://github.com/JanSzewczyk/portfolio/commit/04fc829e06cb53ff61362736068a1dd48a2d792e))
- Improve styling and structure of 404 Not Found page ([b83a8cb](https://github.com/JanSzewczyk/portfolio/commit/b83a8cb982f390277cb30f1e760ae8c0b620fd89))
- Update fallback URLs in layout, robots, and sitemap files to use HTTPS ([4804986](https://github.com/JanSzewczyk/portfolio/commit/4804986e337606e5058d85245bf346add9f34458))
- Update route types import path and enable environment validation in PR check workflow ([7df11b6](https://github.com/JanSzewczyk/portfolio/commit/7df11b6174c64c49d91d1ae546d220110e1582fc))
- Update Sanity configuration in environment files and improve logging in API routes ([095fe32](https://github.com/JanSzewczyk/portfolio/commit/095fe326d00aacf2b590c1a5650ee0c27440a7e3))
- Update SANITY_REVALIDATE_SECRET to use secrets for enhanced security ([4bcc816](https://github.com/JanSzewczyk/portfolio/commit/4bcc816e362a9d270e2cf216f65a950578d218e5))
- Update Vercel URL type in environment configuration and add Sanity Studio secrets to PR check workflow ([b25e788](https://github.com/JanSzewczyk/portfolio/commit/b25e788a800657a1357c284a43d8f37cf35b15b7))

### Miscellaneous Chores

- remove `package-lock.json` file to switch to another package manager or lockfile system ([ff1278e](https://github.com/JanSzewczyk/portfolio/commit/ff1278e0bdfe7fa577fb7274f38f0576ba6c3eb5))

## [1.1.1](https://github.com/JanSzewczyk/portfolio/compare/v1.1.0...v1.1.1) (2026-02-18)

### Bug Fixes

- enhance project card with NPM link support and improve metadata handling ([3549e7f](https://github.com/JanSzewczyk/portfolio/commit/3549e7f3eed0500d41b3584241c27915e58900dd))

### Miscellaneous Chores

- refactor test data builders to use mimicry-js and update package dependencies ([8fce885](https://github.com/JanSzewczyk/portfolio/commit/8fce8859d9443ac588d2d3fb33488feb00f664bd))

### Code Refactoring

- update avatar handling and image metadata structure in portfolio page ([797de56](https://github.com/JanSzewczyk/portfolio/commit/797de5645e3d9a2da1b59970d39c71dac5d31045))

## [1.1.0](https://github.com/JanSzewczyk/portfolio/compare/v1.0.0...v1.1.0) (2026-02-17)

### Features

- add new 192x192 and 512x512 icon components for image generation ([3bf9744](https://github.com/JanSzewczyk/portfolio/commit/3bf974472e1d829d6e8ea2e612818579b18f454e))
- add new icon components (192x192, 512x512) and improve key handling for lists ([39e3c94](https://github.com/JanSzewczyk/portfolio/commit/39e3c94a4bc32012ed4ea431d7ef5ebf90536662))

## 1.0.0 (2026-02-15)

### Features

- **about:** refactor AboutSection to accept props for personal information and statistics ([a34c993](https://github.com/JanSzewczyk/portfolio/commit/a34c993d3bdf93a059cbf4bd2b6dc547d5c474b8))
- Add Claude AI agent configuration and documentation, migrate Prettier config to .mjs, and update development dependencies. ([479eebf](https://github.com/JanSzewczyk/portfolio/commit/479eebf12f489c31595e3124d542692cd3e12232))
- add decorative bottom text field to skills section ([960ee9a](https://github.com/JanSzewczyk/portfolio/commit/960ee9a8fceb7318888501b4b497eecfc7cec7c5))
- add education and experience schema definitions with related fields ([43c0af5](https://github.com/JanSzewczyk/portfolio/commit/43c0af542f1cdf7d730a662fb707c3616faeb171))
- Add GitHub Actions workflows for pull request checks and semantic release publishing. ([130022f](https://github.com/JanSzewczyk/portfolio/commit/130022f978a2929c1a719bd8a91313f10acd010b))
- add GROQ queries and types for portfolio page data fetching ([021f4dd](https://github.com/JanSzewczyk/portfolio/commit/021f4dd3c1e779832d489e65de137125e6ce21e4))
- add portfolio page schema and update structure for portfolio sections ([94e56ec](https://github.com/JanSzewczyk/portfolio/commit/94e56ec05a30de870a9f6d2600bce2652aacb9a4))
- add project group functionality with builder and schema integration ([c8b4f00](https://github.com/JanSzewczyk/portfolio/commit/c8b4f007798f902cc91f94296872f51db6546674))
- add Sanity client setup and update schema handling for improved data fetching ([a3cbb40](https://github.com/JanSzewczyk/portfolio/commit/a3cbb409d5146d990ed1ae251370c2ba49548a5d))
- add Sanity.io configuration and update dependencies for improved functionality ([f9038fe](https://github.com/JanSzewczyk/portfolio/commit/f9038feb832b269e00667766781c0ff20287ef14))
- Add Storybook stories with comprehensive tests for ContactForm, navigation, and various sections. ([25afcb7](https://github.com/JanSzewczyk/portfolio/commit/25afcb729148ba8e894891f722a68db274415656))
- **components:** add various UI components and structure for portfolio ([9574f84](https://github.com/JanSzewczyk/portfolio/commit/9574f84ab6789cf61e7c634be3624772d7f84a6a))
- **contact:** refactor ContactSection to use react-hook-form for improved form handling and validation ([083e7f8](https://github.com/JanSzewczyk/portfolio/commit/083e7f87a22863360628146fbb59a6c838141928))
- **education:** add education section with detailed academic history and achievements ([92a0e75](https://github.com/JanSzewczyk/portfolio/commit/92a0e75ca5adbd3046b22822f364e48f5d5edb6c))
- **education:** enhance EducationSection layout and improve thesis display ([e597f07](https://github.com/JanSzewczyk/portfolio/commit/e597f07e7b8efc70d8738ea85a29babd9879a96f))
- enhance contact form with improved settings and email template integration ([2b41aee](https://github.com/JanSzewczyk/portfolio/commit/2b41aee2b17e9a2bde709c9048695357c26f8dcd))
- enhance ContactForm tests with data builders and update Storybook testing skill ([15a4494](https://github.com/JanSzewczyk/portfolio/commit/15a4494353986e4ec0b7f2e4f5b8ba528d3f8386))
- enhance Navigation and MobileNavigation stories with improved tests and accessibility checks ([9786177](https://github.com/JanSzewczyk/portfolio/commit/978617781ac2f6ea4a9e23ee4476b5f68e8c7ab9))
- enhance portfolio page builders with technology type and clean up footer structure ([91b931d](https://github.com/JanSzewczyk/portfolio/commit/91b931dabafe8fcc5943b7496856549f0d89aaf7))
- enhance Storybook stories for various sections with improved test structures and data builders ([baa5788](https://github.com/JanSzewczyk/portfolio/commit/baa578865626f4695a8d1f16fb20268045a18b30))
- enhance type safety in portfolio page builders and logger tests ([b531fc8](https://github.com/JanSzewczyk/portfolio/commit/b531fc8c9bf3bbbde7e6d4128fc4f096fad22a83))
- **experience:** enhance ExperienceSection with avatar support and comprehensive Storybook tests ([c2ff776](https://github.com/JanSzewczyk/portfolio/commit/c2ff776aad5de499fdf9a95476e978170683855d))
- **footer:** add footer component with social media links and accessibility features ([9765646](https://github.com/JanSzewczyk/portfolio/commit/97656463c22c08bd2fd3449a55d1823b266e2678))
- **hero:** refactor HeroSection to use props for personal information and improve scroll functionality ([ede314c](https://github.com/JanSzewczyk/portfolio/commit/ede314ccb03ad585b860a3b8c5c95d75fd31592b))
- implement contact form with email sending functionality and validation ([07d74f6](https://github.com/JanSzewczyk/portfolio/commit/07d74f6e2b054ddc9eee8a44829bb01ee080d664))
- Implement core portfolio application structure, environment setup, and automated publishing workflow. ([8145ae9](https://github.com/JanSzewczyk/portfolio/commit/8145ae9da7693ab16ece8cb5eec40c051939dc2c))
- implement layout updates for draft mode and integrate Sanity Live Content API ([f8dd714](https://github.com/JanSzewczyk/portfolio/commit/f8dd71406e27a9a9a52e6814247bf3c4c6ec1bda))
- integrate personal information into contact and footer sections ([ef3b816](https://github.com/JanSzewczyk/portfolio/commit/ef3b81621135ff7628480343973d9ab77698e336))
- integrate Sanity CMS with schema definitions and environment configuration ([0f58a87](https://github.com/JanSzewczyk/portfolio/commit/0f58a87459734518edffde2b5883bf89a4a260d7))
- integrate Sanity Live Content API and add draft mode functionality ([60654e6](https://github.com/JanSzewczyk/portfolio/commit/60654e62c2cdadf9700d8866e2532143e42b88eb))
- introduce SECTION_HEADINGS for consistent section titles and descriptions across components ([d243ff7](https://github.com/JanSzewczyk/portfolio/commit/d243ff794a685b9af540a540677ad72843b3aa63))
- **navigation:** refactor navigation component and enhance mobile menu functionality ([ef8b5f5](https://github.com/JanSzewczyk/portfolio/commit/ef8b5f5b0111cbc8596bf74dbeaaf83c45dd24a9))
- **portfolio:** restructure portfolio layout and enhance content with updated sections and improved navigation ([fe7908a](https://github.com/JanSzewczyk/portfolio/commit/fe7908aad336b60a31857bce1addd8276de060a3))
- **projects:** refactor ProjectCard and ProjectsSection for improved structure and readability ([6ccb640](https://github.com/JanSzewczyk/portfolio/commit/6ccb6402f7f4784def8351680756eda0648c6163))
- **project:** update project name ([fa70f25](https://github.com/JanSzewczyk/portfolio/commit/fa70f25153b6f30e462863f3c11902cc7ab70ed1))
- refactor HeroSection and live module to improve data handling and add utility functions ([d366c5d](https://github.com/JanSzewczyk/portfolio/commit/d366c5d8aaa86b4990d093fc6bde6f09afceaf49))
- remove console log from DisableDraftMode component for cleaner output ([580523e](https://github.com/JanSzewczyk/portfolio/commit/580523eac50037714fdc1a0cf425e4acad9e6e71))
- **scroll:** add scrollToSection utility and section constants for smooth navigation ([642a538](https://github.com/JanSzewczyk/portfolio/commit/642a538454699cbe51a14938767706277ebcb08d))
- **sections:** enhance UI components and update dependencies ([ddc1896](https://github.com/JanSzewczyk/portfolio/commit/ddc1896a7d7125931d96b31204dcfdae07674804))
- **skill:** enhance Storybook testing documentation with .test() method and examples ([2e8f9e9](https://github.com/JanSzewczyk/portfolio/commit/2e8f9e930af354977a8080c0e8892bfdc3cf30fc))
- update contact section to conditionally render form based on settings and improve success message handling ([82a4263](https://github.com/JanSzewczyk/portfolio/commit/82a4263f0c0b4b02d751ef07e4fd94e0798b1171))
- update HeroSection to use Sanity data model and add unavailable status story ([2b169ef](https://github.com/JanSzewczyk/portfolio/commit/2b169efebaffa4d46cf35f1e858b40bd5fa16afd))
- update portfolio components and configurations for improved structure and SEO ([d1c663b](https://github.com/JanSzewczyk/portfolio/commit/d1c663b34027dc723ef0e84c2edda2c24911a6b5))
- update portfolio page components to utilize Sanity data model and enhance data handling ([baf6822](https://github.com/JanSzewczyk/portfolio/commit/baf68220b4c7c59e178092807ca06160a8d9acdf))
- update Sanity configuration and improve type generation setup ([280788c](https://github.com/JanSzewczyk/portfolio/commit/280788ca60c5239476732d9a3b4b84a772eca265))
- update skills section layout ([b896dd8](https://github.com/JanSzewczyk/portfolio/commit/b896dd840a682535924f5e9203fbe50588deda15))
- update social links and technology builder with new platform icons and additional technology options ([cddaa3d](https://github.com/JanSzewczyk/portfolio/commit/cddaa3da4c8c62d37842dbdbf123faf987487cc6))
- update Storybook stories for ContactForm and HeroSection with improved layout and data builders ([7e2afb3](https://github.com/JanSzewczyk/portfolio/commit/7e2afb3b7b442732b6334f508962c95ccdf34049))
- Update Storybook stories for ContactSection and EducationSection with improved test structure and layout adjustments ([b73a2f1](https://github.com/JanSzewczyk/portfolio/commit/b73a2f1c32e916ff5ec160901dae03b9cc36cda2))
- update technology groups to include featured flag and adjust skills section layout ([4f672ef](https://github.com/JanSzewczyk/portfolio/commit/4f672ef5ebf7a439ecec7949104a63556184bbc7))

### Miscellaneous Chores

- remove story and testing files for HeroSection to clean up unused components and outdated tests ([482cb19](https://github.com/JanSzewczyk/portfolio/commit/482cb19cbf1f5c0490c83676ad5672e1558b829d))
- remove unused MCP servers from settings configuration ([1f3a4ee](https://github.com/JanSzewczyk/portfolio/commit/1f3a4ee4db6d656a91221aff259e4f95ceacc9da))

### Code Refactoring

- Migrate ESLint configuration to TypeScript, remove `lucide-react`, and update `@szum-tech/eslint-config`. ([96b816f](https://github.com/JanSzewczyk/portfolio/commit/96b816f73cad14638eb1565b60bf2a9327ef7e72))
- replace grid layout with masonry in SkillsSection and update featured skill styling ([5970a11](https://github.com/JanSzewczyk/portfolio/commit/5970a113b14d2c589f56554976f3e067cab94386))
