---
title: ImageOptimizers
kind: typedef
longname: module:partials~ImageOptimizers
description: "The optimizers the images task can use, both optional peer dependencies resolved from the project being built: sharp for JPEG and PNG, svgo for SVG. Either can be left out; an image with no optimizer for its type is copied as it is. They replace gulp-imagemin, whose plugins download binaries through long-unmaintained packages."
---

# ImageOptimizers

<SourceLink href="/projects/js-build-tools/docs/source/functions/partials/imagesfor-mjs/#L18" label="imagesFor.mjs:18" />

The optimizers the images task can use, both optional peer dependencies resolved from the project being built: sharp for JPEG and PNG, svgo for SVG. Either can be left out; an image with no optimizer for its type is copied as it is. They replace gulp-imagemin, whose plugins download binaries through long-unmaintained packages.

**Properties**

- `sharp` (function | null) — The sharp factory, or null when it isn't installed.
- `svgo` (Object | null) — svgo, or null when it isn't installed.

**Type**

`Object`
