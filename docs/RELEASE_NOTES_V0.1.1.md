# PocketForge Relay v0.1.1: Readable Logs

Published as Git tag `v0.1.1` on 2026-12-28 ([GitHub release](https://github.com/sheryloe/pocketforge-relay/releases/tag/v0.1.1)).

PocketForge Relay v0.1.1 is a small patch release that makes job logs easier
to read on a phone. There are no protocol, configuration, or API changes, and
job data written by v0.1.0 stays compatible.

## Fixed

- Log timestamps stay on one line in 12-hour locales. At 390 px, times such as
  `10:34:01 PM` and `오후 10:34:01` used to wrap and double the height of each
  row (#38, fixed by @NeonKern3l in #41).
- Jobs that clone a tag no longer log about a dozen lines of Git's
  detached-HEAD advice (#37).

## Changed

- The service worker cache name follows the release version, so installed PWAs
  drop the v0.1.0 cache after they update.
- The release check reads the notes for the version in `package.json`, and a
  test fails if any displayed version is left behind.

## Upgrade

Pull the new version and restart the relay. If the PWA is already open on your
phone, reload it once.

## Executed evidence

- 187 automated tests, syntax checks, and the release-metadata contract: `PASS`
- the candidate relay cloned its own GitHub branch and ran `npm ci` and all 187
  tests through the `npm-test` preset: `PASS`
- 390 x 844 log review in English, Korean, and Japanese: `PASS`
- job history and artifacts written before this version stay readable: `PASS`

## Known limitations

The v0.1.0 limitations still apply:

- The process runner is not a hardened sandbox. Use only trusted repositories
  and trusted networks.
- Real Docker daemon execution, live GitHub Actions cancellation,
  private-repository access, Android SDK/JDK builds, physical-device runs, and
  the external AI provider path are `NOT RUN`.
- A real project-specific CMake build is `NOT RUN` as a `PASS` claim. One
  attempt cloned the project but failed at configure, because the test host's
  pre-release CMake crashes even outside the relay.

## License

Apache License 2.0. See [`LICENSE`](../LICENSE).

Commands and evidence are recorded in [`VERIFICATION.md`](VERIFICATION.md).
