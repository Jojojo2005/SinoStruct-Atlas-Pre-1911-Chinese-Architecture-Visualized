# SinoArch Atlas 数据字典 (Data Dictionary)

## 1. 核心字段定义

| 字段名 | 类型 | 含义 | 枚举值 / 示例 |
| :--- | :--- | :--- | :--- |
| `id` | String | 唯一标识符 | `case-001` |
| `name_zh` | String | 中文名称 | 承志堂 |
| `name_en` | String | 英文名称 | Chengzhi Hall |
| `type` | Enum | 建筑类型 | 民居, 官府, 皇宫, 桥梁 |
| `year_start` | Number | 始建/主要年代 (开始) | 1855 |
| `year_end` | Number | 始建/主要年代 (结束) | 1855 |
| `region` | String | 地理区域 | 安徽黄山 |
| `structure_tags` | Array | 结构要素标签 | 斗拱, 梁架, 院落, 券拱, 桥拱, 石材, 木构, 雕刻, 穿斗, 抬梁 |
| `material_tags` | Array | 建筑材料标签 | 木, 石, 砖, 瓦, 土 |
| `function_tags` | Array | 功能标签 | 居住, 行政, 礼制, 交通, 防御 |
| `summary_zh` | String | 中文简介 (100-150字) | 宏村著名的清代民居... |
| `summary_en` | String | 英文简介 (100-150字) | A famous Qing Dynasty residence... |
| `sources` | Array | 来源条目 | `[{title, author, year, link}]` |
| `media` | Array | 媒体资源 | `[{url, type, credit}]` |

## 2. 标签枚举说明

### 2.1 结构要素 (Structure Tags)
- **木构 (Timber Frame)**: 核心木结构体系
- **斗拱 (Dougong)**: 中国古代建筑特有的支撑结构
- **梁架 (Beam System)**: 抬梁式、穿斗式等
- **院落 (Courtyard)**: 空间布局核心
- **券拱 (Arch)**: 桥梁或砖石结构中的拱形

### 2.2 建筑类型 (Type)
- **民居 (Residential)**: 个人居住建筑
- **官府 (Government)**: 地方行政机构
- **皇宫 (Palace)**: 皇家建筑
- **桥梁 (Bridge)**: 交通设施
