# @dsh-external/dsh-tool-model-catalog

Expose the live provider and model catalog through `list_models`, with exact-provider filtering and a timestamped cached snapshot when a complete refresh fails. Catalog membership is advisory.

Harness 0.1.6-alpha.2 supplies provider ids and model ids, names, optional descriptions and input modalities through `ctx.llm.listProviders()` and `ctx.llm.listModels()`. Capacity and output limits belong to exact-route resolution and are not inferred from catalog entries. The plugin requires no Host patch or browser assets.

## 安装与维护

构建、profile 安装、升级适配、卸载、数据保留和验证入口见 [STATE 安装维护地图](../../.intent/state/STATE.md#installation-and-maintenance-map)。STATE 区分用户要求保留的效果与当前实现；历史安装记录不代表当前部署已验证。

Build and profile command names are listed in the [root operation table](../../README.md); this directory is the only installable package coordinate.
