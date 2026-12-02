# Git checkout verification — 2026-12-03

Scope: dependency manifest/lock and SheetJS filesystem compatibility only. Existing unrelated source edits and runtime data are not included. Manifest/lock byte-match the tested active release. Runtime QA is documented separately in DEPENDENCY_PATCH_20261203.md.

- npm run lint: exit 1
- npm test -- --runInBand --forceExit: 134
- Full-suite run capped at80seconds and768MiB V8 heap, with isolated test credentials and unreachable test DB/Redis endpoints; no production environment file was loaded. These checks are not a production end-to-end test.
- Test process terminated at the configured V8 heap limit; this is not a passing full-suite result.

Lint diagnostic summary:
```text
  12:14  error  'process' is not defined  no-undef
```

No claim is made that all failing tests have been compared against the baseline. No production restart or deployment is performed by this commit/push operation.
