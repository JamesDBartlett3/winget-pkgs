# Bitwig Studio shard handoff

This folder contains the Anthelion shard for `bitwig.bitwig`. Copy `shards/bitwig.bitwig.ts`
into the `shards/` directory of the Anthelion fork.

The shard extracts the version by matching `Bitwig Studio <version>` on
`https://www.bitwig.com/download/`. It uses the official versioned Windows installer paths:

- x64: `https://www.bitwig.com/dl/Bitwig%20Studio/{version}/installer_windows/`
- arm64: `https://www.bitwig.com/dl/Bitwig%20Studio/{version}/installer_windowsarm/`

This logic is derived from `Tools/Update-BitwigManifest.ps1` in this repository.

Test in an Anthelion checkout with:

```sh
bun test:shard bitwig.bitwig --dry-run
```
