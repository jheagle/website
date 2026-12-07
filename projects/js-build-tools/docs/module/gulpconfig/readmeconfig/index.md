---
title: ReadmeConfig
kind: typedef
longname: module:gulpConfig~ReadmeConfig
description: Configurations to compile and generate the Readme file.
---

# ReadmeConfig

<SourceLink href="/projects/js-build-tools/docs/source/gulp-config-mjs/#L150" label="gulp.config.mjs:150" />

Configurations to compile and generate the Readme file.

**Properties**

- `enabled` ([BooleanSetting](/projects/js-build-tools/docs/module/gulpconfig#booleansetting)) — Generate the readme from the jsdoc comments, in build and in the readme task. False (the default) keeps a hand-written readme, or none. Independent of docs.enabled: turn on either, both, or neither.
- `file` ([StringSetting](/projects/js-build-tools/docs/module/gulpconfig#stringsetting)) — The name of the output documentation markdown file.
- `from` ([StringSetting](/projects/js-build-tools/docs/module/gulpconfig#stringsetting)) — Location of files to use for compiling documentation into the readme.
- `fromEsm` ([ArrayableSetting](/projects/js-build-tools/docs/module/gulpconfig#arrayablesetting)) — Additional `.mjs` files to document alongside `from`, converted on the fly since the readme generator only recognizes `.js` files - see 'Configure including ESM files in the generated readme'. Empty by default: a project that never sets this gets exactly the readme it always did.
- `options` ([ArrayableSetting](/projects/js-build-tools/docs/module/gulpconfig#arrayablesetting)) — Options for formatting the output readme.
- `template` ([StringSetting](/projects/js-build-tools/docs/module/gulpconfig#stringsetting)) — The file which will be pre-fixed to your README.md output. When it doesn't exist, the readme holds only the generated documentation.
- `to` ([StringSetting](/projects/js-build-tools/docs/module/gulpconfig#stringsetting)) — The directory to output the readme file in.

**Type**

`Object.<string, `[`Setting`](/projects/js-build-tools/docs/module/gulpconfig#setting)`>`
