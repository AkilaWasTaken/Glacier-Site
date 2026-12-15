---
title: Building from source
description: Build both editions and the loader from Axion's patch files.
product: axion
section: Develop
order: 1
---

Axion is built the way Paper and Folia are: a set of patch files applied to the Minecraft and Paper sources, then compiled. The build scripts do all of it.

## Requirements

- Git, with a name and email set. The patch system makes commits
- Java 25. Gradle downloads it if it's missing
- Disk space. A built checkout of both editions takes about 5 GB, plus Gradle's own cache

On Windows, keep the project in a short path such as `D:\dev\Axion`. The patch system makes very deep folders.

## Build

From the repository root:

```bash
./build.sh            # Linux, macOS, Git Bash
build.bat             # Windows
```

| Output | What it is |
| --- | --- |
| `dist/Axion-Folia-26.3.jar` | The Folia edition |
| `dist/Axion-Paper-26.3.jar` | The Paper edition |
| `dist/Axion-26.3.jar` | The loader, with both editions inside |

To build one edition, pass `folia` or `paper`. To build from the sources you've already applied, without resetting them from the patch files, pass `--no-apply`.

Each jar is stamped with a build number and the time it was built, and `/version` shows both. The build number is the commit count of the repository unless you set `BUILD_NUMBER` yourself.

## Licence

Axion is built from Paper and Folia, which are GPLv3. If you share the server jar, share its source with it under the same licence. Minecraft belongs to Mojang and isn't part of the source.
