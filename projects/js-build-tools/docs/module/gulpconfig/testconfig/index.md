---
title: TestConfig
kind: typedef
longname: module:gulpConfig~TestConfig
description: Configurations for running the test suite.
---

# TestConfig

<SourceLink href="/projects/js-build-tools/docs/source/gulp-config-mjs/#L200" label="gulp.config.mjs:200" />

Configurations for running the test suite.

**Properties**

- `options` ([JestTestFlags](/projects/js-build-tools/docs/module/gulpconfig#jesttestflags)) — Additional flags for programmatically running Jest Cli.
- `path` ([ArrayableSetting](/projects/js-build-tools/docs/module/gulpconfig#arrayablesetting)) — The directory where Jest test files are stored. By default, stored as \*.test.js adjacent to the files they are testing.
- `watch` ([ArrayableSetting](/projects/js-build-tools/docs/module/gulpconfig#arrayablesetting)) — The search pattern for watching files for changes.

**Type**

`Object.<string, `[`Setting`](/projects/js-build-tools/docs/module/gulpconfig#setting)`>`
