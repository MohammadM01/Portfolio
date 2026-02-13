# Package Management Directive

## Goal

Ensure all dependencies are secure, up-to-date, and standard.

## Policies

1.  **Standard Installation Only**: Always use `npm install <package>`.
2.  **No Legacy Peer Deps**: NEVER use `--legacy-peer-deps` or `--force`. If a conflict exists, resolve it by finding compatible versions or alternatives.
3.  **No Deprecated Packages**: Avoid packages that are flagged as deprecated in the npm registry.
4.  **Latest Stable**: Prefer the latest stable version of packages unless a specific requirement dictates otherwise.

## Workflow

- When adding a new library, checking for deprecation warnings during install.
  - If `npm WARN deprecated` appears, **STOP** and find an alternative.
- Regularly audit with `npm audit`.
