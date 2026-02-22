export const translations = {
  zh: {
    app: {
      title: 'SinoArch Atlas',
      subtitle: '中国古代建筑交互可视化学习平台',
      version: 'v1.2'
    },
    nav: {
      home: '首页',
      library: '案例库',
      overview: '可视化',
    },
    home: {
      hero: {
        title_prefix: 'SINOARCH',
        title_suffix: 'ATLAS',
        subtitle: '中国古代建筑交互可视化学习平台',
        description: '欢迎，全球学习者！开启您的中国古代（1911年前）建筑结构逻辑与空间美学之旅。',
        tags: 'HSK3+ 友好 • 专家核实 • 交互式 3D',
        start_btn: '开始旅程'
      },
      roadmap: {
        badge: '初学者路线图',
        title: '如何开始学习？',
        subtitle: '跟随这3步指南，从宏观历史到微观细节构建您的知识体系。',
        steps: {
          1: {
            step: '第 1 步',
            title: '宏观视野',
            sub: 'The Big Picture',
            desc: '了解时间线与地理分布。',
            btn: '查看地图'
          },
          2: {
            step: '第 2 步',
            title: '经典入门',
            sub: 'Start with a Classic',
            desc: '深入探索中国第一国宝。',
            btn: '参观佛光寺'
          },
          3: {
            step: '第 3 步',
            title: '自由探索',
            sub: 'Browse Collection',
            desc: '探索 15 个精选杰作。',
            btn: '探索案例库'
          }
        }
      },
      compliance: {
        title: '合规声明 Compliance',
        scope_label: '范围',
        scope_text: '仅包含 1911 年前的中国古代建筑（民居、官府、皇宫、桥梁、宗教、防御）。',
        note_label: '注意',
        note_text: '明确排除 1911 年以后的建筑及非典型历史结构。数据源自权威学术文献。'
      },
      ai: {
        title: 'AI 增强学习 AI Usage',
        description: '本项目深度整合通义千问 (Qwen) 大模型，辅助生成术语卡片与多语言解释。所有内容均通过专家级人工核实，确保学术准确性与教学适用性，完美适配 HSK3+ 学习路径。',
        tags: {
          hsk: 'HSK3 Friendly',
          expert: 'Expert Verified'
        }
      }
    },
    list: {
      header: {
        badge: 'Case Archive',
        title: '建筑案例库',
        description: '深度解析 15 个精选古代建筑案例，通过结构、空间与功能的交织，探索华夏建筑之美。',
        selected_cases: 'Selected Cases'
      },
      filters: {
        search_placeholder: '搜索名称、地域或关键词...',
        types: {
          all: '全部类型',
          civil: '民居',
          bridge: '桥梁',
          official: '官府',
          palace: '皇宫',
          religious: '宗教',
          defense: '防御'
        },
        materials: {
          all: '全部材质',
          wood: '木',
          stone: '石',
          brick: '砖',
          earth: '土'
        },
        clear: '清除筛选',
        no_results_title: '未找到相关案例',
        no_results_desc: '尝试更换搜索词或调整筛选条件。'
      }
    },
    overview: {
      header: {
        title: '文化规律发现工具',
        title_en: 'Cultural Pattern Discovery Tool',
        description: '不要只看数据——要理解中国建筑背后的“为什么”。使用此工具探索宏观模式及其文化意义。',
        current_view: '当前视图',
        all_regions: '全国视图',
        cases: '案例',
        reset_filter: '重置视图',
        filter_desc: '已筛选显示该地区的建筑分布、年代跨度及结构流向。',
      },
      charts: {
        timeline: {
          title: '建筑年代分布',
          subtitle: 'TEMPORAL',
          xAxis: '年份',
          yAxis: '年代',
          series: '建筑',
          interpretive: {
            what_you_see: '大多数现存木构建筑（橙/棕色点）集中在宋、辽、金、元时期（10-14世纪）。',
            cultural_meaning: '这反映了木构建筑技术的成熟（如斗拱的标准化）以及这些时期强大的国家/宗教赞助。',
          }
        },
        geo: {
          title: '地理空间分布',
          subtitle: 'SPATIAL',
          interpretive: {
            what_you_see: '山西（北部）有一个密集的集群，江南地区（东南部）有次级集群。',
            cultural_meaning: '山西干燥的气候使其成为早期木构建筑的“地上博物馆”。南方集群反映了后世经济向长江流域的转移。',
          }
        },
        matrix: {
          title: '结构要素关系矩阵',
          subtitle: 'STRUCTURAL',
          xAxis: '类型',
          yAxis: '结构标签',
          interpretive: {
            what_you_see: '像“斗拱”这样的复杂元素与宫殿和寺庙类型密切相关，而在简单的民居中则不存在。',
            cultural_meaning: '建筑是一种地位象征。《营造法式》根据社会等级严格规范了结构复杂度。',
          }
        },
        sankey: {
          title: '材质与逻辑流向',
          subtitle: 'LOGICAL',
          interpretive: {
            what_you_see: '强流向：“木”→“抬梁”→“宫殿/寺庙”；“石”→“拱”→“桥梁”。',
            cultural_meaning: '材质决定结构。尽管木材易腐烂，但因其灵活性而被选为“居住”空间，而石头则保留给桥梁等“永恒”的基础设施。',
          }
        },
        interpretive_layer: {
          what_you_see: '现象',
          cultural_meaning: '文化内涵',
          example: '典型案例',
        }
      }
    },
    detail: {
      back_to_archive: '返回案例库',
      case_not_found: '案例未找到',
      back_to_list: '返回列表',
      visual_assets_pending: '视觉资源待更新',
      image_counter: '图片',
      region: '地区',
      period: '时期',
      summary: '简介',
      ai_glossary: {
        title: 'AI 术语库',
        badge: 'HSK3+',
        footer: '专家核实 AI 内容 • 基于 HSK3+ 词汇体系',
        tap_to_learn: '点击了解更多'
      },
      references: '学术来源',
      author: '作者',
      year: '年份'
    },
    footer: {
      copyright: '© 2026 中国古代建筑交互可视化学习平台',
      privacy: '隐私政策',
      terms: '服务条款',
      contact: '联系我们',
      system: '系统运行中'
    }
  },
  en: {
    app: {
      title: 'SinoArch Atlas',
      subtitle: 'Interactive Visualization of Ancient Chinese Architecture',
      version: 'v1.2'
    },
    nav: {
      home: 'Home',
      library: 'Library',
      overview: 'Overview',
    },
    home: {
      hero: {
        title_prefix: 'SINOARCH',
        title_suffix: 'ATLAS',
        subtitle: 'Interactive Visualization of Ancient Chinese Architecture',
        description: 'Welcome, global learners! Start your journey into the structural logic and spatial aesthetics of ancient China (pre-1911).',
        tags: 'HSK3+ Friendly • Expert Verified • Interactive 3D',
        start_btn: 'Start Your Journey'
      },
      roadmap: {
        badge: "Beginner's Roadmap",
        title: 'How to Start Learning?',
        subtitle: 'Follow this 3-step guide to build your knowledge from macro history to micro details.',
        steps: {
          1: {
            step: 'Step 1',
            title: 'The Big Picture',
            sub: '宏观视野',
            desc: 'Understand the timeline & geography.',
            btn: 'View Map'
          },
          2: {
            step: 'Step 2',
            title: 'Start with a Classic',
            sub: '经典入门',
            desc: "Deep dive into China's No.1 Treasure.",
            btn: 'Visit Foguang Temple'
          },
          3: {
            step: 'Step 3',
            title: 'Browse Collection',
            sub: '自由探索',
            desc: 'Explore 15 curated masterpieces.',
            btn: 'Explore Library'
          }
        }
      },
      compliance: {
        title: 'Compliance',
        scope_label: 'Scope',
        scope_text: 'Includes only ancient Chinese architecture before 1911 (Civil, Official, Palace, Bridge, Religious, Defense).',
        note_label: 'Note',
        note_text: 'Explicitly excludes post-1911 architecture and atypical historical structures. Data sourced from authoritative academic literature.'
      },
      ai: {
        title: 'AI Usage',
        description: 'This project deeply integrates the Qwen large model to assist in generating term cards and multilingual explanations. All content is expertly verified to ensure academic accuracy and pedagogical suitability, perfectly adapted for HSK3+ learning paths.',
        tags: {
          hsk: 'HSK3 Friendly',
          expert: 'Expert Verified'
        }
      }
    },
    list: {
      header: {
        badge: 'Case Archive',
        title: 'Architecture Library',
        description: 'Deeply analyze 15 selected ancient architecture cases, exploring the beauty of Chinese architecture through the interweaving of structure, space, and function.',
        selected_cases: 'Selected Cases'
      },
      filters: {
        search_placeholder: 'Search name, region or keywords...',
        types: {
          all: 'All Types',
          civil: 'Civil',
          bridge: 'Bridge',
          official: 'Official',
          palace: 'Palace',
          religious: 'Religious',
          defense: 'Defense'
        },
        materials: {
          all: 'All Materials',
          wood: 'Wood',
          stone: 'Stone',
          brick: 'Brick',
          earth: 'Earth'
        },
        clear: 'Clear Filters',
        no_results_title: 'No cases found',
        no_results_desc: 'Try changing search terms or adjusting filters.'
      }
    },
    overview: {
      header: {
        title: '文化规律发现工具',
        title_en: 'Cultural Pattern Discovery Tool',
        description: 'Don\'t just look at data—understand the "Why" behind Chinese architecture. Use this tool to explore macro patterns and their cultural significance.',
        current_view: 'Current View',
        all_regions: 'All Regions',
        cases: 'Cases',
        reset_filter: 'Reset Filter',
        filter_desc: 'Showing filtered data for this region.',
      },
      charts: {
        timeline: {
          title: 'Timeline Distribution',
          subtitle: 'TEMPORAL',
          xAxis: 'Year',
          yAxis: 'Era',
          series: 'Building',
          interpretive: {
            what_you_see: 'Most surviving wooden structures (orange/brown dots) are clustered in the Song, Liao, Jin, and Yuan dynasties (10th-14th century).',
            cultural_meaning: 'This reflects the maturity of timber construction techniques (e.g., standardisation of Dougong) and strong state/religious patronage during these periods.',
          }
        },
        geo: {
          title: 'Spatial Distribution',
          subtitle: 'SPATIAL',
          interpretive: {
            what_you_see: 'A dense cluster in Shanxi (North) and a secondary cluster in the Jiangnan region (Southeast).',
            cultural_meaning: 'Shanxi\'s dry climate turned it into a \'Museum on Ground\' for early wood structures. The southern cluster reflects the economic shift to the Yangtze region in later dynasties.',
          }
        },
        matrix: {
          title: 'Structural Elements Matrix',
          subtitle: 'STRUCTURAL',
          xAxis: 'Type',
          yAxis: 'Tag',
          interpretive: {
            what_you_see: 'Complex elements like \'Dougong\' (Brackets) strongly correlate with Palace and Temple types, while absent in simple Civil Dwellings.',
            cultural_meaning: 'Architecture was a status symbol. The \'Code of Building Standards\' (Yingzao Fashi) strictly regulated structural complexity based on social hierarchy.',
          }
        },
        sankey: {
          title: 'Material & Logic Flow',
          subtitle: 'LOGICAL',
          interpretive: {
            what_you_see: 'Strong flows: \'Wood\' → \'Beam-Lift\' → \'Palace/Temple\'; \'Stone\' → \'Arch\' → \'Bridge\'.',
            cultural_meaning: 'Material dictates structure. Wood was chosen for \'living\' spaces (flexibility) despite decay, while Stone was reserved for \'eternal\' infrastructure like bridges.',
          }
        },
        interpretive_layer: {
          what_you_see: 'What You See',
          cultural_meaning: 'Cultural Meaning',
          example: 'Example',
        }
      }
    },
    detail: {
      back_to_archive: 'Back to Archive',
      case_not_found: 'Case not found',
      back_to_list: 'Back to list',
      visual_assets_pending: 'Visual Assets Pending',
      image_counter: 'IMAGE',
      region: 'Region',
      period: 'Period',
      summary: 'Summary',
      ai_glossary: {
        title: 'AI Glossary',
        badge: 'HSK3+',
        footer: 'Expert-Verified AI Content • HSK3+ Friendly',
        tap_to_learn: 'Tap to learn more'
      },
      references: 'References',
      author: 'Author',
      year: 'Year'
    },
    footer: {
      copyright: '© 2026 Interactive Visualization of Ancient Chinese Architecture',
      privacy: 'Privacy',
      terms: 'Terms',
      contact: 'Contact',
      system: 'System Operational'
    }
  }
};

export type Language = 'zh' | 'en';
export type TranslationKey = keyof typeof translations.zh;
