---
title: TsConfig
kind: typedef
longname: module:gulpConfig~TsConfig
description: Configurations for compiling typescript into JS files.
---

# TsConfig

<SourceLink href="/projects/js-build-tools/docs/source/gulp-config-mjs/#L208" label="gulp.config.mjs:208" />

Configurations for compiling typescript into JS files.

**Properties**

- `config` ([FlagStringSetting](/projects/js-build-tools/docs/module/gulpconfig#flagstringsetting)) — The path the tsconfig file for running typescript or false if no ts file given.
- `enabled` ([BooleanSetting](/projects/js-build-tools/docs/module/gulpconfig#booleansetting)) — Toggle usage of typescript parsing.
- `from` ([StringSetting](/projects/js-build-tools/docs/module/gulpconfig#stringsetting)) — Pattern for finding the TypeScript files.
- `to` ([StringSetting](/projects/js-build-tools/docs/module/gulpconfig#stringsetting)) — Directory where parsed typescript files go.

**Type**

`Object.<string, `[`Setting`](/projects/js-build-tools/docs/module/gulpconfig#setting)`>`
