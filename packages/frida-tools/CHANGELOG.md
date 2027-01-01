# @efffrida/frida-tools

## 0.0.71

### Patch Changes

- b8ab70c: bump to effect 4.2.3
- 0138c2e: Frida 17.32.3 <https://frida.re/news/2026/12/23/frida-17-32-3-released/>

## 0.0.70

### Patch Changes

- 925f3b6: bump to effect 4.2.1
- 32691ab: Frida 17.32.0 <https://frida.re/news/2026/12/15/frida-17-32-0-released/>
- 01d9558: Frida 17.32.1 <https://frida.re/news/2026/12/16/frida-17-32-1-released/>

## 0.0.69

### Patch Changes

- f530fc7: bump to effect 4.1.4

## 0.0.68

### Patch Changes

- 952c567: bump to effect 4.1.3

## 0.0.67

### Patch Changes

- 65b1cac: Bound teardown. Unloading a script, detaching a session, killing a spawned process and removing a remote device now give up after 10 seconds with a warning, so one Frida call that never settles no longer blocks the finalizers after it. The Android emulator device also bounds `emu kill` and force kills the emulator and the `adb shell` running frida-server if they do not exit after SIGTERM. A script unload that rejects is now ignored instead of raising a defect.
- 9b4b5ea: bump to effect 4.1.2
- b91c0e6: Frida 17.26.2 <https://frida.re/news/2026/11/07/frida-17-26-2-released/>
- 9b4b5ea: The Android emulator device restarts frida-server when it exits, up to 5 times over the life of the device. Once a script's session detaches, its `stream`, `sink` and `callExport` fail with a `FridaSessionError` whose `when` is `"detached"`, including calls that were already running, so callers can retry with a new session. Add `FridaDevice.awaitReachable`, which waits until the device answers again.

## 0.0.66

### Patch Changes

- 1b8a77e: Frida 17.26.0 <https://frida.re/news/2026/11/05/frida-17-26-0-released/>

## 0.0.65

### Patch Changes

- edf94bf: Frida 17.25.2 <https://frida.re/news/2026/11/02/frida-17-25-2-released/>

## 0.0.64

### Patch Changes

- c2be819: bump to frida 17.25.1

## 0.0.63

### Patch Changes

- 5797c25: bump to effect 4.1.1

## 0.0.62

### Patch Changes

- 81eebd0: More bug fixes and QOL fixes

## 0.0.61

### Patch Changes

- e8230a4: QOL and bug fixes

## 0.0.60

### Patch Changes

- ea161b1: Bump to effect v4.1.0 and bug fixes

## 0.0.59

### Patch Changes

- 1c1e07b: Bump effect to v4.0.6

## 0.0.58

### Patch Changes

- 3bb8c5c: Bump effect to v4.0.5 and frida to v17.24.3

## 0.0.57

### Patch Changes

- bdd34c1: Bump frida to v17.22.2

## 0.0.56

### Patch Changes

- 3724b4f: Bump vitest, frida, and effect

## 0.0.55

### Patch Changes

- 2c5cb81: bump deps

## 0.0.54

### Patch Changes

- fd724e8: Update Effect-TS packages to v4.0.0-rc.115

## 0.0.53

### Patch Changes

- 560b7b1: Update Effect-TS packages to v4.0.0-rc.111
- 560b7b1: Update Effect-TS packages to v4.0.0-rc.111

## 0.0.52

### Patch Changes

- 8746f8b: Update Effect-TS packages to v4.0.0-rc.108

## 0.0.51

### Patch Changes

- 6e2d555: Update Effect-TS packages to v4.0.0-beta.106

## 0.0.50

### Patch Changes

- 0d7b9e5: Update Effect-TS packages to v4.0.0-beta.105

## 0.0.49

### Patch Changes

- e6d83ef: Update Effect-TS packages to v4.0.0-beta.104

## 0.0.48

### Patch Changes

- 8c291bb: Update Effect-TS packages to v4.0.0-beta.103
- d559b0a: Update dependency frida to v17.17.0

## 0.0.47

### Patch Changes

- a59a3cc: Update Effect-TS packages to v4.0.0-beta.102

## 0.0.46

### Patch Changes

- 46c6be4: Update Effect-TS packages to v4.0.0-beta.101

## 0.0.45

### Patch Changes

- 231b8eb: Update dependency frida to v17.16.4

## 0.0.44

### Patch Changes

- 35bd1e9: Update Effect-TS packages to v4.0.0-beta.100

## 0.0.43

### Patch Changes

- 5f67b36: Update dependency frida to v17.16.3
- 62e96ee: Update Effect-TS packages to v4.0.0-beta.99

## 0.0.42

### Patch Changes

- ab8fd4b: Update vitest packages

## 0.0.41

### Patch Changes

- 936f0fa: Update dependency frida to v17.15.5
- 5f96136: Update Effect-TS packages to v4.0.0-beta.98

## 0.0.40

### Patch Changes

- 891d9ac: Frida 17.15.1 <https://frida.re/news/2026/06/20/frida-17-15-1-released/>

## 0.0.39

### Patch Changes

- 1de9bbe: Frida 17.14.1 https://frida.re/news/2026/06/17/frida-17-14-1-released/

## 0.0.38

### Patch Changes

- 5b84fd0: Frida 17.12.0

## 0.0.37

### Patch Changes

- f582fc4: Capture compile errors from `FridaScript.watch` earlier so they don't end the watch session

## 0.0.36

### Patch Changes

- 2d7ca22: Frida 17.11.0 <https://frida.re/news/2026/06/05/frida-17-11-0-released/>

## 0.0.35

### Patch Changes

- b6b26e6: Bump tar and ioredis dependencies
- c9fd13b: Bump Vitest dependencies

## 0.0.34

### Patch Changes

- 0c867fd: Make FridaScript load, layer, and watch functions also accept a string for the entrypoint
- 5729e6c: Move schemas to @efffrida/frida-tools

## 0.0.33

### Patch Changes

- 445b216: Upgrade frida to 17.10.1 <https://frida.re/news/2026/06/02/frida-17-10-1-released/>

## 0.0.32

### Patch Changes

- fed76e6: Improve error reporting and simplify vitest pool

## 0.0.31

### Patch Changes

- 6a69bda: Bump dependencies
- 31be93f: Bump Vite and Vitest

## 0.0.30

### Patch Changes

- 0b4af19: Test publish after modifying changeset config

## 0.0.29

### Patch Changes

- 76b7c23: Bump dependencies

## 0.0.28

### Patch Changes

- 325d6fd: Migrate to effect-smol

## 0.0.27

### Patch Changes

- 0aed69e: Test new publishing workflow

## 0.0.26

### Patch Changes

- 0009f3f: Bump dependencies

## 0.0.25

### Patch Changes

- fe03a5c: Bumped dependencies

## 0.0.14

### Patch Changes

- a71390b: Update frida from 16.7.16 to 16.7.17
- 278eb60: Update frida from 16.7.17 to 16.7.18
- 09df298: Update @effect/cluster @effect/cluster @effect/cluster @effect/cluster @effect/experimental @effect/experimental @effect/experimental @effect/experimental @effect/experimental @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform-node @effect/platform-node @effect/platform-node @effect/platform-node @effect/rpc @effect/rpc @effect/rpc @effect/rpc @effect/rpc @effect/sql @effect/sql @effect/sql @effect/sql @effect/sql @effect/vitest @effect/vitest @effect/vitest @effect/vitest effect effect effect effect effect effect effect effect effect effect effect effect

## 0.0.13

### Patch Changes

- 6c1bdb0: Update @effect/cluster @effect/cluster @effect/cluster @effect/cluster @effect/experimental @effect/experimental @effect/experimental @effect/experimental @effect/experimental @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform-node @effect/platform-node @effect/platform-node @effect/platform-node @effect/rpc @effect/rpc @effect/rpc @effect/rpc @effect/rpc @effect/sql @effect/sql @effect/sql @effect/sql @effect/sql

## 0.0.12

### Patch Changes

- 8d762d3: Update frida from 16.7.14 to 16.7.16

## 0.0.11

### Patch Changes

- fe78d3e: Update @effect/cluster @effect/cluster @effect/cluster @effect/cluster @effect/experimental @effect/experimental @effect/experimental @effect/experimental @effect/experimental @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform-node @effect/platform-node @effect/platform-node @effect/platform-node @effect/rpc @effect/rpc @effect/rpc @effect/rpc @effect/rpc @effect/sql @effect/sql @effect/sql @effect/sql @effect/sql @effect/vitest @effect/vitest @effect/vitest @effect/vitest effect effect effect effect effect effect effect effect effect effect effect effect

## 0.0.10

### Patch Changes

- f046df3: Update @effect/cluster @effect/cluster @effect/cluster @effect/cluster @effect/experimental @effect/experimental @effect/experimental @effect/experimental @effect/experimental @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform-node @effect/platform-node @effect/platform-node @effect/platform-node @effect/rpc @effect/rpc @effect/rpc @effect/rpc @effect/rpc @effect/sql @effect/sql @effect/sql @effect/sql @effect/sql @effect/vitest @effect/vitest @effect/vitest @effect/vitest effect effect effect effect effect effect effect effect effect effect effect effect

## 0.0.9

### Patch Changes

- d54213c: Update @effect/cluster @effect/cluster @effect/cluster @effect/cluster @effect/experimental @effect/experimental @effect/experimental @effect/experimental @effect/experimental @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform-node @effect/platform-node @effect/platform-node @effect/platform-node @effect/rpc @effect/rpc @effect/rpc @effect/rpc @effect/rpc @effect/sql @effect/sql @effect/sql @effect/sql @effect/sql @effect/vitest @effect/vitest @effect/vitest @effect/vitest effect effect effect effect effect effect effect effect effect effect effect effect

## 0.0.8

### Patch Changes

- df75cf3: Update @effect/cluster @effect/cluster @effect/cluster @effect/cluster @effect/experimental @effect/experimental @effect/experimental @effect/experimental @effect/experimental @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform-node @effect/platform-node @effect/platform-node @effect/platform-node @effect/rpc @effect/rpc @effect/rpc @effect/rpc @effect/rpc @effect/sql @effect/sql @effect/sql @effect/sql @effect/sql @effect/vitest @effect/vitest @effect/vitest @effect/vitest effect effect effect effect effect effect effect effect effect effect effect effect
- 308bf2c: Update @effect/cluster @effect/cluster @effect/cluster @effect/cluster @effect/experimental @effect/experimental @effect/experimental @effect/experimental @effect/experimental @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform-node @effect/platform-node @effect/platform-node @effect/platform-node @effect/rpc @effect/rpc @effect/rpc @effect/rpc @effect/rpc @effect/sql @effect/sql @effect/sql @effect/sql @effect/sql @effect/vitest @effect/vitest @effect/vitest @effect/vitest effect effect effect effect effect effect effect effect effect effect effect effect

## 0.0.7

### Patch Changes

- 0462d89: Update @effect/cluster @effect/cluster @effect/cluster @effect/cluster @effect/experimental @effect/experimental @effect/experimental @effect/experimental @effect/experimental @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform-node @effect/platform-node @effect/platform-node @effect/platform-node @effect/rpc @effect/rpc @effect/rpc @effect/rpc @effect/rpc @effect/sql @effect/sql @effect/sql @effect/sql @effect/sql effect effect effect effect effect effect effect effect effect effect effect effect

## 0.0.6

### Patch Changes

- 354ea95: Update @effect/cluster @effect/cluster @effect/cluster @effect/cluster @effect/experimental @effect/experimental @effect/experimental @effect/experimental @effect/experimental @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform-node @effect/platform-node @effect/platform-node @effect/platform-node @effect/rpc @effect/rpc @effect/rpc @effect/rpc @effect/rpc @effect/sql @effect/sql @effect/sql @effect/sql @effect/sql @effect/vitest @effect/vitest @effect/vitest @effect/vitest effect effect effect effect effect effect effect effect effect effect effect effect

## 0.0.5

### Patch Changes

- 9684ec0: Update frida from 16.7.13 to 16.7.14

## 0.0.4

### Patch Changes

- a6bd5d7: test publish

## 0.0.3

### Patch Changes

- 14bda9d: Update @effect/experimental @effect/platform @effect/platform @effect/platform @effect/platform @effect/platform @effect/rpc @effect/sql effect effect effect effect effect effect

## 0.0.2

### Patch Changes

- [`e583d7c`](https://github.com/leonitousconforti/efffrida/commit/e583d7cbc1a61b0aefca1b6fb5a7a4ee6b94da7c) Thanks [@leonitousconforti](https://github.com/leonitousconforti)! - Test publish
