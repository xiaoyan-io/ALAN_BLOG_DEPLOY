// ALAN BLOG 双语 Prompt 模板库 (dev_v2 本地开发版 - 6 大专业创作入口全覆盖)
export const PROMPT_TEMPLATES = [
  {
    id: "precise-edit-facade",
    entry: "精准改图",
    category: "工程可视化",
    title: "钢结构厂房立面换材与配色（锁定柱网与结构边界）",
    variables: ["外墙板材颜色/材质", "钢柱颜色", "光照时段"],
    zh: "保持原有建筑主体结构、钢柱轴网位置、门窗洞口尺寸与透视角度完全不变；仅将外墙围护板替换为银灰色哑光压型金属板，深蓝色H型钢柱与屋面檐口轮廓保留原位，自然日光照明，真实工业建筑工程摄影质感，无结构变形。",
    en: "Keep the exact structural geometry, steel column grid, window/door openings, and camera perspective completely unchanged; replace only the exterior cladding panels with matte silver-grey corrugated metal sheets while preserving the dark blue H-beam steel columns and roofline contour, natural daylight, realistic industrial architectural photography, no structural distortion.",
    checklist: [
      "钢柱数量与轴网间距未发生增减或偏移",
      "门窗洞口位置、高宽比例与原底图严格一致",
      "屋面檐口与女儿墙轮廓线无扭曲变形",
      "仅指定围护板区域发生材质/颜色替换",
      "输出图保留清晰标记，不冒充正式施工图"
    ]
  },
  {
    id: "spatial-interior-material",
    entry: "空间效果图",
    category: "空间视觉设计",
    title: "室内空间同镜头公平换材对比（锁定家具布局与主光）",
    variables: ["墙面材质", "地面材质", "主色调"],
    zh: "保持当前室内空间透视角度、窗户位置、自然光入射方向与所有家具轮廓位置完全不变；仅将背景主墙替换为温润橡木竖向格栅，地面替换为哑光浅灰微水泥，保留原有蓝绿色布艺沙发与柔和窗光阴影关系，建筑室内设计摄影质感。",
    en: "Maintain the exact interior camera perspective, window placement, natural light direction, and all furniture silhouettes and positions unchanged; replace only the feature wall with warm vertical oak wood slats and the flooring with matte light-grey microcement, preserving the existing teal fabric sofa and soft window shadow transitions, architectural interior design photography.",
    checklist: [
      "相机机位、焦距透视与原图完全重合",
      "窗光入射角度与投影方向保持一致",
      "非替换区域的家具造型与比例无漂移",
      "新材质纹理比例符合真实建筑尺度",
      "反光与漫反射符合真实物理光照"
    ]
  },
  {
    id: "product-commercial-shot",
    entry: "商品摄影",
    category: "商品商业摄影",
    title: "商业静物主图替换场景与布光（严格保护包装标签）",
    variables: ["展台材质", "背景氛围", "主光方向"],
    zh: "严格保留主体产品的外形轮廓、瓶身反光结构与所有包装印刷文字标签清晰可读，不改动任何品牌标识；将产品置于哑光浅灰石材基座上，背景为柔和暖灰渐变影棚空间，侧逆光勾勒边缘轮廓，底部保留自然接触阴影，商业静物精修摄影。",
    en: "Strictly preserve the product silhouette, bottle specular structure, and all printed package typography and labels sharp and legible without altering any branding; place the product on a matte light-grey stone plinth against a soft warm-grey gradient studio backdrop, rim lighting defining edges, natural contact shadow at the base, high-end commercial product photography.",
    checklist: [
      "包装文字、Logo 与细小标识 100% 可读无乱码",
      "产品外轮廓边缘干净无锯齿或背景渗色",
      "底部接触阴影自然贴合展台平面",
      "透明/半透明材质折射符合背景色调",
      "主体比例未发生拉伸或透视畸变"
    ]
  },
  {
    id: "portrait-natural-retouch",
    entry: "人物修图",
    category: "人物视觉设计",
    title: "专业人像更换背景与光影匹配（保留自然肤质与发丝）",
    variables: ["目标背景环境", "服装色调", "景深程度"],
    zh: "严格保留人物五官特征、自然皮肤纹理、毛孔细节与发丝边缘，不进行过度磨皮或脸型修改；将背景替换为现代简约工作室虚化环境，使背景侧窗光方向与人物面部受光方向完全一致，浅景深自然虚化，专业商业人像摄影。",
    en: "Strictly preserve the subject's facial features, natural skin texture, pore details, and fine hair edges without over-smoothing or altering facial structure; replace the background with a softly blurred modern minimalist studio environment, matching the background side-window light direction to the facial lighting, shallow depth of field, professional editorial portrait photography.",
    checklist: [
      "五官比例、神态与身份特征完全一致",
      "保留真实皮肤质感，无塑料感过度磨皮",
      "发丝与衣领边缘抠图自然，无白边或背景残留",
      "人物面部受光方向与新背景光源逻辑一致",
      "景深过渡自然，符合真实镜头光学特征"
    ]
  },
  {
    id: "video-single-shot-motion",
    entry: "AI 视频创作",
    category: "AI 视频与运镜",
    title: "单镜头空间/工程展示运镜（锁定起始帧与稳定节奏）",
    variables: ["镜头运动方式", "时长节奏", "主体动态"],
    zh: "以输入参考图为严格起始帧，保持建筑结构、材质与光线稳定不闪烁；摄影机沿水平滑轨缓慢向右平滑推进（Dolly Right），镜头高度保持不变，窗外自然光影随时间微微流动，电影级稳定器质感，5秒单镜头无切镜，结束帧画面完整居中。",
    en: "Use the input reference image as the exact starting frame, keeping architectural geometry, textures, and lighting stable without flickering; the camera performs a slow, smooth horizontal dolly right movement at a constant eye-level height, subtle natural sunlight shifting across surfaces, cinema stabilizer smoothness, single continuous 5-second shot with no cuts, balanced ending frame.",
    checklist: [
      "前 0.5 秒起始帧与原参考图高度一致",
      "运镜轨迹平滑单一，无多指令冲突导致的抽搐",
      "主体结构与文字在运动过程中无融化变形",
      "光影闪烁控制在可接受范围内",
      "结束帧构图完整，可直接用于剪辑拼接"
    ]
  },
  {
    id: "visual-qa-audit-record",
    entry: "视觉质量审核",
    category: "AI 自动化",
    title: "工程与商业视觉交付物 5 项人工验收标准单",
    variables: ["项目编号", "底图版本", "审核结论"],
    zh: "【视觉质量人工验收记录】1. 结构与轮廓锁定：核对原图与生成图叠加后的关键轴线、洞口、产品外轮廓是否零偏移；2. 局部修改边界：确认仅目标材质/背景发生变更，非修改区零污染；3. 物理光影一致：主光方向、接触阴影与材质反光符合逻辑；4. 细节可读性：文字、纹理与边缘无 AI 伪影；5. 资产隔离标注：未获工程签字前统一保留讨论参考水印。",
    en: "[Visual Quality Human QA Record] 1. Structural & Contour Lock: Verify zero shift in key grids, openings, or product silhouettes when overlaid with source; 2. Edit Boundary Isolation: Confirm changes are strictly confined to target materials/background; 3. Physical Lighting Consistency: Key light direction, contact shadows, and reflections are coherent; 4. Detail Legibility: Text, textures, and edges are free of AI artifacts; 5. Asset Isolation Tag: Retain reference-only watermark prior to formal engineering sign-off.",
    checklist: [
      "已完成原图/生成图左右滑块叠加对比",
      "已核对参考源文件名与提示词版本号",
      "已确认无任何未经授权的尺寸/结构改动",
      "已记录输出文件路径并归档至对应目录",
      "人工最终判定（PASS / REWORK）已签字确认"
    ]
  }
];
export const ENGINEERING_EXTRA_TEMPLATES = [
  {
    id: "win-crown-facade",
    titleZh: "WIN_CROWN 厂房立面视觉方案",
    titleEn: "WIN_CROWN Workshop Facade Visual Option",
    category: "工程可视化",
    keepRulesZh: ["锁定 39ft×178ft 轮廓与 16 根主柱排布", "保留门窗洞口与屋面坡度", "标注 FOR DISCUSSION ONLY"],
    keepRulesEn: ["Lock 39ft x 178ft envelope and 16-column grid", "Preserve openings and roof slope", "Mark FOR DISCUSSION ONLY"],
    promptZh: "基于参考底图与现场实测边界，保持单层钢结构生产厂房几何结构及地面标高完全不变；仅调整外墙围护与钢柱配色为【目标材质与配色】，采用【光影条件】呈现；严禁擅自改动柱网、开间与结构节点（FOR DISCUSSION ONLY）。",
    promptEn: "Keep the single-story steel-structure workshop geometry, 16-column rhythm, openings, and datum locked to the reference. Update only cladding and column finishes to [TARGET_FINISH] under [LIGHTING] without altering bays or structure (FOR DISCUSSION ONLY)."
  },
  {
    id: "boss-electrical",
    titleZh: "BOSS 电气工程现场与方案可视化",
    titleEn: "BOSS Electrical Engineering Site & Layout Visual",
    category: "AI 自动化",
    keepRulesZh: ["保留柜体结构、仪表与线缆走向", "保持警示标识与铭牌清晰可辨", "不改动电气安全间距与真实状态"],
    keepRulesEn: ["Preserve enclosure, meters, and cable routing", "Keep warning labels and tags legible", "Do not alter clearances or device states"],
    promptZh: "以参考电气现场或方案图为基准，保持柜体、开关仪表、桥架与标识位置准确；仅调整【目标优化项】至【预期画面状态】，严禁虚构器件或篡改指示状态。",
    promptEn: "Using the reference electrical view, keep enclosures, breakers, trays, and labels accurate while adjusting [TARGET_ADJUSTMENT] to [EXPECTED_STATE] without fabricating parts or changing states."
  }
];

export const ALL_TEMPLATES = [
  ...(typeof PROMPT_TEMPLATES !== "undefined" ? PROMPT_TEMPLATES : []),
  ...(typeof TEMPLATES !== "undefined" ? TEMPLATES : []),
  ...(typeof ENGINEERING_EXTRA_TEMPLATES !== "undefined" ? ENGINEERING_EXTRA_TEMPLATES : [])
];
