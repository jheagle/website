---
title: Configurations
kind: typedef
longname: module:gulpConfig~Configurations
description: A set of Configurations options defined by Settings.
---

# Configurations

<SourceLink href="/projects/js-build-tools/docs/source/gulp-config-mjs/#L228" label="gulp.config.mjs:228" />

A set of Configurations options defined by Settings.

**Properties**

- `browser` ([BrowserConfig](/projects/js-build-tools/docs/module/gulpconfig#browserconfig)) — Browser bundling configuration group.
- `cleanPaths` ([ArrayableSetting](/projects/js-build-tools/docs/module/gulpconfig#arrayablesetting)) — The paths for directories to delete before build.
- `copyFiles` (Array.\<[CopyFilesEntry](/projects/js-build-tools/docs/module/gulpconfig#copyfilesentry)>) — Files to copy elsewhere, run via the copyFiles task - never automatically as part of build, since what this copies is often the live, publicly-reachable version of something (e.g. a bundle), and publishing it should be a deliberate step.
- `dist` ([DistConfig](/projects/js-build-tools/docs/module/gulpconfig#distconfig)) — Distribution file generation configuration group.
- `docs` ([DocsConfig](/projects/js-build-tools/docs/module/gulpconfig#docsconfig)) — Generate the documentation of a TypeScript project configuration group.
- `fonts` ([FontConfig](/projects/js-build-tools/docs/module/gulpconfig#fontconfig)) — Fonts copy configuration group.
- `images` ([ImageConfig](/projects/js-build-tools/docs/module/gulpconfig#imageconfig)) — Minify and copy the images configuration.
- `lint` ([LintConfig](/projects/js-build-tools/docs/module/gulpconfig#lintconfig)) — Linting configuration group.
- `readme` ([ReadmeConfig](/projects/js-build-tools/docs/module/gulpconfig#readmeconfig)) — Build readme files configuration.
- `rootPath` ([StringSetting](/projects/js-build-tools/docs/module/gulpconfig#stringsetting)) — Base directory of the project.
- `sass` ([SassConfig](/projects/js-build-tools/docs/module/gulpconfig#sassconfig)) — Compile CSS from SASS configuration.
- `srcPath` ([StringSetting](/projects/js-build-tools/docs/module/gulpconfig#stringsetting)) — The directory where your source files are stored (the files you manually created).
- `test` ([TestConfig](/projects/js-build-tools/docs/module/gulpconfig#testconfig)) — Run test suite configuration.
- `typescript` ([TsConfig](/projects/js-build-tools/docs/module/gulpconfig#tsconfig)) — Compile from typescript configuration.

**Type**

`Object.<string, `[`Setting`](/projects/js-build-tools/docs/module/gulpconfig#setting)`>`
