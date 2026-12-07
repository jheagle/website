---
title: SassConfig
kind: typedef
longname: module:gulpConfig~SassConfig
description: Configurations to compile and copy the sass files into css.
---

# SassConfig

<SourceLink href="/projects/js-build-tools/docs/source/gulp-config-mjs/#L192" label="gulp.config.mjs:192" />

Configurations to compile and copy the sass files into css.

**Properties**

- `enabled` ([BooleanSetting](/projects/js-build-tools/docs/module/gulpconfig#booleansetting)) — Toggle SASS to CSS process on.
- `from` ([StringSetting](/projects/js-build-tools/docs/module/gulpconfig#stringsetting)) — The pattern for finding all sass files.
- `path` ([StringSetting](/projects/js-build-tools/docs/module/gulpconfig#stringsetting)) — The directory were sass files will be stored.
- `to` ([StringSetting](/projects/js-build-tools/docs/module/gulpconfig#stringsetting)) — The destination path for where generated CSS (from SASS files) should go.

**Type**

`Object.<string, `[`Setting`](/projects/js-build-tools/docs/module/gulpconfig#setting)`>`
