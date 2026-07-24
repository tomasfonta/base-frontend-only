Shared TypeScript configuration presets for the monorepo.

- `base.json` — common strict settings shared by all configs
- `react.json` — extends base for frontend apps (JSX, DOM libs, noEmit)
- `node.json` — extends base for Node services (CommonJS, decorators, node moduleResolution)

Apps extend these via `"extends": "@base-front/typescript-config/<preset>.json"`.
