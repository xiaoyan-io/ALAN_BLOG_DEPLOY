// ALAN BLOG 核心知识库模块 (dev_v2 本地开发版 - 完整 9 篇文章)
export const ARTICLES = [
  {
    id: "steel-facade-edit",
    category: "工程可视化",
    title: "钢结构厂房立面 AI 改图实战：如何在换材与配色中守住柱网与结构边界",
    date: "2026.12.06",
    version: "V1.0",
    readTime: "6 分钟阅读",
    cover: "./assets/facade.webp",
    summary: "结合 WIN_CROWN 单层钢结构生产厂房推进经验，梳理 Track A 视觉表现与 Track B 工程几何隔离原则、底图选型优先级、中英文变更单提示词模板及 5 项验收清单。",
    sections: [
      {
        heading: "一、双轨隔离原则：视觉表现（Track A）绝不污染工程几何（Track B）",
        body: "在单层钢结构厂房方案汇报中，业主需要直观看到不同金属围护板色彩与立面分格效果，但施工图阶段必须严格遵循结构工程师签字底图。所有 AI 改图仅用于视觉沟通（Track A），严禁直接从渲染图反推钢柱截面、轴线间距或门窗洞口尺寸。"
      },
      {
        heading: "二、底图选型优先级",
        body: "1. 优先选用真实拍摄的已完工主体钢架现场照片（视角真实、透视锁定）；2. 其次选用 CAD 导出的正立面/轴测线稿底图；3. 严禁使用无比例草图直接生成汇报效果图。"
      },
      {
        heading: "三、中英文变更单提示词模板",
        promptZh: "保持原有建筑主体结构、钢柱轴网位置、门窗洞口尺寸与透视角度完全不变；仅将外墙围护板替换为银灰色哑光压型金属板，深蓝色H型钢柱与屋面檐口轮廓保留原位，自然日光照明，真实工业建筑工程摄影质感。",
        promptEn: "Keep the exact structural geometry, steel column grid, window/door openings, and camera perspective completely unchanged; replace only the exterior cladding panels with matte silver-grey corrugated metal sheets while preserving the dark blue H-beam steel columns and roofline contour, natural daylight, realistic industrial architectural photography."
      }
    ],
    checklist: [
      "钢柱数量与轴网间距未发生增减或偏移",
      "门窗洞口位置、高宽比例与原底图严格一致",
      "屋面檐口与女儿墙轮廓线无扭曲变形",
      "仅指定围护板区域发生材质/颜色替换",
      "输出图保留讨论参考标记，不冒充正式施工图"
    ]
  },
  {
    id: "ai-precise-editing",
    category: "精准图像编辑",
    title: "AI 精准改图：从普通提示词到专业视觉控制",
    date: "2026.12.06",
    version: "V1.0",
    readTime: "8 分钟阅读",
    cover: "./assets/studio.webp",
    summary: "从锁定构图到局部换材，把「改得更高级」拆成可执行、可检查的视觉指令。",
    sections: [
      {
        heading: "一、为什么「改得更高级」在 AI 面前是无效指令",
        body: "模糊的形容词会让模型同时重绘构图、透视与主体比例。专业视觉控制的核心在于把指令拆解为：锁定不变区（Lock）+ 唯一变量区（Change）+ 物理光照条件（Lighting）+ 质检边界（Constraint）。"
      },
      {
        heading: "二、四段式结构化指令公式",
        promptZh: "【锁定】保持当前相机机位、透视角度、窗户框架与沙发轮廓完全不变；【修改】仅将背景主墙替换为温润橡木竖向格栅；【光线】维持左侧大面窗自然侧光与柔和地面投影；【约束】无结构畸变，建筑室内摄影质感。",
        promptEn: "Lock exact camera angle, perspective, window frames, and sofa silhouette; Change only the main feature wall to warm vertical oak wood slats; Lighting consistent with left window daylight and soft floor shadows; Constraint zero structural distortion, architectural interior photography."
      }
    ],
    checklist: [
      "非修改区域的构图与透视线与原图完全重合",
      "修改边缘过渡自然，无重影或涂抹痕迹",
      "新材质反光与原有光源方向一致",
      "细节纹理符合真实物理尺度",
      "已保留原始底图与提示词版本号用于溯源"
    ]
  },
  {
    id: "interior-material-swap",
    category: "空间视觉设计",
    title: "室内效果图换材：怎样让方案比得公平",
    date: "2026.12.06",
    version: "V1.0",
    readTime: "4 分钟阅读",
    cover: "./assets/materials.webp",
    summary: "用同一个镜头、同一束光比较材质，让评审可以直接讨论纹理、色偏和反光。",
    sections: [
      {
        heading: "一、控制变量法：多方案比选的前提",
        body: "做材料样板或空间方案比选时，如果每次换材质都连带改变了视角和灯光，评审就无法判断到底是材质更好看还是灯光更讨巧。必须固定同一张底图、同一束主光方向，只替换单一表面材质。"
      },
      {
        heading: "二、公平换材双语模板",
        promptZh: "保持同一镜头机位、斜射窗光角度与所有家具陈设不变，仅将桌面与墙面饰面替换为哑光浅灰微水泥（与天然橡木实木板对比），保留真实漫反射与材质肌理。",
        promptEn: "Keep identical camera viewpoint, angled window light, and all furniture unchanged; replace only the surface finish with matte light-grey microcement, preserving realistic diffuse reflection and surface grain."
      }
    ],
    checklist: [
      "对比组使用 100% 相同的机位与裁切比例",
      "环境光色温与主光入射角保持一致",
      "材质接缝与木纹/石纹走向符合施工逻辑",
      "无额外增减软装摆件干扰评审",
      "输出文件按材质编号清晰命名"
    ]
  },
  {
    id: "facade-grid-control",
    category: "工程可视化",
    title: "建筑立面改图：怎样守住轴网和开口",
    date: "2026.12.06",
    version: "V1.0",
    readTime: "4 分钟阅读",
    cover: "./assets/facade.webp",
    summary: "从底图选取控制点，用叠图核对轴线、洞口与屋面轮廓，再提交配色方案。",
    sections: [
      {
        heading: "一、立面改图最常见的三大翻车点",
        body: "AI 在处理大面积建筑立面时，极易擅自增加窗户数量、拉宽柱距或改变屋面坡度。必须在提示词中显式声明门窗数量与结构网格锁定，并在出图后与原图做半透明叠加比对。"
      }
    ],
    checklist: [
      "立面开窗数量与排布规律与原建筑一致",
      "柱网中心线叠加误差在视觉可接受范围内",
      "女儿墙与雨篷挑出长度未发生畸变",
      "外墙分缝线对齐结构柱位",
      "配色方案附带标准色卡参考"
    ]
  },
  {
    id: "four-conditions-generation",
    category: "AI 图像生成",
    title: "AI 图像生成：用四个条件写清画面",
    date: "2026.12.06",
    version: "V1.0",
    readTime: "3 分钟阅读",
    cover: "./assets/studio-small.webp",
    summary: "先写主体、用途、构图和光线，用尺寸与验收条件收尾。",
    sections: [
      {
        heading: "一、四条件提示词骨架",
        body: "从零生成概念参考图时，按「1. 核心主体与材质 → 2. 使用场景与用途 → 3. 镜头构图与景别 → 4. 光影氛围与画幅比例」四个固定顺序编写，能大幅减少废片率。"
      }
    ],
    checklist: [
      "主体描述具体到材质与颜色，不堆砌空洞词",
      "明确画面景别（特写/中景/全景）与视角",
      "光源方向与时间段清晰统一",
      "输出比例匹配目标展示终端（16:9 / 3:2 / 4:5）",
      "无多余肢体、文字乱码或逻辑穿帮"
    ]
  },
  {
    id: "commercial-product-photo",
    category: "商品商业摄影",
    title: "商品商业摄影：让边缘、反光和标签可核对",
    date: "2026.12.06",
    version: "V1.0",
    readTime: "3 分钟阅读",
    cover: "./assets/work-product.webp",
    summary: "明确背景和主光的改变范围，再用轮廓、接触阴影与可读文字复核。",
    sections: [
      {
        heading: "一、商业商品图的第一红线：包装文字零篡改",
        body: "在替换商品展台与影棚背景时，必须锁定瓶身与包装标签区域。验收时需放大至 100% 检查品牌 Logo、成分表小字及瓶底接触阴影是否自然贴合。"
      }
    ],
    checklist: [
      "包装印刷文字、Logo 清晰锐利无扭曲",
      "产品边缘抠图干净，无背景杂色渗入",
      "展台接触面有真实软阴影，无悬浮感",
      "玻璃/金属高光与新环境光向匹配",
      "商品长宽比例与实物严格一致"
    ]
  },
  {
    id: "portrait-natural-skin",
    category: "人物视觉设计",
    title: "人物视觉设计：换背景时怎样保留自然肤质",
    date: "2026.12.06",
    version: "V1.0",
    readTime: "3 分钟阅读",
    cover: "./assets/work-portrait.webp",
    summary: "先保住五官、肤色和发丝，再匹配背景的光向与景深。",
    sections: [
      {
        heading: "一、拒绝塑料感：保留真实皮肤纹理与环境光融合",
        body: "人像换背景最怕人物像贴纸一样浮在背景上。关键在于让背景虚化程度（景深）与人物镜头焦段一致，并确保背景侧窗光方向与人物面部受光面完全吻合。"
      }
    ],
    checklist: [
      "五官特征与神态与原人像高度一致",
      "保留自然皮肤毛孔质感，无过度磨皮",
      "发丝边缘过渡细腻，无白边或锯齿",
      "面部受光方向与背景光源逻辑统一",
      "背景虚化自然，符合真实镜头光学特征"
    ]
  },
  {
    id: "video-single-shot",
    category: "AI 视频与运镜",
    title: "AI 视频创作：用单镜头写清主体与运镜",
    date: "2026.12.06",
    version: "V1.0",
    readTime: "4 分钟阅读",
    cover: "./assets/work-video.webp",
    summary: "从起始帧、移动方向、节奏和结束帧写起，拿一套中英文运镜模板开始。",
    sections: [
      {
        heading: "一、单镜头运镜铁律：一次只给一个明确运动方向",
        body: "在图生视频（Image-to-Video）中，同时写推镜头、摇镜头和主体剧烈动作极易导致建筑或产品结构融化。标准写法是锁定高质量起始帧，只指定单一平滑滑轨运镜。"
      },
      {
        heading: "二、单镜头运镜双语模板",
        promptZh: "以输入参考图为严格起始帧，保持建筑结构与光线稳定；摄影机沿水平滑轨缓慢向右平滑推进，镜头高度不变，窗外阳光微动，5秒单镜头无切镜，结束帧画面居中稳定。",
        promptEn: "Use the input reference image as the exact starting frame, keeping architectural geometry and lighting stable; camera performs a slow smooth horizontal dolly right at constant eye-level, subtle sunlight shift, single continuous 5-second shot with no cuts, balanced ending frame."
      }
    ],
    checklist: [
      "起始帧与参考图完全吻合无跳变",
      "运镜轨迹单一平滑，无抖动抽搐",
      "主体结构与边缘在运动中保持刚性不融化",
      "画面无明显频闪或色温突变",
      "结束帧构图完整，便于后期剪辑拼接"
    ]
  },
  {
    id: "ai-automation-human-qa",
    category: "AI 自动化",
    title: "AI 自动化：给视觉任务加上人工验收",
    date: "2026.12.06",
    version: "V1.0",
    readTime: "3 分钟阅读",
    cover: "./assets/materials.webp",
    summary: "把参考源、提示词版本、输出路径和验收结果放到同一条记录。",
    sections: [
      {
        heading: "一、做审分离：自动化流水线的最后一道防线",
        body: "批量生成视觉素材时，如果没有版本台账与人工验收卡点，未核实的错误图很容易混入正式汇报或采购附件。每条交付物必须绑定：参考源文件名、提示词版本号、输出路径、5 项质检结果与人工签字状态。"
      }
    ],
    checklist: [
      "已登记原始底图/参考源准确文件名",
      "已绑定对应的提示词模板 ID 与版本号",
      "已执行原图与生成图左右滑块叠加对比",
      "已归档至独立版本目录，未覆盖历史资产",
      "人工验收结论（PASS / REWORK）已明确记录"
    ]
  }
];