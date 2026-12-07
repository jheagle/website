---
title: ImageConfig
kind: typedef
longname: module:gulpConfig~ImageConfig
description: Configurations to minify and copy the images.
---

# ImageConfig

<SourceLink href="/projects/js-build-tools/docs/source/gulp-config-mjs/#L121" label="gulp.config.mjs:121" />

Configurations to minify and copy the images.

**Properties**

- `cacheDir` ([StringSetting](/projects/js-build-tools/docs/module/gulpconfig#stringsetting)) — Where optimized images are cached between runs, so an image that hasn't changed isn't optimized again. An upgrade of sharp or svgo or other settings starts new results. Inside node_modules by default, so it's never committed; old entries aren't pruned, so delete it now and then to start over.
- `enabled` ([BooleanSetting](/projects/js-build-tools/docs/module/gulpconfig#booleansetting)) — Toggle image minify and copy process. Optimizing needs sharp (JPEG, PNG) and/or svgo (SVG) installed in the project; without them the images are copied as they are.
- `from` ([StringSetting](/projects/js-build-tools/docs/module/gulpconfig#stringsetting)) — Path to search for images.
- `jpegQuality` ([FlagNumberSetting](/projects/js-build-tools/docs/module/gulpconfig#flagnumbersetting)) — The JPEG quality (0 to 100) sharp's mozjpeg encoder compresses to. False (the default) uses 75. Raise it (85 is usually indistinguishable from the original) when 75 visibly bands smooth gradients.
- `to` ([StringSetting](/projects/js-build-tools/docs/module/gulpconfig#stringsetting)) — Path to output images.

**Type**

`Object.<string, `[`Setting`](/projects/js-build-tools/docs/module/gulpconfig#setting)`>`
