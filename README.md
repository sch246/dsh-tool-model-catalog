# dsh-tool-model-catalog workspace

This repository keeps its independent Git history and intent map. The installable plugin is [packages/dsh-tool-model-catalog](packages/dsh-tool-model-catalog/README.md); the root is a private development workspace. Begin with [STATE](.intent/state/STATE.md) for effects, target prerequisites, data preservation and Host patch ownership.

Set `DSH_CHECKOUT`, `DSH_HOME` and `DSH_PROFILE` explicitly for profile operations. This source targets Harness 0.1.6-alpha.2. Build links only declared peers from the selected checkout and uses its prepared declarations; prepare local development tools explicitly with `pnpm install --ignore-scripts`. Peer auto-installation is disabled. Commands do not install build dependencies automatically.

| Entry from this root | Effect |
| --- | --- |
| `npm test` | Run the repository's Node tests. |
| `npm run build` | Build the child package; requires `DSH_CHECKOUT`. |
| `npm run typecheck` | Check the owning compiler programs. |
| `npm run setup` | Check the selected profile. |
| `npm run setup -- --install` | Install `packages/dsh-tool-model-catalog/` through the selected Host CLI and verify profile resolution. |
| `npm run inspect` | Read dependency, lockfile, resolved path and Bundle state without changing the profile. |
| `npm run remove` | Check removal state. |
| `npm run remove -- --remove` | Remove the profile package and verify its absence. |

The root is not a plugin coordinate. Migrate existing root links with the setup transaction after preparing the child package; update external source/build aliases in their owning repositories. Package versions, npm identities, exports and feature data remain independent. This plugin owns no Host patch or browser assets. No script restarts a service. Self-owned code is MIT.
