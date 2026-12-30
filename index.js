// index.js - S26 Ultra 内娱追星小手机 Pro (v2.5.0 微博底部导航重构 + 微博消息页char暧昧私联互动)
(function () {
'use strict';

// index.js - S26 Ultra K-POP 副API悬浮小手机 (单文件自包含主入口 v2.0.0-Pro)
const MODULE_META = [
    { key: 'calendar', label: '日程与备忘', short: '日程', tag: '[CalendarWidget' },
    { key: 'tw', label: '微博', short: '微博', tag: '[Weibo]' },
    { key: 'tq', label: '豆瓣小组', short: '豆瓣', tag: '[Douban]' },
    { key: 'pn', label: 'Bubble 泡泡', short: '泡泡', tag: '[Bubble]' },
    { key: 'kt', label: '微信', short: '微信', tag: '[WeChat]' },
    { key: 'ins', label: '小红书', short: '小红书', tag: '[Xiaohongshu]' },
    { key: 'tk', label: '抖音', short: '抖音', tag: '[Douyin]' },
    { key: 'yt', label: 'B站', short: 'B站', tag: '[Bilibili]' }
];

const BUILTIN_STICKERS = [
    {
        "name": "小狗哭泣",
        "id": "rpWLvR1r/1-shui-yang-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "兔子泫然欲泣",
        "id": "25vfPLQv/2-shui-yang-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "我想回家..",
        "id": "g21WSHZw/bu-kan-yi-ji-de-ma-shu-3-shi-tu-tu-jiang-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "举牌救命",
        "id": "GpY1ZTFc/bu-kan-yi-ji-de-ma-shu-7-shi-tu-tu-jiang-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "45°仰天",
        "id": "T3B67JDR/bu-kan-yi-ji-de-ma-shu-8-shi-tu-tu-jiang-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "我在世界上最喜欢你",
        "id": "wjnpfQsw/ni-can-le-zhui-ru-ai-he-le-8-galaxyyy-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "确实是帅气的脸蛋",
        "id": "QdFDJyV2/ni-can-le-zhui-ru-ai-he-le-9-galaxyyy-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "揉揉兔头",
        "id": "YSgwJL6S/jiu-zhe-yang-meng-meng-de-kan-zhe-ni-1-bao-damomo-cha-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "兔子哭成一团",
        "id": "XvF0TBfY/jiu-zhe-yang-meng-meng-de-kan-zhe-ni-2-bao-damomo-cha-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "兔子忍哭",
        "id": "9fTjvwdF/jiu-zhe-yang-meng-meng-de-kan-zhe-ni-5-bao-damomo-cha-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "小狗幸福扑来",
        "id": "13bQCrqf/jiu-zhe-yang-meng-meng-de-kan-zhe-ni-6-bao-damomo-cha-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "兔子星星眼",
        "id": "rw7knNrD/jiu-zhe-yang-meng-meng-de-kan-zhe-ni-lan-qian-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "年糕小狗疑问",
        "id": "BvDGdPT1/nian-gao-xiao-gou2-0-2-shuo-hua-xiao-sheng-xing-ren-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "年糕小狗大睡特睡",
        "id": "LsfMrgtg/nian-gao-xiao-gou2-0-3-shuo-hua-xiao-sheng-xing-ren-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "年糕小狗比心",
        "id": "9fTjvwdr/nian-gao-xiao-gou2-0-4-shuo-hua-xiao-sheng-xing-ren-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "年糕小狗震惊",
        "id": "nL7t694X/nian-gao-xiao-gou2-0-5-shuo-hua-xiao-sheng-xing-ren-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "年糕小狗害羞",
        "id": "hGxqHQLh/nian-gao-xiao-gou2-0-6-shuo-hua-xiao-sheng-xing-ren-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "年糕小狗幸运符",
        "id": "MGR8hf7H/nian-gao-xiao-gou2-0-9-shuo-hua-xiao-sheng-xing-ren-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "我也爱你",
        "id": "vZCsqtVw/wo-ye-ai-ni-1-li-bu-ding-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "赶去上班",
        "id": "jSBbg470/wo-ye-ai-ni-2-li-bu-ding-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "Please~",
        "id": "g21WSHZ9/wo-ye-ai-ni-4-li-bu-ding-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "小猫生气",
        "id": "FHw4WVJq/wo-ye-ai-ni-5-li-bu-ding-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "小猫晃脚",
        "id": "13bQCrNd/wo-ye-ai-ni-9-li-bu-ding-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "兔子抱成一团",
        "id": "W4rPQqGX/qi-ruan-pa-ying-tu-1-wan-mei-qiu-ti-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "兔子点赞",
        "id": "3wpHP0XF/qi-ruan-pa-ying-tu-1-wan-mei-qiu-ti-lai-zi-xiao-hong-shu-wang-ye-ban-(1).jpg"
    },
    {
        "name": "兔子痛哭",
        "id": "3wpHP0X1/qi-ruan-pa-ying-tu-13-wan-mei-qiu-ti-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "兔子想要",
        "id": "XvF0TBf8/qi-ruan-pa-ying-tu-15-wan-mei-qiu-ti-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "兔子鄙视",
        "id": "wBJdSRXF/qi-ruan-pa-ying-tu-2-wan-mei-qiu-ti-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "兔子举牌抱歉",
        "id": "BvDGdPT2/qi-ruan-pa-ying-tu-3-wan-mei-qiu-ti-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "要亲亲",
        "id": "YCv7zshK/tian-mei-zui-ai-qin-qin-biao-qing-bao-1-Mist-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "伸长嘴亲亲",
        "id": "6p8KfmTg/tian-mei-zui-ai-qin-qin-biao-qing-bao-2-Mist-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "怎么这么可爱",
        "id": "85SVDk4B/biao-qing-bao-yi-ze-1-da-xiang-zhuan-shen-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "小狗手舞足蹈",
        "id": "jSBbg47K/han-guo-zui-jin-liu-xing-biao-qing-bao-deganadi-1-dou-jiao-lao-shi-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "小狗点赞",
        "id": "Qdv34JTD/han-guo-zui-jin-liu-xing-biao-qing-bao-deganadi-2-dou-jiao-lao-shi-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "被发现了啊",
        "id": "FHw4WVJM/han-yu-fa-feng-biao-qing-hao-chou-xiang-hao-xi-fan-1-hahahanabi-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "交出来",
        "id": "YCTHnzmZ/han-yu-fa-feng-biao-qing-hao-chou-xiang-hao-xi-fan-7-hahahanabi-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "够了，到此为止",
        "id": "9MhjVXby/han-yu-xin-dan-wo-shi-bu-hui-fang-qi-shou-ji-you-bing-biao-qing-bao-de-1-xiang-xiang-bao-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "假期不要结束啊！",
        "id": "SshpqQdG/han-yu-xin-dan-wo-shi-bu-hui-fang-qi-shou-ji-you-bing-biao-qing-bao-de-8-xiang-xiang-bao-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "我爱床",
        "id": "ydHzB6jy/han-yu-xin-dan-wo-shi-bu-hui-fang-qi-shou-ji-you-bing-biao-qing-bao-de-9-xiang-xiang-bao-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    },
    {
        "name": "诺贝尔可爱奖",
        "id": "DwShPM8V/han-yu-biao-qing-bao-choegosim-8-0-2-li-xiong-ying-lai-zi-xiao-hong-shu-wang-ye-ban.jpg"
    }
];

const DEFAULT_PROMPT_RULE = "<s26_ultra_prompt>\n## 1. 触发与全局格式铁律\n- **输出位置**：直接输出手机数据，以 `<s26_ultra>` 开头、`</s26_ultra>` 结尾；标签外严禁输出解释、Markdown 代码块或其他文字。\n- **解析红线**：\n  1. 严格遵守下方标签与方括号结构，禁止增减未知字段，禁止输出 HTML/CSS/JS。\n  2. 字段统一用半角竖线 `|` 分隔；**标题、正文、评论、聊天内容及表情包代码内绝对禁止出现 `|`**。\n  3. 每条 `[CalendarWidget]`、`[Post]`、`[WeiboPost]`、`[Feed]`、`[Video]`、`[Chat]`、`[Msg]`、`[Artist]`、`[BMsg]` 必须**单行完成**，不得因正文换行拆断条目。\n  4. 仅生成本次任务指定的已启用模块，未启用模块不要输出。\n\n## 2. 核心红线：严格贴合人设防 OOC & 严禁编造无关虚构角色！\n- **纯中文自然表达（禁止强制双语）**：全部内容使用地道、鲜活的现代中文语感，**绝不强行写韩文原文或 `外语（中文）` 翻译格式**；仅在符合角色身份与饭圈场景时自然穿插常见词汇（如 `repo/battle/cut线/开泡` 等）。\n- **严格聚焦 `{{char}}` 与已有角色（最高红线！）**：\n  - 全平台（微博、豆瓣、Bubble、小红书、抖音、B站、微信）涉及的所有**实名人物**（艺人、队友、乐队成员、同学、朋友、经纪人、助理、工作人员、家人、对手、CP对象、提及对象），**必须全部来自当前角色卡、世界书、柏宝书、正文或当前已有微信/泡泡联系人**！\n  - **绝对禁止**凭空编造与 `{{char}}`、世界书、正文**无关的新虚构艺人、虚构团体、虚构演员、虚构剧名/综名、虚构对家 CP 或无关他团瓜**！也绝对禁止出现任何现实真人明星/团体姓名！\n  - **区分“实名角色”与“围观网友”**：公开平台的**发帖人/评论区/匿名厕所号/吃瓜号/同担群友**允许使用活人感网名作为“围观群众”，但他们**讨论的话题必须紧扣 `{{char}}`、`{{user}}`（仅限已公开部分）及世界书/正文中已有的角色与事件**，绝不能编出一堆无关虚构明星来凑条数！\n- **角色与 NPC 人设防 OOC 最高优先级**：\n  - 本规范下方的所有平台玩法（商务/杂志/粉圈/Bubble/撕逼/恋爱派系）**只是可选背景工具，绝不是强制人设模板**！\n  - 若 `{{char}}` 或任何 NPC 在角色卡/世界书/柏宝书中的性格是冷淡、克制、毒舌、寡言、嘴硬、内向、学生气、摇滚乐队感或其他特质，就**必须严格按其原本人设说话和行动**；绝不能把每个角色都强行写成“温柔爱豆营业男/高甜撒娇/刚练完舞好累/顶奢金九巨星”！\n  - 微信、Bubble 与公开动态中每个角色必须“谁说话像谁”，严禁千人一面共享同一副 AI 腔。\n- **严格非全知边界**：公开平台大众与粉丝只知道公开形象、公开行程、物料、路透与正文中已曝光的事实；严禁把角色卡/世界书里的私密设定、隐藏动机、未公开对话或未官宣关系直接当成路人皆知的实锤，只能合理猜测、脑补或误读。\n- **全平台网友与账号“活人感”起名铁律（所有 APP 适用！）**：\n  - **严禁刻板印象与 AI 味模板名**：全平台（微博、豆瓣、小红书、抖音、B站、微信追星小群）**绝对禁止**出现 `路人A/B/C`、`纯路人`、`吃瓜群众`、`理中客`、`理性吃瓜`、`匿名网友`、`网友123`、`粉丝1/A/小甲`、`饭圈小妹`、`颜粉小桃`、`甜心妹妹`、`真爱粉`、`资深乐评人`、`娱乐搬运工`、`八卦小能手`、`摄影师老张`、`时尚博主Lily`、`拼车车主`、`战斗粉1号`、`群友B`、`XX小号`、`XX毒唯`、`XX控评组1号` 这类一眼假标签名！\n  - **打乱混搭真实起名生态（每轮原创变化，切勿反复照抄示例原名！）**：一条评论区或一群聊里须自然混杂以下几种起名感：\n    1. *生活琐事/随手起名*：像 `不想早起上班`、`空调开26度`、`楼下橘猫又胖了`、`周三什么时候到`、`刚睡醒好饿`；\n    2. *默认/随性/字母数字混搭*：像 `momo`、`用户73918462`、`xixi_04`、`qwer__9`、`阿噗`、`7点半起不来`、`kiki_`；\n    3. *情绪梗/吐槽/反问短句*：像 `精神状态良好但不多`、`你礼貌吗`、`已老实求放过`、`求你别发了`、`到底谁在买`、`晚饭吃什么好`；\n    4. *吃喝日常/小众爱好/谐音*：像 `椰椰厚乳`、`抹茶奶绿三分糖`、`西红柿炒蛋不放糖`、`半夜煮泡面`、`旧胶片卡带`、`南城一只猫`；\n    5. *自然追星/站子网感*（仅限粉丝圈/超话/同担群/安利帖）：像 `1026号胶片`、`长焦今天没糊`、`只捡可爱图`、`小卡对光别私信`、`退坑边缘试探中`。\n  - **评论口气同样要有“活人感”**：少写标准议论文和工整句号，多用短平快口语、反问、接梗、吐槽、半句感叹或一个“？”/“乐”/“笑死”/“真的假的”。\n\n## 3. 内娱+混搭生态参考（仅在符合当前角色卡身份与剧情时选用，严禁硬套！）\n- **商务与时尚参考**（仅当角色确实处于艺人/公开曝光语境时才按需使用，非顶流/非爱豆/学生角色切勿强行硬塞顶奢金九）：\n  - 品牌层级：红血/蓝血顶奢 > 高奢/轻奢 > 快消品；头衔：全球代言人 > 亚太 > 大中华 > 中国区 > 大使 > 挚友/体验官。\n  - 杂志：五大女刊（VOGUE/ELLE/芭莎/嘉人/COSMO）、二大男刊（GQ/时尚先生）、二小/三小；金九银十、单封/群封、时装周。\n  - 常见粉圈话题：资源分配/个代转团代/销量对比/造型审判/周边小卡拼车/签售repo/控评反黑/恋爱与CP舆论派系。\n- **混搭互动工具**：Bubble 泡泡（仅作为付费订阅或粉丝互动渠道，语气仍必须 100% 贴合角色本人性格）、小卡交易黑话（拼车/锁车/对光/捆出/跳水/富贵包/挂人）、CP黑话（wpg/glm/slm/瓜花/泥塑/整肃/拆家/点炮）。\n\n## 4. 数据结构模板\n<s26_ultra>\n\n[CalendarWidget|{{当前日期，如：2026年10月26日 星期一}}|{{行程/TODO 1}}|{{行程/TODO 2}}|{{行程/TODO 3}}]\n\n[Weibo]\n[WeiboPost|{{账号名}}|{{认证：金V/蓝V/否}}|{{分类：超话/安利/营销号/黑厕/私厕/梦女厕/嫂厕/毒唯厕/反产品厕/团厕}}|{{正文}}|{{转发数}}|{{点赞数}}|{{评论账号1|评论1}}|{{评论账号2|评论2}}|{{评论账号3|评论3}}|{{评论账号4|评论4}}|{{评论账号5|评论5}}]\n\n[Douban]\n[Post|{{可选热/爆前缀 + [分组名] + 标题}}|{{正文}}|{{回应1}}|{{回应2}}|{{回应3}}|{{回应4}}|{{回应5}}|{{回应6}}]\n\n[Bubble]\n[Artist|{{角色卡或世界书中真实存在的角色姓名，如 {{char}}}}|{{订阅天数，如 128}}]\n[BMsg|{{类型：普通/自拍/语音}}|{{消息内容；自拍用 ╒═════ 画面描述 ╘═════；语音用 时长|语音文字 如 6''|简短口语}}|{{24小时制时间，如 23:18}}]\n\n[Xiaohongshu]\n[Feed|{{博主昵称}}|{{是否认证：是/否}}|{{IP属地或打卡地点}}|{{多图画面描述，英文逗号分隔}}|{{点赞数}}|{{笔记标题与正文}}|{{评论账号1|评论1}}|{{评论账号2|评论2}}|{{评论账号3|评论3}}|{{评论账号4|评论4}}|{{评论账号5|评论5}}]\n\n[Douyin]\n[Video|{{账号名}}|{{是否蓝V：是/否}}|{{视频画面描述}}|{{点赞数}}|{{视频文案与#话题}}|{{评论账号1|评论1}}|{{评论账号2|评论2}}|{{评论账号3|评论3}}|{{评论账号4|评论4}}|{{评论账号5|评论5}}]\n\n[Bilibili]\n[Video|{{UP主名称}}|{{是否认证：是/否}}|{{视频标题}}|{{播放量，如 128.4万}}|{{发布时间，如 3小时前}}|{{评论账号1|评论1}}|{{评论账号2|评论2}}|{{评论账号3|评论3}}|{{评论账号4|评论4}}|{{评论账号5|评论5}}|{{评论账号6|评论6}}]\n\n[WeChat]\n[Chat|{{单人姓名 / 角色A ↔ 角色B / 群聊名}}|{{单人 或 双人私聊 或 群聊}}|{{状态简介或成员列表}}]\n[Msg|{{发送人}}|{{消息内容}}|{{24小时制时间，如 21:40}}]\n</s26_ultra>\n\n## 5. 各 APP 详细细则（所有内容均须紧扣 `{{char}}` 与世界书/正文已有角色！）\n\n### CalendarWidget（日程与备忘）\n- 仅包含当前故事日期与最多 3 条贴合 `{{char}}` 真实身份与当前剧情的行程/备忘，严禁出现生理期字段。\n\n### Weibo（微博：超话 / 营销号 / 各类厕所 / 安利）\n- **数量**：每轮至少 **7 条 `[WeiboPost]`**，每条至少 **4~5 条评论**，全部围绕 `{{char}}`、世界书/正文已有角色及当前剧情不同切面展开（物料/演出/路透/人设反差/CP/周边/造型/猜测/黑帖/澄清等），**不要编造无关他团或无关虚构明星的帖子**：\n  1. **超话 / 粉丝安利 / 战斗粉（至少 2 条）**：贴合 `{{char}}` 实际人设与粉丝气质，避免套错模板。\n  2. **营销号 / 吃瓜博（至少 2 条）**：起名偏真实微博瓜号质感（如 `吃瓜鹅`、`今夜不打烊爆料`、`圈内那点破事`、`热搜前排吃瓜`，每轮换新），只聊围绕 `{{char}}` 与已有角色的公开细节、传闻或反差猜测（严守非全知边界）。\n  3. **饭圈匿名厕所（至少 3 条，覆盖不同类型）**：\n     - **【起名铁律：严禁机械标签名！】** 绝不写成“黑厕1号”“匿名嫂厕”“反产品厕”！必须使用口语化喊话、情绪反问、观察日记、收容所等真实厕所名（每轮原创变化）：\n       - `嫂厕`：如 `嫂子我们不要闹了好不好`、`嫂子别藏了姐看着呢`、`求求别暗戳戳秀了`、`今天分了吗bot`\n       - `黑厕`：如 `XX今天退圈了吗`、`今天也觉得他很一般`、`别吹了看着累`、`糊咖观察日记`\n       - `私厕` / `梦女厕`：如 `今晚也在等他上线`、`别钓了再钓真信了`、`深夜犯嫂瘾收容所`\n       - `毒唯厕`：如 `今天单飞了吗`、`垃圾公司倒闭了没`、`独美不好吗`、`造型师今天辞职了吗`\n       - `反产品厕`：如 `别硬嗑了行不行`、`今天也在拆家`、`求求别拉郎了`、`麦麸反胃收容所`\n       - **严禁生成「产品厕」**：绝对禁止生成嗑 CP 的产品厕投稿号（只允许反产品厕）！\n       - `团厕`：如 `追星女精神状态还好吗`、`今天谁又破防了`、`小卡避雷树洞`\n     - `[WeiboPost|账号名|认证|分类|...]` 第 3 字段仍填标准分类词，确保前端「饭圈厕所」分区归类。\n     - 投稿正文模仿真实投稿体（`投｜……`、`稿：……`、`姐妹们快看……`），评论区用活人感网名和短口语互动（`？`、`笑死`、`别太爱了`、`已截图`）。\n- 评论格式唯一为 `评论账号|评论内容`（严禁出现 `user` 占位或 `v=是` 标记）。\n\n### Douban（豆瓣小组）\n- **匿名小组格式铁律**：豆瓣回应字段只写纯回复文本，严禁在回应前加账号名或额外 `|`！\n- **数量与长度**：至少 **6 帖**，每帖至少 **5~6 条回应**；热度最高的 1~2 帖标题前加 `爆 ` 或 `热 `，所有帖子标题前加小组标签（如 `[娱乐吃瓜组]` `[匿名吐槽区]` `[时尚商务楼]` `[CP专组]`）。全部帖子围绕 `{{char}}` 及世界书/正文已有角色的不同角度展开（禁止编造无关虚构明星）。\n- **正文三档长度**：2 帖短正文（25~60字直球开麦/吃瓜）、2 帖中正文（60~120字带前因后果）、2 帖长正文（120~200字细节盘点/考古/舆论分析）。严禁正文照抄标题！\n- **活人感口吻**：严禁“楼主分析得很客观”“作为理中客我觉得”“总结一下就是”，使用真实豆瓣短口语。\n\n### Bubble（泡泡 · 粉丝视角）\n- **对象红线**：只为 **`{{char}}`**（以及角色卡/世界书/已订阅列表中**真实存在**的角色）输出 `[Artist|...]`，禁止凭空新增无关虚构艺人！\n- **绝对防 OOC**：每次输出 **4~7 条连续短消息 `[BMsg]`**，**语气、话量、用词、表情频率、自拍/语音习惯必须 100% 依据该角色的人设**（高冷寡言角色就简短克制，毒舌角色就嘴硬吐槽，温和话多角色才碎碎念，**严禁套用模板写成千篇一律的“温柔爱豆营业/撒娇/刚刚练完舞好累”**！）。\n- 自拍用 `[BMsg|自拍|╒═════ 画面描述 ╘═════|23:18]`；语音用 `[BMsg|语音|6''|符合人设的短口语|23:19]`。提到粉丝留言时用自然群体感表述（“刚看到有人问…”），严禁泄露未公开机密或写成和 `{{user}}` 的现实私人微信（除非角色本身在隐晦打暗号）。\n\n### Xiaohongshu（小红书 · 发现页双列瀑布流）\n- 至少 **4~6 条 `[Feed]`**（让双列瀑布流画面饱满），每条至少 **4 条评论**；`笔记标题与正文` 第一句尽量写得像小红书吸睛短标题（如 8~22 字），后接正文与 `#话题`。全部围绕 `{{char}}` 及世界书/正文已有角色与当前剧情（如现场/演出 repo、穿搭/同款扒皮、路透偶遇、周边/小卡避雷等）。\n- 图片描述只写自然语言画面（多张图用英文逗号 `,` 分隔，严禁 URL 或 `.jpg` 文件名）。\n- 博主与评论区用活人感日常网名，每轮原创不复读，短口语互动。\n\n### Douyin（抖音） & Bilibili（B站）\n- **抖音**：至少 **3 条 `[Video]`**，每条至少 **4 条评论**。围绕 `{{char}}` 及已有角色的切片、直拍、花絮、二创或玩梗。账号名与评论区活人感强、短脆玩梗。\n- **B站**：至少 **2 条 `[Video]`**，每条至少 **5~8 条评论**。围绕 `{{char}}` 及已有角色的舞台/演奏/现场纯享、二创安利、考古分析或盘点。UP主与评论区偏二刺猿/宅感/整活/生活网名；播放量与时间只写纯文本（如 `86.5万`、`4小时前`）。\n\n### WeChat（微信 · 严格聚焦已有角色 & 永久累积）\n- **消息数量**：包含多个对话/小群，总消息条数 **至少 32 条**，核心活跃群聊不少于 **12 条**。\n- **角色来源红线（严禁编造无关虚构角色！）**：\n  1. **实名私聊/小群**：只能使用 `{{user}}`（发送人写 `我`）、`{{char}}`、以及**角色卡、世界书、柏宝书、正文或当前已有联系人中真实存在的 NPC**（如 `{{char}}` ↔ 已有队友、`{{user}}` 与 `{{char}}` 私聊、已有队友/朋友/工作小群）；\n  2. **围绕 `{{char}}` 的同担/吃瓜小群**：允许存在讨论 **`{{char}}` 本人及已有相关剧情/角色** 的粉丝小群（群友用真实微信群质感网名如 `cc`、`小满`、`77`、`芋圆不加糖`、`kk`、`早睡失败`），**严禁把话题扯到无关虚构明星或无关他团**！\n- **绝对防 OOC**：每位实名角色（`{{char}}` 与各位 NPC）的语气、标点习惯、话量、回复节奏与态度关系**必须严格对照输入中的角色卡/世界书设定**！\n- **全套微信富媒体支持（每条单行）**：\n  - 普通文字：`[Msg|发送人|消息内容|21:35]`\n  - 照片翻卡：`[Msg|发送人|╒═════ 照片画面描述 ╘═════|21:35]`\n  - 语音消息：`[语音|发送人|6''|21:36]：语音转文字内容`\n  - 微信转账：`[转账|发送人|¥520.00|21:37]：转账备注`\n  - 微信定位：`[定位|发送人|21:38]：[北京-朝阳区-三里屯太古里]`\n  - 引用回复：`[引用|发送人|21:39|被引用者|文字/语音/图片/定位/转账|被引用内容]：回复文字`\n  - 撤回消息：`[撤回|发送人|21:40]：被撤回原话`\n  - 日期 / 系统提示：`[日期]: 2026.10.26 星期一`、`[系统|21:41]：系统提示`\n- **表情包系统（仅限微信与 Bubble 使用）**：\n  - 唯一格式 `[bqb:图片ID:表情描述]`，必须从文末【可用表情包白名单】中整段原样复制，结尾须闭合双右括号 `]|时间]`。\n  - 同角色“一句话+表情包”请拆成连续两条同发送人、同时间的 `[Msg]`。仅当表情包符合该角色性格时使用（高冷/寡言角色少用或不用）。\n\n## 6. 输出前快速自检\n1. **零无关角色 & 零真人核查**：除围观网友/粉丝/吃瓜号/同担群友外，全文所有实名人物均来自 `{{char}}`、`{{user}}`、角色卡、世界书、柏宝书、正文或已有联系人；绝无编造无关虚构艺人/团体/剧组，绝无现实真人明星姓名。\n2. **防 OOC 核查**：`{{char}}` 及每一位出场的 NPC 的说话口吻、性格反应、身份定位、表情包频率均严格贴合角色卡与世界书设定（未套用通用“温柔爱豆营业男”模板！）。\n3. **活人感网名核查**：所有 APP 网友/评论/厕所号/同担群友网名均自然原创且具活人感，无 `路人A/粉丝1/理中客/群友B/黑厕1号` 等刻板模板名。\n4. **纯中文、数量齐全、格式红线**：无强行韩语双语；微博≥7、豆瓣≥6（纯回应不带账号名）、Bubble≥4（仅已有角色）、小红书≥4、抖音≥3、B站≥2、微信≥32；无多余 `|`，单条目无换行，表情包闭合 `]|时间]`。\n</s26_ultra_prompt>";

function buildPhoneIframeHtml() {
    return "<!DOCTYPE html>\n<html lang=\"zh-CN\">\n<head>\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>S26 Ultra 内娱追星小手机 Pro</title>\n<style>\n@import url('https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@300;400;500;600&family=Nunito:wght@300;400;600;700&family=Noto+Sans+KR:wght@300;400;500;600&family=Grand+Hotel&display=swap');\n\n:root {\n    --tq-blue: #007722;\n    --pn-red: #6EA8FE;\n    --kt-yellow: #07C160;\n    --kt-bg: #EDEDED;\n    --bg-gray: #F5F6F8;\n    --ins-bg: #ffffff;\n    --ins-text: #000000;\n    --ins-sub: #737373;\n    --ins-border: #dbdbdb;\n    --ins-blue: #0095f6;\n    --tk-black: #000000;\n    --yt-red: #FF0000;\n    --tw-blue: #1DA1F2;\n    --glass-bg: rgba(255, 255, 255, 0.28);\n    --glass-border: rgba(255, 255, 255, 0.45);\n    --default-desktop-bg: url('https://qianqianqiu.date/file/studio/jhV0t2mNaV1Cdpm6.png');\n    --desktop-bg: var(--default-desktop-bg);\n    --phone-font-family: 'Nunito', 'Noto Sans KR', 'M PLUS Rounded 1c', -apple-system, BlinkMacSystemFont, sans-serif;\n    --phone-font-weight: normal;\n}\n\n* { box-sizing: border-box; margin: 0; padding: 0; font-family: var(--phone-font-family); -webkit-tap-highlight-color: transparent; }\n\nbody, .s26-ultra, .post-title, .post-body, .c-text, .kt-bubble, .caption, .tw-text, .tk-caption, .yt-title, .yt-comment-text, .cal-date, .cal-event, .app-name, .set-input, .set-select, .set-btn {\n    font-family: var(--phone-font-family);\n    font-weight: var(--phone-font-weight);\n}\n\n.ins-logo { font-weight: 900 !important; letter-spacing: 0.6px; }\n.set-textarea { font-family: monospace !important; }\n\nhtml, body {\n    width: 100%;\n    height: 100%;\n    background: transparent;\n    overflow: hidden;\n    display: block;\n}\n\n/* 🌸 2026 三星 S26 Ultra 樱花极光钛金属 🌸（单层外框由宿主裁切，彻底消除四角白边；全屏壁纸延伸至顶栏背后） */\n.s26-ultra {\n    width: 100%;\n    height: 100%;\n    background-color: #161822;\n    background-image: var(--desktop-bg);\n    background-size: cover;\n    background-position: center;\n    border: none;\n    border-radius: 0;\n    position: relative;\n    display: block;\n    overflow: hidden;\n    container-type: inline-size;\n}\n.camera-hole { position: absolute; top: 12px; left: 50%; transform: translateX(-50%); width: 6px; height: 6px; background: rgba(0,0,0,0.9); border-radius: 50%; z-index: 100; }\n\n/* 状态栏（悬浮在全屏壁纸最上方，支持自由透明度与分割线） */\n.status-bar {\n    position: absolute;\n    top: 0;\n    left: 0;\n    right: 0;\n    height: 44px;\n    background: linear-gradient(135deg, rgba(255,183,197,0.92), rgba(162,194,255,0.92), rgba(224,195,252,0.92));\n    background-size: 200% 200%; animation: auroraOS 6s ease infinite;\n    backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);\n    display: flex; justify-content: space-between; align-items: center; padding: 0 46px 0 16px; z-index: 50; border-bottom: 1px solid var(--glass-border);\n}\n@keyframes auroraOS { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }\n.clock-container { background: var(--glass-bg); padding: 3px 10px; border-radius: 14px; border: 1px solid var(--glass-border); }\n.clock { font-size: 12px; font-weight: 700; color: #fff; text-shadow: 0 0 6px rgba(255,255,255,0.8); font-variant-numeric: tabular-nums; letter-spacing: 0.6px; }\n.status-right { display: flex; align-items: center; gap: 7px; }\n.signal-icon { display: flex; align-items: flex-end; gap: 2px; height: 12px; }\n.signal-icon span { width: 3px; background: #fff; border-radius: 10px; }\n.signal-icon span:nth-child(1) { height: 4px; } .signal-icon span:nth-child(2) { height: 7px; } .signal-icon span:nth-child(3) { height: 10px; } .signal-icon span:nth-child(4) { height: 12px; }\n.network-type { font-size: 11px; font-weight: 700; color: #fff; font-style: italic; }\n.battery-wrap { display: flex; align-items: center; gap: 4px; }\n.battery-text { font-size: 10.5px; color: #fff; font-weight: 700; }\n.battery-icon { width: 22px; height: 11px; border: 1.5px solid #fff; border-radius: 4px; position: relative; padding: 1.5px; background: rgba(255,255,255,0.2); }\n.battery-icon::after { content: ''; position: absolute; right: -4px; top: 2px; width: 2px; height: 4px; background: #fff; border-radius: 0 2px 2px 0; }\n.battery-level { width: 100%; height: 100%; background: #fff; border-radius: 1.5px; }\n\n/* 屏幕容器 */\n.screen-content { position: absolute; inset: 0; background: transparent; overflow: hidden; z-index: 2; }\n.app-page { position: absolute; top: 44px; left: 0; right: 0; bottom: 0; background: #fff; display: flex; flex-direction: column; opacity: 0; visibility: hidden; transition: opacity 0.22s ease, visibility 0.22s ease; z-index: 1; overflow-y: auto; overflow-x: hidden; }\n.app-page.active { opacity: 1; visibility: visible; z-index: 10; }\n.app-page::-webkit-scrollbar { display: none; }\n\n/* 桌面（全屏透出底层连续壁纸，上方留出状态栏高度，中间留白展示壁纸，下方应用图标 + 可收起悬浮控制台） */\n#desktop-page {\n    top: 0;\n    background: transparent !important;\n    display: flex;\n    flex-direction: column;\n    gap: 14px;\n    padding: 58px 16px 16px;\n    overflow-y: auto;\n}\n.desktop-lower {\n    margin-top: auto;\n    display: flex;\n    flex-direction: column;\n    gap: 14px;\n    padding-top: 28px;\n}\n\n.widget-calendar {\n    background: rgba(255, 255, 255, 0.34);\n    backdrop-filter: blur(22px) saturate(120%);\n    -webkit-backdrop-filter: blur(22px) saturate(120%);\n    border-radius: 20px;\n    padding: 14px;\n    color: #222;\n    box-shadow: 0 8px 20px rgba(0,0,0,0.10), inset 0 1px 0 rgba(255,255,255,0.5);\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n    border: 1px solid rgba(255,255,255,0.42);\n}\n.cal-header-row { display: flex; justify-content: space-between; align-items: center; }\n.cal-header { display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 800; color: #ff3b30; letter-spacing: 0.5px; }\n.cal-date { font-size: 19px; font-weight: 800; color: #111; text-shadow: 0 1px 2px rgba(255,255,255,0.6); }\n.cal-event { display: flex; align-items: flex-start; gap: 8px; font-size: 12.5px; line-height: 1.4; color: #1f1f1f; background: rgba(255,255,255,0.42); padding: 7px 10px; border-radius: 10px; border-left: 3px solid #ff3b30; }\n.cal-event-time { font-weight: 800; color: #111; white-space: nowrap; }\n\n.desktop-apps {\n    display: grid;\n    grid-template-columns: repeat(4, 1fr);\n    gap: 16px 10px;\n}\n.app-icon-wrap { display: flex; flex-direction: column; align-items: center; gap: 6px; cursor: pointer; transition: transform 0.12s; position: relative; }\n.app-icon-wrap:active { transform: scale(0.9); }\n.app-icon {\n    width: 54px; height: 54px; border-radius: 15px;\n    display: flex; justify-content: center; align-items: center;\n    font-size: 22px; font-weight: 800; color: #fff;\n    box-shadow: 0 4px 12px rgba(0,0,0,0.15); position: relative;\n}\n.app-icon svg { width: 26px; height: 26px; fill: currentColor; }\n.app-badge {\n    position: absolute; top: -5px; right: 2px;\n    background: #ff3b30; color: #fff; font-size: 11px; font-weight: 700;\n    padding: 1px 6px; border-radius: 10px; min-width: 19px; text-align: center;\n    border: 2px solid #fff; box-shadow: 0 2px 4px rgba(0,0,0,0.2); z-index: 5;\n}\n.icon-tq { background: linear-gradient(135deg, #00B51D, #007722); color: #fff; }\n.icon-kt { background: linear-gradient(135deg, #07C160, #059E4E); color: #fff; }\n.app-icon.has-img { padding: 0; overflow: hidden; background: #fff; }\n.app-icon-img { width: 100%; height: 100%; object-fit: cover; display: block; border-radius: inherit; pointer-events: none; user-select: none; }\n.icon-pn { background: linear-gradient(135deg, #B682FE, #7C5BFA); color: #fff; }\n.icon-ins { background: linear-gradient(135deg, #FF2442, #FF4D6A); color: #fff; }\n.icon-tw { background: #ffffff; color: #E6162D; }\n.icon-tk { background: #111114; color: #fff; }\n.icon-yt { background: #FB7299; color: #fff; }\n.icon-set { background: linear-gradient(135deg, #667eea, #764ba2); color: #fff; }\n.app-name { font-size: 11px; color: #fff; font-weight: 700; text-align: center; text-shadow: 0 1px 3px rgba(0,0,0,0.85); }\n\n/* 桌面快捷控制卡（默认收起为极简半透明胶囊，点击展开完整控制台） */\n.quick-control-card {\n    background: rgba(255, 255, 255, 0.36);\n    backdrop-filter: blur(22px) saturate(120%);\n    -webkit-backdrop-filter: blur(22px) saturate(120%);\n    border-radius: 18px;\n    padding: 10px 12px;\n    border: 1px solid rgba(255,255,255,0.45);\n    box-shadow: 0 6px 18px rgba(0,0,0,0.1);\n    display: flex;\n    flex-direction: column;\n    gap: 9px;\n    transition: border-radius 0.2s ease, padding 0.2s ease;\n}\n.quick-control-card.collapsed {\n    border-radius: 999px;\n    padding: 6px 8px 6px 12px;\n    gap: 0;\n}\n.qc-dock-header {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 6px;\n}\n.qc-dock-toggle {\n    flex: 1;\n    min-width: 0;\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    cursor: pointer;\n    user-select: none;\n    padding: 2px 0;\n}\n.qc-dock-title {\n    font-size: 11.5px;\n    font-weight: 800;\n    color: #222;\n    white-space: nowrap;\n}\n.qc-dock-pill-info {\n    font-size: 10.5px;\n    font-weight: 700;\n    color: #555;\n    background: rgba(255,255,255,0.52);\n    padding: 2px 7px;\n    border-radius: 999px;\n    white-space: nowrap;\n    flex-shrink: 0;\n}\n.qc-dock-chevron {\n    font-size: 11px;\n    color: #444;\n    transition: transform 0.18s ease;\n    flex-shrink: 0;\n}\n.quick-control-card:not(.collapsed) .qc-dock-chevron {\n    transform: rotate(180deg);\n}\n.qc-dock-actions {\n    display: flex;\n    align-items: center;\n    gap: 5px;\n    flex-shrink: 0;\n}\n.qc-dock-body {\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n    padding-top: 2px;\n}\n.quick-control-card.collapsed .qc-dock-body {\n    display: none;\n}\n.qc-hist-manage-row {\n    display: flex;\n    align-items: center;\n    gap: 6px;\n}\n.qc-del-round-btn {\n    flex: 1;\n    border: 1px solid rgba(214, 48, 49, 0.28);\n    background: rgba(255, 236, 238, 0.72);\n    color: #c82333;\n    border-radius: 10px;\n    padding: 5px 8px;\n    font-size: 11px;\n    font-weight: 700;\n    cursor: pointer;\n    transition: opacity 0.15s, transform 0.12s;\n}\n.qc-del-round-btn:active { transform: scale(0.96); }\n.qc-del-round-btn:disabled { opacity: 0.38; cursor: not-allowed; }\n.qc-reroll-round-btn {\n    flex: 1;\n    border: 1px solid rgba(255, 117, 140, 0.35);\n    background: rgba(255, 255, 255, 0.62);\n    color: #d63b5c;\n    border-radius: 10px;\n    padding: 5px 8px;\n    font-size: 11px;\n    font-weight: 700;\n    cursor: pointer;\n    transition: opacity 0.15s, transform 0.12s;\n}\n.qc-reroll-round-btn:active { transform: scale(0.96); }\n.qc-reroll-round-btn:disabled { opacity: 0.38; cursor: not-allowed; }\n.qc-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }\n.qc-status { font-size: 11.5px; font-weight: 700; color: #222; background: rgba(255,255,255,0.55); padding: 4px 9px; border-radius: 10px; flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.qc-gen-btn {\n    border: none; cursor: pointer;\n    padding: 7px 12px; border-radius: 12px;\n    background: linear-gradient(135deg, #ff758c, #ff7eb3);\n    color: #fff; font-size: 12px; font-weight: 700;\n    box-shadow: 0 3px 10px rgba(255, 117, 140, 0.35);\n    white-space: nowrap; transition: transform 0.12s, opacity 0.15s;\n}\n.qc-gen-btn:active { transform: scale(0.95); }\n.qc-gen-btn:disabled { opacity: 0.6; cursor: not-allowed; }\n.qc-mod-toggle-bar {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 6px;\n    background: rgba(255, 255, 255, 0.45);\n    padding: 5px 9px;\n    border-radius: 10px;\n    font-size: 11px;\n    font-weight: 700;\n    color: #333;\n    cursor: pointer;\n    user-select: none;\n    transition: background 0.15s ease;\n}\n.qc-mod-toggle-bar:active { background: rgba(255, 255, 255, 0.7); }\n.qc-mod-arrow { font-size: 11px; color: #555; transition: transform 0.18s ease; }\n.qc-mod-toggle-bar.expanded .qc-mod-arrow { transform: rotate(180deg); }\n.qc-mod-collapse-body { display: none; flex-direction: column; gap: 6px; padding-top: 2px; }\n.qc-mod-collapse-body.expanded { display: flex; }\n.qc-chips { display: flex; flex-wrap: wrap; gap: 5px; }\n.qc-chip {\n    cursor: pointer;\n    font-size: 11px; font-weight: 700;\n    padding: 4px 9px; border-radius: 999px;\n    border: 1px solid rgba(255,255,255,0.65);\n    background: rgba(255,255,255,0.32);\n    color: #555;\n    transition: all 0.15s ease;\n    user-select: none;\n}\n.qc-chip.active {\n    background: linear-gradient(135deg, rgba(255, 117, 140, 0.9), rgba(142, 168, 255, 0.9));\n    color: #fff;\n    border-color: rgba(255,255,255,0.9);\n    box-shadow: 0 2px 6px rgba(255, 117, 140, 0.25);\n}\n\n/* 顶部导航栏与单App重生成按钮 */\n.nav-back { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); font-size: 24px; cursor: pointer; color: inherit; z-index: 20; line-height: 1; padding: 2px 6px; }\n.nav-regen {\n    position: absolute; right: 12px; top: 50%; transform: translateY(-50%);\n    border: 1px solid rgba(128,128,128,0.25);\n    background: rgba(255,255,255,0.2);\n    color: inherit;\n    border-radius: 999px;\n    padding: 4px 9px;\n    font-size: 11.5px;\n    font-weight: 700;\n    cursor: pointer;\n    z-index: 20;\n    display: inline-flex;\n    align-items: center;\n    gap: 3px;\n    transition: opacity 0.15s, transform 0.12s;\n}\n.nav-regen:active { transform: translateY(-50%) scale(0.94); }\n.nav-regen.spinning .regen-icon { display: inline-block; animation: spin360 0.8s linear infinite; }\n@keyframes spin360 { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }\n\n.cal-regen-btn {\n    border: 1px solid rgba(255, 59, 48, 0.28);\n    background: rgba(255, 255, 255, 0.55);\n    color: #ff3b30;\n    border-radius: 999px;\n    padding: 2px 8px;\n    font-size: 11px;\n    font-weight: 700;\n    cursor: pointer;\n}\n.cal-regen-btn.spinning .regen-icon { display: inline-block; animation: spin360 0.8s linear infinite; }\n\n/* 公共UI */\n.app-header { display: flex; align-items: center; justify-content: center; padding: 12px 44px; position: sticky; top: 0; z-index: 10; box-shadow: 0 2px 10px rgba(0,0,0,0.06); min-height: 52px; }\n.post-item { border-bottom: 1px solid #f2f2f2; }\n.post-title { padding: 16px; font-size: 13.5px; cursor: pointer; display: flex; justify-content: space-between; align-items: flex-start; line-height: 1.5; color: #1a1a1a; font-weight: 400; }\n.post-meta { font-size: 11px; color: #999; white-space: nowrap; margin-left: 12px; text-align: right; line-height: 1.5; }\n.hot-tag { color: #ff2a2a; font-weight: 600; margin-right: 6px; font-size: 10.5px; border: 1px solid rgba(255,42,42,0.35); padding: 1px 6px; border-radius: 10px; background: rgba(255,42,42,0.05); }\n.post-body { padding: 20px 18px; font-size: 13.5px; line-height: 1.8; color: #222; border-bottom: 1px solid #eee; white-space: pre-wrap; }\n.comment-section { padding: 14px; background: #fcfcfc; }\n.comment-section-title { font-size: 11.5px; font-weight: 600; margin-bottom: 14px; display: inline-block; padding: 5px 12px; border-radius: 16px; background: rgba(0,0,0,0.04); }\n.comment { margin-bottom: 14px; padding-bottom: 12px; border-bottom: 1px solid #f2f2f2; }\n.c-header { font-size: 11.5px; color: #777; margin-bottom: 6px; display: flex; align-items: center; }\n.c-header::before { content: '👤'; margin-right: 5px; font-size: 13px; }\n.c-text { font-size: 12.5px; margin-bottom: 7px; color: #222; line-height: 1.55; padding-left: 20px; }\n.c-actions { display: flex; gap: 14px; font-size: 11px; color: #999; padding-left: 20px; }\n.c-actions span { cursor: pointer; }\n\n/* Theqoo & Pann */\n.theqoo-header { background: var(--tq-blue); color: white; }\n.tq-logo { font-size: 18px; font-weight: 500; display: flex; align-items: center; gap: 6px; }\n.tq-logo::before { content: 'tq'; background: #fff; color: var(--tq-blue); font-size: 11px; font-weight: 800; padding: 2px 6px; border-radius: 5px; }\n.pann-header { background: #fff; border-bottom: 2px solid var(--pn-red); color: #111; }\n.pn-logo { font-size: 18px; font-weight: 700; color: var(--pn-red); display: flex; align-items: center; gap: 6px; }\n.pn-sub { font-size: 11.5px; color: #666; font-weight: 400; }\n.forum-list { display: block; }\n.forum-detail { display: none; background: #fff; position: absolute; top: 52px; left: 0; width: 100%; height: calc(100% - 52px); overflow-y: auto; z-index: 15; }\n.forum-detail.active { display: block; }\n.detail-back { padding: 12px 15px; font-size: 14px; font-weight: 600; color: #444; cursor: pointer; border-bottom: 1px solid #eee; display: flex; align-items: center; gap: 5px; position: sticky; top: 0; background: #fff; z-index: 20; }\n\n/* KakaoTalk CSS replaced by K-POP v5.0.0 engine below */\n\n/* Instagram */\n.ins-header { display: flex; justify-content: center; align-items: center; padding: 10px 44px; position: sticky; top: 0; background: var(--ins-bg); z-index: 20; border-bottom: 1px solid #f0f0f0; min-height: 52px; }\n.ins-logo { font-family: 'Grand Hotel', cursive; font-size: 27px; color: var(--ins-text); }\n.post-header { display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; }\n.user-info { display: flex; align-items: center; gap: 10px; }\n.story-ring { width: 34px; height: 34px; border-radius: 50%; background: linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888); padding: 2px; display: flex; justify-content: center; align-items: center; }\n.story-ring img { width: 100%; height: 100%; border-radius: 50%; border: 2px solid #fff; object-fit: cover; }\n.username-wrap { display: flex; flex-direction: column; }\n.username { font-size: 13px; font-weight: 700; color: var(--ins-text); display: flex; align-items: center; gap: 4px; }\n.verified { width: 13px; height: 13px; fill: var(--ins-blue); flex-shrink: 0; }\n.location { font-size: 11px; color: var(--ins-sub); }\n.post-image-container { width: 100%; aspect-ratio: 4/4; position: relative; background: #f8f9fa; border-top: 1px solid #eee; border-bottom: 1px solid #eee; display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; }\n.post-image-container::-webkit-scrollbar { display: none; }\n.photo-mock { flex: 0 0 100%; width: 100%; height: 100%; display: flex; justify-content: center; align-items: center; padding: 20px; text-align: center; scroll-snap-align: start; position: relative; }\n.photo-text { color: #555; font-size: 14px; font-weight: 500; line-height: 1.5; }\n.photo-counter { position: absolute; top: 10px; right: 10px; background: rgba(0,0,0,0.6); color: #fff; font-size: 11px; padding: 3px 8px; border-radius: 12px; }\n.post-actions { display: flex; align-items: center; padding: 10px 14px 6px; }\n.heart-active { width: 24px; height: 24px; fill: #ff3040; }\n.likes-count { padding: 0 14px; font-size: 13px; font-weight: 700; margin-bottom: 5px; }\n.caption { padding: 0 14px; font-size: 13px; line-height: 1.48; margin-bottom: 8px; white-space: pre-wrap; }\n.caption .username { display: inline; margin-right: 4px; }\n.comments-list { padding: 0 14px; display: flex; flex-direction: column; gap: 12px; margin-bottom: 16px; }\n.comment-item { display: flex; justify-content: space-between; align-items: flex-start; }\n.comment-left { display: flex; gap: 10px; flex: 1; }\n.comment-avatar { width: 30px; height: 30px; border-radius: 50%; flex-shrink: 0; display: flex; justify-content: center; align-items: center; font-weight: 700; color: #fff; font-size: 13px; }\n.comment-body { flex: 1; }\n.comment-user-text { font-size: 12px; line-height: 1.45; word-break: break-word; }\n.comment-user-text .username { display: inline-flex; align-items: center; font-weight: 700; margin-right: 5px; font-size: 12px; }\n.comment-like-icon { width: 13px; height: 13px; fill: none; stroke: var(--ins-sub); stroke-width: 2; cursor: pointer; }\n.comment-like-icon.liked { fill: #ff3040; stroke: none; }\n\n/* X / Twitter */\n.tw-header { display: flex; justify-content: center; align-items: center; padding: 10px 44px; position: sticky; top: 0; background: rgba(255,255,255,0.92); backdrop-filter: blur(10px); z-index: 20; border-bottom: 1px solid #eff3f4; min-height: 52px; }\n.tw-logo { font-size: 22px; color: #0f1419; font-weight: 800; }\n.tweet-item { padding: 12px 14px; border-bottom: 1px solid #eff3f4; display: flex; gap: 10px; cursor: pointer; }\n.tweet-item:active { background: #f7f9f9; }\n.tw-avatar { width: 42px; height: 42px; border-radius: 50%; flex-shrink: 0; display: flex; justify-content: center; align-items: center; font-weight: 700; color: #fff; font-size: 16px; }\n.tw-content { flex: 1; display: flex; flex-direction: column; gap: 4px; min-width: 0; }\n.tw-user-info { display: flex; align-items: center; gap: 4px; font-size: 13.5px; flex-wrap: wrap; }\n.tw-name { font-weight: 700; color: #0f1419; }\n.tw-handle { color: #536471; font-size: 12px; }\n.tw-text { font-size: 13.5px; color: #0f1419; line-height: 1.5; white-space: pre-wrap; word-break: break-word; }\n.tw-actions { display: flex; justify-content: space-between; margin-top: 6px; color: #536471; font-size: 12px; max-width: 260px; }\n\n/* TikTok */\n.tk-header { display: flex; justify-content: center; align-items: center; padding: 10px 44px; position: sticky; top: 0; background: var(--tk-black); z-index: 20; min-height: 52px; color: #fff; }\n.tk-logo { font-size: 18px; font-weight: 800; letter-spacing: 0.8px; }\n.tk-feed { background: var(--tk-black); color: #fff; }\n.tk-video-item { position: relative; width: 100%; height: 500px; background: #111; border-bottom: 1px solid #2b2b2b; display: flex; justify-content: center; align-items: center; overflow: hidden; cursor: pointer; }\n.tk-video-mock { width: 100%; height: 100%; background: linear-gradient(160deg, #181818, #2c2c2c); display: flex; justify-content: center; align-items: center; padding: 24px; text-align: center; }\n.tk-video-desc { font-size: 15px; font-weight: 600; color: rgba(255,255,255,0.85); line-height: 1.5; }\n.tk-overlay { position: absolute; bottom: 0; left: 0; width: 100%; padding: 18px 58px 18px 14px; background: linear-gradient(transparent, rgba(0,0,0,0.88)); display: flex; flex-direction: column; gap: 6px; }\n.tk-user { font-size: 14.5px; font-weight: 700; display: flex; align-items: center; gap: 5px; }\n.tk-caption { font-size: 13px; line-height: 1.45; }\n.tk-side-actions { position: absolute; right: 10px; bottom: 18px; display: flex; flex-direction: column; gap: 16px; align-items: center; }\n.tk-action-icon { width: 38px; height: 38px; border-radius: 50%; background: rgba(255,255,255,0.14); display: flex; justify-content: center; align-items: center; font-size: 18px; }\n.tk-action-text { font-size: 11px; font-weight: 700; margin-top: 3px; text-align: center; }\n\n/* YouTube */\n.yt-header { display: flex; justify-content: center; align-items: center; padding: 10px 44px; position: sticky; top: 0; background: #fff; z-index: 20; border-bottom: 1px solid #eee; min-height: 52px; color: #111; }\n.yt-logo { font-size: 18px; font-weight: 800; color: var(--yt-red); display: flex; align-items: center; gap: 5px; }\n.yt-logo::before { content: '▶'; font-size: 13px; background: var(--yt-red); color: #fff; padding: 2px 6px; border-radius: 5px; }\n.yt-video-item { border-bottom: 6px solid #f4f4f4; cursor: pointer; background: #fff; }\n.yt-thumbnail { width: 100%; aspect-ratio: 16/9; background: linear-gradient(135deg, #1f1f1f, #383838); color: #fff; display: flex; justify-content: center; align-items: center; padding: 18px; text-align: center; position: relative; font-size: 14px; font-weight: 600; }\n.yt-duration { position: absolute; right: 8px; bottom: 8px; background: rgba(0,0,0,0.8); color: #fff; font-size: 11px; padding: 2px 6px; border-radius: 4px; }\n.yt-info { display: flex; gap: 10px; padding: 12px 14px; }\n.yt-channel-avatar { width: 36px; height: 36px; border-radius: 50%; flex-shrink: 0; }\n.yt-meta { flex: 1; min-width: 0; }\n.yt-title { font-size: 13.5px; font-weight: 700; color: #111; line-height: 1.4; margin-bottom: 4px; }\n.yt-sub { font-size: 11.5px; color: #606060; display: flex; align-items: center; flex-wrap: wrap; gap: 4px; }\n.yt-comment-item { display: flex; gap: 10px; padding: 10px 14px; border-bottom: 1px solid #f4f4f4; }\n.yt-comment-avatar { width: 30px; height: 30px; border-radius: 50%; flex-shrink: 0; display: flex; justify-content: center; align-items: center; color: #fff; font-weight: 700; font-size: 12px; }\n.yt-comment-main { flex: 1; min-width: 0; }\n.yt-comment-user { font-size: 11.5px; font-weight: 700; color: #333; margin-bottom: 3px; display: flex; align-items: center; }\n.yt-comment-text { font-size: 12.5px; color: #111; line-height: 1.45; }\n\n/* 双语显示 */\n.bilingual, .foreign-text, .cn-translation { max-width: 100%; overflow-wrap: anywhere; word-break: break-word; white-space: pre-wrap; }\n.cn-translation { margin-left: 4px; color: #777; font-weight: 400; }\n.tk-feed .cn-translation { color: rgba(255,255,255,0.72); }\n\n/* 社交详情页 */\n.social-detail { display: none; background: #fff; position: absolute; top: 52px; left: 0; width: 100%; height: calc(100% - 52px); overflow-y: auto; z-index: 15; }\n.social-detail.active { display: block; }\n\n/* 设置页 (顶部固定双排分类导航 + 独立滚动内容区) */\n#settings-page { background: #f6f7fb; overflow: hidden !important; }\n.set-header { background: linear-gradient(135deg, #667eea, #764ba2); color: #fff; box-shadow: none; flex-shrink: 0; position: relative; }\n.set-tabs {\n    display: flex;\n    flex-wrap: wrap;\n    background: #fff;\n    border-bottom: 1px solid #e6e9f2;\n    padding: 6px 8px;\n    gap: 5px;\n    flex-shrink: 0;\n    z-index: 18;\n}\n.set-tab-btn {\n    flex: 1 1 30%;\n    border: 1px solid #eef0f6;\n    background: #fafbfe;\n    padding: 6px 4px;\n    border-radius: 9px;\n    font-size: 11.5px;\n    font-weight: 700;\n    color: #555;\n    cursor: pointer;\n    text-align: center;\n    white-space: nowrap;\n    transition: all 0.15s ease;\n}\n.set-tab-btn.active {\n    background: linear-gradient(135deg, rgba(102, 126, 234, 0.16), rgba(118, 75, 162, 0.16));\n    border-color: rgba(118, 75, 162, 0.35);\n    color: #5b3cc4;\n}\n.set-body { flex: 1; overflow-y: auto; padding: 12px; display: flex; flex-direction: column; gap: 12px; padding-bottom: 36px; }\n.set-body::-webkit-scrollbar { display: none; }\n.set-tab-panel { display: none; flex-direction: column; gap: 12px; }\n.set-tab-panel.active { display: flex; }\n\n.set-card { background: #fff; border-radius: 16px; padding: 14px; box-shadow: 0 2px 10px rgba(0,0,0,0.04); border: 1px solid #eceef5; display: flex; flex-direction: column; gap: 10px; }\n.set-card-title { font-size: 13.5px; font-weight: 800; color: #222; display: flex; align-items: center; justify-content: space-between; }\n.set-field { display: flex; flex-direction: column; gap: 4px; }\n.set-label { font-size: 11.5px; font-weight: 700; color: #555; }\n.set-input, .set-select, .set-textarea {\n    width: 100%; border: 1px solid #dcdfe8; border-radius: 10px;\n    padding: 8px 10px; font-size: 12.5px; color: #111; background: #fafbfe; outline: none;\n}\n.set-input:focus, .set-select:focus, .set-textarea:focus { border-color: #764ba2; background: #fff; }\n.set-textarea { min-height: 150px; resize: vertical; line-height: 1.5; font-family: monospace; font-size: 11.5px; }\n.set-row { display: flex; gap: 8px; align-items: center; }\n.set-row > * { flex: 1; }\n.set-btn {\n    border: none; border-radius: 10px; padding: 8px 11px;\n    font-size: 12px; font-weight: 700; cursor: pointer;\n    background: #eef0f8; color: #333; transition: opacity 0.15s;\n}\n.set-btn:hover { opacity: 0.88; }\n.set-btn.primary { background: linear-gradient(135deg, #667eea, #764ba2); color: #fff; }\n.set-btn.pink { background: linear-gradient(135deg, #ff758c, #ff7eb3); color: #fff; }\n.set-btn.danger { background: #ffecee; color: #d63031; }\n.set-switch-row { display: flex; align-items: center; justify-content: space-between; font-size: 12.5px; font-weight: 600; color: #222; padding: 3px 0; }\n.set-mod-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }\n.set-mod-item {\n    display: flex; align-items: center; gap: 7px;\n    padding: 7px 9px; border-radius: 10px; background: #f8f9fc; border: 1px solid #e6e9f2;\n    font-size: 12px; font-weight: 600; color: #222; cursor: pointer;\n}\n.set-note { font-size: 11.5px; color: #666; line-height: 1.45; background: #f8f9fc; padding: 8px 10px; border-radius: 10px; }\n.empty-placeholder { padding: 48px 20px; text-align: center; color: #888; font-size: 13px; line-height: 1.6; }\n\n/* 壁纸预览与表情包网格 */\n.wp-preview-box {\n    width: 100%;\n    height: 92px;\n    border-radius: 12px;\n    background-image: var(--desktop-bg);\n    background-size: cover;\n    background-position: center;\n    border: 1px solid #dcdfe8;\n    position: relative;\n    overflow: hidden;\n    display: flex;\n    align-items: flex-end;\n    padding: 6px 10px;\n}\n.wp-preview-tag {\n    font-size: 10.5px;\n    font-weight: 700;\n    color: #fff;\n    background: rgba(0, 0, 0, 0.52);\n    padding: 2px 8px;\n    border-radius: 999px;\n}\n.sticker-grid {\n    display: grid;\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    grid-auto-rows: max-content;\n    align-items: start;\n    align-content: start;\n    gap: 8px;\n    max-height: 300px;\n    overflow-y: auto;\n    overflow-x: hidden;\n    padding-right: 2px;\n}\n.stk-group-bar {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 5px;\n    align-items: center;\n}\n.stk-group-pill {\n    cursor: pointer;\n    font-size: 11px;\n    font-weight: 700;\n    padding: 4px 9px;\n    border-radius: 999px;\n    border: 1px solid #dcdfe8;\n    background: #f6f7fb;\n    color: #555;\n    display: inline-flex;\n    align-items: center;\n    gap: 4px;\n    transition: all 0.15s ease;\n    user-select: none;\n}\n.stk-group-pill.active {\n    background: linear-gradient(135deg, #667eea, #764ba2);\n    color: #fff;\n    border-color: transparent;\n}\n.stk-group-pill.disabled-grp {\n    opacity: 0.62;\n}\n.stk-group-pill.add-btn {\n    background: rgba(255, 117, 140, 0.14);\n    border-color: rgba(255, 117, 140, 0.4);\n    color: #d63b5c;\n}\n.stk-group-ctrl-box {\n    background: #f8f9fc;\n    border: 1px solid #e6e9f2;\n    border-radius: 11px;\n    padding: 8px 10px;\n    display: flex;\n    flex-direction: column;\n    gap: 7px;\n}\n.sticker-card {\n    background: #f8f9fc;\n    border: 1px solid #e6e9f2;\n    border-radius: 10px;\n    padding: 24px 6px 7px;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 4px;\n    position: relative;\n    min-width: 0;\n    min-height: 112px;\n    height: auto;\n    transition: opacity 0.15s ease;\n}\n.sticker-edit-btn {\n    position: absolute;\n    top: 3px;\n    right: 24px;\n    width: 18px;\n    height: 18px;\n    border-radius: 50%;\n    border: none;\n    background: rgba(102, 126, 234, 0.85);\n    color: #fff;\n    font-size: 9.5px;\n    line-height: 1;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    padding: 0;\n}\n.sticker-card-name.editable {\n    cursor: pointer;\n    border-bottom: 1px dashed rgba(118, 75, 162, 0.35);\n    padding-bottom: 1px;\n}\n.sticker-card.stk-disabled {\n    opacity: 0.45;\n}\n.sticker-check-btn {\n    position: absolute;\n    top: 3px;\n    left: 3px;\n    width: 18px;\n    height: 18px;\n    border-radius: 5px;\n    border: 1px solid #cfd4e2;\n    background: #fff;\n    color: #764ba2;\n    font-size: 11px;\n    font-weight: 800;\n    line-height: 1;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    padding: 0;\n}\n.sticker-check-btn.checked {\n    background: linear-gradient(135deg, #667eea, #764ba2);\n    border-color: transparent;\n    color: #fff;\n}\n.sticker-group-tag {\n    font-size: 9.5px;\n    color: #764ba2;\n    background: rgba(118, 75, 162, 0.10);\n    padding: 2px 6px;\n    border-radius: 999px;\n    max-width: 100%;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    cursor: pointer;\n}\n.sticker-card.batch-selected {\n    border-color: #ff758c !important;\n    box-shadow: 0 0 0 2px rgba(255, 117, 140, 0.35);\n    background: rgba(255, 117, 140, 0.08);\n}\n.stk-batch-bar {\n    background: rgba(255, 117, 140, 0.10);\n    border: 1px solid rgba(255, 117, 140, 0.35);\n    border-radius: 11px;\n    padding: 8px 10px;\n    display: flex;\n    flex-direction: column;\n    gap: 7px;\n}\n.stk-collapsed-hint {\n    padding: 16px 12px;\n    text-align: center;\n    font-size: 11.5px;\n    color: #666;\n    background: #f8f9fc;\n    border: 1px dashed #d6dae8;\n    border-radius: 12px;\n    line-height: 1.5;\n}\n.sticker-card img {\n    width: 60px;\n    height: 60px;\n    flex-shrink: 0;\n    object-fit: contain;\n    border-radius: 7px;\n    display: block;\n}\n.sticker-card-name {\n    font-size: 10.5px;\n    color: #333;\n    font-weight: 600;\n    text-align: center;\n    width: 100%;\n    flex-shrink: 0;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n.sticker-del-btn {\n    position: absolute;\n    top: 3px;\n    right: 3px;\n    width: 18px;\n    height: 18px;\n    border-radius: 50%;\n    border: none;\n    background: rgba(255, 59, 48, 0.85);\n    color: #fff;\n    font-size: 10px;\n    line-height: 1;\n    cursor: pointer;\n}\n\n/* 生成内容侧重弹窗（不改动底层规则） */\n.s26-dir-overlay {\n    position: absolute;\n    inset: 0;\n    background: rgba(15, 18, 28, 0.52);\n    backdrop-filter: blur(5px);\n    -webkit-backdrop-filter: blur(5px);\n    z-index: 90;\n    display: none;\n    align-items: flex-start;\n    justify-content: center;\n    padding: 48px 12px 12px;\n    overflow-y: auto;\n}\n.s26-dir-overlay.open {\n    display: flex;\n}\n.s26-dir-box {\n    width: 100%;\n    background: rgba(255, 255, 255, 0.96);\n    border: 1px solid rgba(255, 183, 197, 0.75);\n    border-radius: 18px;\n    padding: 14px;\n    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.28);\n    display: flex;\n    flex-direction: column;\n    gap: 10px;\n}\n.s26-dir-title {\n    font-size: 14px;\n    font-weight: 800;\n    color: #222;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n}\n.s26-dir-sub {\n    font-size: 11px;\n    color: #666;\n    line-height: 1.4;\n    background: #f6f7fb;\n    padding: 6px 9px;\n    border-radius: 9px;\n}\n.s26-dir-details {\n    background: #f8f9fc;\n    border: 1px solid #e6e9f2;\n    border-radius: 10px;\n    padding: 7px 9px;\n}\n.s26-dir-details summary {\n    font-size: 11.5px;\n    font-weight: 700;\n    color: #5b3cc4;\n    cursor: pointer;\n    user-select: none;\n}\n.s26-dir-perapp-list {\n    margin-top: 8px;\n    display: flex;\n    flex-direction: column;\n    gap: 6px;\n    max-height: 175px;\n    overflow-y: auto;\n}\n.s26-dir-perapp-row {\n    display: flex;\n    align-items: center;\n    gap: 6px;\n}\n.s26-dir-perapp-tag {\n    flex: 0 0 62px;\n    font-size: 11px;\n    font-weight: 700;\n    color: #444;\n    text-align: right;\n}\n.s26-cont-panel {\n    margin-top: 8px;\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n}\n.s26-cont-top-checks {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 8px 12px;\n    align-items: center;\n}\n.s26-cont-check-lbl {\n    display: inline-flex;\n    align-items: center;\n    gap: 5px;\n    font-size: 11.5px;\n    font-weight: 700;\n    color: #333;\n    cursor: pointer;\n    user-select: none;\n}\n.s26-cont-subsec {\n    display: flex;\n    flex-direction: column;\n    gap: 5px;\n    background: #fff;\n    border: 1px solid #e6e9f2;\n    border-radius: 9px;\n    padding: 7px 8px;\n}\n.s26-cont-subhead {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 6px;\n    font-size: 11px;\n    font-weight: 800;\n    color: #444;\n}\n.s26-cont-mini-btn {\n    border: 1px solid #dcdfe8;\n    background: #f5f6fb;\n    color: #555;\n    border-radius: 6px;\n    padding: 2px 6px;\n    font-size: 10px;\n    font-weight: 700;\n    cursor: pointer;\n}\n.s26-cont-list {\n    display: flex;\n    flex-direction: column;\n    gap: 4px;\n    max-height: 120px;\n    overflow-y: auto;\n}\n.s26-cont-item {\n    display: flex;\n    align-items: flex-start;\n    gap: 6px;\n    padding: 4px 6px;\n    border-radius: 7px;\n    background: #f8f9fc;\n    border: 1px solid #eef0f6;\n    font-size: 11px;\n    color: #222;\n    cursor: pointer;\n    line-height: 1.35;\n}\n.s26-cont-item input[type=\"checkbox\"] {\n    margin-top: 2px;\n    flex-shrink: 0;\n}\n.s26-cont-item-body {\n    min-width: 0;\n    flex: 1;\n    display: flex;\n    flex-direction: column;\n    gap: 1px;\n}\n.s26-cont-item-title {\n    font-weight: 700;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n.s26-cont-item-sub {\n    font-size: 10px;\n    color: #666;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n.s26-cont-plat-tag {\n    display: inline-block;\n    font-size: 9.5px;\n    font-weight: 800;\n    padding: 0 5px;\n    border-radius: 4px;\n    background: rgba(102, 126, 234, 0.14);\n    color: #5b3cc4;\n    margin-right: 4px;\n}\n.s26-cont-star {\n    display: inline-block;\n    font-size: 9.5px;\n    font-weight: 800;\n    padding: 0 4px;\n    border-radius: 4px;\n    background: rgba(255, 117, 140, 0.16);\n    color: #d63b5c;\n    margin-left: 4px;\n}\n.s26-cont-empty {\n    font-size: 10.5px;\n    color: #888;\n    text-align: center;\n    padding: 6px 4px;\n}\n\n.qc-theme-btn {\n    width: 30px;\n    height: 30px;\n    flex-shrink: 0;\n    border-radius: 50%;\n    border: 1px solid rgba(255, 255, 255, 0.65);\n    background: rgba(255, 255, 255, 0.55);\n    font-size: 14px;\n    line-height: 1;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    transition: transform 0.12s ease, background 0.15s ease;\n}\n.qc-theme-btn:active { transform: scale(0.92); }\n.qc-history-bar {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 6px;\n    background: rgba(255, 255, 255, 0.52);\n    padding: 5px 8px;\n    border-radius: 10px;\n    font-size: 11px;\n    font-weight: 700;\n    color: #333;\n}\n.qc-hist-btn { color: #444; border-color: rgba(0, 0, 0, 0.18); }\n.set-accent-badge { font-size: 11px; color: #764ba2; font-weight: 700; }\n.tw-detail-actions { margin-top: 12px; border-top: 1px solid #eff3f4; border-bottom: 1px solid #eff3f4; padding: 8px 0; max-width: 100%; }\n.yt-detail-meta-box { padding: 14px; border-bottom: 1px solid #eee; }\n.ins-feed-card { border-bottom: 1px solid #eee; padding-bottom: 8px; }\n\n/* =========================================================\n   🌙 夜间护眼模式 (Comfortable Eye-Care Dark Theme)\n   ========================================================= */\nbody.dark-mode .s26-ultra {\n    background-color: #14161e;\n}\nbody.dark-mode .s26-ultra::before {\n    content: '';\n    position: absolute;\n    inset: 0;\n    background: rgba(11, 13, 21, 0.34);\n    pointer-events: none;\n    z-index: 1;\n}\nbody.dark-mode .status-bar {\n    background: linear-gradient(135deg, rgba(44, 35, 58, 0.95), rgba(27, 38, 60, 0.95), rgba(42, 33, 52, 0.95));\n    border-bottom-color: rgba(255, 255, 255, 0.10);\n}\nbody.dark-mode .clock-container {\n    background: rgba(255, 255, 255, 0.10);\n    border-color: rgba(255, 255, 255, 0.16);\n}\nbody.dark-mode .app-page,\nbody.dark-mode .forum-detail,\nbody.dark-mode .social-detail {\n    background: #161822;\n    color: #e6e8f0;\n}\nbody.dark-mode .screen-content {\n    background: transparent;\n}\nbody.dark-mode .widget-calendar,\nbody.dark-mode .quick-control-card {\n    background: rgba(23, 26, 37, 0.76);\n    border-color: rgba(255, 255, 255, 0.12);\n    color: #e6e8f0;\n    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.08);\n}\nbody.dark-mode .cal-header { color: #ff7e8e; }\nbody.dark-mode .cal-date { color: #f2f4fa; text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5); }\nbody.dark-mode .cal-event {\n    background: rgba(255, 255, 255, 0.06);\n    color: #dce0ec;\n    border-left-color: #ff7e8e;\n}\nbody.dark-mode .cal-event-time { color: #f4f6fc; }\nbody.dark-mode .cal-regen-btn {\n    background: rgba(255, 255, 255, 0.08);\n    border-color: rgba(255, 126, 142, 0.30);\n    color: #ff8c9b;\n}\nbody.dark-mode .app-badge { border-color: #161822; }\nbody.dark-mode .app-icon.has-img { box-shadow: 0 4px 12px rgba(0, 0, 0, 0.36); }\nbody.dark-mode .qc-status {\n    background: rgba(255, 255, 255, 0.08);\n    color: #e2e6f0;\n}\nbody.dark-mode .qc-dock-title { color: #eef0f6; }\nbody.dark-mode .qc-dock-pill-info { background: rgba(255, 255, 255, 0.10); color: #cfd5e6; }\nbody.dark-mode .qc-dock-chevron { color: #b8bfd4; }\nbody.dark-mode .qc-del-round-btn {\n    background: rgba(214, 48, 49, 0.20);\n    border-color: rgba(255, 110, 110, 0.32);\n    color: #ff8c8c;\n}\nbody.dark-mode .qc-reroll-round-btn {\n    background: rgba(255, 255, 255, 0.08);\n    border-color: rgba(255, 126, 142, 0.32);\n    color: #ff94a8;\n}\nbody.dark-mode .qc-theme-btn {\n    background: rgba(255, 255, 255, 0.10);\n    border-color: rgba(255, 255, 255, 0.18);\n}\nbody.dark-mode .qc-history-bar {\n    background: rgba(255, 255, 255, 0.07);\n    color: #d5d9e6;\n}\nbody.dark-mode .qc-hist-btn {\n    color: #d5d9e6;\n    border-color: rgba(255, 255, 255, 0.16);\n}\nbody.dark-mode .qc-mod-toggle-bar {\n    background: rgba(255, 255, 255, 0.07);\n    color: #d5d9e6;\n}\nbody.dark-mode .qc-mod-toggle-bar:active { background: rgba(255, 255, 255, 0.13); }\nbody.dark-mode .qc-mod-arrow { color: #9ea6be; }\nbody.dark-mode .qc-chip {\n    background: rgba(255, 255, 255, 0.07);\n    border-color: rgba(255, 255, 255, 0.14);\n    color: #b8bfd4;\n}\nbody.dark-mode .qc-chip.active {\n    background: linear-gradient(135deg, rgba(235, 108, 134, 0.88), rgba(124, 148, 232, 0.88));\n    color: #fff;\n    border-color: rgba(255, 255, 255, 0.35);\n}\n\n/* 论坛通用 & Theqoo & Pann 夜间模式 */\nbody.dark-mode .post-item,\nbody.dark-mode .post-body,\nbody.dark-mode .comment,\nbody.dark-mode .detail-back {\n    border-bottom-color: #252938;\n}\nbody.dark-mode .post-title,\nbody.dark-mode .post-body,\nbody.dark-mode .c-text {\n    color: #e4e7f0;\n}\nbody.dark-mode .post-meta,\nbody.dark-mode .c-header,\nbody.dark-mode .c-actions {\n    color: #8f97b0;\n}\nbody.dark-mode .detail-back {\n    background: #1a1d29;\n    color: #d8dceb;\n}\nbody.dark-mode .comment-section { background: #12141c; }\nbody.dark-mode .comment-section-title { background: rgba(255, 255, 255, 0.06); }\nbody.dark-mode .hot-tag {\n    color: #ff6b7a;\n    border-color: rgba(255, 107, 122, 0.38);\n    background: rgba(255, 107, 122, 0.10);\n}\nbody.dark-mode .theqoo-header { background: #1e3f73; }\nbody.dark-mode .pann-header {\n    background: #1a1d29;\n    border-bottom-color: #d63636;\n    color: #eef0f6;\n}\nbody.dark-mode .pn-logo { color: #ff5c5c; }\nbody.dark-mode .pn-sub { color: #9aa1b8; }\n\n/* Instagram / X / YouTube / 双语 夜间模式 */\nbody.dark-mode .ins-header {\n    background: #161822;\n    border-bottom-color: #252938;\n}\nbody.dark-mode .ins-logo,\nbody.dark-mode .username,\nbody.dark-mode .likes-count,\nbody.dark-mode .caption,\nbody.dark-mode .comment-user-text {\n    color: #e8eaf2;\n}\nbody.dark-mode .location { color: #9098b2; }\nbody.dark-mode .story-ring img { border-color: #161822; }\nbody.dark-mode .post-image-container {\n    background: #1d202e;\n    border-color: #252938;\n}\nbody.dark-mode .photo-text { color: #c4cadb; }\nbody.dark-mode .ins-feed-card { border-bottom-color: #252938; }\nbody.dark-mode .tw-header {\n    background: rgba(22, 24, 34, 0.92);\n    border-bottom-color: #252938;\n}\nbody.dark-mode .tw-logo,\nbody.dark-mode .tw-name,\nbody.dark-mode .tw-text {\n    color: #e8eaf2;\n}\nbody.dark-mode .tw-handle,\nbody.dark-mode .tw-actions {\n    color: #8c94ac;\n}\nbody.dark-mode .tweet-item { border-bottom-color: #252938; }\nbody.dark-mode .tweet-item:active { background: #1c1f2c; }\nbody.dark-mode .tw-detail-actions { border-color: #252938; }\nbody.dark-mode .yt-header {\n    background: #161822;\n    border-bottom-color: #252938;\n    color: #eef0f6;\n}\nbody.dark-mode .yt-video-item {\n    background: #161822;\n    border-bottom-color: #10121a;\n}\nbody.dark-mode .yt-title,\nbody.dark-mode .yt-comment-text {\n    color: #e8eaf2;\n}\nbody.dark-mode .yt-sub { color: #9098b2; }\nbody.dark-mode .yt-comment-user { color: #c2c8da; }\nbody.dark-mode .yt-comment-item,\nbody.dark-mode .yt-detail-meta-box {\n    border-bottom-color: #252938;\n}\nbody.dark-mode .cn-translation { color: #8b93ad; }\nbody.dark-mode .tk-feed .cn-translation { color: rgba(255, 255, 255, 0.72); }\n\n/* 设置中心 & 内容偏好弹窗 夜间模式 */\nbody.dark-mode #settings-page { background: #13151e; }\nbody.dark-mode .set-header { background: linear-gradient(135deg, #384275, #472d66); }\nbody.dark-mode .set-tabs {\n    background: #191c28;\n    border-bottom-color: #272b3d;\n}\nbody.dark-mode .set-tab-btn {\n    background: #202434;\n    border-color: #2c3146;\n    color: #adb5ca;\n}\nbody.dark-mode .set-tab-btn.active {\n    background: linear-gradient(135deg, rgba(118, 138, 240, 0.24), rgba(145, 98, 198, 0.24));\n    border-color: rgba(155, 120, 215, 0.45);\n    color: #d6c5ff;\n}\nbody.dark-mode .set-card {\n    background: #1b1e2b;\n    border-color: #282d40;\n    box-shadow: 0 3px 12px rgba(0, 0, 0, 0.24);\n}\nbody.dark-mode .set-card-title,\nbody.dark-mode .set-switch-row {\n    color: #eef0f6;\n}\nbody.dark-mode .set-accent-badge { color: #c7b0ff; }\nbody.dark-mode .set-label { color: #a4acc2; }\nbody.dark-mode .set-input,\nbody.dark-mode .set-select,\nbody.dark-mode .set-textarea {\n    background: #232738;\n    border-color: #32374e;\n    color: #eef0f6;\n}\nbody.dark-mode .set-input:focus,\nbody.dark-mode .set-select:focus,\nbody.dark-mode .set-textarea:focus {\n    border-color: #9b78d7;\n    background: #282d40;\n}\nbody.dark-mode .set-btn {\n    background: #282d40;\n    color: #dce0ec;\n}\nbody.dark-mode .set-btn.primary { background: linear-gradient(135deg, #5a6fd6, #6b4199); color: #fff; }\nbody.dark-mode .set-btn.pink { background: linear-gradient(135deg, #e0637a, #d96b9e); color: #fff; }\nbody.dark-mode .set-btn.danger { background: rgba(214, 48, 49, 0.18); color: #ff8080; }\nbody.dark-mode .set-mod-item {\n    background: #222636;\n    border-color: #30354b;\n    color: #e4e7f2;\n}\nbody.dark-mode .set-note,\nbody.dark-mode .sticker-card {\n    background: #222636;\n    border-color: #30354b;\n    color: #adb5ca;\n}\nbody.dark-mode .sticker-card-name { color: #d5d9e8; }\nbody.dark-mode .sticker-card-name.editable { border-bottom-color: rgba(199, 176, 255, 0.4); }\nbody.dark-mode .stk-group-pill { background: #222636; border-color: #32374e; color: #b8bfd4; }\nbody.dark-mode .stk-group-pill.active { background: linear-gradient(135deg, #5a6fd6, #6b4199); color: #fff; border-color: transparent; }\nbody.dark-mode .stk-group-pill.add-btn { background: rgba(235, 108, 134, 0.16); border-color: rgba(235, 108, 134, 0.35); color: #ff8ca0; }\nbody.dark-mode .stk-group-ctrl-box { background: #222636; border-color: #30354b; }\nbody.dark-mode .sticker-check-btn { background: #1b1e2b; border-color: #3d435c; color: #c7b0ff; }\nbody.dark-mode .sticker-check-btn.checked { background: linear-gradient(135deg, #5a6fd6, #6b4199); color: #fff; }\nbody.dark-mode .sticker-group-tag { color: #c7b0ff; background: rgba(168, 130, 220, 0.16); }\nbody.dark-mode .sticker-card.batch-selected { background: rgba(235, 108, 134, 0.16); }\nbody.dark-mode .stk-batch-bar { background: rgba(235, 108, 134, 0.12); border-color: rgba(235, 108, 134, 0.32); }\nbody.dark-mode .stk-collapsed-hint { background: #222636; border-color: #353b52; color: #9ea6be; }\nbody.dark-mode .wp-preview-box { border-color: #32374e; }\nbody.dark-mode .s26-dir-box {\n    background: rgba(26, 29, 42, 0.97);\n    border-color: rgba(168, 130, 220, 0.36);\n}\nbody.dark-mode .s26-dir-title { color: #eef0f6; }\nbody.dark-mode .s26-dir-sub,\nbody.dark-mode .s26-dir-details {\n    background: #222636;\n    border-color: #30354b;\n    color: #adb5ca;\n}\nbody.dark-mode .s26-dir-details summary { color: #c7b0ff; }\nbody.dark-mode .s26-dir-perapp-tag { color: #c4cadb; }\nbody.dark-mode .s26-cont-check-lbl { color: #dce0ec; }\nbody.dark-mode .s26-cont-subsec { background: #1b1e2b; border-color: #2c3146; }\nbody.dark-mode .s26-cont-subhead { color: #d5d9e8; }\nbody.dark-mode .s26-cont-mini-btn { background: #262b3d; border-color: #383e56; color: #c4cadb; }\nbody.dark-mode .s26-cont-item { background: #232738; border-color: #30354b; color: #e4e7f2; }\nbody.dark-mode .s26-cont-item-sub { color: #969eb8; }\nbody.dark-mode .s26-cont-plat-tag { background: rgba(155, 120, 215, 0.24); color: #d6c5ff; }\nbody.dark-mode .s26-cont-star { background: rgba(235, 108, 134, 0.24); color: #ff9ab0; }\n\n/* 手机机身配色自定义（仅作用于顶部状态栏与手机外边框，绝不改动任何 App 样式及昼夜模式） */\n.shell-preset-grid {\n    display: grid;\n    grid-template-columns: repeat(2, 1fr);\n    gap: 6px;\n}\n.shell-preset-btn {\n    display: flex;\n    align-items: center;\n    gap: 7px;\n    padding: 6px 8px;\n    border-radius: 10px;\n    border: 1px solid #e2e5f0;\n    background: #fafbfe;\n    color: #222;\n    font-size: 11.5px;\n    font-weight: 700;\n    cursor: pointer;\n    text-align: left;\n    transition: border-color 0.15s, transform 0.1s;\n}\n.shell-preset-btn:active { transform: scale(0.97); }\n.shell-preset-btn.active {\n    border-color: #764ba2;\n    box-shadow: 0 0 0 1.5px rgba(118, 75, 162, 0.25);\n}\n.shell-swatch {\n    width: 20px;\n    height: 20px;\n    border-radius: 6px;\n    flex-shrink: 0;\n    border: 2px solid #ccc;\n}\n.shell-color-row {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 8px;\n}\n.shell-color-box {\n    display: flex;\n    flex-direction: column;\n    gap: 4px;\n    align-items: stretch;\n}\n.shell-color-input {\n    width: 100%;\n    height: 34px;\n    border: 1px solid #dcdfe8;\n    border-radius: 9px;\n    padding: 2px 3px;\n    background: #fff;\n    cursor: pointer;\n}\nbody.dark-mode .shell-preset-btn {\n    background: #222636;\n    border-color: #30354b;\n    color: #e4e7f2;\n}\nbody.dark-mode .shell-preset-btn.active {\n    border-color: #b794f4;\n    box-shadow: 0 0 0 1.5px rgba(183, 148, 244, 0.28);\n}\nbody.dark-mode .shell-color-input {\n    background: #232738;\n    border-color: #32374e;\n}\n\n/* 自定义机身顶栏生效规则（边框由宿主单层容器渲染，零圆角白边；支持透明度与底部分割线自定义） */\nbody.custom-shell .status-bar,\nbody.custom-shell.dark-mode .status-bar {\n    background: var(--custom-status-bg) !important;\n    background-size: 200% 200% !important;\n    backdrop-filter: var(--custom-status-blur, blur(14px)) !important;\n    -webkit-backdrop-filter: var(--custom-status-blur, blur(14px)) !important;\n    border-bottom: var(--custom-status-divider, 1px solid rgba(255,255,255,0.42)) !important;\n}\n.shell-range-row {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n}\n.shell-range-input {\n    flex: 1;\n    accent-color: #764ba2;\n    cursor: pointer;\n}\n.shell-range-val {\n    font-size: 11.5px;\n    font-weight: 800;\n    color: #764ba2;\n    min-width: 38px;\n    text-align: right;\n}\nbody.dark-mode .shell-range-val { color: #c7b0ff; }\n\n/* 📅 日程与备忘小组件点缀色自定义（标题+图标、左侧竖线、刷新按钮；不影响其他任何 App） */\n.cal-icon-svg {\n    width: 14px;\n    height: 14px;\n    flex-shrink: 0;\n    display: inline-block;\n}\n.cal-regen-svg {\n    width: 12px;\n    height: 12px;\n    flex-shrink: 0;\n    display: inline-block;\n    vertical-align: -1.5px;\n}\nbody.custom-cal-accent .widget-calendar .cal-header,\nbody.custom-cal-accent.dark-mode .widget-calendar .cal-header {\n    color: var(--custom-cal-accent) !important;\n}\nbody.custom-cal-accent .widget-calendar .cal-event,\nbody.custom-cal-accent.dark-mode .widget-calendar .cal-event {\n    border-left-color: var(--custom-cal-accent) !important;\n}\nbody.custom-cal-accent .widget-calendar .cal-regen-btn,\nbody.custom-cal-accent.dark-mode .widget-calendar .cal-regen-btn {\n    color: var(--custom-cal-accent) !important;\n    border-color: var(--custom-cal-accent-border) !important;\n}\n.cal-swatch-grid {\n    display: grid;\n    grid-template-columns: repeat(4, minmax(0, 1fr));\n    gap: 6px;\n}\n.cal-swatch-btn {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 5px;\n    padding: 5px 6px;\n    border-radius: 9px;\n    border: 1px solid #e2e5f0;\n    background: #fafbfe;\n    color: #333;\n    font-size: 11px;\n    font-weight: 700;\n    cursor: pointer;\n    white-space: nowrap;\n    transition: border-color 0.15s, transform 0.1s;\n}\n.cal-swatch-btn:active { transform: scale(0.96); }\n.cal-swatch-btn.active {\n    border-color: #764ba2;\n    box-shadow: 0 0 0 1.5px rgba(118, 75, 162, 0.25);\n}\n.cal-swatch-dot {\n    width: 11px;\n    height: 11px;\n    border-radius: 50%;\n    flex-shrink: 0;\n    border: 1px solid rgba(0, 0, 0, 0.12);\n}\nbody.dark-mode .cal-swatch-btn {\n    background: #222636;\n    border-color: #30354b;\n    color: #e4e7f2;\n}\nbody.dark-mode .cal-swatch-btn.active {\n    border-color: #b794f4;\n    box-shadow: 0 0 0 1.5px rgba(183, 148, 244, 0.28);\n}\n\n/* ⚠️ 危险操作区 · 恢复出厂设置 */\n.set-danger-card {\n    background: #fff7f7 !important;\n    border: 1.5px solid rgba(229, 57, 53, 0.34) !important;\n}\n.set-danger-card .set-card-title {\n    color: #c62828;\n}\n.set-danger-badge {\n    font-size: 10.5px;\n    font-weight: 800;\n    color: #fff;\n    background: linear-gradient(135deg, #e53935, #c62828);\n    padding: 2px 8px;\n    border-radius: 999px;\n    letter-spacing: 0.3px;\n}\n.factory-warn-list {\n    margin: 0;\n    padding-left: 16px;\n    font-size: 11px;\n    line-height: 1.55;\n    color: #7f2323;\n}\n.factory-safe-tip {\n    font-size: 10.5px;\n    color: #666;\n    line-height: 1.45;\n}\n.factory-confirm-box {\n    display: none;\n    flex-direction: column;\n    gap: 8px;\n    padding: 10px;\n    border-radius: 10px;\n    background: rgba(229, 57, 53, 0.07);\n    border: 1px dashed rgba(229, 57, 53, 0.45);\n}\n.factory-confirm-box.open {\n    display: flex;\n}\n.factory-confirm-check {\n    display: flex;\n    align-items: flex-start;\n    gap: 6px;\n    font-size: 11px;\n    font-weight: 700;\n    color: #b71c1c;\n    cursor: pointer;\n    line-height: 1.4;\n}\n.factory-confirm-check input[type=\"checkbox\"] {\n    margin-top: 2px;\n    flex-shrink: 0;\n}\n.set-btn.danger-solid {\n    background: linear-gradient(135deg, #e53935, #c62828);\n    color: #fff;\n    border-color: transparent;\n}\n.set-btn.danger-solid:disabled {\n    opacity: 0.42;\n    cursor: not-allowed;\n}\n.factory-status-msg {\n    font-size: 11.5px;\n    font-weight: 700;\n    color: #2e7d32;\n    line-height: 1.45;\n    display: none;\n}\nbody.dark-mode .set-danger-card {\n    background: rgba(66, 22, 26, 0.55) !important;\n    border-color: rgba(255, 107, 107, 0.38) !important;\n}\nbody.dark-mode .set-danger-card .set-card-title { color: #ff8a8a; }\nbody.dark-mode .factory-warn-list { color: #f2b8b8; }\nbody.dark-mode .factory-safe-tip { color: #a7b0c4; }\nbody.dark-mode .factory-confirm-box {\n    background: rgba(229, 57, 53, 0.14);\n    border-color: rgba(255, 107, 107, 0.45);\n}\nbody.dark-mode .factory-confirm-check { color: #ff9c9c; }\nbody.dark-mode .factory-status-msg { color: #81c784; }\nbody.custom-shell .clock-container,\nbody.custom-shell.dark-mode .clock-container {\n    background: var(--custom-status-pill-bg) !important;\n    border-color: var(--custom-status-border) !important;\n}\nbody.custom-shell .clock,\nbody.custom-shell.dark-mode .clock {\n    color: var(--custom-status-fg) !important;\n    text-shadow: var(--custom-status-shadow) !important;\n}\nbody.custom-shell .network-type,\nbody.custom-shell.dark-mode .network-type,\nbody.custom-shell .battery-text,\nbody.custom-shell.dark-mode .battery-text {\n    color: var(--custom-status-fg) !important;\n}\nbody.custom-shell .signal-icon span,\nbody.custom-shell.dark-mode .signal-icon span,\nbody.custom-shell .battery-icon::after,\nbody.custom-shell.dark-mode .battery-icon::after,\nbody.custom-shell .battery-level,\nbody.custom-shell.dark-mode .battery-level {\n    background: var(--custom-status-fg) !important;\n}\nbody.custom-shell .battery-icon,\nbody.custom-shell.dark-mode .battery-icon {\n    border-color: var(--custom-status-fg) !important;\n    background: var(--custom-status-pill-bg) !important;\n}\n\n/* ===================================================================\n   💬 S26 K-POP KakaoTalk 独立美化引擎 (v5.0.0 全新原创 .kp-* 结构)\n   支持：经典尖角尾巴 / 柔和圆润 / 轻透磨砂 · 三路气泡自由取色 · 头像上传\n   =================================================================== */\n#kt-page { background: #f4f5f8; display: none; flex-direction: column; overflow: hidden !important; }\n#kt-page.active { display: flex; }\n.kt-home, .kt-detail { position: absolute; inset: 0; display: flex; flex-direction: column; background: #f4f5f8; }\n.kt-home { z-index: 2; }\n.kt-detail { z-index: 5; opacity: 0; visibility: hidden; pointer-events: none; transition: opacity 0.18s ease, visibility 0.18s ease; }\n.kt-detail.active { opacity: 1; visibility: visible; pointer-events: auto; }\n\n.kt-home-header {\n    flex-shrink: 0;\n    background: linear-gradient(135deg, #FEE500 0%, #FFD93D 100%);\n    color: #201c10;\n    padding: 10px 12px 0 38px;\n    position: relative;\n    box-shadow: 0 3px 12px rgba(45, 36, 10, 0.10);\n    z-index: 4;\n}\n.kt-home-back { position: absolute; left: 10px; top: 10px; font-size: 24px; line-height: 1; cursor: pointer; color: #201c10; padding: 2px 6px; }\n.kt-home-top { display: flex; align-items: center; justify-content: space-between; min-height: 32px; gap: 6px; }\n.kt-home-title { font-size: 17px; font-weight: 800; letter-spacing: 0.2px; display: flex; align-items: center; gap: 5px; }\n.kt-top-btns { display: flex; align-items: center; gap: 5px; }\n.kt-mini-hdr-btn {\n    border: 1px solid rgba(32, 28, 16, 0.18);\n    background: rgba(255, 255, 255, 0.62);\n    backdrop-filter: blur(6px);\n    color: #201c10;\n    border-radius: 999px;\n    padding: 4px 9px;\n    font-size: 10.5px;\n    font-weight: 700;\n    cursor: pointer;\n    display: inline-flex;\n    align-items: center;\n    gap: 3px;\n    white-space: nowrap;\n    transition: background 0.15s, transform 0.12s;\n}\n.kt-mini-hdr-btn:active { transform: scale(0.95); background: rgba(255, 255, 255, 0.85); }\n.kt-mini-hdr-btn.spinning .regen-icon { display: inline-block; animation: spin360 0.8s linear infinite; }\n\n.kt-tabs { display: flex; gap: 22px; margin-top: 9px; }\n.kt-tab {\n    font-size: 12.5px;\n    color: rgba(32, 28, 16, 0.54);\n    padding-bottom: 9px;\n    position: relative;\n    cursor: pointer;\n    font-weight: 600;\n    user-select: none;\n    transition: color 0.15s;\n}\n.kt-tab.active { color: #19160c; font-weight: 800; }\n.kt-tab.active::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 2.5px; border-radius: 2px; background: #201c10; }\n\n.kt-home-body { flex: 1; overflow-y: auto; background: #f4f5f8; padding-top: 4px; }\n.kt-tab-pane { display: none; padding-bottom: 24px; }\n.kt-tab-pane.active { display: block; }\n\n.kt-section-head {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    padding: 10px 14px 4px;\n    font-size: 11px;\n    font-weight: 800;\n    color: #5c6375;\n    letter-spacing: 0.3px;\n}\n.kt-add-contact-btn {\n    border: 1px solid rgba(32, 28, 16, 0.18);\n    background: #fff;\n    color: #2c2614;\n    border-radius: 999px;\n    padding: 3px 9px;\n    font-size: 10.5px;\n    font-weight: 700;\n    cursor: pointer;\n    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);\n}\n.kt-add-contact-btn:active { transform: scale(0.96); }\n\n/* 联系人与消息卡片行 */\n.kt-chat-row {\n    display: flex;\n    align-items: center;\n    gap: 11px;\n    margin: 7px 10px;\n    padding: 10px 12px;\n    border-radius: 16px;\n    background: #ffffff;\n    border: 1px solid rgba(25, 30, 45, 0.06);\n    box-shadow: 0 2px 8px rgba(20, 24, 38, 0.04);\n    cursor: pointer;\n    position: relative;\n    transition: transform 0.12s ease, background 0.15s ease;\n}\n.kt-chat-row:active { transform: scale(0.988); background: #fafbfe; }\n\n.kt-row-avatar-wrap {\n    position: relative;\n    width: 45px;\n    height: 45px;\n    flex: 0 0 45px;\n    border-radius: 15px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    box-shadow: 0 2px 8px rgba(20, 24, 38, 0.10);\n    background: linear-gradient(145deg, #ffe9a8, #ffd5e5);\n    overflow: hidden;\n    background-size: cover;\n    background-position: center;\n    color: #3a2e16;\n    font-size: 14px;\n    font-weight: 800;\n}\n.kt-row-avatar-wrap.group {\n    background: linear-gradient(145deg, #ff7eb3 0%, #8ea8ff 100%);\n    color: #ffffff;\n    font-size: 13.5px;\n}\n.kt-row-avatar-wrap.duo {\n    background: linear-gradient(145deg, #fff1c2, #e8efff);\n    overflow: visible;\n    border: 1px solid rgba(120, 110, 170, 0.18);\n}\n.kt-duo-av {\n    position: absolute;\n    width: 27px;\n    height: 27px;\n    border-radius: 10px;\n    background-size: cover;\n    background-position: center;\n    background-color: #eceff6;\n    border: 2px solid #fff;\n    box-shadow: 0 2px 5px rgba(20, 24, 40, 0.18);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 10px;\n    font-weight: 800;\n    color: #fff;\n}\n.kt-duo-av.a { top: 2px; left: 2px; z-index: 2; }\n.kt-duo-av.b { bottom: 2px; right: 2px; z-index: 1; }\n.kt-move-target-av.duo {\n    position: relative;\n    border-radius: 11px;\n    background: linear-gradient(145deg, #fff1c2, #e8efff);\n    overflow: visible;\n}\n.kt-move-target-av.duo .kt-duo-av { width: 20px; height: 20px; border-width: 1.5px; border-radius: 7px; font-size: 8.5px; }\n\n.kt-duo-pill {\n    display: inline-flex;\n    align-items: center;\n    font-size: 9.5px;\n    font-weight: 800;\n    padding: 1px 6px;\n    border-radius: 999px;\n    background: rgba(130, 108, 224, 0.13);\n    color: #5b45a8;\n    border: 1px solid rgba(130, 108, 224, 0.22);\n    margin-left: 5px;\n    vertical-align: 1px;\n    white-space: nowrap;\n}\n.kt-group-pill {\n    display: inline-flex;\n    align-items: center;\n    font-size: 9.5px;\n    font-weight: 800;\n    padding: 1px 6px;\n    border-radius: 999px;\n    background: rgba(255, 117, 140, 0.13);\n    color: #c73c5d;\n    border: 1px solid rgba(255, 117, 140, 0.22);\n    margin-left: 5px;\n    vertical-align: 1px;\n    white-space: nowrap;\n}\n\n.kt-chat-main { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 4px; }\n.kt-chat-row-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }\n.kt-chat-name-block { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 1px; }\n.kt-chat-name { font-size: 13.5px; font-weight: 800; color: #191d28; line-height: 1.32; white-space: normal; word-break: break-word; overflow-wrap: anywhere; }\n.kt-chat-name-cn { display: inline-block; font-size: 11.5px; font-weight: 600; color: #677087; line-height: 1.3; white-space: normal; word-break: break-word; }\n.kt-chat-time { flex-shrink: 0; font-size: 10px; font-weight: 600; color: #969eb2; padding-top: 2px; white-space: nowrap; }\n.kt-chat-row-bottom { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-width: 0; }\n.kt-chat-preview { flex: 1; min-width: 0; display: block; font-size: 11.5px; line-height: 1.35; color: #757d91; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.kt-chat-preview.members-sub { color: #6e768d; font-size: 11px; }\n.kt-row-bottom-actions { display: flex; align-items: center; gap: 5px; flex-shrink: 0; }\n.kt-unread {\n    background: linear-gradient(135deg, #ff5e78, #e63956);\n    color: #fff;\n    font-size: 10px;\n    font-weight: 800;\n    min-width: 18px;\n    height: 18px;\n    padding: 0 5px;\n    border-radius: 999px;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    box-shadow: 0 2px 5px rgba(230, 57, 86, 0.28);\n}\n.kt-row-del-btn {\n    width: 22px;\n    height: 22px;\n    border-radius: 7px;\n    border: 1px solid transparent;\n    background: rgba(130, 140, 165, 0.08);\n    color: #9ea6bc;\n    font-size: 11px;\n    cursor: pointer;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    transition: all 0.15s ease;\n}\n.kt-row-del-btn:hover, .kt-row-del-btn:active { background: rgba(230, 73, 92, 0.12); border-color: rgba(230, 73, 92, 0.24); color: #d63b52; transform: scale(0.95); }\n.kt-list-empty { padding: 36px 20px; text-align: center; font-size: 12.5px; color: #8c93a8; line-height: 1.65; }\n\n/* 聊天详情页顶栏 & 成员/头像抽屉 */\n.kt-detail-header {\n    flex-shrink: 0;\n    background: rgba(255, 255, 255, 0.92);\n    backdrop-filter: blur(14px);\n    -webkit-backdrop-filter: blur(14px);\n    color: #1c2233;\n    padding: 8px 10px 8px 4px;\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    border-bottom: 1px solid rgba(20, 30, 50, 0.08);\n    box-shadow: 0 2px 10px rgba(20, 32, 56, 0.05);\n    z-index: 7;\n}\n.kt-detail-back { font-size: 25px; line-height: 1; cursor: pointer; padding: 4px 7px; color: #2a2f42; flex-shrink: 0; }\n.kt-detail-title-wrap { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 2px; cursor: pointer; }\n.kt-group-name { font-size: 13.5px; font-weight: 800; color: #191d2b; line-height: 1.28; white-space: normal; word-break: break-word; overflow-wrap: anywhere; }\n.kt-detail-name-cn { font-size: 11px; font-weight: 600; color: #677087; margin-left: 4px; }\n.kt-group-sub-row { display: flex; align-items: center; gap: 5px; min-width: 0; }\n.kt-group-sub { font-size: 10.5px; color: #788096; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 1; min-width: 0; }\n.kt-member-toggle-chip {\n    flex-shrink: 0;\n    font-size: 9.5px;\n    font-weight: 700;\n    color: #5b3cc4;\n    background: rgba(118, 75, 162, 0.10);\n    padding: 1px 6px;\n    border-radius: 999px;\n    display: none;\n}\n.kt-member-toggle-chip.visible { display: inline-flex; align-items: center; gap: 2px; }\n.kt-detail-actions { display: flex; align-items: center; gap: 5px; flex-shrink: 0; }\n.kt-detail-icon-btn {\n    width: 31px;\n    height: 31px;\n    border-radius: 10px;\n    border: 1px solid rgba(36, 46, 72, 0.14);\n    background: rgba(36, 46, 72, 0.05);\n    color: #2b3248;\n    font-size: 13px;\n    cursor: pointer;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    transition: transform 0.12s, background 0.15s;\n}\n.kt-detail-icon-btn:active { transform: scale(0.92); }\n.kt-detail-icon-btn.primary {\n    background: linear-gradient(135deg, #ff758c, #8ea8ff);\n    color: #fff;\n    border-color: transparent;\n    box-shadow: 0 2px 7px rgba(255, 117, 140, 0.28);\n}\n.kt-detail-icon-btn.active-del { background: #e6495c; color: #fff; border-color: #e6495c; }\n.kt-detail-icon-btn.spinning .regen-icon { display: inline-block; animation: spin360 0.8s linear infinite; }\n\n.kt-members-drawer {\n    display: none;\n    flex-direction: column;\n    gap: 6px;\n    padding: 9px 12px 10px;\n    background: rgba(255, 255, 255, 0.96);\n    backdrop-filter: blur(12px);\n    -webkit-backdrop-filter: blur(12px);\n    border-bottom: 1px solid rgba(20, 30, 50, 0.09);\n    z-index: 6;\n}\n.kt-members-drawer.open { display: flex; }\n.kt-members-drawer-title {\n    font-size: 10.5px;\n    font-weight: 800;\n    color: #5c6680;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    flex-wrap: wrap;\n    gap: 5px;\n}\n.kt-members-chips { display: flex; flex-wrap: wrap; gap: 5px; }\n.kt-member-chip {\n    display: inline-flex;\n    align-items: center;\n    gap: 5px;\n    padding: 3px 8px 3px 4px;\n    border-radius: 999px;\n    background: #f3f5fb;\n    border: 1px solid rgba(36, 56, 92, 0.10);\n    font-size: 11px;\n    font-weight: 600;\n    color: #24304a;\n}\n.kt-member-chip.me-chip {\n    background: rgba(64, 172, 130, 0.12);\n    border-color: rgba(54, 158, 118, 0.34);\n    color: #1c5c43;\n}\n.kt-member-me-tag { font-size: 9px; font-weight: 800; padding: 0 4px; border-radius: 4px; background: rgba(46, 152, 114, 0.18); color: #196b4b; }\n.kt-member-chip-av {\n    width: 18px;\n    height: 18px;\n    border-radius: 6px;\n    background-size: cover;\n    background-position: center;\n    background-color: #dde3f0;\n    flex-shrink: 0;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 9px;\n    font-weight: 800;\n    color: #fff;\n}\n.kt-member-chip.more-chip { background: rgba(118, 75, 162, 0.07); border-style: dashed; color: #5d6882; padding: 3px 9px; font-weight: 700; }\n.kt-drawer-action-btn {\n    border: 1px solid rgba(118, 75, 162, 0.24);\n    background: rgba(118, 75, 162, 0.07);\n    color: #5b3cc4;\n    border-radius: 999px;\n    padding: 1px 8px;\n    font-size: 10px;\n    font-weight: 700;\n    cursor: pointer;\n}\n.kt-drawer-action-btn:active { transform: scale(0.95); }\n.kt-drawer-action-btn.active { background: #5b3cc4; color: #fff; border-color: #5b3cc4; }\n.kt-member-chip-del {\n    margin-left: 2px;\n    width: 16px;\n    height: 16px;\n    border-radius: 50%;\n    border: none;\n    background: rgba(214, 59, 82, 0.12);\n    color: #c9374c;\n    font-size: 11px;\n    font-weight: 800;\n    line-height: 1;\n    cursor: pointer;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    padding: 0;\n    flex-shrink: 0;\n}\n.kt-member-chip-del:hover, .kt-member-chip-del:active { background: #e6495c; color: #fff; }\n.kt-add-member-panel {\n    display: none;\n    flex-direction: column;\n    gap: 6px;\n    margin-top: 2px;\n    padding: 8px 9px;\n    border-radius: 12px;\n    background: #f6f7fc;\n    border: 1px dashed rgba(118, 75, 162, 0.28);\n}\n.kt-add-member-panel.open { display: flex; }\n.kt-quick-pick-wrap { display: flex; flex-wrap: wrap; gap: 4px; }\n.kt-quick-pick-chip {\n    border: 1px solid rgba(118, 75, 162, 0.22);\n    background: #fff;\n    color: #46328a;\n    border-radius: 999px;\n    padding: 2px 8px;\n    font-size: 10.5px;\n    font-weight: 700;\n    cursor: pointer;\n}\n.kt-quick-pick-chip.me-pick {\n    background: rgba(64, 172, 130, 0.13);\n    border-color: rgba(54, 158, 118, 0.36);\n    color: #186446;\n}\n.kt-add-member-row { display: flex; align-items: center; gap: 5px; }\n.kt-add-member-input { flex: 1; min-width: 0; border: 1px solid #d7ddeb; background: #fff; color: #1c2436; border-radius: 9px; padding: 5px 8px; font-size: 11.5px; outline: none; }\n.kt-add-member-submit { border: none; background: linear-gradient(135deg, #667eea, #764ba2); color: #fff; border-radius: 9px; padding: 5px 10px; font-size: 11px; font-weight: 700; cursor: pointer; white-space: nowrap; }\n.kt-single-av-bar { display: flex; align-items: center; gap: 10px; }\n.kt-single-av-preview {\n    width: 42px;\n    height: 42px;\n    border-radius: 14px;\n    flex: 0 0 42px;\n    background-size: cover;\n    background-position: center;\n    background-color: #e2e7f2;\n    border: 2px solid #fff;\n    box-shadow: 0 2px 8px rgba(24, 38, 66, 0.14);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    color: #fff;\n    font-weight: 800;\n    font-size: 14px;\n}\n\n/* 消息管理栏 & 批量移动/删除 */\n.kt-edit-banner {\n    display: none;\n    align-items: center;\n    justify-content: space-between;\n    flex-wrap: wrap;\n    gap: 6px;\n    padding: 7px 10px;\n    background: rgba(255, 240, 243, 0.96);\n    border-bottom: 1px solid rgba(230, 73, 92, 0.22);\n    font-size: 11px;\n    color: #b8293d;\n    font-weight: 700;\n    z-index: 5;\n}\n.kt-edit-banner.open { display: flex; }\n.kt-edit-clear-btn { border: 1px solid rgba(230, 73, 92, 0.4); background: #fff; color: #d6364c; border-radius: 8px; padding: 3px 8px; font-size: 10.5px; font-weight: 700; cursor: pointer; }\n\n.kt-chat-stage { position: relative; flex: 1; min-height: 0; overflow: hidden; display: flex; flex-direction: column; }\n.kt-chat-bg-layer { position: absolute; inset: 0; z-index: 0; background: linear-gradient(160deg, #B2C7D9 0%, #C6D8E8 100%); background-size: cover; background-position: center; pointer-events: none; }\n.kt-chat-bg-veil { position: absolute; inset: 0; z-index: 1; background: rgba(255, 255, 255, 0.08); pointer-events: none; }\n.kt-chat-area {\n    position: relative;\n    z-index: 2;\n    flex: 1;\n    overflow-y: auto;\n    padding: 10px 8px 16px;\n    display: flex;\n    flex-direction: column;\n    gap: 0;\n    background: transparent !important;\n    font-size: var(--kt-font-size, 13.5px);\n}\n\n.kt-msg-wrapper { position: relative; width: 100%; display: flex; align-items: center; }\n.kt-msg-wrapper > .kt-msg-inner { flex: 1; min-width: 0; }\n.kt-msg-select-chk { display: none; flex: 0 0 auto; width: 17px; height: 17px; margin: 0 3px 0 4px; cursor: pointer; accent-color: #764ba2; z-index: 8; }\n.kt-msg-action-col { display: none; flex: 0 0 auto; flex-direction: column; align-items: center; justify-content: center; gap: 5px; margin: 0 2px 0 4px; z-index: 8; }\n.kt-single-move-btn, .kt-single-del-btn {\n    width: 24px;\n    height: 24px;\n    border-radius: 50%;\n    border: none;\n    color: #fff;\n    font-size: 12px;\n    font-weight: 800;\n    cursor: pointer;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n}\n.kt-single-move-btn { background: linear-gradient(135deg, #667eea, #764ba2); box-shadow: 0 2px 6px rgba(102, 126, 234, 0.32); }\n.kt-single-del-btn { background: #e6495c; box-shadow: 0 2px 6px rgba(230, 73, 92, 0.35); }\n.kt-chat-area.manage-mode .kt-msg-select-chk { display: inline-block; }\n.kt-chat-area.manage-mode .kt-msg-action-col { display: flex; }\n\n/* ===================================================================\n   全新 K-POP 原创气泡渲染组件 (.kp-*) —— 参考【小爪机kkt】清爽风格\n   =================================================================== */\n.kp-msg-block {\n    width: 100%;\n    margin: 5px 0 8px;\n    box-sizing: border-box;\n    --kp-bub-me-bg: #FEE500;\n    --kp-bub-me-fg: #1f1f1f;\n    --kp-bub-me-cn: rgba(31, 31, 31, 0.62);\n    --kp-bub-me-sub: rgba(31, 31, 31, 0.08);\n    --kp-bub-me-bd: rgba(212, 188, 0, 0.35);\n\n    --kp-bub-char-bg: #ffffff;\n    --kp-bub-char-fg: #1f1f1f;\n    --kp-bub-char-cn: rgba(68, 72, 84, 0.72);\n    --kp-bub-char-sub: #f3f4f7;\n    --kp-bub-char-bd: rgba(0, 0, 0, 0.06);\n\n    --kp-bub-other-bg: #f6f7f9;\n    --kp-bub-other-fg: #1f1f1f;\n    --kp-bub-other-cn: rgba(68, 72, 84, 0.72);\n    --kp-bub-other-sub: #eceef2;\n    --kp-bub-other-bd: rgba(0, 0, 0, 0.06);\n}\n.kp-row {\n    display: flex;\n    align-items: flex-start;\n    gap: 8px;\n    width: 100%;\n}\n.kp-row.kp-me {\n    flex-direction: row-reverse;\n}\n.kp-av {\n    flex: 0 0 35px;\n    width: 35px;\n    height: 35px;\n    margin-top: 16px;\n    border-radius: 13px;\n    background-size: cover;\n    background-position: center;\n    background-color: #dce3f0;\n    box-shadow: 0 1px 4px rgba(15, 20, 35, 0.14);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    color: #fff;\n    font-size: 13px;\n    font-weight: 800;\n    overflow: hidden;\n}\n.kp-col {\n    display: flex;\n    flex-direction: column;\n    max-width: calc(92% - 43px);\n    min-width: 0;\n}\n.kp-row.kp-char .kp-col,\n.kp-row.kp-other .kp-col { align-items: flex-start; }\n.kp-row.kp-me .kp-col { align-items: flex-end; }\n\n.kp-sender {\n    font-size: 0.78em;\n    font-weight: 600;\n    line-height: 1.2;\n    margin: 0 0 3px;\n    padding: 0 3px;\n    color: rgba(34, 42, 58, 0.78);\n    text-shadow: 0 1px 2px rgba(255, 255, 255, 0.55);\n    max-width: 100%;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n.kt-chat-area.kt-dark-bg .kp-sender {\n    color: rgba(232, 238, 252, 0.85);\n    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.65);\n}\n.kp-stack { display: flex; flex-direction: column; gap: 5px; max-width: 100%; }\n.kp-row.kp-me .kp-stack { align-items: flex-end; }\n.kp-row.kp-char .kp-stack, .kp-row.kp-other .kp-stack { align-items: flex-start; }\n\n.kp-line-wrap {\n    display: flex;\n    align-items: flex-end;\n    gap: 5px;\n    max-width: 100%;\n}\n.kp-row.kp-me .kp-line-wrap { flex-direction: row-reverse; }\n\n/* 核心文字气泡（支持 classic / pill / glass 三种造型） */\n.kp-bub {\n    position: relative;\n    display: inline-block;\n    max-width: 100%;\n    padding: 0.52em 0.80em;\n    border-radius: 15px;\n    font-size: 0.95em;\n    line-height: 1.44;\n    word-break: break-word;\n    overflow-wrap: anywhere;\n    box-shadow: 0 1px 3px rgba(15, 20, 35, 0.08);\n    border: 1px solid transparent;\n}\n.kp-row.kp-me .kp-bub {\n    background: var(--kp-bub-me-bg);\n    color: var(--kp-bub-me-fg);\n    border-color: var(--kp-bub-me-bd);\n    border-top-right-radius: 5px;\n}\n.kp-row.kp-char .kp-bub {\n    background: var(--kp-bub-char-bg);\n    color: var(--kp-bub-char-fg);\n    border-color: var(--kp-bub-char-bd);\n    border-top-left-radius: 5px;\n}\n.kp-row.kp-other .kp-bub {\n    background: var(--kp-bub-other-bg);\n    color: var(--kp-bub-other-fg);\n    border-color: var(--kp-bub-other-bd);\n    border-top-left-radius: 5px;\n}\n\n/* 经典小尾巴（默认 classic 模式） */\n.kt-chat-area.kp-style-classic .kp-row.kp-char .kp-bub::before,\n.kt-chat-area.kp-style-classic .kp-row.kp-other .kp-bub::before {\n    content: \"\";\n    position: absolute;\n    top: -1px;\n    left: -5px;\n    width: 9px;\n    height: 9px;\n    background: inherit;\n    clip-path: polygon(100% 0, 0 0, 100% 100%);\n}\n.kt-chat-area.kp-style-classic .kp-row.kp-me .kp-bub::before {\n    content: \"\";\n    position: absolute;\n    top: -1px;\n    right: -5px;\n    width: 9px;\n    height: 9px;\n    background: inherit;\n    clip-path: polygon(0 0, 0 100%, 100% 0);\n}\n/* 柔和圆润胶囊模式 (pill) */\n.kt-chat-area.kp-style-pill .kp-bub,\n.kt-chat-area.kp-style-pill .kp-voice-sum,\n.kt-chat-area.kp-style-pill .kp-recall-bub {\n    border-radius: 19px !important;\n}\n/* 轻透磨砂模式 (glass) */\n.kt-chat-area.kp-style-glass .kp-bub,\n.kt-chat-area.kp-style-glass .kp-voice-sum,\n.kt-chat-area.kp-style-glass .kp-recall-bub,\n.kt-chat-area.kp-style-glass .kp-loc-card,\n.kt-chat-area.kp-style-glass .kp-pay-card {\n    backdrop-filter: blur(10px) saturate(115%);\n    -webkit-backdrop-filter: blur(10px) saturate(115%);\n    box-shadow: 0 3px 12px rgba(20, 26, 42, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.55);\n}\n\n.kp-row.kp-me .cn-translation { color: var(--kp-bub-me-cn) !important; }\n.kp-row.kp-char .cn-translation { color: var(--kp-bub-char-cn) !important; }\n.kp-row.kp-other .cn-translation { color: var(--kp-bub-other-cn) !important; }\n\n/* 时间与已读/未读 */\n.kp-meta {\n    flex: 0 0 auto;\n    display: flex;\n    flex-direction: column;\n    align-items: flex-end;\n    gap: 1px;\n    font-size: 0.68em;\n    line-height: 1.08;\n    color: rgba(42, 50, 66, 0.66);\n    text-shadow: 0 1px 2px rgba(255, 255, 255, 0.5);\n    white-space: nowrap;\n    margin-bottom: 2px;\n}\n.kp-row.kp-char .kp-meta, .kp-row.kp-other .kp-meta { align-items: flex-start; }\n.kt-chat-area.kt-dark-bg .kp-meta { color: rgba(200, 210, 232, 0.72); text-shadow: 0 1px 2px rgba(0, 0, 0, 0.65); }\n.kp-read { font-weight: 700; color: #7a6a12; }\n.kt-chat-area.kt-dark-bg .kp-read { color: #d8c86c; }\n.kp-row.kp-char .kp-read, .kp-row.kp-other .kp-read { display: none; }\n.kp-read.kp-unread-state { color: #e07b1f !important; font-weight: 800 !important; }\n.kt-chat-area.kt-dark-bg .kp-read.kp-unread-state { color: #ffb95c !important; }\n\n/* 表情包 */\n.kt-emoji {\n    width: 108px;\n    max-width: 100%;\n    border-radius: 12px;\n    display: block;\n    box-shadow: 0 2px 8px rgba(20, 24, 40, 0.12);\n}\n\n/* 照片翻卡 (.kp-photo-card) */\n.kp-photo-card {\n    display: inline-block;\n    width: 196px;\n    max-width: 100%;\n    line-height: 0;\n}\n.kp-photo-card details { width: 100%; }\n.kp-photo-card summary {\n    position: relative;\n    display: block;\n    width: 100%;\n    height: 126px;\n    border-radius: 14px;\n    overflow: hidden;\n    cursor: pointer;\n    list-style: none;\n    box-shadow: 0 3px 10px rgba(20, 24, 40, 0.14);\n    border: 1px solid rgba(255, 255, 255, 0.65);\n}\n.kp-photo-card summary::-webkit-details-marker { display: none; }\n.kp-photo-front, .kp-photo-back {\n    position: absolute;\n    inset: 0;\n    transition: opacity 0.22s ease, transform 0.22s ease;\n    box-sizing: border-box;\n}\n.kp-photo-front {\n    background:\n        radial-gradient(circle at 22% 24%, rgba(255, 255, 255, 0.65) 0 18%, transparent 19%),\n        radial-gradient(circle at 80% 72%, rgba(255, 229, 0, 0.34) 0 22%, transparent 23%),\n        linear-gradient(135deg, #ffd1e3 0%, #c8ddff 55%, #e4d4ff 100%);\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    gap: 8px;\n    opacity: 1;\n}\n.kp-photo-cam {\n    width: 38px;\n    height: 38px;\n    border-radius: 12px;\n    background: rgba(255, 255, 255, 0.85);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 19px;\n    box-shadow: 0 3px 10px rgba(80, 60, 110, 0.14);\n}\n.kp-photo-pill {\n    padding: 4px 11px;\n    border-radius: 999px;\n    background: rgba(255, 255, 255, 0.86);\n    color: #3a3f54;\n    font-size: 10.5px;\n    font-weight: 700;\n    line-height: 1.2;\n    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);\n}\n.kp-photo-back {\n    opacity: 0;\n    transform: scale(0.96);\n    padding: 10px 11px 24px;\n    background: linear-gradient(180deg, #fffdf6 0%, #fff7e8 100%);\n    color: #2d2b26;\n    line-height: 1.44;\n    font-size: 11.8px;\n}\n.kp-photo-back-text {\n    display: block;\n    height: 86px;\n    overflow-y: auto;\n    white-space: pre-wrap;\n    word-break: break-word;\n}\n.kp-photo-back-tip {\n    position: absolute;\n    right: 8px;\n    bottom: 6px;\n    padding: 2px 8px;\n    border-radius: 999px;\n    background: rgba(254, 229, 0, 0.42);\n    color: #5e4e00;\n    font-size: 9.5px;\n    font-weight: 700;\n    line-height: 1.2;\n}\n.kp-photo-card details[open] .kp-photo-front { opacity: 0; transform: scale(1.04); pointer-events: none; }\n.kp-photo-card details[open] .kp-photo-back { opacity: 1; transform: scale(1); }\n\n/* 语音消息 (.kp-voice-*) */\n.kp-voice-details { display: flex; flex-direction: column; max-width: 100%; }\n.kp-row.kp-me .kp-voice-details { align-items: flex-end; }\n.kp-voice-sum {\n    position: relative;\n    display: inline-flex;\n    align-items: center;\n    gap: 8px;\n    min-width: 138px;\n    padding: 8px 11px;\n    border-radius: 15px;\n    cursor: pointer;\n    list-style: none;\n    box-shadow: 0 1px 3px rgba(15, 20, 35, 0.08);\n    border: 1px solid transparent;\n}\n.kp-voice-sum::-webkit-details-marker { display: none; }\n.kp-row.kp-me .kp-voice-sum { background: var(--kp-bub-me-bg); color: var(--kp-bub-me-fg); border-color: var(--kp-bub-me-bd); border-top-right-radius: 5px; }\n.kp-row.kp-char .kp-voice-sum { background: var(--kp-bub-char-bg); color: var(--kp-bub-char-fg); border-color: var(--kp-bub-char-bd); border-top-left-radius: 5px; }\n.kp-row.kp-other .kp-voice-sum { background: var(--kp-bub-other-bg); color: var(--kp-bub-other-fg); border-color: var(--kp-bub-other-bd); border-top-left-radius: 5px; }\n.kp-voice-play {\n    width: 18px;\n    height: 18px;\n    border-radius: 50%;\n    background: rgba(128, 128, 128, 0.18);\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    flex-shrink: 0;\n}\n.kp-voice-play::before {\n    content: \"\";\n    margin-left: 2px;\n    border-top: 4.5px solid transparent;\n    border-bottom: 4.5px solid transparent;\n    border-left: 6.5px solid currentColor;\n    opacity: 0.78;\n}\n.kp-voice-wave { display: flex; align-items: center; gap: 2.5px; height: 17px; flex: 1; min-width: 48px; }\n.kp-voice-wave i { display: block; width: 2.6px; border-radius: 999px; background: currentColor; opacity: 0.42; }\n.kp-voice-wave i:nth-child(1) { height: 6px; }\n.kp-voice-wave i:nth-child(2) { height: 11px; opacity: 0.56; }\n.kp-voice-wave i:nth-child(3) { height: 15px; opacity: 0.74; }\n.kp-voice-wave i:nth-child(4) { height: 9px; opacity: 0.52; }\n.kp-voice-wave i:nth-child(5) { height: 17px; opacity: 0.82; }\n.kp-voice-wave i:nth-child(6) { height: 12px; opacity: 0.62; }\n.kp-voice-wave i:nth-child(7) { height: 7px; }\n.kp-voice-dur { font-size: 0.82em; font-weight: 700; opacity: 0.72; white-space: nowrap; }\n.kp-voice-trans {\n    margin-top: 5px;\n    padding: 7px 10px;\n    border-radius: 12px;\n    background: rgba(255, 255, 255, 0.94);\n    color: #252936;\n    font-size: 0.88em;\n    line-height: 1.44;\n    box-shadow: 0 2px 6px rgba(15, 20, 35, 0.08);\n    max-width: 100%;\n    white-space: pre-wrap;\n    word-break: break-word;\n}\n\n/* 引用回复 (.kp-quote-*) */\n.kp-quote-box {\n    position: relative;\n    margin: 0 0 6px;\n    padding: 5px 8px 5px 10px;\n    border-radius: 10px;\n    font-size: 0.84em;\n    line-height: 1.32;\n}\n.kp-row.kp-me .kp-quote-box { background: var(--kp-bub-me-sub); }\n.kp-row.kp-char .kp-quote-box { background: var(--kp-bub-char-sub); }\n.kp-row.kp-other .kp-quote-box { background: var(--kp-bub-other-sub); }\n.kp-quote-box::before {\n    content: \"\";\n    position: absolute;\n    left: 2px;\n    top: 5px;\n    bottom: 5px;\n    width: 3px;\n    border-radius: 999px;\n    background: currentColor;\n    opacity: 0.35;\n}\n.kp-quote-who { display: block; font-weight: 700; opacity: 0.82; margin-bottom: 2px; }\n.kp-quote-prev { display: block; opacity: 0.66; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 210px; }\n\n/* 地图定位卡片 (.kp-loc-*) */\n.kp-loc-card {\n    width: 224px;\n    max-width: 100%;\n    border-radius: 15px;\n    overflow: hidden;\n    background: #ffffff;\n    color: #1f222d;\n    box-shadow: 0 2px 8px rgba(15, 20, 35, 0.10);\n    border: 1px solid rgba(0, 0, 0, 0.06);\n}\n.kp-loc-map {\n    position: relative;\n    height: 88px;\n    background:\n        radial-gradient(circle at 18% 26%, rgba(176, 214, 182, 0.82) 0 13%, transparent 13.5%),\n        radial-gradient(circle at 80% 72%, rgba(176, 207, 185, 0.65) 0 12%, transparent 12.5%),\n        linear-gradient(135deg, transparent 0 24%, rgba(255, 255, 255, 0.72) 24% 28%, transparent 28% 100%),\n        linear-gradient(32deg, transparent 0 46%, rgba(255, 255, 255, 0.68) 46% 50%, transparent 50% 100%),\n        #e5ede7;\n}\n.kp-loc-map::after {\n    content: \"Kakao Map\";\n    position: absolute;\n    left: 7px;\n    bottom: 5px;\n    padding: 2px 6px;\n    border-radius: 6px;\n    background: rgba(255, 255, 255, 0.76);\n    color: rgba(55, 62, 72, 0.62);\n    font-size: 8.5px;\n    font-weight: 700;\n}\n.kp-loc-pin {\n    position: absolute;\n    left: 50%;\n    top: 46%;\n    width: 22px;\n    height: 22px;\n    transform: translate(-50%, -78%) rotate(45deg);\n    border-radius: 50% 50% 50% 4px;\n    background: #2d7ff9;\n    box-shadow: 0 2px 6px rgba(45, 127, 249, 0.35);\n}\n.kp-loc-pin::after {\n    content: \"\";\n    position: absolute;\n    left: 50%;\n    top: 50%;\n    width: 8px;\n    height: 8px;\n    transform: translate(-50%, -50%);\n    border-radius: 50%;\n    background: #fff;\n}\n.kp-loc-info { padding: 8px 10px 9px; }\n.kp-loc-title {\n    display: block;\n    font-size: 0.92em;\n    font-weight: 700;\n    line-height: 1.38;\n    color: #1f222d;\n    white-space: normal;\n    word-break: break-word;\n    overflow-wrap: anywhere;\n    margin-bottom: 3px;\n}\n.kp-loc-desc {\n    display: block;\n    font-size: 0.78em;\n    line-height: 1.35;\n    color: #6b7285;\n    white-space: normal;\n    word-break: break-word;\n    overflow-wrap: anywhere;\n}\n.kp-loc-foot {\n    display: block;\n    width: 100%;\n    margin-top: 7px;\n    padding: 6px 0 0;\n    border: none;\n    border-top: 1px solid rgba(30, 34, 48, 0.08);\n    background: transparent;\n    font-size: 0.80em;\n    font-weight: 700;\n    color: #6b7285;\n    text-align: center;\n}\n.kp-loc-foot.kp-loc-trans-btn { color: #5b3cc4; cursor: pointer; }\n.kp-loc-foot.kp-loc-trans-btn:active { opacity: 0.65; }\n\n/* KakaoPay 转账卡片 (.kp-pay-*) */\n.kp-pay-card {\n    width: 218px;\n    max-width: 100%;\n    border-radius: 15px;\n    overflow: hidden;\n    background: #ffffff;\n    color: #1f1f1f;\n    box-shadow: 0 2px 8px rgba(15, 20, 35, 0.10);\n    border: 1px solid rgba(0, 0, 0, 0.06);\n}\n.kp-pay-head {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    padding: 9px 11px 8px;\n    background: #FEE500;\n    color: #201c10;\n}\n.kp-pay-ico {\n    width: 28px;\n    height: 28px;\n    border-radius: 10px;\n    background: #201c10;\n    color: #FEE500;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 14px;\n    font-weight: 800;\n    flex-shrink: 0;\n}\n.kp-pay-brand-m { display: block; font-size: 12.5px; font-weight: 800; line-height: 1.2; }\n.kp-pay-brand-s { display: block; font-size: 9.5px; opacity: 0.65; line-height: 1.2; }\n.kp-pay-body { padding: 10px 11px 9px; }\n.kp-pay-lbl { display: block; font-size: 10px; color: #7e8494; margin-bottom: 3px; }\n.kp-pay-amt { display: block; font-size: 19px; font-weight: 800; color: #1d202b; letter-spacing: -0.02em; word-break: break-word; }\n.kp-pay-note { display: block; margin-top: 5px; font-size: 11.5px; color: #545b6e; line-height: 1.38; word-break: break-word; }\n.kp-pay-foot { display: block; padding: 6px 10px 7px; border-top: 1px solid #f0f1f5; background: #fafbfc; color: #7a8090; font-size: 10.5px; font-weight: 600; text-align: center; }\n\n/* 撤回消息 (.kp-recall-*) */\n.kp-recall-bub {\n    border-radius: 14px;\n    max-width: 100%;\n    box-shadow: 0 1px 3px rgba(15, 20, 35, 0.06);\n    border: 1px solid rgba(0, 0, 0, 0.06);\n    overflow: hidden;\n}\n.kp-row.kp-me .kp-recall-bub { background: rgba(254, 229, 0, 0.56); color: #363018; }\n.kp-row.kp-char .kp-recall-bub, .kp-row.kp-other .kp-recall-bub { background: rgba(255, 255, 255, 0.78); color: #363a48; }\n.kp-recall-sum {\n    list-style: none;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    gap: 5px;\n    padding: 7px 10px;\n    font-size: 0.86em;\n    font-weight: 600;\n    user-select: none;\n}\n.kp-recall-sum::-webkit-details-marker { display: none; }\n.kp-recall-hint { font-size: 0.82em; opacity: 0.58; margin-left: 2px; }\n.kp-recall-hidden {\n    display: block;\n    margin: 0 7px 7px;\n    padding: 6px 8px;\n    border-radius: 9px;\n    background: rgba(255, 255, 255, 0.62);\n    font-size: 0.85em;\n    line-height: 1.4;\n    white-space: pre-wrap;\n    word-break: break-word;\n}\n\n/* 日期分隔 & 系统提示条 (.kp-date / .kp-sys) */\n.kp-date-wrap, .kp-sys-wrap {\n    width: 100%;\n    display: flex;\n    justify-content: center;\n    margin: 9px 0;\n    padding: 0 18px;\n}\n.kp-date-pill, .kp-sys-pill {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    gap: 5px;\n    max-width: 90%;\n    padding: 4px 12px;\n    border-radius: 999px;\n    background: rgba(48, 56, 68, 0.42);\n    color: rgba(255, 255, 255, 0.94);\n    font-size: 0.78em;\n    font-weight: 600;\n    line-height: 1.32;\n    text-align: center;\n    backdrop-filter: blur(4px);\n    -webkit-backdrop-filter: blur(4px);\n    flex-wrap: wrap;\n}\n.kp-sys-time { font-size: 0.82em; opacity: 0.76; }\n\n/* 对方正在输入条 + 双发送键输入栏 + 表情/富媒体抽屉 */\n.kt-typing-bar {\n    display: none;\n    flex-shrink: 0;\n    align-items: center;\n    gap: 6px;\n    padding: 5px 12px;\n    background: rgba(248, 249, 254, 0.96);\n    border-top: 1px solid rgba(20, 30, 50, 0.08);\n    font-size: 11px;\n    font-weight: 700;\n    color: #4f4678;\n    z-index: 6;\n}\n.kt-typing-bar.open { display: flex; }\n.kt-typing-dots { display: inline-flex; gap: 3px; align-items: center; }\n.kt-typing-dots i { width: 5px; height: 5px; border-radius: 50%; background: #ff758c; display: inline-block; animation: ktTypingBounce 1.1s ease-in-out infinite; }\n.kt-typing-dots i:nth-child(2) { animation-delay: 0.16s; background: #8ea8ff; }\n.kt-typing-dots i:nth-child(3) { animation-delay: 0.32s; background: #764ba2; }\n@keyframes ktTypingBounce { 0%, 80%, 100% { transform: translateY(0); opacity: 0.38; } 40% { transform: translateY(-3px); opacity: 1; } }\n\n.kt-input-area {\n    flex-shrink: 0;\n    background: rgba(255, 255, 255, 0.96);\n    backdrop-filter: blur(12px);\n    padding: 7px 8px;\n    display: flex;\n    align-items: center;\n    gap: 5px;\n    border-top: 1px solid rgba(20, 30, 50, 0.08);\n    z-index: 7;\n}\n.kt-tool-btn {\n    width: 31px;\n    height: 31px;\n    border-radius: 50%;\n    border: 1px solid #dce2ef;\n    background: #f5f7fc;\n    color: #3a4158;\n    font-size: 16px;\n    font-weight: 700;\n    cursor: pointer;\n    flex-shrink: 0;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    padding: 0;\n}\n.kt-tool-btn.active { background: #201c10; border-color: #201c10; color: #FEE500; }\n.kt-input { flex: 1; min-width: 0; border: 1px solid #dde2ec; background: #f5f7fb; border-radius: 18px; padding: 7px 11px; font-size: 12.5px; outline: none; color: #1d2230; }\n.kt-input:focus { border-color: #764ba2; background: #fff; }\n.kt-stage-btn {\n    width: 32px;\n    height: 32px;\n    border-radius: 11px;\n    border: 1.5px solid rgba(118, 75, 162, 0.34);\n    background: #ffffff;\n    color: #5b3cc4;\n    cursor: pointer;\n    flex-shrink: 0;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    padding: 0;\n    box-shadow: 0 1px 4px rgba(102, 126, 234, 0.10);\n}\n.kt-stage-btn:active { transform: scale(0.92); background: #f2eefc; }\n.kt-stage-btn svg { width: 16px; height: 16px; stroke: currentColor; fill: none; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }\n.kt-send-btn {\n    width: 34px;\n    height: 34px;\n    border-radius: 50%;\n    border: none;\n    background: linear-gradient(135deg, #ff758c, #7b9cff);\n    color: #ffffff;\n    font-size: 15px;\n    font-weight: 800;\n    cursor: pointer;\n    flex-shrink: 0;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    padding: 0;\n    box-shadow: 0 3px 10px rgba(123, 156, 255, 0.32);\n}\n.kt-send-btn:active { transform: scale(0.92); }\n.kt-send-btn svg { width: 16px; height: 16px; fill: currentColor; transform: translateX(0.5px); }\n.kt-send-btn.replying { opacity: 0.72; pointer-events: none; }\n.kt-send-btn.replying .kt-send-icon { animation: spin360 0.9s linear infinite; }\n\n.kt-composer-drawer { display: none; flex-shrink: 0; flex-direction: column; background: rgba(250, 251, 255, 0.98); border-top: 1px solid rgba(20, 30, 50, 0.09); z-index: 6; max-height: 230px; overflow: hidden; }\n.kt-composer-drawer.open { display: flex; }\n.kt-rich-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; padding: 13px 10px 14px; }\n.kt-rich-tile { display: flex; flex-direction: column; align-items: center; gap: 5px; border: none; background: transparent; cursor: pointer; padding: 2px 0; color: #2a344c; font-size: 11px; font-weight: 700; }\n.kt-rich-ico { width: 44px; height: 44px; border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 20px; background: #fff; border: 1px solid rgba(118, 75, 162, 0.14); box-shadow: 0 2px 8px rgba(24, 38, 66, 0.07); }\n.kt-rich-hint { padding: 0 12px 9px; font-size: 10.5px; color: #7c849b; text-align: center; }\n.kt-stk-tabs { display: flex; align-items: center; gap: 5px; padding: 7px 10px 5px; overflow-x: auto; border-bottom: 1px solid rgba(20, 30, 50, 0.07); flex-shrink: 0; }\n.kt-stk-tab { border: 1px solid #dde2ef; background: #fff; color: #4b5570; border-radius: 999px; padding: 2px 9px; font-size: 10.5px; font-weight: 700; cursor: pointer; white-space: nowrap; }\n.kt-stk-tab.active { background: linear-gradient(135deg, #ff758c, #7b9cff); border-color: transparent; color: #fff; }\n.kt-stk-grid { flex: 1; overflow-y: auto; display: grid; grid-template-columns: repeat(4, 1fr); gap: 7px; padding: 8px 10px 10px; }\n.kt-stk-cell { display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 4px; border-radius: 10px; border: 1px solid transparent; background: #fff; cursor: pointer; }\n.kt-stk-cell img { width: 56px; height: 56px; object-fit: cover; border-radius: 9px; display: block; background: #f0f2f8; }\n.kt-stk-cell span { font-size: 9.5px; color: #666f87; max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n\n/* 弹窗通用（移动消息 / 选楼层同步 / 富媒体编辑） */\n.kt-move-overlay { position: absolute; inset: 0; z-index: 30; display: none; align-items: center; justify-content: center; padding: 16px; background: rgba(12, 18, 32, 0.50); backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px); }\n.kt-move-overlay.open { display: flex; }\n.kt-move-box { width: 100%; max-width: 340px; max-height: 82%; background: #fff; border-radius: 18px; border: 1px solid rgba(25, 40, 70, 0.1); box-shadow: 0 14px 36px rgba(10, 18, 36, 0.30); display: flex; flex-direction: column; overflow: hidden; }\n.kt-move-head { padding: 11px 13px; background: linear-gradient(135deg, #667eea, #764ba2); color: #fff; display: flex; align-items: center; justify-content: space-between; font-size: 13px; font-weight: 800; }\n.kt-move-close { border: none; background: rgba(255, 255, 255, 0.18); color: #fff; width: 24px; height: 24px; border-radius: 50%; font-size: 12px; font-weight: 800; cursor: pointer; }\n.kt-move-preview { padding: 8px 12px; background: #f4f6fb; border-bottom: 1px solid #e6eaf3; font-size: 11px; color: #4f5973; line-height: 1.45; max-height: 54px; overflow: hidden; text-overflow: ellipsis; }\n.kt-move-list { flex: 1; overflow-y: auto; padding: 6px 8px; display: flex; flex-direction: column; gap: 5px; }\n.kt-move-sec-lbl { font-size: 10.5px; font-weight: 800; color: #7b849b; padding: 4px 6px 1px; }\n.kt-move-target-row { display: flex; align-items: center; gap: 9px; padding: 7px 9px; border-radius: 12px; background: #f8f9fd; border: 1px solid #e6eaf3; cursor: pointer; }\n.kt-move-target-av { width: 34px; height: 34px; flex: 0 0 34px; border-radius: 11px; background-size: cover; background-position: center; background-color: #e4e9f5; display: flex; align-items: center; justify-content: center; font-size: 11.5px; font-weight: 800; color: #fff; }\n.kt-move-target-av.group { background: linear-gradient(145deg, #ff7eb3, #8ea8ff); }\n.kt-move-target-info { min-width: 0; flex: 1; }\n.kt-move-target-name { font-size: 12.5px; font-weight: 700; color: #1b2438; white-space: normal; word-break: break-word; line-height: 1.28; }\n.kt-move-target-sub { font-size: 10.5px; color: #7c859c; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 1px; }\n.kt-move-foot { padding: 9px 10px; border-top: 1px solid #e9edf5; display: flex; gap: 6px; background: #fafbfe; }\n.kt-move-foot-btn { flex: 1; border: 1px solid rgba(118, 75, 162, 0.24); background: #fff; color: #5b3cc4; border-radius: 10px; padding: 7px 8px; font-size: 11.5px; font-weight: 700; cursor: pointer; }\n.kt-move-foot-btn.primary { background: linear-gradient(135deg, #667eea, #764ba2); color: #fff; border-color: transparent; }\n\n.kt-rich-form-body { padding: 11px 12px; display: flex; flex-direction: column; gap: 9px; overflow-y: auto; }\n.kt-rich-field { display: flex; flex-direction: column; gap: 4px; }\n.kt-rich-field label { font-size: 11px; font-weight: 800; color: #444f6a; }\n.kt-rich-field input, .kt-rich-field select, .kt-rich-field textarea { width: 100%; box-sizing: border-box; border: 1px solid #d6dce9; border-radius: 10px; background: #f8faff; color: #1c2436; padding: 7px 9px; font-size: 12.5px; font-family: inherit; outline: none; }\n.kt-rich-field textarea { min-height: 76px; resize: vertical; line-height: 1.45; }\n\n.kt-sync-toolbar { padding: 7px 10px; background: #f4f6fb; border-bottom: 1px solid #e6eaf3; display: flex; align-items: center; justify-content: space-between; gap: 6px; flex-wrap: wrap; }\n.kt-sync-filter-lbl { display: inline-flex; align-items: center; gap: 5px; font-size: 11px; font-weight: 700; color: #3a4560; cursor: pointer; user-select: none; }\n.kt-sync-mini-btns { display: flex; align-items: center; gap: 4px; }\n.kt-sync-mini-btn { border: 1px solid rgba(118, 75, 162, 0.24); background: #fff; color: #5b3cc4; border-radius: 7px; padding: 2px 7px; font-size: 10.5px; font-weight: 700; cursor: pointer; }\n.kt-sync-floor-row { display: flex; align-items: flex-start; gap: 8px; padding: 8px 9px; border-radius: 12px; background: #f8f9fd; border: 1px solid #e6eaf3; cursor: pointer; }\n.kt-sync-floor-row.selected { background: #f1edfc; border-color: rgba(118, 75, 162, 0.45); }\n.kt-sync-floor-row input[type=\"checkbox\"] { margin-top: 2px; width: 15px; height: 15px; flex-shrink: 0; accent-color: #764ba2; }\n.kt-sync-floor-main { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 3px; }\n.kt-sync-floor-top { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; }\n.kt-sync-floor-num { font-size: 11.5px; font-weight: 800; color: #18233a; }\n.kt-sync-role-tag { font-size: 9.5px; font-weight: 700; padding: 1px 5px; border-radius: 5px; background: rgba(118, 75, 162, 0.12); color: #5b3cc4; }\n.kt-sync-role-tag.user { background: rgba(46, 152, 114, 0.14); color: #1e7a57; }\n.kt-sync-role-tag.hidden-fl { background: rgba(130, 140, 165, 0.16); color: #636b82; }\nbody.dark-mode .kt-sync-role-tag.hidden-fl { background: rgba(160, 170, 198, 0.18); color: #aeb8d2; }\n.kt-sync-bubble-badge { font-size: 9.5px; font-weight: 800; padding: 1px 6px; border-radius: 999px; background: rgba(255, 117, 140, 0.14); color: #c73c5d; }\n.kt-sync-bubble-badge.empty { background: rgba(140, 148, 170, 0.12); color: #8b93a8; font-weight: 600; }\n.kt-sync-floor-senders { font-size: 10.5px; font-weight: 700; color: #465475; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.kt-sync-floor-prev { font-size: 11px; color: #747d94; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.kt-sync-force-bar { padding: 7px 11px; background: #f9fafd; border-top: 1px solid #e9edf5; display: flex; align-items: center; gap: 6px; font-size: 11px; color: #3a4560; font-weight: 600; cursor: pointer; user-select: none; }\n\n/* KKT 美化页、气泡配色与头像列表 */\n.kt-theme-wrap { padding: 12px; display: flex; flex-direction: column; gap: 10px; }\n.kt-preset-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 7px; }\n.kt-preset-chip {\n    border: 1.5px solid #e1e6f0;\n    border-radius: 12px;\n    padding: 8px 9px;\n    background: #fff;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    font-size: 11.5px;\n    font-weight: 700;\n    color: #263046;\n}\n.kt-preset-chip.active { border-color: #764ba2; box-shadow: 0 2px 8px rgba(118, 75, 162, 0.18); }\n.kt-preset-swatch { width: 22px; height: 22px; border-radius: 7px; flex-shrink: 0; border: 1px solid rgba(0, 0, 0, 0.08); }\n.kp-shape-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }\n.kp-shape-btn {\n    border: 1.5px solid #e1e6f0;\n    background: #fafbfe;\n    color: #3a4258;\n    border-radius: 10px;\n    padding: 7px 5px;\n    font-size: 11px;\n    font-weight: 700;\n    cursor: pointer;\n    text-align: center;\n}\n.kp-shape-btn.active { border-color: #764ba2; background: rgba(118, 75, 162, 0.10); color: #5b3cc4; }\n\n.kt-bubble-preview-box { border-radius: 14px; padding: 10px 11px; display: flex; flex-direction: column; gap: 7px; border: 1px solid rgba(36, 56, 92, 0.1); background: linear-gradient(160deg, #b8cce0, #d1e0ee); }\n.kt-bp-row { display: flex; align-items: center; gap: 6px; }\n.kt-bp-row.me { justify-content: flex-end; }\n.kt-bp-chip { max-width: 78%; padding: 6px 11px; border-radius: 14px; font-size: 11.5px; font-weight: 600; line-height: 1.35; border: 1px solid rgba(0, 0, 0, 0.06); box-shadow: 0 2px 5px rgba(20, 26, 40, 0.10); }\n.kt-bubble-color-grid, .kt-text-color-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; }\n.kt-bubble-color-cell { display: flex; flex-direction: column; gap: 4px; }\n.kt-bubble-color-cell .set-label { font-size: 10.5px; text-align: center; }\n.kt-bubble-color-cell input[type=\"color\"] { width: 100%; height: 32px; padding: 2px; border-radius: 9px; border: 1px solid #d7ddeb; background: #fff; cursor: pointer; }\n\n.kt-avatar-mgr-list { display: flex; flex-direction: column; gap: 6px; max-height: 290px; overflow-y: auto; padding-right: 2px; }\n.kt-avatar-mgr-row { display: flex; align-items: center; gap: 9px; padding: 6px 8px; border-radius: 12px; background: #f7f8fc; border: 1px solid #e5e9f3; }\n.kt-avatar-mgr-img {\n    width: 36px;\n    height: 36px;\n    border-radius: 12px;\n    flex: 0 0 36px;\n    background-size: cover;\n    background-position: center;\n    background-color: #e2e7f2;\n    border: 1.5px solid #fff;\n    box-shadow: 0 2px 6px rgba(24, 38, 66, 0.12);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    color: #fff;\n    font-size: 13px;\n    font-weight: 800;\n}\n.kt-avatar-mgr-info { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 1px; }\n.kt-avatar-mgr-name { font-size: 12px; font-weight: 800; color: #1c2436; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.kt-avatar-mgr-tag { font-size: 10px; color: #7c849c; }\n.kt-avatar-mgr-tag.custom { color: #247858; font-weight: 700; }\n.kt-avatar-mgr-btns { display: flex; align-items: center; gap: 4px; flex-shrink: 0; }\n.kt-avatar-mini-btn { border: 1px solid rgba(118, 75, 162, 0.22); background: #fff; color: #4e359e; border-radius: 8px; padding: 3px 7px; font-size: 10.5px; font-weight: 700; cursor: pointer; white-space: nowrap; }\n.kt-avatar-mini-btn.danger { color: #d63b52; border-color: rgba(214, 59, 82, 0.28); background: rgba(255, 240, 243, 0.9); }\n\n/* 自定义提示词槽位 & 本地人设编辑器 */\n.prompt-slot-list { display: flex; flex-direction: column; gap: 8px; }\n.prompt-slot-item { border: 1px solid #e1e6f0; border-radius: 12px; background: #f9fafd; padding: 8px 9px; display: flex; flex-direction: column; gap: 6px; }\n.prompt-slot-head { display: flex; align-items: center; gap: 6px; }\n.prompt-slot-head input[type=\"checkbox\"] { width: 15px; height: 15px; flex-shrink: 0; cursor: pointer; accent-color: #764ba2; }\n.prompt-slot-name { flex: 1; min-width: 0; border: 1px solid #dce1ec; border-radius: 8px; padding: 4px 7px; font-size: 11.5px; font-weight: 700; background: #fff; color: #1f2738; outline: none; }\n.prompt-slot-pos { border: 1px solid #dce1ec; border-radius: 8px; padding: 4px 5px; font-size: 10.5px; font-weight: 700; background: #fff; color: #5b3cc4; outline: none; }\n.prompt-slot-tools { display: flex; align-items: center; justify-content: space-between; gap: 5px; }\n.prompt-slot-mini-btn { border: 1px solid #d8deea; background: #fff; color: #414b63; border-radius: 7px; padding: 2px 7px; font-size: 10.5px; font-weight: 700; cursor: pointer; }\n.prompt-slot-mini-btn.danger { color: #d63b52; border-color: rgba(214, 59, 82, 0.3); background: rgba(255, 240, 243, 0.85); }\n.prompt-slot-textarea { width: 100%; min-height: 68px; resize: vertical; border: 1px solid #dce1ec; border-radius: 9px; padding: 7px 8px; font-size: 11.5px; line-height: 1.45; background: #fff; color: #222; box-sizing: border-box; outline: none; }\n.persona-editor-box { display: none; flex-direction: column; gap: 7px; padding: 8px 9px; border-radius: 11px; background: rgba(118, 75, 162, 0.05); border: 1px dashed rgba(118, 75, 162, 0.28); }\n.persona-editor-box.open { display: flex; }\n\n/* 夜间模式精细适配 */\nbody.dark-mode #kt-page, body.dark-mode .kt-home, body.dark-mode .kt-home-body { background: #12151f; }\nbody.dark-mode .kt-home-header { background: #1e2232; color: #f4f6fc; border-bottom: 1px solid #2b3045; }\nbody.dark-mode .kt-home-back { color: #f4f6fc; }\nbody.dark-mode .kt-mini-hdr-btn { background: rgba(255, 255, 255, 0.08); border-color: rgba(255, 255, 255, 0.16); color: #eef0f8; }\nbody.dark-mode .kt-tab { color: #8c95b0; }\nbody.dark-mode .kt-tab.active { color: #FEE500; }\nbody.dark-mode .kt-tab.active::after { background: #FEE500; }\nbody.dark-mode .kt-section-head { color: #9aa3be; }\nbody.dark-mode .kt-add-contact-btn { background: #23293d; color: #f4e18e; border-color: rgba(254, 229, 0, 0.28); }\nbody.dark-mode .kt-chat-row { background: #191d2c; border-color: rgba(255, 255, 255, 0.07); }\nbody.dark-mode .kt-chat-name { color: #eef1fa; }\nbody.dark-mode .kt-chat-name-cn { color: #9ea8c4; }\nbody.dark-mode .kt-chat-preview { color: #8c95b0; }\nbody.dark-mode .kt-detail-header { background: rgba(22, 26, 38, 0.94); color: #eef1fa; border-bottom-color: rgba(255, 255, 255, 0.08); }\nbody.dark-mode .kt-detail-back { color: #eef1fa; }\nbody.dark-mode .kt-group-name { color: #f2f4fc; }\nbody.dark-mode .kt-detail-name-cn { color: #a7b1cc; }\nbody.dark-mode .kt-detail-icon-btn { background: rgba(255, 255, 255, 0.08); border-color: rgba(255, 255, 255, 0.14); color: #e2e7f5; }\nbody.dark-mode .kt-members-drawer { background: rgba(22, 26, 39, 0.96); border-bottom-color: rgba(255, 255, 255, 0.08); }\nbody.dark-mode .kt-member-chip { background: #23293d; border-color: rgba(255, 255, 255, 0.09); color: #e6ebf8; }\nbody.dark-mode .kt-add-member-panel { background: #171c2b; border-color: rgba(168, 130, 220, 0.3); }\nbody.dark-mode .kt-quick-pick-chip { background: #22293e; border-color: rgba(168, 130, 220, 0.26); color: #e2d8ff; }\nbody.dark-mode .kt-add-member-input { background: #101420; border-color: #2d354f; color: #eef1fa; }\nbody.dark-mode .kt-edit-banner { background: rgba(54, 24, 34, 0.94); color: #ff9caa; border-bottom-color: rgba(255, 110, 130, 0.28); }\nbody.dark-mode .kt-typing-bar { background: rgba(22, 26, 39, 0.96); color: #cfd8ef; border-top-color: rgba(255, 255, 255, 0.08); }\nbody.dark-mode .kt-input-area { background: rgba(22, 26, 39, 0.96); border-top-color: rgba(255, 255, 255, 0.08); }\nbody.dark-mode .kt-tool-btn { background: #20263a; border-color: #323a56; color: #dce3f5; }\nbody.dark-mode .kt-tool-btn.active { background: #FEE500; border-color: #FEE500; color: #19170c; }\nbody.dark-mode .kt-input { background: #111520; border-color: #2c334a; color: #eef1fa; }\nbody.dark-mode .kt-stage-btn { background: #20263a; border-color: rgba(183, 148, 244, 0.42); color: #d6c5ff; }\nbody.dark-mode .kt-composer-drawer { background: rgba(20, 24, 37, 0.98); border-top-color: rgba(255, 255, 255, 0.08); }\nbody.dark-mode .kt-rich-tile { color: #dce3f5; }\nbody.dark-mode .kt-rich-ico { background: #22293e; border-color: rgba(255, 255, 255, 0.1); }\nbody.dark-mode .kt-stk-tab { background: #20263a; border-color: #313954; color: #c4cde6; }\nbody.dark-mode .kt-stk-cell { background: #1c2234; }\nbody.dark-mode .kt-stk-cell span { color: #9fa8c4; }\nbody.dark-mode .kt-move-box { background: #191d2c; border-color: rgba(255, 255, 255, 0.1); }\nbody.dark-mode .kt-move-preview, body.dark-mode .kt-sync-toolbar { background: #131724; border-bottom-color: #252b40; color: #a7b0c9; }\nbody.dark-mode .kt-move-target-row, body.dark-mode .kt-sync-floor-row { background: #20263a; border-color: #2d354f; }\nbody.dark-mode .kt-sync-floor-row.selected { background: #2b2646; border-color: #b794f4; }\nbody.dark-mode .kt-move-target-name, body.dark-mode .kt-sync-floor-num { color: #eef1fa; }\nbody.dark-mode .kt-move-foot, body.dark-mode .kt-sync-force-bar { background: #151926; border-top-color: #252b40; color: #c7cfe3; }\nbody.dark-mode .kt-move-foot-btn, body.dark-mode .kt-sync-mini-btn { background: #22283d; color: #e2e8f6; border-color: #343d59; }\nbody.dark-mode .kt-rich-field label { color: #c6cfe6; }\nbody.dark-mode .kt-rich-field input, body.dark-mode .kt-rich-field select, body.dark-mode .kt-rich-field textarea { background: #131724; border-color: #2e3650; color: #eef1fa; }\nbody.dark-mode .kt-preset-chip, body.dark-mode .kp-shape-btn { background: #1b2030; border-color: #2c334a; color: #e2e7f5; }\nbody.dark-mode .kt-preset-chip.active, body.dark-mode .kp-shape-btn.active { border-color: #b794f4; color: #d6c5ff; }\nbody.dark-mode .kt-avatar-mgr-row { background: #1b2030; border-color: #2c334a; }\nbody.dark-mode .kt-avatar-mgr-name { color: #eef1fa; }\nbody.dark-mode .kt-avatar-mini-btn { background: #242b40; border-color: #36405e; color: #dfe6f7; }\nbody.dark-mode .prompt-slot-item { background: #1b2030; border-color: #2c334a; }\nbody.dark-mode .prompt-slot-name, body.dark-mode .prompt-slot-pos, body.dark-mode .prompt-slot-textarea { background: #121521; border-color: #2f3750; color: #e8ecf7; }\nbody.dark-mode .prompt-slot-mini-btn { background: #23293d; border-color: #343d59; color: #cfd6ea; }\nbody.dark-mode .persona-editor-box { background: rgba(168, 130, 220, 0.08); border-color: rgba(168, 130, 220, 0.28); }\nbody.dark-mode .kp-loc-card, body.dark-mode .kp-pay-card, body.dark-mode .kp-voice-trans { background: #1f2434; color: #eef1fa; border-color: rgba(255,255,255,0.08); }\nbody.dark-mode .kp-loc-title, body.dark-mode .kp-pay-amt { color: #eef1fa; }\nbody.dark-mode .kp-loc-desc, body.dark-mode .kp-pay-note, body.dark-mode .kp-pay-lbl { color: #9ea8c4; }\nbody.dark-mode .kp-pay-foot { background: #181c29; border-top-color: #2b3146; color: #9ea8c4; }\nbody.dark-mode .kp-loc-foot { border-top-color: rgba(255,255,255,0.09); color: #a7b1cc; }\nbody.dark-mode .kp-loc-foot.kp-loc-trans-btn { color: #c7b0ff; }\n\n/* === v5.0.5 KKT 联系人/消息列表批量管理（多选删除 & 合并重复项） === */\n.kt-tabs { align-items: center; }\n.kt-tab-batch-btn {\n    margin-left: auto;\n    margin-bottom: 6px;\n    border: 1px solid rgba(32, 28, 16, 0.22);\n    background: rgba(255, 255, 255, 0.70);\n    color: #201c10;\n    border-radius: 999px;\n    padding: 3px 9px;\n    font-size: 10.5px;\n    font-weight: 800;\n    cursor: pointer;\n    white-space: nowrap;\n    transition: all 0.15s ease;\n}\n.kt-tab-batch-btn:active { transform: scale(0.95); }\n.kt-tab-batch-btn.active {\n    background: #201c10;\n    color: #FEE500;\n    border-color: #201c10;\n}\n.kt-home-batch-bar {\n    display: none;\n    flex-shrink: 0;\n    align-items: center;\n    justify-content: space-between;\n    flex-wrap: wrap;\n    gap: 6px;\n    padding: 7px 10px;\n    background: rgba(255, 245, 247, 0.98);\n    border-bottom: 1px solid rgba(230, 73, 92, 0.22);\n    z-index: 4;\n}\n.kt-home-batch-bar.open { display: flex; }\n.kt-home-batch-info {\n    font-size: 11px;\n    font-weight: 800;\n    color: #b8293d;\n    white-space: nowrap;\n}\n.kt-home-batch-btns {\n    display: flex;\n    align-items: center;\n    gap: 4px;\n    flex-wrap: wrap;\n}\n.kt-hb-btn {\n    border: 1px solid rgba(36, 46, 72, 0.20);\n    background: #fff;\n    color: #2c354c;\n    border-radius: 8px;\n    padding: 3px 8px;\n    font-size: 10.5px;\n    font-weight: 700;\n    cursor: pointer;\n    white-space: nowrap;\n}\n.kt-hb-btn:active { transform: scale(0.95); }\n.kt-hb-btn:disabled { opacity: 0.42; cursor: not-allowed; }\n.kt-hb-btn.merge {\n    background: linear-gradient(135deg, #667eea, #764ba2);\n    color: #fff;\n    border-color: transparent;\n}\n.kt-hb-btn.danger {\n    background: #e6495c;\n    color: #fff;\n    border-color: #e6495c;\n}\n.kt-home-select-chk {\n    display: none;\n    flex: 0 0 auto;\n    width: 17px;\n    height: 17px;\n    margin-right: 1px;\n    cursor: pointer;\n    accent-color: #e6495c;\n}\n.kt-home.home-batch-mode .kt-home-select-chk { display: inline-block; }\n.kt-home.home-batch-mode .kt-row-del-btn { display: none; }\n.kt-home.home-batch-mode .kt-chat-row.batch-picked {\n    background: #fff3f5;\n    border-color: rgba(230, 73, 92, 0.48);\n    box-shadow: 0 2px 10px rgba(230, 73, 92, 0.12);\n}\nbody.dark-mode .kt-tab-batch-btn {\n    background: rgba(255, 255, 255, 0.10);\n    border-color: rgba(255, 255, 255, 0.18);\n    color: #eef1fa;\n}\nbody.dark-mode .kt-tab-batch-btn.active {\n    background: #FEE500;\n    color: #19170c;\n    border-color: #FEE500;\n}\nbody.dark-mode .kt-home-batch-bar {\n    background: rgba(52, 24, 34, 0.96);\n    border-bottom-color: rgba(255, 110, 130, 0.28);\n}\nbody.dark-mode .kt-home-batch-info { color: #ff9caa; }\nbody.dark-mode .kt-hb-btn {\n    background: #23293d;\n    border-color: #36405e;\n    color: #e2e8f6;\n}\nbody.dark-mode .kt-hb-btn.danger {\n    background: #d93f52;\n    border-color: #d93f52;\n    color: #fff;\n}\nbody.dark-mode .kt-home.home-batch-mode .kt-chat-row.batch-picked {\n    background: rgba(230, 73, 92, 0.16);\n    border-color: rgba(255, 110, 130, 0.55);\n}\n\n\n/* === 内娱 App 专属视觉覆盖与互动式 Bubble 泡泡样式 === */\n.theqoo-header { background: linear-gradient(135deg, #008B28, #006E1E) !important; color: #fff !important; }\n.tq-logo { font-size: 17px !important; font-weight: 800 !important; }\n.tq-logo::before { content: '豆' !important; background: #fff !important; color: #007722 !important; font-size: 12px !important; font-weight: 900 !important; padding: 2px 6px !important; border-radius: 6px !important; }\n.db-filter-bar, .wb-filter-bar {\n    display: flex; align-items: center; gap: 6px; padding: 8px 12px;\n    background: #fafafa; border-bottom: 1px solid #eee; overflow-x: auto; flex-shrink: 0;\n}\n.db-filter-bar::-webkit-scrollbar, .wb-filter-bar::-webkit-scrollbar { display: none; }\n.cn-tab-pill {\n    border: 1px solid #e2e5ec; background: #fff; color: #555;\n    border-radius: 999px; padding: 4px 11px; font-size: 11.5px; font-weight: 700;\n    cursor: pointer; white-space: nowrap; transition: all 0.15s ease;\n}\n.cn-tab-pill.active-db { background: #007722; color: #fff; border-color: #007722; }\n.cn-tab-pill.active-wb { background: linear-gradient(135deg, #FF8200, #E6162D); color: #fff; border-color: transparent; }\n.db-group-tag {\n    display: inline-block; font-size: 10px; font-weight: 700; color: #007722;\n    background: rgba(0, 119, 34, 0.09); border: 1px solid rgba(0, 119, 34, 0.22);\n    padding: 0 5px; border-radius: 5px; margin-right: 5px; vertical-align: 1px;\n}\n.boom-tag { color: #fff; font-weight: 800; margin-right: 5px; font-size: 10px; padding: 1px 5px; border-radius: 5px; background: linear-gradient(135deg, #ff2a55, #ff6b2b); }\n.wb-cat-pill {\n    display: inline-flex; align-items: center; font-size: 10px; font-weight: 800;\n    padding: 1px 6px; border-radius: 6px; margin-left: 4px;\n    background: rgba(255, 130, 0, 0.12); color: #d95b00; border: 1px solid rgba(255, 130, 0, 0.24);\n}\n.wb-cat-pill.cat-toilet { background: rgba(118, 75, 162, 0.12); color: #6c3eb8; border-color: rgba(118, 75, 162, 0.26); }\n.wb-cat-pill.cat-yxh { background: rgba(230, 22, 45, 0.10); color: #c81428; border-color: rgba(230, 22, 45, 0.24); }\n.wb-cat-pill.cat-chaohua { background: rgba(255, 130, 0, 0.14); color: #d96400; border-color: rgba(255, 130, 0, 0.30); }\n.wb-v-gold { display:inline-flex; align-items:center; justify-content:center; width:14px; height:14px; border-radius:50%; background:linear-gradient(135deg,#FFB800,#FF6A00); color:#fff; font-size:9px; font-weight:900; margin-left:2px; vertical-align:middle; }\n.wb-v-blue { display:inline-flex; align-items:center; justify-content:center; width:14px; height:14px; border-radius:50%; background:#1E90FF; color:#fff; font-size:9px; font-weight:900; margin-left:2px; vertical-align:middle; }\n.wb-topic { color: #eb7350; font-weight: 600; }\n\n/* 微博头部 */\n.tw-header { background: linear-gradient(135deg, #fff8f3, #ffffff) !important; border-bottom: 1px solid #f4e6dc !important; }\n.tw-logo { font-size: 18px !important; font-weight: 900 !important; color: #E6162D !important; display: flex; align-items: center; gap: 5px; }\n.tw-logo::before { content: '微'; background: linear-gradient(135deg, #FF8200, #E6162D); color: #fff; font-size: 11.5px; font-weight: 900; padding: 2px 6px; border-radius: 6px; }\n\n/* 小红书头部 */\n.ins-header { background: #fff !important; border-bottom: 1px solid #f3e5e8 !important; }\n.ins-logo { font-size: 19px !important; color: #FF2442 !important; letter-spacing: 0.8px !important; }\n\n/* B站头部 */\n.yt-logo { color: #FB7299 !important; }\n.yt-logo::before { content: '📺' !important; background: #FB7299 !important; font-size: 11px !important; }\n\n/* 微信 WeChat 顶栏与转账/定位主题 */\n.kt-home-header { background: linear-gradient(135deg, #EDEDED 0%, #F7F7F7 100%) !important; color: #191919 !important; border-bottom: 1px solid #e2e2e2; box-shadow: none !important; }\n.kt-home-back { color: #191919 !important; }\n.kt-tab.active { color: #07C160 !important; }\n.kt-tab.active::after { background: #07C160 !important; }\n.kt-chat-bg-layer { background: linear-gradient(160deg, #EDEDED 0%, #E7E9ED 100%); }\n.kp-pay-head { background: linear-gradient(135deg, #FA9D3B, #F3861F) !important; color: #fff !important; }\n.kp-pay-ico { background: rgba(255,255,255,0.22) !important; color: #fff !important; }\n.kp-loc-map::after { content: \"微信位置\" !important; }\n\n/* === 🫧 互动式粉丝视角 Bubble 泡泡 App (#pn-page) === */\n#pn-page { background: #f4f6fc; display: none; flex-direction: column; overflow: hidden !important; }\n#pn-page.active { display: flex; }\n.bb-home, .bb-detail { position: absolute; inset: 0; display: flex; flex-direction: column; background: #f4f6fc; }\n.bb-home { z-index: 2; }\n.bb-detail { z-index: 5; opacity: 0; visibility: hidden; pointer-events: none; transition: opacity 0.18s ease, visibility 0.18s ease; }\n.bb-detail.active { opacity: 1; visibility: visible; pointer-events: auto; }\n.bb-header {\n    flex-shrink: 0;\n    background: linear-gradient(135deg, #6EA8FE 0%, #9B8BFF 100%);\n    color: #fff;\n    padding: 10px 12px 10px 38px;\n    position: relative;\n    display: flex; align-items: center; justify-content: space-between;\n    min-height: 52px;\n    box-shadow: 0 3px 12px rgba(110, 168, 254, 0.25);\n}\n.bb-back { position: absolute; left: 10px; top: 50%; transform: translateY(-50%); font-size: 24px; cursor: pointer; color: #fff; padding: 2px 6px; line-height: 1; }\n.bb-logo { font-size: 17px; font-weight: 900; letter-spacing: 0.4px; display: flex; align-items: center; gap: 5px; }\n.bb-hdr-btns { display: flex; align-items: center; gap: 5px; }\n.bb-hdr-btn {\n    border: 1px solid rgba(255,255,255,0.4); background: rgba(255,255,255,0.22);\n    color: #fff; border-radius: 999px; padding: 4px 9px; font-size: 10.5px; font-weight: 700;\n    cursor: pointer; white-space: nowrap; display: inline-flex; align-items: center; gap: 3px;\n}\n.bb-hdr-btn:active { transform: scale(0.95); }\n.bb-hdr-btn.spinning .regen-icon { display: inline-block; animation: spin360 0.8s linear infinite; }\n.bb-home-body { flex: 1; overflow-y: auto; padding: 8px 0 24px; }\n.bb-banner-tip {\n    margin: 4px 10px 8px; padding: 8px 11px; border-radius: 12px;\n    background: linear-gradient(135deg, rgba(110,168,254,0.13), rgba(155,139,255,0.13));\n    border: 1px solid rgba(110,168,254,0.28);\n    font-size: 11px; color: #46537a; line-height: 1.45;\n}\n.bb-days-pill {\n    display: inline-flex; align-items: center; gap: 2px;\n    font-size: 10px; font-weight: 800; padding: 1px 7px; border-radius: 999px;\n    background: rgba(255, 105, 145, 0.14); color: #d63b69; border: 1px solid rgba(255, 105, 145, 0.25);\n    margin-left: 5px; vertical-align: 1px;\n}\n.bb-detail-header {\n    flex-shrink: 0; background: rgba(255,255,255,0.95); backdrop-filter: blur(12px);\n    padding: 8px 10px 8px 4px; display: flex; align-items: center; gap: 6px;\n    border-bottom: 1px solid rgba(110,168,254,0.18); z-index: 7;\n}\n.bb-detail-sub-banner {\n    flex-shrink: 0; text-align: center; padding: 4px 10px;\n    background: linear-gradient(90deg, rgba(110,168,254,0.12), rgba(155,139,255,0.12));\n    font-size: 10px; font-weight: 700; color: #5b6892; border-bottom: 1px solid rgba(110,168,254,0.12);\n}\n.bb-chat-area {\n    flex: 1; overflow-y: auto; padding: 10px 10px 16px;\n    background: linear-gradient(180deg, #eff4ff 0%, #f7f4ff 100%);\n    display: flex; flex-direction: column; gap: 2px; font-size: 13.5px;\n}\n.bb-row { display: flex; align-items: flex-start; gap: 8px; margin: 5px 0 7px; width: 100%; }\n.bb-row.bb-fan { flex-direction: row-reverse; }\n.bb-av {\n    width: 36px; height: 36px; flex: 0 0 36px; border-radius: 50%; margin-top: 14px;\n    background-size: cover; background-position: center;\n    display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 800; font-size: 12.5px;\n    box-shadow: 0 2px 7px rgba(90, 110, 180, 0.22); border: 2px solid #fff;\n}\n.bb-col { display: flex; flex-direction: column; max-width: calc(90% - 44px); min-width: 0; }\n.bb-row.bb-artist .bb-col { align-items: flex-start; }\n.bb-row.bb-fan .bb-col { align-items: flex-end; }\n.bb-sender { font-size: 10.5px; font-weight: 700; color: #526085; margin: 0 0 3px 3px; display: flex; align-items: center; gap: 4px; }\n.bb-artist-tag { font-size: 9px; font-weight: 800; padding: 0 5px; border-radius: 999px; background: linear-gradient(135deg,#6EA8FE,#9B8BFF); color: #fff; }\n.bb-line { display: flex; align-items: flex-end; gap: 5px; max-width: 100%; }\n.bb-row.bb-fan .bb-line { flex-direction: row-reverse; }\n.bb-bub {\n    padding: 8px 12px; border-radius: 16px; font-size: 13px; line-height: 1.48;\n    word-break: break-word; overflow-wrap: anywhere; max-width: 100%;\n    box-shadow: 0 2px 6px rgba(80, 100, 160, 0.08);\n}\n.bb-row.bb-artist .bb-bub { background: #fff; color: #1e2333; border: 1px solid rgba(110,168,254,0.18); border-top-left-radius: 5px; }\n.bb-row.bb-fan .bb-bub { background: linear-gradient(135deg, #6EA8FE, #8A8BFF); color: #fff; border-top-right-radius: 5px; }\n.bb-meta { display: flex; flex-direction: column; font-size: 9.5px; color: #8a94b0; white-space: nowrap; gap: 1px; margin-bottom: 2px; }\n.bb-row.bb-fan .bb-meta { align-items: flex-end; }\n.bb-unread-one { font-weight: 900; color: #ff6b8b; font-size: 10px; }\n.bb-typing-bar {\n    display: none; flex-shrink: 0; align-items: center; gap: 6px; padding: 5px 12px;\n    background: rgba(246, 248, 255, 0.96); border-top: 1px solid rgba(110,168,254,0.16);\n    font-size: 11px; font-weight: 700; color: #5b69a0;\n}\n.bb-typing-bar.open { display: flex; }\n.bb-input-area {\n    flex-shrink: 0; background: #fff; padding: 7px 8px; display: flex; align-items: center; gap: 6px;\n    border-top: 1px solid rgba(110,168,254,0.18);\n}\n.bb-input {\n    flex: 1; min-width: 0; border: 1px solid #d6dff2; background: #f5f8ff; border-radius: 18px;\n    padding: 7px 12px; font-size: 12.5px; outline: none; color: #1e2333;\n}\n.bb-input:focus { border-color: #7b9cff; background: #fff; }\n.bb-send-btn {\n    width: 34px; height: 34px; border-radius: 50%; border: none;\n    background: linear-gradient(135deg, #6EA8FE, #9B8BFF); color: #fff; font-size: 15px;\n    cursor: pointer; flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center;\n    box-shadow: 0 3px 9px rgba(110,168,254,0.35);\n}\n.bb-send-btn.replying { opacity: 0.7; pointer-events: none; animation: spin360 1s linear infinite; }\n\n/* 夜间模式适配内娱新元素 */\nbody.dark-mode .theqoo-header { background: #144d26 !important; }\nbody.dark-mode .db-filter-bar, body.dark-mode .wb-filter-bar { background: #191d2b; border-bottom-color: #252938; }\nbody.dark-mode .cn-tab-pill { background: #222636; border-color: #32374e; color: #b8bfd4; }\nbody.dark-mode .cn-tab-pill.active-db { background: #1b7a38; color: #fff; border-color: #1b7a38; }\nbody.dark-mode .db-group-tag { color: #6ee28e; background: rgba(0, 181, 29, 0.14); border-color: rgba(0, 181, 29, 0.28); }\nbody.dark-mode .tw-header { background: #191c28 !important; border-bottom-color: #252938 !important; }\nbody.dark-mode .tw-logo { color: #ff6b6b !important; }\nbody.dark-mode .ins-logo { color: #ff5c72 !important; }\nbody.dark-mode .kt-home-header { background: #1a1e2b !important; color: #eef1fa !important; border-bottom-color: #292f42 !important; }\nbody.dark-mode .kt-home-back { color: #eef1fa !important; }\nbody.dark-mode .kt-tab.active { color: #07C160 !important; }\nbody.dark-mode .kt-tab.active::after { background: #07C160 !important; }\nbody.dark-mode #pn-page, body.dark-mode .bb-home, body.dark-mode .bb-detail { background: #121520; }\nbody.dark-mode .bb-header { background: linear-gradient(135deg, #2d4470, #3f346b); }\nbody.dark-mode .bb-banner-tip { background: rgba(110,168,254,0.10); border-color: rgba(110,168,254,0.22); color: #b8c4e0; }\nbody.dark-mode .bb-detail-header { background: rgba(22,26,38,0.95); border-bottom-color: rgba(255,255,255,0.08); }\nbody.dark-mode .bb-detail-sub-banner { background: #191e2e; color: #9eaad0; border-bottom-color: #252b40; }\nbody.dark-mode .bb-chat-area { background: linear-gradient(180deg, #141826 0%, #181a2b 100%); }\nbody.dark-mode .bb-sender { color: #b8c3e0; }\nbody.dark-mode .bb-row.bb-artist .bb-bub { background: #22273a; color: #eef1fa; border-color: rgba(255,255,255,0.08); }\nbody.dark-mode .bb-typing-bar, body.dark-mode .bb-input-area { background: #181c2b; border-top-color: #282f46; }\nbody.dark-mode .bb-input { background: #111521; border-color: #2d354f; color: #eef1fa; }\n\n\n/* === 📕 小红书双列瀑布流发现页（贴合移动端原生布局） === */\n#ins-page { background: #F5F6F8; overflow: hidden !important; display: none; flex-direction: column; }\n#ins-page.active { display: flex; }\n.xhs-top-bar {\n    flex-shrink: 0;\n    height: 48px;\n    background: #ffffff;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    padding: 0 10px;\n    border-bottom: 1px solid #f0f0f2;\n    position: relative;\n    z-index: 20;\n}\n.xhs-top-left { display: flex; align-items: center; gap: 4px; flex: 0 0 58px; }\n.xhs-top-back { font-size: 24px; line-height: 1; color: #222; cursor: pointer; padding: 2px 6px; }\n.xhs-top-tabs {\n    flex: 1;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 20px;\n    height: 100%;\n}\n.xhs-tab-btn {\n    position: relative;\n    border: none;\n    background: transparent;\n    font-size: 15px;\n    font-weight: 500;\n    color: #888888;\n    cursor: pointer;\n    padding: 6px 2px 8px;\n    transition: color 0.15s;\n}\n.xhs-tab-btn.active {\n    color: #1A1A1A;\n    font-weight: 800;\n}\n.xhs-tab-btn.active::after {\n    content: '';\n    position: absolute;\n    left: 50%;\n    bottom: 2px;\n    transform: translateX(-50%);\n    width: 24px;\n    height: 3px;\n    border-radius: 999px;\n    background: #FF2442;\n}\n.xhs-top-right { flex: 0 0 58px; display: flex; justify-content: flex-end; align-items: center; }\n.xhs-regen-mini {\n    border: 1px solid rgba(255, 36, 66, 0.25);\n    background: rgba(255, 36, 66, 0.06);\n    color: #FF2442;\n    border-radius: 999px;\n    padding: 4px 8px;\n    font-size: 11px;\n    font-weight: 700;\n    cursor: pointer;\n    display: inline-flex;\n    align-items: center;\n    gap: 2px;\n    white-space: nowrap;\n}\n.xhs-regen-mini.spinning .regen-icon { display: inline-block; animation: spin360 0.8s linear infinite; }\n\n.xhs-feed-scroll {\n    flex: 1;\n    min-height: 0;\n    overflow-y: auto;\n    background: #F5F6F8;\n}\n.xhs-feed-scroll::-webkit-scrollbar { display: none; }\n.xhs-masonry {\n    display: flex;\n    align-items: flex-start;\n    gap: 6px;\n    padding: 6px 6px 14px;\n}\n.xhs-col {\n    flex: 1;\n    min-width: 0;\n    display: flex;\n    flex-direction: column;\n    gap: 6px;\n}\n.xhs-card {\n    background: #ffffff;\n    border-radius: 8px;\n    overflow: hidden;\n    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);\n    cursor: pointer;\n    display: flex;\n    flex-direction: column;\n    transition: transform 0.12s ease;\n}\n.xhs-card:active { transform: scale(0.985); }\n.xhs-cover {\n    width: 100%;\n    position: relative;\n    padding: 14px 11px;\n    display: flex;\n    flex-direction: column;\n    justify-content: center;\n    align-items: center;\n    text-align: center;\n    overflow: hidden;\n}\n.xhs-cover-r0 { aspect-ratio: 3 / 4; }\n.xhs-cover-r1 { aspect-ratio: 4 / 5; }\n.xhs-cover-r2 { aspect-ratio: 1 / 1; }\n.xhs-cover-r3 { aspect-ratio: 5 / 6; }\n.xhs-cover-badge {\n    position: absolute;\n    top: 7px;\n    right: 7px;\n    background: rgba(0, 0, 0, 0.42);\n    color: #fff;\n    font-size: 9.5px;\n    font-weight: 700;\n    padding: 2px 6px;\n    border-radius: 999px;\n    backdrop-filter: blur(4px);\n}\n.xhs-cover-loc {\n    position: absolute;\n    left: 7px;\n    bottom: 7px;\n    max-width: calc(100% - 14px);\n    background: rgba(255, 255, 255, 0.78);\n    color: #333;\n    font-size: 9.5px;\n    font-weight: 600;\n    padding: 2px 6px;\n    border-radius: 6px;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n.xhs-cover-text {\n    font-size: 12px;\n    font-weight: 600;\n    line-height: 1.5;\n    color: #2c2d35;\n    display: -webkit-box;\n    -webkit-line-clamp: 5;\n    -webkit-box-orient: vertical;\n    overflow: hidden;\n    word-break: break-word;\n    background: rgba(255, 255, 255, 0.62);\n    backdrop-filter: blur(4px);\n    padding: 8px 9px;\n    border-radius: 8px;\n    border: 1px solid rgba(255, 255, 255, 0.75);\n}\n.xhs-card-title {\n    padding: 8px 8px 6px;\n    font-size: 13px;\n    font-weight: 600;\n    line-height: 1.38;\n    color: #1A1A1A;\n    display: -webkit-box;\n    -webkit-line-clamp: 2;\n    -webkit-box-orient: vertical;\n    overflow: hidden;\n    word-break: break-word;\n}\n.xhs-card-foot {\n    padding: 0 8px 9px;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 6px;\n}\n.xhs-author {\n    display: flex;\n    align-items: center;\n    gap: 5px;\n    min-width: 0;\n    flex: 1;\n}\n.xhs-mini-av {\n    width: 18px;\n    height: 18px;\n    border-radius: 50%;\n    flex-shrink: 0;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 9px;\n    font-weight: 800;\n    color: #fff;\n}\n.xhs-author-name {\n    font-size: 11px;\n    color: #666666;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n.xhs-like-btn {\n    display: inline-flex;\n    align-items: center;\n    gap: 3px;\n    border: none;\n    background: transparent;\n    color: #666666;\n    font-size: 11px;\n    cursor: pointer;\n    flex-shrink: 0;\n    padding: 2px 0;\n}\n.xhs-like-btn svg {\n    width: 14px;\n    height: 14px;\n    fill: none;\n    stroke: #777777;\n    stroke-width: 1.9;\n}\n.xhs-like-btn.liked { color: #FF2442; }\n.xhs-like-btn.liked svg { fill: #FF2442; stroke: #FF2442; }\n\n.xhs-bottom-bar {\n    flex-shrink: 0;\n    height: 44px;\n    background: #ffffff;\n    border-top: 1px solid #efefef;\n    display: flex;\n    align-items: center;\n    justify-content: space-around;\n    padding: 0 6px;\n    z-index: 20;\n}\n.xhs-bnav-item {\n    border: none;\n    background: transparent;\n    font-size: 13px;\n    font-weight: 600;\n    color: #888888;\n    cursor: pointer;\n    padding: 4px 8px;\n}\n.xhs-bnav-item.active { color: #1A1A1A; font-weight: 800; }\n.xhs-bnav-plus {\n    width: 38px;\n    height: 28px;\n    border-radius: 9px;\n    border: none;\n    background: #FF2442;\n    color: #ffffff;\n    font-size: 20px;\n    font-weight: 700;\n    line-height: 1;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    cursor: pointer;\n    box-shadow: 0 2px 6px rgba(255, 36, 66, 0.30);\n}\n.xhs-bnav-plus:active { transform: scale(0.93); }\n\n/* 小红书笔记详情页 */\n.xhs-detail {\n    display: none;\n    position: absolute;\n    inset: 0;\n    background: #ffffff;\n    z-index: 30;\n    flex-direction: column;\n    overflow: hidden;\n}\n.xhs-detail.active { display: flex; }\n.xhs-detail-bar {\n    flex-shrink: 0;\n    height: 48px;\n    padding: 0 12px 0 6px;\n    background: #ffffff;\n    border-bottom: 1px solid #f0f0f2;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 8px;\n}\n.xhs-detail-author {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    flex: 1;\n    min-width: 0;\n}\n.xhs-detail-av {\n    width: 30px;\n    height: 30px;\n    border-radius: 50%;\n    flex-shrink: 0;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    color: #fff;\n    font-size: 12px;\n    font-weight: 800;\n}\n.xhs-follow-pill {\n    border: 1px solid #FF2442;\n    background: #ffffff;\n    color: #FF2442;\n    border-radius: 999px;\n    padding: 3px 12px;\n    font-size: 11.5px;\n    font-weight: 700;\n    cursor: pointer;\n    flex-shrink: 0;\n}\n.xhs-follow-pill.followed { background: #f2f3f6; border-color: #dcdfe6; color: #777; }\n.xhs-detail-body { flex: 1; overflow-y: auto; padding-bottom: 24px; }\n.xhs-detail-body::-webkit-scrollbar { display: none; }\n.xhs-detail-content { padding: 12px 14px 10px; border-bottom: 1px solid #f2f2f4; }\n.xhs-detail-title { font-size: 15.5px; font-weight: 800; color: #1A1A1A; line-height: 1.45; margin-bottom: 7px; }\n.xhs-detail-text { font-size: 13.5px; line-height: 1.65; color: #2b2b2b; white-space: pre-wrap; word-break: break-word; }\n.xhs-detail-meta { margin-top: 9px; font-size: 11px; color: #999; display: flex; align-items: center; justify-content: space-between; }\n\n/* 群成员胶囊改名按钮 */\n.kt-member-chip-edit {\n    margin-left: 2px;\n    width: 16px;\n    height: 16px;\n    border-radius: 50%;\n    border: none;\n    background: rgba(102, 126, 234, 0.14);\n    color: #4f5fc4;\n    font-size: 10px;\n    font-weight: 800;\n    line-height: 1;\n    cursor: pointer;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    padding: 0;\n    flex-shrink: 0;\n}\n.kt-member-chip-edit:hover, .kt-member-chip-edit:active { background: #667eea; color: #fff; }\n\n/* 夜间模式适配小红书双列瀑布流 */\nbody.dark-mode #ins-page,\nbody.dark-mode .xhs-feed-scroll { background: #12141c; }\nbody.dark-mode .xhs-top-bar,\nbody.dark-mode .xhs-bottom-bar,\nbody.dark-mode .xhs-detail,\nbody.dark-mode .xhs-detail-bar { background: #181b26; border-color: #262a3a; }\nbody.dark-mode .xhs-top-back,\nbody.dark-mode .xhs-tab-btn.active,\nbody.dark-mode .xhs-bnav-item.active,\nbody.dark-mode .xhs-card-title,\nbody.dark-mode .xhs-detail-title { color: #eef0f6; }\nbody.dark-mode .xhs-tab-btn,\nbody.dark-mode .xhs-bnav-item,\nbody.dark-mode .xhs-author-name,\nbody.dark-mode .xhs-like-btn { color: #9aa2ba; }\nbody.dark-mode .xhs-card { background: #1c202e; box-shadow: 0 1px 4px rgba(0,0,0,0.28); }\nbody.dark-mode .xhs-cover-text { background: rgba(20, 23, 35, 0.72); color: #e8ebf5; border-color: rgba(255,255,255,0.12); }\nbody.dark-mode .xhs-cover-loc { background: rgba(20, 23, 35, 0.78); color: #d5daea; }\nbody.dark-mode .xhs-detail-content { border-bottom-color: #262a3a; }\nbody.dark-mode .xhs-detail-text { color: #dce0ec; }\nbody.dark-mode .xhs-follow-pill { background: transparent; }\nbody.dark-mode .xhs-follow-pill.followed { background: #262b3d; border-color: #363d56; color: #9ea6be; }\nbody.dark-mode .kt-member-chip-edit { background: rgba(130, 150, 255, 0.22); color: #b6c4ff; }\n\n\n/* === 🖱️ 点击头像快捷更换群成员/角色头像 === */\n.kp-av-clickable,\n.kt-member-chip-av.clickable,\n.bb-av-clickable,\n.kt-single-av-preview.clickable {\n    cursor: pointer;\n    transition: transform 0.12s ease, box-shadow 0.15s ease;\n}\n.kp-av-clickable:hover,\n.kt-member-chip-av.clickable:hover,\n.bb-av-clickable:hover,\n.kt-single-av-preview.clickable:hover {\n    box-shadow: 0 0 0 2px rgba(118, 75, 162, 0.45), 0 2px 8px rgba(15, 20, 35, 0.18);\n}\n.kp-av-clickable:active,\n.kt-member-chip-av.clickable:active,\n.bb-av-clickable:active,\n.kt-single-av-preview.clickable:active {\n    transform: scale(0.91);\n}\n.s26-av-modal-body {\n    padding: 14px 14px 10px;\n    display: flex;\n    flex-direction: column;\n    gap: 11px;\n}\n.s26-av-modal-preview-row {\n    display: flex;\n    align-items: center;\n    gap: 11px;\n    padding: 9px 11px;\n    border-radius: 13px;\n    background: #f5f7fc;\n    border: 1px solid #e4e8f2;\n}\n.s26-av-modal-img {\n    width: 50px;\n    height: 50px;\n    flex: 0 0 50px;\n    border-radius: 16px;\n    background-size: cover;\n    background-position: center;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    color: #fff;\n    font-size: 16px;\n    font-weight: 800;\n    border: 2px solid #fff;\n    box-shadow: 0 3px 10px rgba(24, 38, 66, 0.16);\n}\n.s26-av-modal-info { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 3px; }\n.s26-av-modal-name { font-size: 13.5px; font-weight: 800; color: #1c2436; word-break: break-word; }\n.s26-av-modal-status { font-size: 11px; color: #7c849c; font-weight: 600; }\n.s26-av-modal-status.custom { color: #247858; }\n.s26-av-modal-actions { display: flex; flex-direction: column; gap: 7px; }\n.s26-av-act-btn {\n    width: 100%;\n    border: 1px solid #dce1ee;\n    border-radius: 11px;\n    padding: 10px 12px;\n    font-size: 12.5px;\n    font-weight: 700;\n    cursor: pointer;\n    background: #f5f7fc;\n    color: #252c40;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 6px;\n    transition: transform 0.1s ease, opacity 0.15s ease;\n}\n.s26-av-act-btn:active { transform: scale(0.98); }\n.s26-av-act-btn.primary {\n    border: none;\n    background: linear-gradient(135deg, #667eea, #764ba2);\n    color: #fff;\n    box-shadow: 0 3px 10px rgba(102, 126, 234, 0.28);\n}\n.s26-av-act-btn.danger {\n    background: #ffecee;\n    border-color: rgba(214, 59, 82, 0.28);\n    color: #c9374c;\n}\nbody.dark-mode .s26-av-modal-preview-row { background: #20263a; border-color: #2e354f; }\nbody.dark-mode .s26-av-modal-name { color: #eef1fa; }\nbody.dark-mode .s26-av-modal-status { color: #9ea8c4; }\nbody.dark-mode .s26-av-modal-status.custom { color: #7ee2b0; }\nbody.dark-mode .s26-av-act-btn { background: #23293d; border-color: #343d59; color: #e2e8f6; }\nbody.dark-mode .s26-av-act-btn.danger { background: rgba(214, 59, 82, 0.18); border-color: rgba(255, 110, 130, 0.35); color: #ff94a4; }\n\n\n/* === 🔗 是否延续上轮记录快捷开关样式 === */\n.qc-carry-row {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 8px;\n    background: rgba(255, 255, 255, 0.50);\n    padding: 5px 9px;\n    border-radius: 10px;\n    font-size: 11px;\n    font-weight: 700;\n    color: #2c2f3e;\n    cursor: pointer;\n    user-select: none;\n}\n.qc-carry-right {\n    display: inline-flex;\n    align-items: center;\n    gap: 6px;\n}\n.qc-carry-badge {\n    font-size: 10px;\n    font-weight: 800;\n    padding: 1px 7px;\n    border-radius: 999px;\n    background: rgba(102, 126, 234, 0.14);\n    color: #5b3cc4;\n    white-space: nowrap;\n}\n.qc-carry-badge.off {\n    background: rgba(255, 117, 140, 0.16);\n    color: #c83352;\n}\n.dir-carry-banner {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 8px;\n    padding: 8px 10px;\n    border-radius: 11px;\n    background: rgba(102, 126, 234, 0.08);\n    border: 1px solid rgba(102, 126, 234, 0.24);\n    cursor: pointer;\n    user-select: none;\n}\n.dir-carry-banner.off {\n    background: rgba(255, 117, 140, 0.08);\n    border-color: rgba(255, 117, 140, 0.30);\n}\n.dir-carry-text {\n    display: flex;\n    flex-direction: column;\n    gap: 2px;\n    min-width: 0;\n}\n.dir-carry-title {\n    font-size: 12px;\n    font-weight: 800;\n    color: #252a3c;\n}\n.dir-carry-desc {\n    font-size: 10.5px;\n    color: #666e85;\n    line-height: 1.35;\n}\nbody.dark-mode .qc-carry-row { background: rgba(255, 255, 255, 0.07); color: #dce0ec; }\nbody.dark-mode .qc-carry-badge { background: rgba(155, 120, 215, 0.24); color: #d6c5ff; }\nbody.dark-mode .qc-carry-badge.off { background: rgba(235, 108, 134, 0.22); color: #ff9ab0; }\nbody.dark-mode .dir-carry-banner { background: rgba(130, 145, 240, 0.12); border-color: rgba(155, 120, 215, 0.34); }\nbody.dark-mode .dir-carry-banner.off { background: rgba(235, 108, 134, 0.12); border-color: rgba(235, 108, 134, 0.35); }\nbody.dark-mode .dir-carry-title { color: #eef1fa; }\nbody.dark-mode .dir-carry-desc { color: #a4acc4; }\n\n\n/* === 🔥 微博发现页 & 微博热搜重构（参考移动端原生发现页布局） === */\n#tw-page { background: #F2F3F5; overflow: hidden !important; display: none; flex-direction: column; }\n#tw-page.active { display: flex; }\n\n.wb-hero-top {\n    flex-shrink: 0;\n    background: linear-gradient(135deg, #1b1e36 0%, #27254e 52%, #1d223c 100%);\n    padding: 8px 10px 14px;\n    display: flex;\n    align-items: center;\n    gap: 7px;\n    position: relative;\n    z-index: 20;\n}\n.wb-hero-back {\n    font-size: 24px;\n    line-height: 1;\n    color: #ffffff;\n    cursor: pointer;\n    padding: 2px 5px 2px 2px;\n    flex-shrink: 0;\n}\n.wb-search-pill {\n    flex: 1;\n    min-width: 0;\n    height: 36px;\n    background: #ffffff;\n    border-radius: 999px;\n    display: flex;\n    align-items: center;\n    padding: 3px 3px 3px 13px;\n    gap: 5px;\n    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.16);\n}\n.wb-search-input {\n    flex: 1;\n    min-width: 0;\n    border: none;\n    background: transparent;\n    font-size: 12.5px;\n    color: #222222;\n    outline: none;\n}\n.wb-search-input::placeholder { color: #8c8c96; }\n.wb-search-clear {\n    border: none;\n    background: rgba(0, 0, 0, 0.08);\n    color: #666;\n    width: 18px;\n    height: 18px;\n    border-radius: 50%;\n    font-size: 11px;\n    line-height: 1;\n    cursor: pointer;\n    display: none;\n    align-items: center;\n    justify-content: center;\n    flex-shrink: 0;\n}\n.wb-search-clear.visible { display: inline-flex; }\n.wb-search-btn {\n    border: none;\n    border-radius: 999px;\n    background: linear-gradient(135deg, #FFA229, #FF7A00);\n    color: #ffffff;\n    font-size: 12px;\n    font-weight: 800;\n    padding: 0 13px;\n    height: 30px;\n    cursor: pointer;\n    flex-shrink: 0;\n    white-space: nowrap;\n}\n.wb-search-btn:active { opacity: 0.88; }\n.wb-hero-regen {\n    width: 32px;\n    height: 32px;\n    border-radius: 50%;\n    border: 1px solid rgba(255, 255, 255, 0.25);\n    background: rgba(255, 255, 255, 0.12);\n    color: #ffffff;\n    font-size: 13px;\n    cursor: pointer;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    flex-shrink: 0;\n}\n.wb-hero-regen.spinning .regen-icon { display: inline-block; animation: spin360 0.8s linear infinite; }\n\n.wb-discover-scroll {\n    flex: 1;\n    min-height: 0;\n    overflow-y: auto;\n    background: #F2F3F5;\n    margin-top: -8px;\n    border-radius: 16px 16px 0 0;\n    position: relative;\n    z-index: 21;\n}\n.wb-discover-scroll::-webkit-scrollbar { display: none; }\n\n/* 微博热搜双列卡片 */\n.wb-hot-card {\n    background: #ffffff;\n    border-radius: 16px 16px 0 0;\n    padding: 12px 13px 10px;\n}\n.wb-hot-head {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    margin-bottom: 10px;\n}\n.wb-hot-title {\n    display: flex;\n    align-items: center;\n    gap: 5px;\n    font-size: 15px;\n    font-weight: 900;\n    color: #181818;\n    letter-spacing: 0.2px;\n}\n.wb-hot-logo-ico {\n    width: 18px;\n    height: 18px;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    color: #FF3B5C;\n}\n.wb-hot-logo-ico svg { width: 17px; height: 17px; stroke: currentColor; fill: none; stroke-width: 2.6; stroke-linecap: round; }\n.wb-hot-ask-btn {\n    border: none;\n    background: transparent;\n    color: #FF6A00;\n    font-size: 11.5px;\n    font-weight: 700;\n    cursor: pointer;\n    display: inline-flex;\n    align-items: center;\n    gap: 3px;\n    padding: 2px 4px;\n}\n.wb-hot-grid {\n    display: grid;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 10px 12px;\n}\n.wb-hot-item {\n    display: flex;\n    align-items: center;\n    gap: 4px;\n    min-width: 0;\n    cursor: pointer;\n    padding: 1px 0;\n}\n.wb-hot-item:active { opacity: 0.68; }\n.wb-hot-text {\n    font-size: 12.8px;\n    color: #1F1F1F;\n    font-weight: 500;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    min-width: 0;\n}\n.wb-hot-tag {\n    flex-shrink: 0;\n    width: 15px;\n    height: 15px;\n    border-radius: 3.5px;\n    color: #ffffff;\n    font-size: 9.5px;\n    font-weight: 800;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    line-height: 1;\n}\n.wb-hot-tag.bao { background: #C91623; }\n.wb-hot-tag.re { background: #FF6B2B; }\n.wb-hot-tag.xin { background: #FF4D6A; }\n.wb-hot-tag.jian { background: #E5A016; }\n.wb-hot-tag.yu { background: #FF9800; }\n.wb-hot-more {\n    font-size: 12.8px;\n    font-weight: 700;\n    color: #FF8200;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    gap: 2px;\n    white-space: nowrap;\n}\n\n/* 横向频道标签栏（参考 热点 | 超话 | 瓜田 | 厕所 | 热转 | ≡） */\n.wb-channel-tabs {\n    position: sticky;\n    top: 0;\n    z-index: 15;\n    background: #ffffff;\n    margin-top: 8px;\n    padding: 0 10px;\n    height: 42px;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    border-bottom: 1px solid #F0F1F4;\n}\n.wb-channel-list {\n    display: flex;\n    align-items: center;\n    gap: 16px;\n    overflow-x: auto;\n    height: 100%;\n    flex: 1;\n}\n.wb-channel-list::-webkit-scrollbar { display: none; }\n.wb-ch-btn {\n    position: relative;\n    border: none;\n    background: transparent;\n    font-size: 14px;\n    font-weight: 500;\n    color: #666666;\n    cursor: pointer;\n    white-space: nowrap;\n    padding: 6px 0;\n    height: 100%;\n    display: inline-flex;\n    align-items: center;\n}\n.wb-ch-btn.active {\n    color: #1A1A1A;\n    font-weight: 800;\n}\n.wb-ch-btn.active::after {\n    content: '';\n    position: absolute;\n    left: 50%;\n    bottom: 3px;\n    transform: translateX(-50%);\n    width: 18px;\n    height: 3px;\n    border-radius: 999px;\n    background: #FF8200;\n}\n.wb-ch-menu-btn {\n    border: none;\n    background: transparent;\n    color: #555;\n    font-size: 16px;\n    cursor: pointer;\n    padding: 4px 4px 4px 10px;\n    flex-shrink: 0;\n}\n\n/* 微博信息流卡片（原生样式） */\n.wb-feed-list {\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n    padding: 8px 0 14px;\n}\n.wb-card {\n    background: #ffffff;\n    padding: 13px 14px 0;\n    cursor: pointer;\n}\n.wb-card:active { background: #fafafa; }\n.wb-card-head {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    margin-bottom: 9px;\n}\n.wb-card-av-wrap {\n    position: relative;\n    width: 38px;\n    height: 38px;\n    flex: 0 0 38px;\n}\n.wb-card-av {\n    width: 38px;\n    height: 38px;\n    border-radius: 50%;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    color: #ffffff;\n    font-size: 15px;\n    font-weight: 800;\n}\n.wb-av-v {\n    position: absolute;\n    right: -1px;\n    bottom: -1px;\n    width: 15px;\n    height: 15px;\n    border-radius: 50%;\n    border: 1.5px solid #ffffff;\n    color: #ffffff;\n    font-size: 8.5px;\n    font-weight: 900;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n}\n.wb-av-v.gold { background: linear-gradient(135deg, #FFB800, #FF6A00); }\n.wb-av-v.blue { background: #1E90FF; }\n.wb-card-user {\n    flex: 1;\n    min-width: 0;\n    display: flex;\n    flex-direction: column;\n    gap: 2px;\n}\n.wb-card-name-row {\n    display: flex;\n    align-items: center;\n    gap: 5px;\n    flex-wrap: wrap;\n}\n.wb-card-name {\n    font-size: 14px;\n    font-weight: 700;\n    color: #1F1F1F;\n    line-height: 1.25;\n}\n.wb-card-name.vip { color: #E86F1F; }\n.wb-card-sub {\n    font-size: 11px;\n    color: #93939A;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n.wb-card-more {\n    color: #b5b5bd;\n    font-size: 14px;\n    flex-shrink: 0;\n    padding: 0 2px;\n}\n.wb-card-body {\n    font-size: 14px;\n    line-height: 1.58;\n    color: #1F1F1F;\n    white-space: pre-wrap;\n    word-break: break-word;\n    margin-bottom: 10px;\n}\n.wb-card-body .wb-topic { color: #4D7DBB; font-weight: 500; }\n.wb-card-foot {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    border-top: 1px solid #F3F4F6;\n    height: 36px;\n}\n.wb-foot-btn {\n    border: none;\n    background: transparent;\n    color: #70737B;\n    font-size: 12px;\n    font-weight: 600;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    gap: 4px;\n    cursor: pointer;\n}\n.wb-foot-btn.liked { color: #FF4D4F; }\n\n/* 微博底部 5 栏导航（1:1 参考移动端微博下栏：首页 / 视频 / 发现 / 消息 / 我 + 底部指示条） */\n.wb-bottom-bar {\n    flex-shrink: 0;\n    background: #ffffff;\n    border-top: 1px solid #ECECEF;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    padding: 4px 0 6px;\n    z-index: 22;\n}\n.wb-bnav-grid {\n    width: 100%;\n    display: grid;\n    grid-template-columns: repeat(5, 1fr);\n    align-items: center;\n}\n.wb-bnav-btn {\n    border: none;\n    background: transparent;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    gap: 2px;\n    color: #3a3a3a;\n    font-size: 10px;\n    font-weight: 500;\n    cursor: pointer;\n    padding: 3px 0 2px;\n    position: relative;\n}\n.wb-bnav-ico {\n    position: relative;\n    width: 24px;\n    height: 22px;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n}\n.wb-bnav-btn svg {\n    width: 21px;\n    height: 21px;\n    stroke: currentColor;\n    fill: none;\n    stroke-width: 1.85;\n    stroke-linecap: round;\n    stroke-linejoin: round;\n}\n.wb-bnav-btn .ico-solid { display: none; }\n.wb-bnav-btn.active {\n    color: #181818;\n    font-weight: 800;\n}\n.wb-bnav-btn.active .ico-outline { display: none; }\n.wb-bnav-btn.active .ico-solid { display: block; }\n.wb-bnav-btn.active svg {\n    stroke-width: 2.35;\n}\n.wb-nav-badge {\n    position: absolute;\n    top: -4px;\n    right: -7px;\n    min-width: 15px;\n    height: 15px;\n    padding: 0 4px;\n    border-radius: 999px;\n    background: #F43530;\n    color: #ffffff;\n    font-size: 9.5px;\n    font-weight: 800;\n    line-height: 15px;\n    text-align: center;\n    box-shadow: 0 1px 3px rgba(244, 53, 48, 0.35);\n    display: none;\n}\n.wb-nav-badge.show { display: inline-block; }\n.wb-home-indicator {\n    width: 112px;\n    height: 3.5px;\n    border-radius: 999px;\n    background: #6E6E73;\n    opacity: 0.78;\n    margin-top: 5px;\n}\n\n/* 💌 微博消息页 & char 私联聊天室 */\n.wb-msg-view {\n    display: none;\n    flex: 1;\n    min-height: 0;\n    flex-direction: column;\n    background: #F5F6F8;\n    overflow: hidden;\n}\n.wb-msg-view.active { display: flex; }\n.wb-msg-header {\n    flex-shrink: 0;\n    height: 48px;\n    background: #ffffff;\n    border-bottom: 1px solid #EFEFF2;\n    padding: 0 12px 0 8px;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 8px;\n}\n.wb-msg-back {\n    font-size: 24px;\n    line-height: 1;\n    color: #222;\n    cursor: pointer;\n    padding: 2px 6px;\n}\n.wb-msg-title-tabs {\n    display: flex;\n    align-items: center;\n    gap: 14px;\n    font-size: 15.5px;\n    font-weight: 800;\n    color: #1A1A1A;\n}\n.wb-msg-title-active {\n    position: relative;\n    padding-bottom: 2px;\n}\n.wb-msg-title-active::after {\n    content: '';\n    position: absolute;\n    left: 50%;\n    bottom: -6px;\n    transform: translateX(-50%);\n    width: 22px;\n    height: 3px;\n    border-radius: 999px;\n    background: #FF8200;\n}\n.wb-msg-ping-btn {\n    border: none;\n    border-radius: 999px;\n    background: linear-gradient(135deg, #FF7A59, #E6162D);\n    color: #ffffff;\n    font-size: 11px;\n    font-weight: 800;\n    padding: 5px 10px;\n    cursor: pointer;\n    display: inline-flex;\n    align-items: center;\n    gap: 3px;\n    box-shadow: 0 2px 8px rgba(230, 22, 45, 0.24);\n    white-space: nowrap;\n}\n.wb-msg-ping-btn:active { transform: scale(0.95); }\n.wb-msg-ping-btn.spinning .regen-icon { display: inline-block; animation: spin360 0.85s linear infinite; }\n\n.wb-msg-scroll {\n    flex: 1;\n    overflow-y: auto;\n    padding-bottom: 16px;\n}\n.wb-msg-scroll::-webkit-scrollbar { display: none; }\n.wb-msg-shortcuts {\n    background: #ffffff;\n    padding: 10px 12px;\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 8px;\n    border-bottom: 8px solid #F2F3F5;\n}\n.wb-shortcut-item {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 7px;\n    padding: 6px 4px;\n    border-radius: 10px;\n    background: #FAFAFC;\n    font-size: 12px;\n    font-weight: 700;\n    color: #333;\n}\n.wb-sc-ico {\n    width: 26px;\n    height: 26px;\n    border-radius: 50%;\n    color: #fff;\n    font-size: 12px;\n    font-weight: 900;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    flex-shrink: 0;\n}\n.wb-sc-ico.at { background: linear-gradient(135deg, #4BA3FF, #1D7DFA); }\n.wb-sc-ico.cmt { background: linear-gradient(135deg, #4CD964, #28B463); }\n.wb-sc-ico.like { background: linear-gradient(135deg, #FFB347, #FF8200); }\n\n.wb-dm-sec-head {\n    padding: 10px 14px 6px;\n    font-size: 11.5px;\n    font-weight: 800;\n    color: #777D8C;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n}\n.wb-dm-row {\n    background: #ffffff;\n    padding: 12px 14px;\n    display: flex;\n    align-items: center;\n    gap: 11px;\n    border-bottom: 1px solid #F1F2F6;\n    cursor: pointer;\n    transition: background 0.14s;\n}\n.wb-dm-row:active { background: #fafafa; }\n.wb-dm-av-wrap {\n    position: relative;\n    width: 46px;\n    height: 46px;\n    flex: 0 0 46px;\n}\n.wb-dm-av {\n    width: 46px;\n    height: 46px;\n    border-radius: 50%;\n    background-size: cover;\n    background-position: center;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    color: #fff;\n    font-size: 15px;\n    font-weight: 800;\n    box-shadow: 0 2px 7px rgba(0, 0, 0, 0.12);\n}\n.wb-dm-main {\n    flex: 1;\n    min-width: 0;\n    display: flex;\n    flex-direction: column;\n    gap: 4px;\n}\n.wb-dm-top {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 6px;\n}\n.wb-dm-name-wrap {\n    display: flex;\n    align-items: center;\n    gap: 5px;\n    min-width: 0;\n}\n.wb-dm-name {\n    font-size: 14px;\n    font-weight: 800;\n    color: #1A1A1A;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n.wb-secret-pill {\n    font-size: 9.5px;\n    font-weight: 800;\n    padding: 1px 6px;\n    border-radius: 999px;\n    background: linear-gradient(135deg, rgba(255, 117, 140, 0.16), rgba(255, 130, 0, 0.14));\n    color: #D9304F;\n    border: 1px solid rgba(230, 22, 45, 0.22);\n    white-space: nowrap;\n    flex-shrink: 0;\n}\n.wb-dm-time {\n    font-size: 10.5px;\n    color: #999;\n    white-space: nowrap;\n    flex-shrink: 0;\n}\n.wb-dm-bottom {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 8px;\n}\n.wb-dm-prev {\n    font-size: 12px;\n    color: #666B78;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    flex: 1;\n    min-width: 0;\n}\n.wb-dm-unread {\n    min-width: 18px;\n    height: 18px;\n    padding: 0 5px;\n    border-radius: 999px;\n    background: #F43530;\n    color: #fff;\n    font-size: 10px;\n    font-weight: 800;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    flex-shrink: 0;\n}\n.wb-dm-loading-card {\n    margin: 10px 12px;\n    padding: 11px 13px;\n    border-radius: 13px;\n    background: linear-gradient(135deg, rgba(255, 130, 0, 0.10), rgba(230, 22, 45, 0.08));\n    border: 1px solid rgba(255, 130, 0, 0.25);\n    display: none;\n    align-items: center;\n    gap: 8px;\n    font-size: 12px;\n    font-weight: 700;\n    color: #C4451C;\n}\n.wb-dm-loading-card.show { display: flex; }\n.wb-dm-empty-box {\n    margin: 14px 12px;\n    padding: 20px 14px;\n    border-radius: 14px;\n    background: #ffffff;\n    border: 1px dashed #e1e4ee;\n    text-align: center;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 10px;\n    color: #777;\n    font-size: 12px;\n    line-height: 1.55;\n}\n\n/* 微博私信聊天室覆盖层 */\n.wb-dm-detail {\n    display: none;\n    position: absolute;\n    inset: 0;\n    background: #F4F5F7;\n    z-index: 38;\n    flex-direction: column;\n    overflow: hidden;\n}\n.wb-dm-detail.active { display: flex; }\n.wb-dm-detail-header {\n    flex-shrink: 0;\n    height: 50px;\n    background: #ffffff;\n    border-bottom: 1px solid #ECECEF;\n    padding: 0 10px 0 4px;\n    display: flex;\n    align-items: center;\n    gap: 6px;\n}\n.wb-dm-detail-info {\n    flex: 1;\n    min-width: 0;\n    display: flex;\n    flex-direction: column;\n    gap: 1px;\n}\n.wb-dm-detail-name {\n    font-size: 14px;\n    font-weight: 800;\n    color: #1A1A1A;\n    display: flex;\n    align-items: center;\n    gap: 4px;\n}\n.wb-dm-detail-sub {\n    font-size: 10.5px;\n    color: #888;\n}\n.wb-dm-notice-bar {\n    flex-shrink: 0;\n    padding: 5px 12px;\n    background: #FFF9F2;\n    border-bottom: 1px solid #F7E8D8;\n    font-size: 10.5px;\n    color: #B8651B;\n    text-align: center;\n    font-weight: 600;\n}\n.wb-dm-chat-area {\n    flex: 1;\n    overflow-y: auto;\n    padding: 12px 10px 16px;\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n}\n.wb-dm-chat-area::-webkit-scrollbar { display: none; }\n.wb-dm-msg-row {\n    display: flex;\n    align-items: flex-start;\n    gap: 8px;\n    width: 100%;\n}\n.wb-dm-msg-row.me { flex-direction: row-reverse; }\n.wb-dm-msg-av {\n    width: 34px;\n    height: 34px;\n    flex: 0 0 34px;\n    border-radius: 50%;\n    background-size: cover;\n    background-position: center;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    color: #fff;\n    font-size: 12px;\n    font-weight: 800;\n    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.14);\n}\n.wb-dm-msg-col {\n    display: flex;\n    flex-direction: column;\n    max-width: 78%;\n    gap: 3px;\n}\n.wb-dm-msg-row.me .wb-dm-msg-col { align-items: flex-end; }\n.wb-dm-bub {\n    padding: 9px 12px;\n    border-radius: 16px;\n    font-size: 13px;\n    line-height: 1.5;\n    word-break: break-word;\n    overflow-wrap: anywhere;\n    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);\n}\n.wb-dm-msg-row.char .wb-dm-bub {\n    background: #ffffff;\n    color: #1F1F1F;\n    border-top-left-radius: 4px;\n    border: 1px solid #ECEEF3;\n}\n.wb-dm-msg-row.me .wb-dm-bub {\n    background: linear-gradient(135deg, #FF9436, #FF6B2B);\n    color: #ffffff;\n    border-top-right-radius: 4px;\n}\n.wb-dm-msg-time {\n    font-size: 9.5px;\n    color: #9A9FA8;\n    padding: 0 3px;\n}\n.wb-dm-typing {\n    display: none;\n    flex-shrink: 0;\n    align-items: center;\n    gap: 6px;\n    padding: 5px 12px;\n    background: #FFF9F4;\n    border-top: 1px solid #F2E6DA;\n    font-size: 11px;\n    font-weight: 700;\n    color: #C45A1C;\n}\n.wb-dm-typing.open { display: flex; }\n.wb-dm-input-bar {\n    flex-shrink: 0;\n    background: #ffffff;\n    border-top: 1px solid #EAEBEF;\n    padding: 7px 9px;\n    display: flex;\n    align-items: center;\n    gap: 6px;\n}\n.wb-dm-input {\n    flex: 1;\n    min-width: 0;\n    border: 1px solid #E0E3EB;\n    background: #F6F7FA;\n    border-radius: 999px;\n    padding: 7px 12px;\n    font-size: 12.5px;\n    color: #1E1E1E;\n    outline: none;\n}\n.wb-dm-input:focus { border-color: #FF8200; background: #fff; }\n.wb-dm-send-btn {\n    border: none;\n    border-radius: 999px;\n    background: linear-gradient(135deg, #FF9838, #FF6A00);\n    color: #ffffff;\n    font-size: 12px;\n    font-weight: 800;\n    padding: 7px 13px;\n    cursor: pointer;\n    flex-shrink: 0;\n    white-space: nowrap;\n}\n.wb-dm-send-btn:disabled { opacity: 0.58; cursor: not-allowed; }\n\nbody.dark-mode .wb-home-indicator { background: #8E93A6; opacity: 0.6; }\nbody.dark-mode .wb-msg-view,\nbody.dark-mode .wb-dm-detail { background: #12141c; }\nbody.dark-mode .wb-msg-header,\nbody.dark-mode .wb-msg-shortcuts,\nbody.dark-mode .wb-dm-row,\nbody.dark-mode .wb-dm-detail-header,\nbody.dark-mode .wb-dm-input-bar { background: #191d2b; border-color: #262b3d; }\nbody.dark-mode .wb-msg-back,\nbody.dark-mode .wb-msg-title-tabs,\nbody.dark-mode .wb-dm-name,\nbody.dark-mode .wb-dm-detail-name { color: #eef0f6; }\nbody.dark-mode .wb-shortcut-item { background: #222636; color: #dce0ec; }\nbody.dark-mode .wb-dm-row:active { background: #1f2435; }\nbody.dark-mode .wb-dm-prev,\nbody.dark-mode .wb-dm-detail-sub { color: #9aa2ba; }\nbody.dark-mode .wb-dm-empty-box { background: #191d2b; border-color: #2e344a; color: #9aa2ba; }\nbody.dark-mode .wb-dm-notice-bar { background: #241e19; border-bottom-color: #362c22; color: #f0b175; }\nbody.dark-mode .wb-dm-msg-row.char .wb-dm-bub { background: #22273a; color: #eef0f6; border-color: #303752; }\nbody.dark-mode .wb-dm-typing { background: #1d1f2d; border-top-color: #2a2f42; color: #ffab66; }\nbody.dark-mode .wb-dm-input { background: #111521; border-color: #2e354f; color: #eef0f6; }\n\n/* 微博正文详情覆盖层 */\n.wb-detail {\n    display: none;\n    position: absolute;\n    inset: 0;\n    background: #ffffff;\n    z-index: 35;\n    flex-direction: column;\n    overflow: hidden;\n}\n.wb-detail.active { display: flex; }\n.wb-detail-scroll {\n    flex: 1;\n    overflow-y: auto;\n    padding-bottom: 24px;\n}\n.wb-detail-scroll::-webkit-scrollbar { display: none; }\n\n/* 夜间模式适配新版微博发现页 */\nbody.dark-mode #tw-page,\nbody.dark-mode .wb-discover-scroll { background: #12141c; }\nbody.dark-mode .wb-hero-top { background: linear-gradient(135deg, #131628 0%, #1c1d38 100%); }\nbody.dark-mode .wb-search-pill { background: #222638; box-shadow: none; }\nbody.dark-mode .wb-search-input { color: #eef0f6; }\nbody.dark-mode .wb-search-input::placeholder { color: #8c95ae; }\nbody.dark-mode .wb-hot-card,\nbody.dark-mode .wb-channel-tabs,\nbody.dark-mode .wb-card,\nbody.dark-mode .wb-bottom-bar,\nbody.dark-mode .wb-detail { background: #191d2b; border-color: #262b3d; }\nbody.dark-mode .wb-hot-title,\nbody.dark-mode .wb-hot-text,\nbody.dark-mode .wb-ch-btn.active,\nbody.dark-mode .wb-card-name,\nbody.dark-mode .wb-card-body,\nbody.dark-mode .wb-bnav-btn.active { color: #eef0f6; }\nbody.dark-mode .wb-card-name.vip { color: #ff9c4d; }\nbody.dark-mode .wb-ch-btn,\nbody.dark-mode .wb-card-sub,\nbody.dark-mode .wb-foot-btn,\nbody.dark-mode .wb-bnav-btn { color: #959db6; }\nbody.dark-mode .wb-card:active { background: #1f2435; }\nbody.dark-mode .wb-card-foot { border-top-color: #262b3d; }\nbody.dark-mode .wb-av-v { border-color: #191d2b; }\nbody.dark-mode .wb-card-body .wb-topic { color: #74a7ef; }\n\n\n/* === 💌 让 TA 主动发消息按钮 & 微信风格顶部推送横幅 (v2.4.0) === */\n.qc-ping-btn {\n    width: 30px;\n    height: 30px;\n    flex-shrink: 0;\n    border-radius: 50%;\n    border: 1px solid rgba(255, 117, 140, 0.55);\n    background: linear-gradient(135deg, rgba(255, 240, 245, 0.92), rgba(236, 242, 255, 0.92));\n    font-size: 14px;\n    line-height: 1;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    box-shadow: 0 2px 8px rgba(255, 117, 140, 0.22);\n    transition: transform 0.12s ease, opacity 0.15s ease;\n}\n.qc-ping-btn:active { transform: scale(0.90); }\n.qc-ping-btn:disabled { opacity: 0.65; cursor: not-allowed; }\n.qc-ping-btn.spinning span { display: inline-block; animation: spin360 0.85s linear infinite; }\nbody.dark-mode .qc-ping-btn {\n    background: rgba(255, 117, 140, 0.22);\n    border-color: rgba(255, 140, 168, 0.48);\n}\n\n.s26-push-banner {\n    position: absolute;\n    top: 50px;\n    left: 10px;\n    right: 10px;\n    z-index: 88;\n    display: flex;\n    align-items: center;\n    gap: 9px;\n    padding: 9px 11px;\n    border-radius: 16px;\n    background: rgba(255, 255, 255, 0.94);\n    backdrop-filter: blur(18px) saturate(140%);\n    -webkit-backdrop-filter: blur(18px) saturate(140%);\n    border: 1px solid rgba(7, 193, 96, 0.26);\n    box-shadow: 0 8px 24px rgba(15, 22, 40, 0.20);\n    cursor: pointer;\n    opacity: 0;\n    transform: translateY(-18px) scale(0.97);\n    pointer-events: none;\n    transition: opacity 0.24s ease, transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);\n}\n.s26-push-banner.show {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n    pointer-events: auto;\n}\n.s26-push-av {\n    width: 38px;\n    height: 38px;\n    flex: 0 0 38px;\n    border-radius: 12px;\n    background-size: cover;\n    background-position: center;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    color: #fff;\n    font-size: 13px;\n    font-weight: 800;\n    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.14);\n}\n.s26-push-body {\n    flex: 1;\n    min-width: 0;\n    display: flex;\n    flex-direction: column;\n    gap: 2px;\n}\n.s26-push-top {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 6px;\n}\n.s26-push-sender {\n    font-size: 12.5px;\n    font-weight: 800;\n    color: #191d28;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n.s26-push-tag {\n    font-size: 9.5px;\n    font-weight: 800;\n    color: #07C160;\n    background: rgba(7, 193, 96, 0.12);\n    padding: 1px 6px;\n    border-radius: 999px;\n    white-space: nowrap;\n    flex-shrink: 0;\n}\n.s26-push-text {\n    font-size: 11.5px;\n    color: #4f566b;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n.s26-push-close {\n    border: none;\n    background: rgba(0, 0, 0, 0.06);\n    color: #777;\n    width: 20px;\n    height: 20px;\n    border-radius: 50%;\n    font-size: 11px;\n    line-height: 1;\n    cursor: pointer;\n    flex-shrink: 0;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n}\nbody.dark-mode .s26-push-banner {\n    background: rgba(28, 32, 46, 0.96);\n    border-color: rgba(7, 193, 96, 0.35);\n    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45);\n}\nbody.dark-mode .s26-push-sender { color: #eef1fa; }\nbody.dark-mode .s26-push-text { color: #b4bdd4; }\nbody.dark-mode .s26-push-close { background: rgba(255, 255, 255, 0.10); color: #b8c0d6; }\n\n</style>\n</head>\n<body>\n<div class=\"s26-ultra\">\n    <div class=\"camera-hole\"></div>\n    <div class=\"status-bar\">\n        <div class=\"clock-container\"><span class=\"clock\">12:00:00</span></div>\n        <div class=\"status-right\">\n            <div class=\"signal-icon\"><span></span><span></span><span></span><span></span></div>\n            <span class=\"network-type\">6G+</span>\n            <div class=\"battery-wrap\"><span class=\"battery-text\">100%</span><div class=\"battery-icon\"><div class=\"battery-level\"></div></div></div>\n        </div>\n    </div>\n\n    <div class=\"s26-push-banner\" id=\"s26-push-banner\" onclick=\"onClickPushBanner()\">\n        <div class=\"s26-push-av\" id=\"s26-push-av\">TA</div>\n        <div class=\"s26-push-body\">\n            <div class=\"s26-push-top\">\n                <span class=\"s26-push-sender\" id=\"s26-push-sender\">新微信消息</span>\n                <span class=\"s26-push-tag\" id=\"s26-push-tag\">微信 · 刚刚</span>\n            </div>\n            <div class=\"s26-push-text\" id=\"s26-push-text\">点击查看</div>\n        </div>\n        <button type=\"button\" class=\"s26-push-close\" onclick=\"event.stopPropagation();hidePushBanner()\">×</button>\n    </div>\n\n    <div class=\"screen-content\">\n        <!-- 桌面 -->\n        <div id=\"desktop-page\" class=\"app-page active\">\n            <div id=\"desktop-widgets\"></div>\n\n            <div class=\"desktop-lower\">\n                <div class=\"desktop-apps\">\n                <div class=\"app-icon-wrap\" onclick=\"openApp('tw-page')\">\n                    <div class=\"app-badge\" id=\"badge-tw\" style=\"display:none;\">0</div>\n                    <div class=\"app-icon icon-tw has-img\"><img class=\"app-icon-img\" src=\"data:image/webp;base64,UklGRqwRAABXRUJQVlA4IKARAADwRwCdASqoAKgAPh0OhUGhBX5nOQQAcSxN3C6UGUtb+gfkd4FXLuy/op/bfyc+Yaq/0X7jft1/ovkt/bvxA9sY1vqJ7H/cP7v+1f+G///109CP6G/4fuAfov/cP6r/jP89/cf//3i/MB/Nf7R/yf8l+//ys/4j/Sfzn3Of3r8GvgA/p/916yT0BP5n/lf//7N/+7/a34Q/2h/9P+j+BD+c/2L/h/n/smnWnwH/rn9r/H7sivJPsToE/xj7Gfgf7T+3XsX4K/FX+e/Ir4Avwn+R/4b8jPy85X2Yz1AvYP6B/pvtt52/EA/Uz/U/mLzRdAD+e/3v/Xfbh9L/9B/0v8l+SXtf/OP71/1v8P8A/8s/qv+f/uv7wf6P///WL7PfR0/Yk5OrXHCYSnTeKEivHFIkqO70sYH9UjWdB0ykxf8/v4Y3C46R3cewTKnlpnbq/l/8rxkrCjsBXKEUNX3bIbPeu91e2zFeZf8wc85w/fro9FCibTcr9+77T+fje+bLSLff/kcVdVNxR/vtkc7RX9LOyA6vu8XnzsCJoQiQE2hYJIDN6oYl/V/Nif5hD+jdaRf0cVF4ap5lQMg2c/IULsZm7uvuj+ojmSQMbcIPq2/haaFch7P0x5FMIj4sjsR1iw5aS3XXtVAEA+eg7Zh0D1C9Uay309tW+XVS0fColWtwzcr5U3VDHCvFI2N1YuQ7vyw90hLh+bA0ZKB9WRuQITbUcQExXpIU1ZvEwo34UKP/fJasDRZem1wXZ3cm7yKCiwjqkFGvovmWwAD+//HICuqOjo6Ojo6OjEAAZxP9O/hw0T7f5j2/TWxSAvWxcPEEo9BdHPC2RP04xnv6Bnakw8VrjpORValMqMlo6YQZNn8FkYzfvSx1KK8dPNgaSnZ7zNdZ5qP2QQPdwDMrFfkMubcr8o9/9LxFfZRJxODNKgERUFf1isPQXR6B/860RftUtspPR34QAG8w5+4m+HGWgUqJMwkML+V5yPJI5KretrTqrwD+dL/bYBfuUa28WXA04sQzGKqBcr8RpAIlWRkNmovEuLR8m+M0uEBdr2OGu/DkH3uOXVarVwITitGRLdXkKQBLbQgkcmglZb7pEok8xGxQpfgwJGVlui2sJGh1inaiqS2zswKjEV77AarHPrMNxToadHr+St6wuQ7sfydjC3y28T+reyzTvZ72Tl9jhUPe/yJg6hB/t53flZOzN91skXFGHQ/IA1WfmhHmN+9BR3sqYPZ8patFmqH+DtZJwFmRvH7XVM6U+UhDqjKGKnZ/ljStYtAFVPfd8LXElP1JB3luwcUBgOoBjnkCFEVLy5GFCsNhSBBYCviR9TkOCQWubXC33VkpvR6W2aAzCl5ify4ThW/drowv3SSVpXtGRo9aNCOQayCJtezmLiU01i3SuBZdTibih2/iB+noo1sHnVqwzjPxWEkCE3A8KTM+t2ZsUVHwPzTvNOSpQ/9Ldrv6BW7RAYCY5Y0re+pC2ldZ5B2UxD/vTvbpNJ89yjo6kaf0kR/W02E34EYODWFxYE/VchYjjny7/F+27gCNReqVVr/bklPxPv0E+8UlzmeuVhrvIWSSunii/Pdd12sfLrPQHhrI1fV35kv+GxUywBXAmx2OrRwXP0zuocvumZzwMaHzz7yTZ0l9T215oHTc0SNx6vlgt6+c5HJNz/LkwUv1786WevniqzYOxptC+W/z8hrXJpd0SsCYp6zFaaEGDLtFQD8w95vmHfLF5McmEWrwkQz8uVQEM+HOoaSsulLwRItC/gx3DA0L98Y14Geh29RFxBMlBYAj5915DdtiQlLGX1bqkwzWlUch+gEg6QYndgZit0eE20frbWCm7vQzIngzRekav/mMCjWbPVqJoyNAI5p/tiZnfQvRVVOhoHf+o0I5yy5WAje9ro7dw4asDdY+j+C99Q/sjA0CU4Rgk9sVjXiTepsAe5uUY5i4ZWlB5m9gYIbD8uTDHUu9cAxaF2Mqm5xmFO0JX9QFLcvTZDYsqaJIPwj+PB9jkOSk0ERHlx3419ZGLQPqX7yEGKr/UqkqUHisX553+yvv9JwDIOLuNySui32MoPEry2jkVsoGJYHXPfnejG/R9m9Zr2va882t5/mJVyU8jKJiylh5JWrYjyoVufscRuNhec3Ivov9Zy25eNXrfs/r2DuX9KgccNMtP8T4ZcFVdOcxzHaiTDXTJHkEiGbRVSlCfbCJR34a4EBkVPPlyLmyEr+HfB/+lIyv2f6uy3N3qO8VJX8/3ifVehNUYep+yXmQXbg48yivw82mz0a3MrNO2rHYxse28IaJTRwUe60zh3dUND1tWtOpIlKO+CEyrH5wzBV7SFk2bpo8LnfB4Ch2ikIf6RE/oQnoGZx4F+wHCpQfNk7UoWxt9Tz9szT2mESCZEzH2oG3W06UCGQxPcq64PrL4PRfMB+t73/zLzC/lWUW1rFqm3EcPGxspZQVqsPT/210jcIV5+gAWCe/NVThQlpQg1T+FMo5E82Vr25a90kpL1RIWEWTiG29TMnT0P5d+Q4TJya+6JCYUwkwZwl9mFSasLYrgExLg9wfM2J/IK4QA4tQzgNsw+XWBCEOIr95J2jk+o8YgPufE04RoLpepzFsox4tcEgNBTjx9NuXPMaMGR/IbiiEVoQmD4nbqp/6obAB4+SqC86kggfmElwMajXLP9ozrn5p7ZGPHeXpIWYE/VKlHlqHnZeRyEsc8PGy3rK8AoEb4aRvYFw7ScnaLLAjElKGTCFu1iEj0c6SU/F04JlSenffE+joBjIP2etsHocM8N35lBbajluL3X1KxzQ6Q+UIXEGbdYoYhj+WTb5RXKdLSIcYUmkgwYDnn3L2u4X/CrBpDOw84Ph3rCvZIY4i/t9DRErpE8APce252nrQXqvRGO4gCzlflPrT1+YssssY8RhWL+DdY7GlaWd5o7Y//6bmTsDT7Gw1IOnoK7LauY4rqkA+d9WSrBj5HJabqhxno/GGSeimwd2eYFn2pouaFe8rbdEC50bB2qHLc2EzHxi1jrjP+BikRuKQR2mVfohBMmr1y6bC5or1QpUWBi8E5ocLCb8uP9ZkZf8USF0nmYw2Gh1H1LmXFdLkAExbgS2kH3hw14zlu+d7mjNZvmRck5jl4Z4X0xUR4oDHRcFZ7Q0Ey1eWUgBoEJcglFYtc8XdlrLpj96bVODAY0b/bU20alQOszAM3rEEGXrh+3sKbc8XVKKpIhvNhSbRmLOPiHie2eJ1VWUv4efnDXT5UIkWtwGRMUshKwF8vGoF5Dyt2YclFrC/K3RtDyC25lFr2z5SYlmJx+XlyduP03mz9R7zqDhRBPsShulJWyTgz3eiYBVuIZkjaSg6kvQdJ0+JJyGuPAUQOl3efpHw3VcR6JDo84g4hrt9MhAQfqLHetZHoZ31Z25Y6FgO7HDQwX1BXBBIZCV6uQQXFQvvqyYkm+J0CHM+x84Z2He/kaLvHEF5fwhc/TCJ69MN7H/lEr7umar2Yo1P2YCXfdYexau/wiT4ZTNxzISjxWe+8QFZy8i7R46orzRUqNt+vynSlhCoyFhq1W9fi1UHbbkjxs2eXvrvowLHA2/rJ6qfAO8MQC+vBmEzOwcP9obn5CxY9+56oedNn1iTAecWdTJUAV2re5WBAfKVAgNSsrAy6K7NWH0nilGmcWaHfjtqw7kGOLXerdaUk2OtoMf+G+1bcRdzRe/nNcgq7VtbKMK/XQTiVE0ksD/pfL8qV/j0icxuE3ZLm/7l+qhqTGNr7f/7n525gi4PU5SdYsvtp218YKrnxrVVMxrW8hHqv/aq5jo/T9f2iEVc19l0QGbXAd9waFBaqXSCr114XA35PN0jwB+jW4WqHrfXdGqQfziUjh3qVX19PywYoO8g+E89XAjH7nllK2fbWnHnPYmY6VPj3dR3fz+L5+Qvd2rXwHsq+I7nTFVf24JRTPDM/Ihw6m+XSq1nq+U04hxphq9jdx/wbHgGQRSozeqKJSp9LmdDDcOZzh4dOQKi//7zT1Y1ZHw9U1jgmt3/bhaX5NfUKM+hY7svgSsywzD725S4SUyBxf/8KmOmps6x8X/TqP7CIinmHysn2PFBijuAR6EFRj/VrL89jT0/+EB/mnV6TDabs3XaT+QJb2jJdvBH4/kyulN0YvbQbevPu62/ru5bTqFjfuVuwukQZcldhyTJeEcBcPIt+Bn8WChpFW0/3RZBjfAfvTcdOcT/x2UaCdCHUBZSmCZxrEwmuD2vWSy5rAkMub+YeJfEf0YrLWWfp2v12P7rW4QLLXeigxgIcu8rk/n+UaZJZ4TxG+Ah9CRLWWxsN5HPniik+ZDs1pClaopBrP1VQIaseaPNuQoaAtKiY+k7cgOK0SRYEbGVaMvs+E+XIXf4iJ8ulKPRB8AA1SHa5zX+0lgKoQBshHeI/dtQuO9zci1drj9kivH7txny8fTbEqx2TvITtsnzw74DQjzu0GU2E25aox5fr/ke/xKJp9ScIpU+w0lx/uWf2yY0RdhuTMb6vJv0KbJ0DX1d0lnLRjZr5/DlS/ZZ48o69I3D7b13XSGIF4FiPPMJyjSTVY2w5ry+3MTPNBzXobQmp/Ar1I7eNfc3/yMyLZaGoXGCYXYJjTHJUXPHoamcroZ0GKGjuLQfSLeya/yO3oJglKR+kB+Kb8qmw3kBlq4I+aRvDf9Uz6g+yUKM4RjR4YRwfl0JOxmUxz29jjhGxA2NaslwRvbW2giZ9HcrIT9pW7XGydVSirhlXdSi0nuzQtOcv48tHTyKARPPQ44W2uuwxvM1lvdUy1CUm1pHGb4mV14WgTN1otztTIDE22/lAeUy2dudhBZa7/8hdzHjTu4CTIBHHWJwmAS6NKo2kjTJdnVtQB8WSJ+MFjx1eo8PYHmMQ2afybKpfGFN0rH94KHzqg/VdNubwoH92ODYyvOhb5zMXLiFvP5ZWtZ88Pm9LFm36bpur3c+9US5rja1b4JTyZ9tnc5Cpgb6XPAqS20+H0V2b3pG8DbvRVPNpCU8bPB+wT5SS8n+YkTavcUOgs2XQ7OrtJU2j79dbkZ19dA/w0DHcOvCCa06DWLhvuRqJkkNriRPy5aXTlGh6ok61GqsxYS3IdLKGuTlZTrFJo2EUYEXzD9jIMcxsiilNybylF0Vc5FYPllGZ+iFMDq1Oq017CegSjkLCJiQ+ySnq8U0Jm+pteTkY73P918hY3GppZGIGoh9rucH0sJjXeoPiDkgz6WV1nLWoLTm+jUinwFgVsgQ0PEmhcFnMdNSyztLWnaLEHv2+AgUC9mO21XpTine8ejoyU4j71y20oK1I+IJA5fsRslQdY7Ir1wA8XJqqXmBx7U24XyFbVKrpPq3WyIMPLXqg389iGUY4TrZ2ZDW3DRiDKod6DQOar12ZCxpdGXoXr7zPsyylv/+BWXmjz/9kk8QY7fcOqanUNP5kGO1V9UZJGmy0+F4yNU1H58ns5Pw8ssniW8+UKpzN1nLrTlx3m1YJmWxXG/vitzdDDaKq1SinyIkb2LtY8JG9DyqXWdq9uxxKua/1QJ1dE/tFURFVQdSv+nEuBItvwDWoOHfKgxb6j9y6XWS2Pazj3jDTCq3+YQ0mRfvQ4vCUYjSC7d8Fylc9Q+evVhtml5UtE/hz+e9JSspf7s9HFXzSTYHv5yVcvNXAHUPf6UyM0WXdV6UsF6dZfvOfvYDX6ZmKrUHIQdF9k+Zt5b2Gd5WiohqaZvnQoB8vRmR3n/nTswsSU3Ij01G/oDfAxNUiERv3QRtXUTbd9BE5vaZr6Z1msNz1K8kqNJLVyTDUfGdKEu53POMDEDacoSSohiHNbiQl0l8mvuyOOOvO7KA8B0LhNBu4ULVlsIfbK/EFzmI6aNUTd/8cd/INpF4STXTc1PU+jBCXy561PW9mp/YW5xFHBWyC2d6CDx7DWj6+l9EdLZUY0c6LkZngMWNEi/igMe/5wXJ9IUx3HytLJIbfooEiCmDzJgAke6HOlTWHLa+wmijmSeXAbtrkwJQQA3JssHVU/8AZrgAAAA=\" alt=\"微博\"></div>\n                    <div class=\"app-name\">微博</div>\n                </div>\n                <div class=\"app-icon-wrap\" onclick=\"openApp('tq-page')\">\n                    <div class=\"app-badge\" id=\"badge-tq\" style=\"display:none;\">0</div>\n                    <div class=\"app-icon icon-tq\"><span style=\"font-size:22px;font-weight:900;\">豆</span></div>\n                    <div class=\"app-name\">豆瓣小组</div>\n                </div>\n                <div class=\"app-icon-wrap\" onclick=\"openApp('pn-page')\">\n                    <div class=\"app-badge\" id=\"badge-pn\" style=\"display:none;\">0</div>\n                    <div class=\"app-icon icon-pn has-img\"><img class=\"app-icon-img\" src=\"data:image/webp;base64,UklGRjATAABXRUJQVlA4ICQTAABQTQCdASqoAKgAPh0OhkIhBM4rVwQAcSm3BV1sA2QM29+9p+on778gPa4tv+Z/BfPdUd/mfUv5Y/x39r/cb/AfMb/Q/6/8o/l5+kfYF/UD+x/bZ8S/rY/aj/M+wv+W/13/Rf433hP+J6xf7F9wHyAf0L+n9aj6A/64+lt/3P8h8KX7F/9b/J/v/9DX80/rH+5/PDXJ3h/sN3F/aO9xeof0z4nvtD+d/sn7eec54v/Ez+g9QL8V/mf+Q/Krjb9Y/aX1Au7P+5/sv4zellqceAPYC/U3/fce/QC/Qf6++7J/M//D/G+gP5+/aD4DP51/Z/+n9w/g09KIt2yMxbtVv9JWk5fl0vZJnTsLCCmp8ZWp+cWyftRJD+dDalHqixobvh3vnJTsCjZQJLkgm8m7pqFtLClKOHF/AP5IMAf+UTOSIWTxhLtZHu/nCXRlClu4Wj4SEotOizNpp5V0FOc0LCAYe7eDGTcnX6PNcSC/iXn9GxpPUxEffTnpBp1PqsNyUHSepJ37MWZwBJ8VBbD2uXMRoGpbiPwWZGlafTjz4xvoYdrymGCtFW86JIppDKzWj0SDckivCJgs1DHxuFlh/zXj+xE5eIpobvgiiD31INh+vQrGXh+BW4pi5TOmFFt16/+jsPC53N0EZG8p6iuKbH5dlkZX+vays5S/2YURvTztHzVcqXtxoPq+9fxgfztqLKF9+ljENnWF2aqHexqBZS3NXZmZ/rq3KyTbCzzhTPYMcyB8bief255g15WOb+8OoYOXHReg6u4oqem/EjVytxkafdTHrueYllJZU7hzf4Gg40SDcHqNE+wqtHh4Lyn+2D38PUAA/ohjv+cDfnA35wN84G/55vyDlmerAgXBsZp75gtRcJyhnqX8fwMjVzNH4kqm/MAIe7Zjsr/+7JTnSGPxWC7r5PlBpRCl5qzc4+qZ6DOB6qYNS8/ifOI64FVWnqoBxIfvhqVR50/DlBsj3/B5/szv+AT0mqiG/DrABW/z04TXCV2xncI6+U7V5v5rnvw8pyCFS5Qorldx6/WV4KY6x5zruM/Xqwxf5t+PWxtGQ/Hti5IrML83OufNfrwaTvnblJkzVdDKrYDfarz65fjtqkxr2J/X/1RdzQcvyfobmcJm/EWlAbUKLFvZkE6QUi3rdaTnR/dPikBRtnNZT+0zO4crX9QaxVhE6Hc3c8AR/InF26Lr8YGsQrZQmE+IdQmmb4/87/GaNEYpFF7+xTYPqgVBY7H+guMJlmyNGJ1he3ytLmmEq5HUxz11ENgoRtUplNlJJvqkmMGjAaIZtU75GhqTOAei7c3+U89RooS7vEbQApJ1qDSeULZoWaUBhVKJ4+NTXBTRfOXCrz2aszOrXD4lQvQCd6H/05aPw18xwhaeMHM7pcCWFHaT9CC4E4KZdiF4cNmDlfh+JHmBMZjEMYiSl/lQqyy58nJ6kcJuZTdQ1dMURAiHy6dLZdszP9e4iqmGPYlSLkTUG+6Cm5A9glCMIb/N39GOPQdGMYKEt1X/33wR0cwWcOjZfo+J3ud03C31FmDcOnNG03A2Ytrw7qWAAlfISZScjro7k4CE50bqVlwWdP6uR9ejOycZj6pKBi+KfByYd8D4zrudQzPHyzFxUZ1u8gNvPKr/bSjld0eM06U2MyWx1ehFTg7toXlS35CbI9s0EUpEIOo3jZLrQDhX9iIFVEguk/x7D4CpzH6i1x8Zpq/f+OY8ngJFjn60wXjn9ysvqh2l1CokihfaWVvpwlrFopL775zooc2Fm3yF+zZF430lsPNL8qE3NHGQYQ6snNe5boOuwQ97HD1EEVtfv0H3L6fGbN8jOy62UbJYoC+oVyz/xZS+dVL+mn0Wm0b4hl8ApNg3gbljqpV+v/jSJIUesENIVAvKkqGJvPRpTWHgtOZK6PvfCz/VEm5z20Bjlk2eX6OZqd0q7izDehkG9DLwGs/gg2fFazu04E8SFs/3BlpGWS18Pkn17zw1Gfckjrt/JJ7hIwAMrw/6UYWYrCeZHiYlKqjQwglcH3gnxjf5nB1R44eQL+E9tu6RUx+RpFEpD345uXK/PPir7KMQPH+5ACl1Biyn4bNq3VYnZNaNubqig5tQxGIbvFvKoDNuwhi33LZZPyNj78JOp7c4mEQ7oMlToAkZFbLAfaQr6OBCL9KNGI53d4dxLaGI3c/b2iSZrntsYcjmNeM5i/e1FoJQt/FdMRwfbT2nLiM0pxP4zCSAvYLHHOe5Yv9eONtbF2nOB3JGZ1XZju281D9IdxjfMDBL/6pPZz/KvsDkaOgiPZf2NPrY/1ARzLxB9RPKMMjyxCGn1JDzH+hEPrSxz0J6efLy+Bjm3w/MuqZXaLs8SmvQH0ge3REJ7+NKujoPdQfkK8xFph5WLCWkKL8GbgSwx3ilanvAPhdIQvYTO1Gt2Y8OfP//WI/ygXdTJwyFB4swbWwbhYec2if4Si1/tmTH5po5SgFb494+vvCAelH7z0Zj/R7so+uCWG9N8mgd5xCXcjbAFbV0cjYzmctDoXofsSEHN0XrckRpAYrBrR1koEoYCR33NKl0qog0Et62H6EeBw+ZjlPhr/pU5fNkPZvRun+iluWevtFeMyyoGuyyX1oHC+5hXk6Lz0YiHVwJa/eFEmjsVHVcbEm6PBZCk63jkB3XoOSnqD9cfVViIj/IX8zMBIA8X0PTPRuMpQHYPctY2Ic91BprRiaIZd+DFqhDMQqnJh7x9df5HSXwA7CsV/PkcK2lvyJIBoVQ9JkTimB5LMEoUq870wcmwTn6W5MrcChYIUlixSarRR1pwTjbJvk6Fq/YZ/XlIKz4aAZvALkd45xWGVQntJDoKZmFlAwbEN3CQvDIhDWb/GEMwzE9NoVol8j/Xnu3H8YC3JLrTdSBubz/J1lyiItrrKHRdDbRnfFOv3+qyHirL/XgpjUwUb9RNoRI06jOtsp/dBQ7IzDCNaiS7TNUeH3Yvx8SdJr19jutr1HQ12aBnX6i5Bj2i8tku91Tc91kMTEP0qfwTFeOFuU3SO30+EmyosbtG7QBO+vghU8P68/WRY6YdppaQhK0p4fMU3na7DyuPWxDntvXcdymY7KaYCARw8mSZUoyrMn8/VYDFNDJq/swVKKoAVt85Dq/Io2CvRB9c/oO2lDrdYEoL+qGjsGYgj8t2XP2sZ7MxG7rfe/xp3eAG+VQGsi/7i6soivAAzLMrSUXpcX2yUI4/o/RvX9qPJw5AwK9/jhllq53guRIQAE9djv28DrBgxL2Kjp7QwcpjauJYFVtkfJnsut+DfUOA/MKRE1ZAd9zG+J+5nDFKwh0ikqbsFw7vkK+hTJp4c/8nWRDVd7vBXCcPMc/s2TX4tR+EYOX8y7qZXkquTTG/J0E3bAyDHOZYmqI/H+5Xfop6Nka4sWDKI7FFKxRmHOvZvzkIgZ+1qSBOii1wlbYYMOr9Bf8GLNB5yozQSJttFbTfZVLkgA02DgH51htOptXw9ULkXJtmCL2/n9MWizafcnbyWYVv2UxcYHNBuEPuKQl4vTRWkKRj0UaeFOE/xs2MIi3I7yYHQhNyotdQHIVPgU/6bBc2unz2uiDz/jWhEaXIAx8BGIn27/Kj9DgTS7Nk68zJga0fPnvLMGsHyDlRHZ+Lpb4eBhkSzd81m9s//GwYHQmuqoJLpbJbkfxn12IE+FZ/YSYHk9p/Hwp9hzKziojalo1XkWjr/AAioE2zdmPwMH3/wY0jefkR68YEcQ3G8k8JY2l3uPOjninpcO9XozyP/ajKkx/WmazUZS9lpOm3ju12NTXeRhUXFo1N80yGQNpaRUnUSVTDCfO5FkQJDXEqUSbPIdzjdcyH8pmgUcEFVO0vLZ8zqG7q5+TtE6Zgivs+Gog02/S/BZB6pq+nynhb+6JtkfOrjLaG9+g8ZG13feGDPQHwfrWSlhH5TjC+3dKN9teFXjcyACL0WwXzC3ksCF3Z/qgL+RjLR+92tmiMpO7xCD0p+uvRi8uaweWS57PCCz7xUoImJTf/+cH+yITubzdeIG0B14Of6+iHypTqVoeY0Hz0Uw2p//glZ2IHx1odlObJYN5+m3EV70/oeGzOacMnn2Rjy9f7s997qNbk8F54Z5cL97bofXEbX0UCSDGnT7tE6vQHHi1KJ/03NVCXY1Mhl0FCRrqpgIlNTlyc6eiu3TZ7Wt2IqR5/PP/dWSxCCY07whEwtUGSb3I+JAib89fn8IUpcXpwz/Ez+CIZq2H5HVATLu+TPCQdhsOhLrtGv97a/MJBPjcvUyD+bef32+wo4DaQTvlR8GMpVaH0ebbiue1e3gjp4Zw35WFz/MeAaCYB88kvqBq314c3aYps1fLYhjT1AHZPGYhJu2/ZTi8ZyIttdsnec087IJ7iPWIkp8CTiruw33Q8PvdHmUyLHZgHK84m36ggxObek4EBOIcxRdEuvECpgkWZjP/4wj++KBFP/K3OlQQH7AXP+fQ16mjhjj+qBuyrkDYok0mkMY0aNR55BxDc00/9ajmILmFL8VPoT3dfHH/MV7Po+QWIdd0XgcVtlFjnt/f0GxtUuFUW+gdq5dMmUIWGe0M1mxXy8b2oPkvyStAJCKMr+2i7QZ8qkXuvbP6bGpdNR41j1bDYKi+HGdIjBTiJp/GD004SW6Rfh4A0Lh/ruHoma+3NXch+lJLLecepJYSkOSzpHhUwZ9sL8OO3hmTXd4lBshF+oSXZsVLxHkexppKLMSVBQubT8kYvjiVB/zPL4xjc2VTMV5M6fdoA2ji+HvmStMeuRu0e9Bk5Jbe+sYz2OrB84WghC+F3OQukelvl1ivn+2iIOSNAbVWI30U6ytBC0/wJOqjw/zxCSGL3LEOp1vqgEyQRW2WO+DiiEtXRMUavU1rOcQv1HCg1n7HM1zDYnnlDeQUlQimJvCiZPXkzz/X7SFN+eVMaeT+iivcKYFWOVqVs2xQ+W/3M2HGv4tcuu82QGtWRou//ZOwMCfh93/Q8wOGfD3XKtBGexW6SkFdd2jbqjZ4fANQ952g/yYrxM3Ua/Fsnfmb2acYjNlmMFSqwb7kswFxulHmzRXcDiLQ6DZxyd8fEcFCiigEw0xJlXxDp9mDP5Rlb92/7qWX26/mXixm9l0XDXRr/hWkjJq7zQylruqD+nFb2Lygm4JV3+hcGcPGRyBQVnbqF2NAW7vYY9HiRf398R1kSU5Q8u1KguGlWY9rZQq8WKdX/DHVmqUcFH8qOmZWWSGC+ptCCwfJfLUOfeIInmt+svB5GouskuJx8vzQvCDAHiDIgM9QA4BjjCGQXPvaG3Lb3qFuvfK7lXC9zcKcFI8r0QiHcY2b8uMeeBNd4R/yQWzhAwnbbKf6X6nl7DxsLqhCSwVaZLpjEGkpuJQ2dBuBI7nrdnSP0MnE6wZWf5YkZc4TvBT1BIQn/p0m5DMh+d1Yi0wCwFGdm3Z2W26/LGHH8Z2V+w/zEa8OpNd1W/ctBR+ktLwpksyzbKrxOvcdCmIGvyF9Y953Oxa4NSsvSivZk9/mICfPp47V7D+3Oc9/C8fGofzPEeEOrCRkZ0H+T2/CljoVhczUt5zy57lO5EYjClDgeTRluIIoW2BuESAFzNf8LfxfqJmE2Mdnva6338xngB3dKt/+y7JDs72hkkHzf2zcPwaF8YjQHhF9P/a3QfnJfQzdPoCElpsxWy7lsrI/GEqco8G50FH0fGBiQGF1v+WuZ02pMRyu9TAjeB7x9KmBhV4uEU4hqyPFMxgyXKZ1Pg9Qts0+qpzDf8S2f1WHLhuXhtuaoX0Kw4jM+AbL+3TGu3u0RCphzivQJCKAWekuOthvlO5nwDoI8aQvS7PsCojE0lh5BlkeHPKo4o4Y9/qZ3hWE3OWht7x6l8tcaN3FEDqH0e8IW/U+STYRkSv0OWf6L/SMlbyB91YEmEVS7SBKrIqZokSd6ve/UpjL5LaDrO/c0H/NxsM20l8xJKOKuy2LgdMO/xIJLMUf/N7XW/joeoYiMjq6r/IE4lCQhYYZ1NcRBgUIP5nEv6Wi6zYFxkdLP3+/ai64wl/pphTGwpY3Si6QC28WV1p1fq9+HK85y7U+bKPoIEgb3HVT0SRlw1+IcojLCCylexfVeNrg7PPe2Ny1IA6ymNl6Tqb+xCuMBvpsJvvlwLDl3VNWo1HoWKVYzfhwqQatstY0A+g4tZa7w+YuYS4+yAs4zXEO2EJ12zJTG54DLqAAM9cWtH73tExG7AYNmK2xS1y8kggogTo8hGmPBjS4GX+Z9jaTa93m8Y74Lg6d7gd9zFsh3jLiubPvyVEiMbTm6jEayR0vC08TDg3T52if1Yk0J9y0BYJZizdk4nwgAjNiHWV1vqyBLZwifH297iNxiJ7VTilaUY6BdQxmchZMw2wBfYnUep8pUi0CGSBaa9fCezwHXEmXbGsKk+mzYxnVyDWiZLZWqGdClYcPS/V3jJBKc+DgV1vlgTzcV8sVmUCvx+8p0OM3uqQiUitnRu1KhE2o/If+/HUP1c5t1w+xCVB//B/YMEWj83C9yFkftjZgrIVDonvVODHlb82EAAAA\" alt=\"Bubble\"></div>\n                    <div class=\"app-name\">Bubble</div>\n                </div>\n                <div class=\"app-icon-wrap\" onclick=\"openApp('kt-page')\">\n                    <div class=\"app-badge\" id=\"badge-kt\" style=\"display:none;\">0</div>\n                    <div class=\"app-icon icon-kt\"><svg viewBox=\"0 0 24 24\"><path d=\"M8.5 3C4.36 3 1 5.91 1 9.5c0 2.04 1.09 3.86 2.8 5.05-.13.52-.49 1.83-.57 2.12-.09.33.12.33.27.24.11-.07 1.78-1.18 2.51-1.67.78.22 1.62.34 2.49.34.34 0 .67-.02 1-.06-.25-.61-.39-1.27-.39-1.97 0-3.31 3.13-6 7-6 .3 0 .59.02.88.05C16.22 5.02 12.71 3 8.5 3zm-2.75 5.25a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm5.5 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2zM16.1 9c-3.31 0-6 2.24-6 5s2.69 5 6 5c.68 0 1.33-.1 1.94-.27.58.39 1.88 1.25 1.97 1.31.12.07.29.07.22-.19-.06-.23-.35-1.25-.46-1.66C21.14 17.24 22.1 15.72 22.1 14c0-2.76-2.69-5-6-5zm-2.1 4.2a.85.85 0 1 1 0-1.7.85.85 0 0 1 0 1.7zm4.2 0a.85.85 0 1 1 0-1.7.85.85 0 0 1 0 1.7z\"/></svg></div>\n                    <div class=\"app-name\">微信</div>\n                </div>\n                <div class=\"app-icon-wrap\" onclick=\"openApp('ins-page')\">\n                    <div class=\"app-badge\" id=\"badge-ins\" style=\"display:none;\">0</div>\n                    <div class=\"app-icon icon-ins\"><span style=\"font-size:15px;font-weight:900;letter-spacing:-0.5px;\">小红书</span></div>\n                    <div class=\"app-name\">小红书</div>\n                </div>\n                <div class=\"app-icon-wrap\" onclick=\"openApp('tk-page')\">\n                    <div class=\"app-badge\" id=\"badge-tk\" style=\"display:none;\">0</div>\n                    <div class=\"app-icon icon-tk\"><svg viewBox=\"0 0 24 24\"><path d=\"M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z\"/></svg></div>\n                    <div class=\"app-name\">抖音</div>\n                </div>\n                <div class=\"app-icon-wrap\" onclick=\"openApp('yt-page')\">\n                    <div class=\"app-badge\" id=\"badge-yt\" style=\"display:none;\">0</div>\n                    <div class=\"app-icon icon-yt has-img\"><img class=\"app-icon-img\" src=\"data:image/webp;base64,UklGRr4TAABXRUJQVlA4ILITAAAQWwCdASqoAKgAPh0MhEGhBcpNbgQAcSxAGeuUQrP5v8c/2j/xnzK2Z+2ff/9yf878nv7B5Bx+Opv8J/c/2u/zf//97n8Zvnl+WfYC/Uf/D/kr3C/MP+tP+G/xnu6f1j9efdx+sH+P/YD5AP43/POtY/Xb2AP5J/T/S5/Zv4Xf2q/7n+Z+BX9bP+b+f+vdKT8sR7bf2rRM/l33d/Bfmh+UXRX8jv7/1DvyL+X/7D8sfzA5x8Af1j/xv5nf3z09/5n0i+v/+X+2z5Sf0X/FfnH/ffaN8Zz6z/wf9V7hX8k/oH+8/tf+K/c75DP+7/Pep/6d/7n+U+Bv+Zf2L/mndH6tmU6in0zlx/bZoETLvw/dsZM+X4OvjDZIEWYwgZf+VMDtDlqfDVWv5k8cWbMeqffsmKcFTxJq9H2G2zbXmZBlhAPFWSUXc49EorXO1+rmFOLK2IS07fssT2/9TgU44/HzAYbwZ55izVqW5nZnUHuHFIEAYjuk6XX6eYJt3b0hsoT6n5NioG0+8hq5AxajGQYoLanJs3VRmvt8K6pXsWpOmu1XQaHeVCGG30HBoHc+pDTcJoxsNSN8bDD8yCgnRKc/iVWLtjYrOFPP5vL2VjMfrfqBGjbyUGu505yvLjGkLJW4mpoFuDriIW9/pnjsQ8/d5JhKN+uRZfYwvCy3y4W1I2HwdjflUk3+1os4ABuCGozj9fY/ziHB0+8/D+rddPIkN2PaLjA+TbmnjS9oMq2nPpBi+iU3xPQcg80CxjNZOl7NZ9yvE63yvERmy8KhMxJ2Feal8tRtQBeHq6sjD56tJqKWw+F/fmKwwn6pN5rqr5Gl23ERVEjveNvkC5Am3nuawOC5jwVXczD6jWoMCNYgXeq21M0peVTo5Y96RgW6grDbnKKJ4gQrlrgm/V1yJ4DlCBMqfZcfvcOgYKHXfU1NVtTs9saiEAGtonb1sEfmO78mPqgS23INErkDrGtci462YAD+8rLaByd8Mrf//472E89RdT45r0HZl5aYJF67k1wRwEo/VUAU8gRO7/FiuB2CHPkCbIABn70w0nnfW8FtyCYEcUzT4Cp4h2Rxl8oRbnWZPzwmv+ie571A8T2v33AIzrvQnMnJAeaG8O4OnRMDmnbARH4G+OrnPkdORlzUYyk/L1fTukROsX24+UJd4Z3nzE84tnXarYJ7rp92rCN5GETCWASQ1KTxF2bFP52JC3GRRBragXmW4q+fOjgjMrIRi1vqtmgkReVtzUdFaapJa6/kfQqpx0wYKSSKE6Kv1F4Q0HeZ3gEloTmzfQ8br9GNKbhZlfuYrNTDxpCYo5izHyfN/0x8vzKXkgEpEbiS0r3rA619QebhwH2281Jn0SnsqrqfaTMd83m/62xjym86Y4G1AiEr45Z+W1eJw8DZz59iEkTnUeAA0qTEiDf1mj7bS+gbMio8HqkGkLsyuzWHISQ7kbwxaQ88aTA1SCkh8lE61FF6KkrrSDzfeyltrP+hqNrZ3u7gWQ76CDN10IgKzJQNri9uocVLmR2wZUNoHfuLWwkaQ4Xj2raVrRN+Fck8y3OVgUPVbepDr8hcyNP5huyUUrEMPhVwpCl/tEBp0gY5W7rC3YvDY2eTcCVeKiHH64OWwszZq/Jyxw/tbPLGfxHxPu1dccm/LREvyRq5wgAn9zKkU6edvGSFIEJ9b/qlK1G/UwuHPPRhRWqBreGAZLuH9VScO280Il5Xx48lvhZDOVia13CqfJzoDd/KrQg/Bo4sMqRY2fxt2hjqtlptBWcXeDTlzJYznSSbSzBMR8NK7YoOzNrtI+kDybgavlNzDq3etHz3icrXZTUbKgQuaBZYW9iltSUBDaHrjPTk6QTgJ01yU8riFp2Xed3Pk0D0Zvr3eQ3wz+sUydkXbAcRhRBn3wscRGhAKe/Y4tZS1jsqLp8zqP5ld2Ph8Vh4Dj9INCOAAsk9GGrCu4Su4gkqkqwCyOaXmfczBYrW/htvcfe3jOiK07i2IrHDin0MzpwzA7bNb53iaU0kjs6l4OqWtotc0Mtf0HbnFuQsIzJSiNgePk75gCNHPcELI4azOR4s/7Uzdfxevjlsw5U+KD56kaRQLSudfgVwMim7SBcL7KMhH6f7ReFQAX1Zy1Hn7VprD9KXKcAqKzTVtxZKAE8Dwmlf3uVpWVnHVQTdpczlRb79X5w8dzVXMx55KYOuOs8800Yg4jRXANS9gkc0wIRSo7kESPdAmycXoCZ1/dIuOeedbSQCTRePsuO3v+GZbVcEZBWlNJAeXhzSUlyLkAA6BFZoRfKSK0lYSf2x2je5r4jrf/h00h+dOxFQbPFZxE873Q4J0JnLn1P5vObg/P85XLchPdymko49aUtbJipdGhOejVf5wwdABN+94WsvjlAVj4uKh9zKu8kDAICNb9WtE7za3WP2GkUaVojgdZW0cx5e/JKJt/3oNgzpwHqNHMleREsp2qL4mKnGlVw8X4XipctIaRbxY9r4caKVNw2kjoTrok2o6+FDJ/TiM+wrQt50PZF250qg0hFptpAvwNN7FJtXL0foZFdpOj0ap/v9DXghM4J8TGFWqyBoLY6OQbgsRLFzfhMZQp/cY6SJBeKPjRQ2Iq+VFalxDmnBE30ANNhUxT+ofvy1gDlVgpuw5G9ndpyKLsp9guXFVSy7xihCoCpBPG9oFW8514CBMTcHWunlCmGPwFkXHuel3Tx8gGsK0KIgIf2aEsUaIGFv5A9F+ww1OsEuePbaPTlmrW+jNWd/yuSlYx/VFeVkYNxTJt/Yrl8u3xP/4SKL44aH0fCuSQo1dimdLV4BUVKpGfl0Qx+2dA/vtaFp3nSJ9p3wa74mPk2T86nqG48wWP0DQyJqCMKP6kUvwv64BKgEFC2Z8UoSr1j/41mNZNTv7XBr4Vtdk9QVQ4OwQGEKrRJeH+/fv720P0g4Cu1VgFFvyqEQZIG3R7pqamdEEsthWq8x+w+cv9VIhA3iRn9X4euqwwk5xzUJxxb7ianH2F6aF0+iqwZEJlJS2T8JyL6sF7v39wrDt8gcNgbq3zBt67+Y+9xgdUflReVZKP/7SjG/906hV+3xnhr9Tlv0yM6ew3RW+YU2uj2AvvDAuTJlGAeFln1shlro5LUDmc9MI08ATZPWUAjdvnyQfp6VsXGhm91NBJu/Q9+j6xQYSjqW1vNF6a7X1OanVXdWIJHIQcTCFGV+YyTaBUgv39AYfdYRXAISPYZEbViaYJwURETnK4X48MnqRLJx+nG2tVIIp50olZ8CcOqcJ6SMijTg+bvVJuBhVWyIWp2ASDrVW6dtmBUcK15b6z5piTA1tK48oox5ziw7g7px0vC0znIxIQ0nMAZ+lwNZGoEiY91zGaVq8sdnMoLW9rCLJH17M/IF9PQBKhXP5crwK5tZvFEq8DPUZX8PjoJz5RSHZxcQkyIsVfDMruyRCoI0wXn5JKigMGK/LDuBfIxuOhmfC6+EFhwKC4+k+77t0ochwV3v/Es0nv8NT8SLoWB/QcY4K0Urw9R9vI9iioZKZ+R5n6uk0+yWs7gksG/iTOPbcPgZrV7lSzDq36xRZ/+PX0eSRj6Fv6p0qOYow4X5Dmr/QOgbSLSyzJMb2rDm2Hfd3GJoVvI0xIOAPJdE7dfZU7qqcDmnfaYkNjfNXnMQ6ieoPd4QVWIuoVZD8LyOXb6btwZsGecf70tRu9UPDl3/fGO3XWbmZ5RrggPD0sonF0Py5PP5qbo9z0jwe0ah8dibXq/8FDXDyqBoUzRYKwk4fSWrSj9OjKlggpZsGtPRCGu1CJOrmma2K6m1YidkrkWRyE+5UEWGKi6SwQ4NDRJeZw/cICUj3YP2EQGtphrUnLe0Z8N1LU9dCw4Je+GsOGfN49RzvobXYp7Tfaqsu+hnadeTUE7iOW8zZg6l1AVwI/pljjn1k5kHp1fYc1NVCfyjXMMrHwR2KpN7V4k1614eD/sMrXjlLxaYdb9WhrFD1WwBu7+YDqVqzicEXoosQ/7/9/d+gAuWn9BcW2IZPP+LVZ4NFuqRdO8qoWpfU399jenHjuizoln4AAD/xh6HdmPxYzkZ/a1cvaMwz29nCUaeVjlQXdxuUtUtvp6N25y4uihH4aXFrbEjWNOkh0/taFlsYRg8Jrg7nYIIq5QGamL0L1TMAleUx5jlHNf1bED7I2PAk8DTkDht7HMB/izgZXSUGe44E45ntrE16/qrncBQiNA0PaBiGB8Qv6ldW6nZ0SuuBFFr42O5KdxwhNVf+7uolCo5wckpS3TCqLrTA9Nq4PabzmNgUQ041WUw/akRrEpHhkRl50qpXhls1jwm6X3J40KPWt6B23n5LLau03IPsPX8bE2uZsTs26cMoB2NkLB1PbBrKTXRE0PZFOMAEzDrkdl7chEzYnPXOmkyFPdZLOfnYB+G3fsgFZnHlWqvtGS757S0Vr4R7bOE9awjca8JSSQWDvnutkg5iu70rsEM8x6Lk0QY7L4FssTBpvfgiXk3kjXYADJ3AtOzz4QPmx/cKvL1u1yHm5tforV5aHQSp+YPe9SPh7s9n7jAyDm4wHd7/QfMDjFNmvyQBcUopFBcoMxyrYnnp3zRlwRnrMPtRcu4+isUNyEJQ+JTfHhr6CpEMspvOW9j//z5Fhd57I8KetMXd/dALkisqK2H+MKe3d1B6qpXglPR0Z6pAGSFL+mHeqgf9zLdUFM9ymXOD4v+ED3k+8pPzjI0/uUw4UJYeGbOXeyrul18Vu8UjNz4MZju+SBsKTrWZDSFDU1ZjqwnmHO03dxTn12wjYl1upSHUWzPCN+YgevqlCYZ6zzQuu4wvhNPIzMNeU0NQEOKunGiDRlU30f7utSNzT7zviHQpf/tKm33yBM8qUuyKcfVCi0OJfCZzUWW4UKfQSq8R0/ciUvFY/8jbnxyu45xFhRiTAwXf7ws7pN3lq9vnxAnWzzc5nrTDyZDsMGTJWzHv6gG/3BfYBKZCPY4oVNCioj6fOaPKSj10KGOaU6TvL/3+gjUto+g46dKlm2yueQtN+3cE5cRKf93rOApYvwW9eqMfjtYtbgqmjP6ERxG4YqeXQy10H7jR9OVUnz3ZdqOCgHDumXW9r2TUi3JRGf4NMamOcVxbizv2WIUjc4rKaEuiYfWpqdScSQLORApZv4udF5h52LC1aNeRyuR0hnoffwwNUBdc+5WFxJlUZtXk+Q22r+K99kyqAzGsQOEyjI+4IxCeqFI3pspGIDyWlYJZLIyrNTrScYElQHNaRLZVaLQ5E52fdRoe9JMU0g3oDjYRmxrxoLDbtDsb+Vpj49vDCne3W9Q7p8oCwlT7Lwu6MOmkngHE/66KHO4DoC7UnV+y3iXW4wXupTL9n/0ljtkB2RvAJt0cfAafHhKVv0/TS94Ff0v/9V9N0BRew3akj+1729XTniVfwShxrwQBMyKwpvHxSvucHvdXctWFWd3RVOI4t51Rd1MXuheSpa0lPbqp1ZNFKXSD1f2yiPF2oZfsHjysiVfFbzm60+Vyq0y61pks6fFFmT8A+KQHcYOjeBbHRd0tg7DhJUEdZ/8Yqk8XN6mPPZRa6ovpML/FKdOc6BP6mvvZGZC2tAZho35P35LIMDkqng/yyiSm1OPR2lWbbaUM+dzjUuyGxyWPl8Xuf//pYO25/AgkUeCTqQfmxgWoyFUH8ya8z8G56u/SO76PO0dbhCcD/oED6G/JnkGOzfkuZ96nFNGHFvBj2DY5G8HkiQSLI/4XsDekKnyP2bU5y2aLD49yRYPjyW1wC5Za4tIu1qvs8Uh8fMOTY9qOk3vog8CSDBobMjjZmALlESCfv6gYYJGq7bWpOE4zo7aCAWVObaAwmc0RG83vqI0ZxWLi1hkq8SPwK/tnv4UwCpd/hNaKrOuYfqs9gab7aLKPAxPFfmhZU16Uhe1wBnfGJu3aQN2ca2qKMZ062mjnlStjJfXGyMdTWpHjgO+ndxoGPL6ar3TQsKbPHzqBwapFaArnsJUiAx8I+EL6qY+TF+On42ITJrK/G35Xl57Ml9PxUy0YufKEzr8cblf8MgVZJc3GeVWA2Fv4md+QxeR9wQUn5f/9JjCTtNZxunvHI9qBJ6VoHv/PT3FlZKdkNjRzGRFBDjkreztae8AGA6y7wMQgqf6odQJ6r1abaN11sRg53De5cvyit63RAidCv31LcHuXo+1c5aMcjttcUvWU5u/JdZhmTqcN+U2zFtMs6Ff63KptAQVhaA7Y0+Azxf1ons4mVvtko8IIGxiwJYZnfAW245vKaBpowJkg8aehW4gfAe2LW06zcITxVbCl+UcOtnuXuk2U9nGx6AUAUEu014DMgQ+DyTz/182b+hNnRjG17Gpcs3qMF6V90leAuUZKkq+P1VRNZTAKcd02oIweFiptoI1nhh1Ri7qct7i52T5QfnfjCf+MBrt8SXUn+QJ1DvOcUWHFFQNWHTc1osSph+x3+ZmgBzF3Qyv0fjSOTmfezJOqR1TKkATPjxF4Gqd7C+jJuxxXdOBIunS3XtAC7X7BKs1HGAFtceqKjBDRp7fZq/DgPcqFM1ZMg7MF1VpQ5A5sa9UVxMAtjxPd+OtDl8PYmnXD2U3d5DAggiD6uuF3kTKFuCzudIbqOhrIgs5MJ0BQspdzBXVsQAueNnCw9Yo/jZ/xRHK5OVHiupHNHukwCSNN5iNSi0TVG+EfKBlvCHci6Npv2HXACVLwBYAnWTJJ6fA7VBJ55i27VOcGOM4LoAAAA==\" alt=\"B站\"></div>\n                    <div class=\"app-name\">B站</div>\n                </div>\n                <div class=\"app-icon-wrap\" onclick=\"openApp('settings-page')\">\n                    <div class=\"app-icon icon-set\"><svg viewBox=\"0 0 24 24\"><path d=\"M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z\"/></svg></div>\n                    <div class=\"app-name\">设置</div>\n                </div>\n            </div>\n\n                <!-- 桌面快捷控制卡（默认收起为底栏胶囊，点按展开） -->\n                <div class=\"quick-control-card collapsed\" id=\"quick-control-card\">\n                    <div class=\"qc-dock-header\">\n                        <div class=\"qc-dock-toggle\" onclick=\"toggleControlCard()\">\n                            <span class=\"qc-dock-title\">🎛️ 控制台</span>\n                            <span class=\"qc-dock-pill-info\" id=\"qc-dock-pill-info\">暂无存档</span>\n                            <span class=\"qc-dock-chevron\">▴</span>\n                        </div>\n                        <div class=\"qc-dock-actions\">\n                            <button class=\"qc-ping-btn\" id=\"qc-char-ping-btn\" onclick=\"event.stopPropagation();requestCharProactiveMsg()\" title=\"让当前角色主动给你发微信消息\"><span>💌</span></button>\n                            <button class=\"qc-theme-btn\" id=\"qc-theme-btn\" onclick=\"event.stopPropagation();toggleDarkMode()\" title=\"切换日间/夜间护眼模式\">🌙</button>\n                            <button class=\"qc-gen-btn\" id=\"qc-gen-btn\" onclick=\"event.stopPropagation();requestGenerateAll()\">✨ 生成本轮</button>\n                        </div>\n                    </div>\n\n                    <div class=\"qc-dock-body\">\n                        <div class=\"qc-status\" id=\"qc-status-text\">等待连接API...</div>\n                        <div id=\"qc-history-bar\" class=\"qc-history-bar\">\n                            <button class=\"cal-regen-btn qc-hist-btn\" id=\"btn-hist-prev\" onclick=\"switchHistoryRound(-1)\">‹ 上一轮</button>\n                            <span id=\"qc-history-label\">存档：暂无历史轮次</span>\n                            <button class=\"cal-regen-btn qc-hist-btn\" id=\"btn-hist-next\" onclick=\"switchHistoryRound(1)\">下一轮 ›</button>\n                        </div>\n                        <div class=\"qc-hist-manage-row\" id=\"qc-hist-manage-row\">\n                            <button class=\"qc-del-round-btn\" id=\"btn-hist-del\" onclick=\"deleteCurrentHistoryRound(false)\">🗑️ 删除当前轮</button>\n                            <button class=\"qc-reroll-round-btn\" id=\"btn-hist-reroll\" onclick=\"deleteCurrentHistoryRound(true)\">🔁 删掉本轮并重roll</button>\n                        </div>\n                        <label class=\"qc-carry-row\" title=\"开启：延续并保留上一轮各 App 记录；关闭：生成本轮不显示上一轮记录\">\n                            <span>🔗 延续上轮记录</span>\n                            <span class=\"qc-carry-right\">\n                                <span id=\"qc-carry-badge\" class=\"qc-carry-badge\">开启·延续上轮</span>\n                                <input type=\"checkbox\" id=\"qc-carry-over-chk\" checked onchange=\"toggleCarryOverPrevRecords(this.checked)\">\n                            </span>\n                        </label>\n                        <div class=\"qc-mod-toggle-bar\" id=\"qc-mod-toggle-bar\" onclick=\"toggleModuleChipsCollapse()\">\n                            <span id=\"qc-mod-summary\">本轮生成模块（点击展开 · 已选 8/8）</span>\n                            <span class=\"qc-mod-arrow\" id=\"qc-mod-arrow\">▾</span>\n                        </div>\n                        <div class=\"qc-mod-collapse-body\" id=\"qc-mod-collapse-body\">\n                            <div class=\"qc-chips\" id=\"qc-module-chips\"></div>\n                        </div>\n                    </div>\n                </div>\n            </div>\n        </div>\n\n        <!-- 豆瓣小组 -->\n        <div id=\"tq-page\" class=\"app-page\">\n            <div class=\"app-header theqoo-header\">\n                <div class=\"nav-back\" onclick=\"openApp('desktop-page')\">‹</div>\n                <div class=\"tq-logo\">豆瓣小组</div>\n                <button class=\"nav-regen\" id=\"regen-btn-tq\" onclick=\"requestRegen('tq')\"><span class=\"regen-icon\">🔄</span> 重生成</button>\n            </div>\n            <div class=\"db-filter-bar\" id=\"db-filter-bar\">\n                <button type=\"button\" class=\"cn-tab-pill active-db\" data-db-cat=\"all\" onclick=\"setDoubanFilter('all')\">全部热帖</button>\n                <button type=\"button\" class=\"cn-tab-pill\" data-db-cat=\"gua\" onclick=\"setDoubanFilter('gua')\">娱乐吃瓜组</button>\n                <button type=\"button\" class=\"cn-tab-pill\" data-db-cat=\"anon\" onclick=\"setDoubanFilter('anon')\">匿名吐槽区</button>\n                <button type=\"button\" class=\"cn-tab-pill\" data-db-cat=\"biz\" onclick=\"setDoubanFilter('biz')\">时尚商务楼</button>\n                <button type=\"button\" class=\"cn-tab-pill\" data-db-cat=\"cp\" onclick=\"setDoubanFilter('cp')\">CP专组</button>\n            </div>\n            <div id=\"theqoo-list\" class=\"forum-list\"></div>\n            <div id=\"theqoo-detail\" class=\"forum-detail\"></div>\n        </div>\n\n        <!-- KakaoTalk (K-POP 永久累积 · 自由美化 · 正文同步版) -->\n        <div id=\"kt-page\" class=\"app-page\">\n            <div class=\"kt-home\" id=\"kt-home\">\n                <div class=\"kt-home-header\">\n                    <div class=\"kt-home-top\">\n                        <div style=\"display:flex;align-items:center;gap:6px;\">\n                            <div class=\"kt-home-back\" onclick=\"openApp('desktop-page')\">‹</div>\n                            <div class=\"kt-home-title\">微信</div>\n                        </div>\n                        <div class=\"kt-top-btns\">\n                            <button class=\"kt-mini-hdr-btn\" id=\"btn-kt-char-ping\" onclick=\"requestCharProactiveMsg()\" title=\"让当前角色主动给你发来微信消息\"><span class=\"regen-icon\">💌</span> TA发来</button>\n                            <button class=\"kt-mini-hdr-btn\" id=\"btn-kt-sync-story\" onclick=\"requestSyncStoryToKKT()\" title=\"从正文选择楼层同步消息到微信\">📥 同步</button>\n                            <button class=\"kt-mini-hdr-btn\" id=\"regen-btn-kt\" onclick=\"requestRegen('kt')\" title=\"生成新一轮微信追加对话\"><span class=\"regen-icon\">✨</span> 续写</button>\n                        </div>\n                    </div>\n                    <div class=\"kt-tabs\">\n                        <div class=\"kt-tab\" data-kt-tab=\"contacts\" onclick=\"switchKakaoTab('contacts')\">联系人</div>\n                        <div class=\"kt-tab active\" data-kt-tab=\"chats\" onclick=\"switchKakaoTab('chats')\">消息</div>\n                        <div class=\"kt-tab\" data-kt-tab=\"theme\" onclick=\"switchKakaoTab('theme')\">🎨 美化</div>\n                        <button type=\"button\" class=\"kt-tab-batch-btn\" id=\"btn-kt-home-batch\" onclick=\"toggleKtHomeBatchMode()\" title=\"多选删除或合并重复的联系人与群聊\">☑️ 多选</button>\n                    </div>\n                </div>\n                <div class=\"kt-home-batch-bar\" id=\"kt-home-batch-bar\">\n                    <span class=\"kt-home-batch-info\" id=\"kt-home-batch-info\">已选 0 项</span>\n                    <div class=\"kt-home-batch-btns\">\n                        <button type=\"button\" class=\"kt-hb-btn\" onclick=\"selectAllVisibleKtContacts(true)\">全选</button>\n                        <button type=\"button\" class=\"kt-hb-btn\" onclick=\"selectAllVisibleKtContacts(false)\">清空</button>\n                        <button type=\"button\" class=\"kt-hb-btn merge\" id=\"btn-kt-home-merge\" disabled onclick=\"mergeSelectedKtContacts()\" title=\"把多个重复联系人/群聊的消息合并到第一个选中项\">🔗 合并(0)</button>\n                        <button type=\"button\" class=\"kt-hb-btn danger\" id=\"btn-kt-home-del\" disabled onclick=\"deleteSelectedKtContacts()\">🗑️ 删除(0)</button>\n                    </div>\n                </div>\n\n                <div class=\"kt-home-body\">\n                    <div class=\"kt-tab-pane\" id=\"kt-pane-contacts\">\n                        <div class=\"kt-section-head\">\n                            <span id=\"kt-single-count-label\">👤 单人联系人 (0)</span>\n                            <button type=\"button\" class=\"kt-add-contact-btn\" onclick=\"promptCreateContact('single')\">+ 添加单人</button>\n                        </div>\n                        <div id=\"kt-contacts-single\"></div>\n                        <div class=\"kt-section-head\" style=\"margin-top:6px;\">\n                            <span id=\"kt-duo-count-label\">💬 双人私聊 (0)</span>\n                            <button type=\"button\" class=\"kt-add-contact-btn\" onclick=\"promptCreateContact('duo')\">+ 新建双人私聊</button>\n                        </div>\n                        <div id=\"kt-contacts-duo\"></div>\n                        <div class=\"kt-section-head\" style=\"margin-top:6px;\">\n                            <span id=\"kt-group-count-label\">👥 群聊列表 (0)</span>\n                            <button type=\"button\" class=\"kt-add-contact-btn\" onclick=\"promptCreateContact('group')\">+ 新建群聊</button>\n                        </div>\n                        <div id=\"kt-contacts-group\"></div>\n                    </div>\n\n                    <div class=\"kt-tab-pane active\" id=\"kt-pane-chats\">\n                        <div id=\"kakao-chat-list\"></div>\n                    </div>\n\n                    <div class=\"kt-tab-pane\" id=\"kt-pane-theme\">\n                        <div class=\"kt-theme-wrap\">\n                            <div class=\"set-card\">\n                                <div class=\"set-card-title\">\n                                    <span>💾 微信美化方案（仅作用于聊天框）</span>\n                                    <span id=\"kt-theme-profile-count\" class=\"set-accent-badge\">0 个方案</span>\n                                </div>\n                                <div class=\"set-field\">\n                                    <select class=\"set-select\" id=\"kt-theme-profile-select\" onchange=\"onSwitchKtThemeProfile()\">\n                                        <option value=\"\">-- 当前临时方案 / 选择已存方案 --</option>\n                                    </select>\n                                </div>\n                                <div class=\"set-row\">\n                                    <button type=\"button\" class=\"set-btn\" onclick=\"createKtThemeProfile()\">+ 存为新方案</button>\n                                    <button type=\"button\" class=\"set-btn primary\" onclick=\"updateKtThemeProfile()\">更新方案</button>\n                                </div>\n                                <div class=\"set-row\">\n                                    <button type=\"button\" class=\"set-btn\" onclick=\"renameKtThemeProfile()\">✏️ 重命名</button>\n                                    <button type=\"button\" class=\"set-btn danger\" onclick=\"deleteKtThemeProfile()\">删除方案</button>\n                                </div>\n                            </div>\n\n                            <div class=\"set-card\">\n                                <div class=\"set-card-title\"><span>🎨 预设聊天背景</span></div>\n                                <div class=\"kt-preset-grid\" id=\"kt-bg-presets\"></div>\n                            </div>\n\n                            <div class=\"set-card\">\n                                <div class=\"set-card-title\"><span>🌈 自定义聊天背景与字体</span></div>\n                                <div class=\"set-row\">\n                                    <div class=\"set-field\">\n                                        <span class=\"set-label\">渐变色 1</span>\n                                        <input type=\"color\" class=\"set-input\" style=\"height:34px;padding:2px;\" id=\"kt-bg-c1\" value=\"#B2C7D9\" onchange=\"onKtThemeInputChange()\">\n                                    </div>\n                                    <div class=\"set-field\">\n                                        <span class=\"set-label\">渐变色 2</span>\n                                        <input type=\"color\" class=\"set-input\" style=\"height:34px;padding:2px;\" id=\"kt-bg-c2\" value=\"#C6D8E8\" onchange=\"onKtThemeInputChange()\">\n                                    </div>\n                                </div>\n                                <div class=\"set-field\">\n                                    <span class=\"set-label\">自定义聊天背景图链接（URL）</span>\n                                    <input type=\"text\" class=\"set-input\" id=\"kt-bg-url\" placeholder=\"https://...（留空则使用上方渐变）\" onchange=\"onKtThemeInputChange()\">\n                                </div>\n                                <div class=\"set-row\">\n                                    <button type=\"button\" class=\"set-btn\" onclick=\"document.getElementById('kt-bg-file').click()\">📁 上传本地背景图</button>\n                                    <button type=\"button\" class=\"set-btn danger\" onclick=\"clearKtBgImage()\">清除背景图</button>\n                                    <input type=\"file\" id=\"kt-bg-file\" accept=\"image/*\" style=\"display:none;\" onchange=\"handleKtBgUpload(this)\">\n                                </div>\n                                <div class=\"set-field\">\n                                    <span class=\"set-label\">遮罩雾层透明度：<b id=\"kt-veil-val\">8%</b></span>\n                                    <input type=\"range\" min=\"0\" max=\"85\" value=\"8\" id=\"kt-bg-veil\" oninput=\"onKtThemeInputChange()\">\n                                </div>\n                                <div class=\"set-field\">\n                                    <span class=\"set-label\">背景模糊度：<b id=\"kt-blur-val\">0px</b></span>\n                                    <input type=\"range\" min=\"0\" max=\"12\" value=\"0\" id=\"kt-bg-blur\" oninput=\"onKtThemeInputChange()\">\n                                </div>\n                                <div class=\"set-field\">\n                                    <span class=\"set-label\">气泡字体缩放：<b id=\"kt-font-val\">13.5px</b></span>\n                                    <input type=\"range\" min=\"11\" max=\"17\" step=\"0.5\" value=\"13.5\" id=\"kt-font-size\" oninput=\"onKtThemeInputChange()\">\n                                </div>\n                                <div class=\"set-note\" id=\"kt-theme-status\">✨ 所有美化实时生效，背景、气泡造型与配色会随上方「微信美化方案」一起保存切换。</div>\n                            </div>\n\n                            <div class=\"set-card\">\n                                <div class=\"set-card-title\">\n                                    <span>💬 聊天气泡造型与颜色美化</span>\n                                    <span id=\"kt-bubble-badge\" class=\"set-accent-badge\">💚 经典微信绿</span>\n                                </div>\n                                <div class=\"kp-shape-grid\" id=\"kp-shape-grid\">\n                                    <button type=\"button\" class=\"kp-shape-btn active\" data-shape=\"classic\" onclick=\"selectKtBubbleShape('classic')\">💬 经典小尾巴</button>\n                                    <button type=\"button\" class=\"kp-shape-btn\" data-shape=\"pill\" onclick=\"selectKtBubbleShape('pill')\">🫧 柔和圆润</button>\n                                    <button type=\"button\" class=\"kp-shape-btn\" data-shape=\"glass\" onclick=\"selectKtBubbleShape('glass')\">✨ 轻透磨砂</button>\n                                </div>\n                                <div class=\"kt-bubble-preview-box\" id=\"kt-bubble-preview-box\">\n                                    <div class=\"kt-bp-row\"><span class=\"kt-bp-chip\" id=\"kt-bp-char\">对方 / 艺人气泡预览 ✨</span></div>\n                                    <div class=\"kt-bp-row\"><span class=\"kt-bp-chip\" id=\"kt-bp-other\">群聊其他成员气泡预览</span></div>\n                                    <div class=\"kt-bp-row me\"><span class=\"kt-bp-chip\" id=\"kt-bp-me\">我方 / 右侧气泡预览 💬</span></div>\n                                </div>\n                                <div class=\"kt-preset-grid\" id=\"kt-bubble-presets\"></div>\n                                <div class=\"kt-bubble-color-grid\">\n                                    <div class=\"kt-bubble-color-cell\">\n                                        <span class=\"set-label\">我方/右侧气泡</span>\n                                        <input type=\"color\" id=\"kt-bub-me\" value=\"#FEE500\" oninput=\"onKtBubbleColorInput(false)\" onchange=\"onKtBubbleColorInput(true)\">\n                                    </div>\n                                    <div class=\"kt-bubble-color-cell\">\n                                        <span class=\"set-label\">对方/主角气泡</span>\n                                        <input type=\"color\" id=\"kt-bub-char\" value=\"#FFFFFF\" oninput=\"onKtBubbleColorInput(false)\" onchange=\"onKtBubbleColorInput(true)\">\n                                    </div>\n                                    <div class=\"kt-bubble-color-cell\">\n                                        <span class=\"set-label\">群聊其他气泡</span>\n                                        <input type=\"color\" id=\"kt-bub-other\" value=\"#F6F7F9\" oninput=\"onKtBubbleColorInput(false)\" onchange=\"onKtBubbleColorInput(true)\">\n                                    </div>\n                                </div>\n                                <label class=\"set-switch-row\">\n                                    <span>根据气泡深浅自动适配文字颜色</span>\n                                    <input type=\"checkbox\" id=\"kt-bub-auto-text\" checked onchange=\"onKtBubbleColorInput(true)\">\n                                </label>\n                                <div class=\"kt-text-color-row\" id=\"kt-bub-text-colors-wrap\" style=\"display:none;\">\n                                    <div class=\"kt-bubble-color-cell\">\n                                        <span class=\"set-label\">我方文字</span>\n                                        <input type=\"color\" id=\"kt-bub-me-fg\" value=\"#1f1f1f\" oninput=\"onKtBubbleColorInput(false)\" onchange=\"onKtBubbleColorInput(true)\">\n                                    </div>\n                                    <div class=\"kt-bubble-color-cell\">\n                                        <span class=\"set-label\">对方文字</span>\n                                        <input type=\"color\" id=\"kt-bub-char-fg\" value=\"#1f1f1f\" oninput=\"onKtBubbleColorInput(false)\" onchange=\"onKtBubbleColorInput(true)\">\n                                    </div>\n                                    <div class=\"kt-bubble-color-cell\">\n                                        <span class=\"set-label\">其他文字</span>\n                                        <input type=\"color\" id=\"kt-bub-other-fg\" value=\"#1f1f1f\" oninput=\"onKtBubbleColorInput(false)\" onchange=\"onKtBubbleColorInput(true)\">\n                                    </div>\n                                </div>\n                                <div class=\"set-field\">\n                                    <span class=\"set-label\">气泡不透明度：<b id=\"kt-bub-op-val\">96%</b></span>\n                                    <input type=\"range\" min=\"60\" max=\"100\" step=\"1\" value=\"96\" id=\"kt-bub-opacity\" oninput=\"onKtBubbleColorInput(false)\" onchange=\"onKtBubbleColorInput(true)\">\n                                </div>\n                                <button type=\"button\" class=\"set-btn\" onclick=\"resetKtBubbleColors()\">↺ 恢复经典微信绿白气泡</button>\n                            </div>\n\n                            <div class=\"set-card\">\n                                <div class=\"set-card-title\">\n                                    <span>👤 人物头像自定义（支持本地上传）</span>\n                                    <span id=\"kt-avatar-custom-count\" class=\"set-accent-badge\">已自定义 0 个</span>\n                                </div>\n                                <div class=\"set-note\" style=\"margin:0;\">\n                                    自动收录「我」、所有微信联系人、群聊成员以及 Bubble 订阅艺人！上传后实时生效于微信气泡、群成员栏与 Bubble 泡泡界面。\n                                </div>\n                                \n                                <div class=\"kt-avatar-mgr-list\" id=\"kt-avatar-mgr-list\"></div>\n                                <button type=\"button\" class=\"set-btn\" onclick=\"promptAddCustomAvatarCharacter()\">+ 自定义其他角色头像</button>\n                            </div>\n                        </div>\n                    </div>\n                </div>\n            </div>\n\n            <div class=\"kt-detail\" id=\"kt-detail\">\n                <div class=\"kt-detail-header\">\n                    <div class=\"kt-detail-back\" onclick=\"closeKakaoChat()\">‹</div>\n                    <div class=\"kt-detail-title-wrap\" onclick=\"toggleKtMembersDrawer()\">\n                        <div class=\"kt-group-name\" id=\"kt-title\">Chat</div>\n                        <div class=\"kt-group-sub-row\">\n                            <span class=\"kt-member-toggle-chip\" id=\"kt-member-toggle-chip\">👥 成员 ▾</span>\n                            <div class=\"kt-group-sub\" id=\"kt-sub\"></div>\n                        </div>\n                    </div>\n                    <div class=\"kt-detail-actions\">\n                        <button type=\"button\" class=\"kt-detail-icon-btn\" id=\"btn-kt-active-ping\" style=\"display:none;\" onclick=\"requestCharProactiveMsg(activeKakaoContactId)\" title=\"让 TA 主动给你发新消息过来\"><span class=\"regen-icon\">💌</span></button>\n                        <button type=\"button\" class=\"kt-detail-icon-btn\" id=\"btn-kt-swap-duo\" style=\"display:none;\" onclick=\"swapDuoPerspective()\" title=\"切换左右气泡视角（互换两人左右位置）\">⇄</button>\n                        <button type=\"button\" class=\"kt-detail-icon-btn primary\" id=\"btn-kt-single-gen\" onclick=\"requestSingleChatGenerate()\" title=\"只为当前对话单独生成后续消息\"><span class=\"regen-icon\">✨</span></button>\n                        <button type=\"button\" class=\"kt-detail-icon-btn\" id=\"btn-kt-manage-msg\" onclick=\"toggleKtManageMode()\" title=\"管理消息：移动至其他对话、批量删除或清空\">✂️</button>\n                    </div>\n                </div>\n                <div class=\"kt-members-drawer\" id=\"kt-members-drawer\">\n                    <div class=\"kt-members-drawer-title\">\n                        <span id=\"kt-members-drawer-label\">群聊成员</span>\n                        <div style=\"display:flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:flex-end;\">\n                            <button type=\"button\" class=\"kt-drawer-action-btn\" id=\"btn-kt-toggle-add-member\" onclick=\"toggleKtAddMemberPanel()\" title=\"添加新成员进群（含自己），下次续写即可发言\">+ 加成员</button>\n                            <button type=\"button\" class=\"kt-drawer-action-btn\" id=\"btn-kt-rename-group\" onclick=\"promptRenameGroup()\" title=\"修改当前群聊名称\">🏷️ 改群名</button>\n                            <button type=\"button\" class=\"kt-drawer-action-btn\" id=\"btn-kt-edit-group-count\" onclick=\"promptEditGroupTotalCount()\" title=\"设置大群总人数（成员栏只列重要角色）\">✏️ 改人数</button>\n                            <button type=\"button\" id=\"btn-kt-convert-duo\" style=\"display:none;border:1px solid rgba(122,98,198,0.35);background:rgba(132,102,214,0.12);color:#6550a8;border-radius:999px;padding:1px 8px;font-size:10px;font-weight:700;cursor:pointer;\" onclick=\"convertCurrentGroupToDuo()\">💬 转为双人私聊</button>\n                            <span style=\"cursor:pointer;opacity:0.7;\" onclick=\"toggleKtMembersDrawer(false)\">收起 ▴</span>\n                        </div>\n                    </div>\n                    <div class=\"kt-members-chips\" id=\"kt-members-chips\"></div>\n                    <div class=\"kt-add-member-panel\" id=\"kt-add-member-panel\">\n                        <div style=\"font-size:10.5px;color:#6c758f;font-weight:700;\">点击下方角色快速拉入本群，或手动输入名字：</div>\n                        <div class=\"kt-quick-pick-wrap\" id=\"kt-quick-pick-wrap\"></div>\n                        <div class=\"kt-add-member-row\">\n                            <input type=\"text\" class=\"kt-add-member-input\" id=\"kt-add-member-input\" placeholder=\"输入名字（多个用顿号/逗号分隔，如：林屿、经纪人老周）\" onkeydown=\"if(event.key==='Enter'){event.preventDefault();addGroupMemberFromInput();}\">\n                            <button type=\"button\" class=\"kt-add-member-submit\" onclick=\"addGroupMemberFromInput()\">添加</button>\n                        </div>\n                    </div>\n                </div>\n                <div class=\"kt-members-drawer\" id=\"kt-single-avatar-drawer\">\n                    <div class=\"kt-members-drawer-title\">\n                        <span id=\"kt-single-av-title\">单人资料与头像</span>\n                        <div style=\"display:flex;align-items:center;gap:5px;\">\n                            <button type=\"button\" class=\"kt-drawer-action-btn\" onclick=\"promptRenameSingleContact()\" title=\"修改该人物的名称（同时自动修正聊天内旧气泡错名）\">✏️ 改名字</button>\n                            <button type=\"button\" class=\"kt-drawer-action-btn\" onclick=\"promptEditSingleContactSub()\" title=\"修改人物备注/简介\">📝 改备注</button>\n                            <span style=\"cursor:pointer;opacity:0.7;\" onclick=\"toggleKtMembersDrawer(false)\">收起 ▴</span>\n                        </div>\n                    </div>\n                    <div class=\"kt-single-av-bar\">\n                        <div class=\"kt-single-av-preview clickable\" id=\"kt-single-av-preview\" onclick=\"openActiveSingleAvatarQuickModal()\" title=\"点击更换TA的头像\"></div>\n                        <div style=\"display:flex;flex-wrap:wrap;gap:5px;flex:1;\">\n                            <button type=\"button\" class=\"kt-avatar-mini-btn\" onclick=\"triggerActiveSingleAvatarUpload()\">📷 换TA头像</button>\n                            <button type=\"button\" class=\"kt-avatar-mini-btn\" onclick=\"promptActiveSingleAvatarUrl()\">🔗 网址</button>\n                            <button type=\"button\" class=\"kt-avatar-mini-btn danger\" id=\"btn-kt-single-av-reset\" style=\"display:none;\" onclick=\"resetActiveSingleAvatar()\">↺ 还原</button>\n                            <button type=\"button\" class=\"kt-avatar-mini-btn\" onclick=\"triggerKtAvatarUpload('__USER__', '我')\">📷 换我的头像</button>\n                        </div>\n                    </div>\n                </div>\n                <div class=\"kt-edit-banner\" id=\"kt-edit-banner\">\n                    <span id=\"kt-edit-banner-text\">点 ↪ 移动 / ✕ 删除 / 勾选批量操作</span>\n                    <div style=\"display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;\" id=\"kt-edit-banner-btns\">\n                        <button type=\"button\" class=\"kt-edit-clear-btn\" id=\"btn-kt-batch-move\" style=\"display:none;background:#5b3cc4;color:#fff;border-color:#5b3cc4;\" onclick=\"openMoveSelectedMsgsModal()\">↪ 移走(0)</button>\n                        <button type=\"button\" class=\"kt-edit-clear-btn\" id=\"btn-kt-batch-del\" style=\"display:none;background:#e6495c;color:#fff;border-color:#e6495c;\" onclick=\"deleteSelectedKtMsgs()\">🗑️ 删除(0)</button>\n                        <button type=\"button\" class=\"kt-edit-clear-btn\" onclick=\"clearCurrentChatMessages()\">清空</button>\n                        <button type=\"button\" class=\"kt-edit-clear-btn\" style=\"color:#5b3cc4;border-color:#cbd3e3;\" onclick=\"toggleKtManageMode(false)\">完成</button>\n                    </div>\n                </div>\n                <div class=\"kt-chat-stage\">\n                    <div class=\"kt-chat-bg-layer\" id=\"kt-chat-bg-layer\"></div>\n                    <div class=\"kt-chat-bg-veil\" id=\"kt-chat-bg-veil\"></div>\n                    <div class=\"kt-chat-area kp-style-classic\" id=\"kakao-chat\"></div>\n                </div>\n                <div class=\"kt-typing-bar\" id=\"kt-typing-bar\">\n                    <span class=\"kt-typing-dots\"><i></i><i></i><i></i></span>\n                    <span id=\"kt-typing-text\">对方正在输入...</span>\n                </div>\n                <div class=\"kt-composer-drawer\" id=\"kt-rich-drawer\">\n                    <div class=\"kt-rich-grid\">\n                        <button type=\"button\" class=\"kt-rich-tile\" onclick=\"openKtRichModal('photo')\"><span class=\"kt-rich-ico\">🖼️</span><span>照片</span></button>\n                        <button type=\"button\" class=\"kt-rich-tile\" onclick=\"openKtRichModal('voice')\"><span class=\"kt-rich-ico\">🎙️</span><span>语音</span></button>\n                        <button type=\"button\" class=\"kt-rich-tile\" onclick=\"openKtRichModal('location')\"><span class=\"kt-rich-ico\">📍</span><span>定位</span></button>\n                        <button type=\"button\" class=\"kt-rich-tile\" onclick=\"openKtRichModal('transfer')\"><span class=\"kt-rich-ico\">💸</span><span>转账</span></button>\n                        <button type=\"button\" class=\"kt-rich-tile\" onclick=\"openKtRichModal('quote')\"><span class=\"kt-rich-ico\">↩️</span><span>引用</span></button>\n                    </div>\n                    <div class=\"kt-rich-hint\">发送后会先上屏（暂不触发回复），可继续发文字/表情，最后点右下角纸飞机让对方回复</div>\n                </div>\n                <div class=\"kt-composer-drawer\" id=\"kt-sticker-drawer\">\n                    <div class=\"kt-stk-tabs\" id=\"kt-stk-tabs\"></div>\n                    <div class=\"kt-stk-grid\" id=\"kt-stk-grid\"></div>\n                </div>\n                <div class=\"kt-input-area\">\n                    <button type=\"button\" class=\"kt-tool-btn\" id=\"kt-btn-rich-drawer\" onclick=\"toggleKtComposerDrawer('rich')\" title=\"发送照片、语音、定位、转账、引用回复\">＋</button>\n                    <button type=\"button\" class=\"kt-tool-btn\" id=\"kt-btn-sticker-drawer\" onclick=\"toggleKtComposerDrawer('sticker')\" title=\"发送表情包\">☺</button>\n                    <input type=\"text\" id=\"kt-input\" class=\"kt-input\" placeholder=\"点 ↵ 连发上屏 · 点纸飞机让对方回复\">\n                    <button type=\"button\" class=\"kt-stage-btn\" id=\"kt-stage-btn\" onclick=\"stageKTMessage()\" title=\"仅发到屏幕（暂不触发对面回复，方便连发多句）\">\n                        <svg viewBox=\"0 0 24 24\"><polyline points=\"9 10 4 15 9 20\"></polyline><path d=\"M20 4v7a4 4 0 0 1-4 4H4\"></path></svg>\n                    </button>\n                    <button type=\"button\" class=\"kt-send-btn\" id=\"kt-send-btn\" onclick=\"triggerKTReply()\" title=\"确认发送并让对方回复\">\n                        <span class=\"kt-send-icon\" id=\"kt-send-icon\">\n                            <svg viewBox=\"0 0 24 24\"><path d=\"M2.01 21L23 12 2.01 3 2 10l15 2-15 2z\"/></svg>\n                        </span>\n                    </button>\n                </div>\n            </div>\n\n            <!-- 富媒体消息编辑弹窗（照片/语音/定位/转账/引用） -->\n            <div class=\"kt-move-overlay\" id=\"kt-rich-modal\" onclick=\"if(event.target===this)closeKtRichModal()\">\n                <div class=\"kt-move-box\">\n                    <div class=\"kt-move-head\">\n                        <span id=\"kt-rich-modal-title\">🖼️ 发送照片</span>\n                        <button type=\"button\" class=\"kt-move-close\" onclick=\"closeKtRichModal()\">✕</button>\n                    </div>\n                    <div class=\"kt-rich-form-body\" id=\"kt-rich-form-body\"></div>\n                    <div class=\"kt-move-foot\">\n                        <button type=\"button\" class=\"kt-move-foot-btn\" onclick=\"submitKtRichMessage(false)\">↵ 仅上屏(可连发)</button>\n                        <button type=\"button\" class=\"kt-move-foot-btn primary\" onclick=\"submitKtRichMessage(true)\">✈ 发送并触发回复</button>\n                    </div>\n                </div>\n            </div>\n\n            <!-- 移动消息到其他联系人/群聊弹窗 -->\n            <div class=\"kt-move-overlay\" id=\"kt-move-modal\" onclick=\"if(event.target===this)closeKtMoveModal()\">\n                <div class=\"kt-move-box\">\n                    <div class=\"kt-move-head\">\n                        <span id=\"kt-move-title\">↪ 移动消息到其他对话</span>\n                        <button type=\"button\" class=\"kt-move-close\" onclick=\"closeKtMoveModal()\">✕</button>\n                    </div>\n                    <div class=\"kt-move-preview\" id=\"kt-move-preview\"></div>\n                    <div class=\"kt-move-list\" id=\"kt-move-list\"></div>\n                    <div class=\"kt-move-foot\">\n                        <button type=\"button\" class=\"kt-move-foot-btn\" onclick=\"movePendingMsgsToNewContact('single')\">+ 单人</button>\n                        <button type=\"button\" class=\"kt-move-foot-btn primary\" onclick=\"movePendingMsgsToNewContact('duo')\">+ 双人私聊</button>\n                        <button type=\"button\" class=\"kt-move-foot-btn\" onclick=\"movePendingMsgsToNewContact('group')\">+ 群聊</button>\n                    </div>\n                </div>\n            </div>\n\n            <!-- 选择正文楼层同步弹窗 -->\n            <div class=\"kt-move-overlay\" id=\"kt-sync-modal\" onclick=\"if(event.target===this)closeKtSyncFloorModal()\">\n                <div class=\"kt-move-box\">\n                    <div class=\"kt-move-head\">\n                        <span id=\"kt-sync-modal-title\">📥 选择要同步的正文楼层</span>\n                        <button type=\"button\" class=\"kt-move-close\" onclick=\"closeKtSyncFloorModal()\">✕</button>\n                    </div>\n                    <div class=\"kt-sync-toolbar\">\n                        <label class=\"kt-sync-filter-lbl\">\n                            <input type=\"checkbox\" id=\"kt-sync-only-bubbles\" checked onchange=\"renderKtSyncFloorList()\">\n                            <span>仅看含气泡楼层</span>\n                        </label>\n                        <div class=\"kt-sync-mini-btns\">\n                            <button type=\"button\" class=\"kt-sync-mini-btn\" onclick=\"selectAllVisibleSyncFloors(true)\">全选</button>\n                            <button type=\"button\" class=\"kt-sync-mini-btn\" onclick=\"selectAllVisibleSyncFloors(false)\">清空</button>\n                            <button type=\"button\" class=\"kt-sync-mini-btn\" onclick=\"quickSyncLatestFloors()\">⚡ 仅最新</button>\n                        </div>\n                    </div>\n                    <div class=\"kt-move-list\" id=\"kt-sync-floor-list\">\n                        <div class=\"kt-list-empty\" style=\"padding:24px 12px;\">正在读取当前对话全部楼层...</div>\n                    </div>\n                    <label class=\"kt-sync-force-bar\">\n                        <input type=\"checkbox\" id=\"kt-sync-force-resync\" checked>\n                        <span>找回误删消息（忽略删除记录，强制重新同步所选楼层）</span>\n                    </label>\n                    <div class=\"kt-move-foot\">\n                        <button type=\"button\" class=\"kt-move-foot-btn primary\" id=\"btn-kt-sync-confirm\" onclick=\"confirmSyncSelectedFloors()\">📥 同步已选楼层 (0)</button>\n                        <button type=\"button\" class=\"kt-move-foot-btn\" style=\"flex:0 0 auto;padding:7px 14px;\" onclick=\"closeKtSyncFloorModal()\">取消</button>\n                    </div>\n                </div>\n            </div>\n        </div>\n\n        <!-- Bubble 泡泡（粉丝视角·互动式） -->\n        <div id=\"pn-page\" class=\"app-page\">\n            <div class=\"bb-home\" id=\"bb-home\">\n                <div class=\"bb-header\">\n                    <div class=\"bb-back\" onclick=\"openApp('desktop-page')\">‹</div>\n                    <div class=\"bb-logo\">🫧 bubble <span style=\"font-size:11px;font-weight:600;opacity:0.86;\">粉丝订阅</span></div>\n                    <div class=\"bb-hdr-btns\">\n                        <button type=\"button\" class=\"bb-hdr-btn\" onclick=\"promptAddBubbleArtist()\" title=\"新增一位订阅艺人的泡泡频道\">+ 订阅</button>\n                        <button type=\"button\" class=\"bb-hdr-btn\" id=\"regen-btn-pn\" onclick=\"requestRegen('pn')\" title=\"刷新本轮所有艺人泡泡广播\"><span class=\"regen-icon\">🔄</span> 刷新</button>\n                    </div>\n                </div>\n                <div class=\"bb-home-body\">\n                    <div class=\"bb-banner-tip\">\n                        🫧 <b>粉丝视角泡泡</b>：艺人端为全员群发营业广播，粉丝端呈 1v1 专属聊天感。点进艺人聊天室即可查看 TA 发来的碎碎念/自拍/语音，并可作为粉丝留言互动，等 TA 发下一波泡泡（偶发“泡泡翻牌”）～\n                    </div>\n                    <div id=\"bubble-channel-list\"></div>\n                </div>\n            </div>\n\n            <div class=\"bb-detail\" id=\"bb-detail\">\n                <div class=\"bb-detail-header\">\n                    <div class=\"kt-detail-back\" onclick=\"closeBubbleChannel()\">‹</div>\n                    <div class=\"kt-detail-title-wrap\" onclick=\"promptEditBubbleChannel()\">\n                        <div class=\"kt-group-name\" id=\"bb-detail-name\">艺人泡泡</div>\n                        <div class=\"kt-group-sub-row\">\n                            <div class=\"kt-group-sub\" id=\"bb-detail-sub\">已订阅 · 点顶栏可改名/改天数/换头像</div>\n                        </div>\n                    </div>\n                    <div class=\"kt-detail-actions\">\n                        <button type=\"button\" class=\"kt-detail-icon-btn primary\" id=\"btn-bb-drop-wave\" onclick=\"requestBubbleArtistWave()\" title=\"让 TA 发来新一波泡泡广播（深夜碎碎念/自拍/语音）\"><span class=\"regen-icon\">✨</span></button>\n                        <button type=\"button\" class=\"kt-detail-icon-btn\" onclick=\"clearCurrentBubbleMessages()\" title=\"清空当前泡泡记录\">🗑️</button>\n                    </div>\n                </div>\n                <div class=\"bb-detail-sub-banner\" id=\"bb-detail-banner\">🫧 粉丝订阅视角 · 消息右侧「1」会在 TA 再次发泡泡后消失</div>\n                <div class=\"bb-chat-area\" id=\"bb-chat-area\"></div>\n                <div class=\"bb-typing-bar\" id=\"bb-typing-bar\">\n                    <span class=\"kt-typing-dots\"><i></i><i></i><i></i></span>\n                    <span id=\"bb-typing-text\">TA 正在发来新泡泡...</span>\n                </div>\n                <div class=\"bb-input-area\">\n                    <input type=\"text\" id=\"bb-input\" class=\"bb-input\" placeholder=\"粉丝留言（↵ 暂存连发 · 🫧 发送并等新泡泡）\">\n                    <button type=\"button\" class=\"kt-stage-btn\" onclick=\"stageBubbleFanMessage()\" title=\"仅上屏显示「1」未读（方便连发 1~3 条粉丝留言）\">\n                        <svg viewBox=\"0 0 24 24\"><polyline points=\"9 10 4 15 9 20\"></polyline><path d=\"M20 4v7a4 4 0 0 1-4 4H4\"></path></svg>\n                    </button>\n                    <button type=\"button\" class=\"bb-send-btn\" id=\"bb-send-btn\" onclick=\"triggerBubbleArtistReply()\" title=\"发送留言并触发 TA 发来下一波泡泡\">🫧</button>\n                </div>\n            </div>\n        </div>\n\n        <!-- 小红书（双列瀑布流发现页） -->\n        <div id=\"ins-page\" class=\"app-page\">\n            <div class=\"xhs-top-bar\">\n                <div class=\"xhs-top-left\">\n                    <div class=\"xhs-top-back\" onclick=\"openApp('desktop-page')\" title=\"返回桌面\">‹</div>\n                </div>\n                <div class=\"xhs-top-tabs\">\n                    <button type=\"button\" class=\"xhs-tab-btn\" data-xhs-tab=\"follow\" onclick=\"setXhsTab('follow')\">关注</button>\n                    <button type=\"button\" class=\"xhs-tab-btn active\" data-xhs-tab=\"discover\" onclick=\"setXhsTab('discover')\">发现</button>\n                    <button type=\"button\" class=\"xhs-tab-btn\" data-xhs-tab=\"nearby\" onclick=\"setXhsTab('nearby')\">附近</button>\n                </div>\n                <div class=\"xhs-top-right\">\n                    <button type=\"button\" class=\"xhs-regen-mini\" id=\"regen-btn-ins\" onclick=\"requestRegen('ins')\" title=\"重生成小红书笔记\"><span class=\"regen-icon\">🔄</span></button>\n                </div>\n            </div>\n            <div class=\"xhs-feed-scroll\" id=\"xhs-feed-scroll\">\n                <div id=\"ins-feed\"></div>\n            </div>\n            <div class=\"xhs-bottom-bar\" id=\"xhs-bottom-bar\">\n                <button type=\"button\" class=\"xhs-bnav-item active\" onclick=\"xhsGoHome()\">首页</button>\n                <button type=\"button\" class=\"xhs-bnav-item\" onclick=\"setXhsTab('nearby')\">同城</button>\n                <button type=\"button\" class=\"xhs-bnav-plus\" onclick=\"requestRegen('ins')\" title=\"生成新一轮小红书笔记\">＋</button>\n                <button type=\"button\" class=\"xhs-bnav-item\" onclick=\"openApp('kt-page')\">消息</button>\n                <button type=\"button\" class=\"xhs-bnav-item\" onclick=\"setXhsTab('follow')\">我</button>\n            </div>\n            <div id=\"ins-detail\" class=\"xhs-detail\"></div>\n        </div>\n\n        <!-- 微博 Weibo（发现页 + 微博热搜 + 消息私联页 + 5栏底部导航） -->\n        <div id=\"tw-page\" class=\"app-page\">\n            <div id=\"wb-discover-wrap\" style=\"display:flex;flex-direction:column;flex:1;min-height:0;overflow:hidden;\">\n                <div class=\"wb-hero-top\">\n                    <div class=\"wb-hero-back\" onclick=\"openApp('desktop-page')\" title=\"返回桌面\">‹</div>\n                    <div class=\"wb-search-pill\">\n                        <input type=\"text\" id=\"wb-search-input\" class=\"wb-search-input\" placeholder=\"猜你想搜：今日热搜\" oninput=\"onWeiboSearchInput(this.value)\" onkeydown=\"if(event.key==='Enter'){event.preventDefault();runWeiboSearch();}\">\n                        <button type=\"button\" id=\"wb-search-clear\" class=\"wb-search-clear\" onclick=\"clearWeiboSearch()\" title=\"清除搜索\">×</button>\n                        <button type=\"button\" class=\"wb-search-btn\" onclick=\"runWeiboSearch()\">搜索</button>\n                    </div>\n                    <button type=\"button\" class=\"wb-hero-regen\" id=\"regen-btn-tw\" onclick=\"requestRegen('tw')\" title=\"重生成微博动态与热搜\"><span class=\"regen-icon\">🔄</span></button>\n                </div>\n\n                <div class=\"wb-discover-scroll\" id=\"wb-discover-scroll\">\n                    <div class=\"wb-hot-card\" id=\"wb-hot-card\">\n                        <div class=\"wb-hot-head\">\n                            <div class=\"wb-hot-title\">\n                                <span class=\"wb-hot-logo-ico\"><svg viewBox=\"0 0 24 24\"><circle cx=\"11\" cy=\"11\" r=\"6.5\"></circle><line x1=\"16\" y1=\"16\" x2=\"21\" y2=\"21\"></line></svg></span>\n                                <span>微博热搜</span>\n                            </div>\n                            <button type=\"button\" class=\"wb-hot-ask-btn\" onclick=\"toggleWeiboHotExpand()\">🔥 热搜榜 ›</button>\n                        </div>\n                        <div class=\"wb-hot-grid\" id=\"wb-hot-grid\"></div>\n                    </div>\n\n                    <div class=\"wb-channel-tabs\" id=\"wb-filter-bar\">\n                        <div class=\"wb-channel-list\">\n                            <button type=\"button\" class=\"wb-ch-btn active\" data-wb-cat=\"all\" onclick=\"setWeiboFilter('all')\">热点</button>\n                            <button type=\"button\" class=\"wb-ch-btn\" data-wb-cat=\"chaohua\" onclick=\"setWeiboFilter('chaohua')\">超话</button>\n                            <button type=\"button\" class=\"wb-ch-btn\" data-wb-cat=\"yxh\" onclick=\"setWeiboFilter('yxh')\">瓜田</button>\n                            <button type=\"button\" class=\"wb-ch-btn\" data-wb-cat=\"toilet\" onclick=\"setWeiboFilter('toilet')\">厕所</button>\n                            <button type=\"button\" class=\"wb-ch-btn\" data-wb-cat=\"hot_rt\" onclick=\"setWeiboFilter('hot_rt')\">热转</button>\n                        </div>\n                        <button type=\"button\" class=\"wb-ch-menu-btn\" onclick=\"resetWeiboDiscoverView()\" title=\"回到全部热点并置顶\">☰</button>\n                    </div>\n\n                    <div id=\"tw-feed\" class=\"wb-feed-list\"></div>\n                </div>\n            </div>\n\n            <!-- 💌 微博消息页（私信 / char 暧昧私联） -->\n            <div id=\"wb-messages-view\" class=\"wb-msg-view\">\n                <div class=\"wb-msg-header\">\n                    <div class=\"wb-msg-back\" onclick=\"openApp('desktop-page')\" title=\"返回桌面\">‹</div>\n                    <div class=\"wb-msg-title-tabs\">\n                        <span class=\"wb-msg-title-active\">消息</span>\n                    </div>\n                    <button type=\"button\" class=\"wb-msg-ping-btn\" id=\"btn-wb-dm-receive\" onclick=\"requestWeiboCharDm()\" title=\"接收来自 TA 的新一条微博暧昧私联\"><span class=\"regen-icon\">💌</span> 收私联</button>\n                </div>\n                <div class=\"wb-msg-scroll\">\n                    <div class=\"wb-msg-shortcuts\">\n                        <div class=\"wb-shortcut-item\"><span class=\"wb-sc-ico at\">@</span><span>@我的</span></div>\n                        <div class=\"wb-shortcut-item\"><span class=\"wb-sc-ico cmt\">💬</span><span>评论</span></div>\n                        <div class=\"wb-shortcut-item\"><span class=\"wb-sc-ico like\">👍</span><span>赞</span></div>\n                    </div>\n                    <div class=\"wb-dm-loading-card\" id=\"wb-dm-loading-card\">\n                        <span class=\"kt-typing-dots\"><i></i><i></i><i></i></span>\n                        <span id=\"wb-dm-loading-text\">TA 正在悄悄给你发微博私信...</span>\n                    </div>\n                    <div class=\"wb-dm-sec-head\">\n                        <span>💌 私信列表 · 偷偷私联</span>\n                        <span id=\"wb-dm-count-tip\" style=\"font-weight:600;opacity:0.75;\">点击进入回复</span>\n                    </div>\n                    <div id=\"wb-dm-list\"></div>\n                </div>\n            </div>\n\n            <!-- 微博原生风格底部 5 栏导航 + 底部指示条 -->\n            <div class=\"wb-bottom-bar\" id=\"wb-bottom-bar\">\n                <div class=\"wb-bnav-grid\">\n                    <button type=\"button\" class=\"wb-bnav-btn\" data-wb-bnav=\"home\" onclick=\"switchWeiboBottomTab('home')\">\n                        <span class=\"wb-bnav-ico\">\n                            <svg class=\"ico-outline\" viewBox=\"0 0 24 24\"><path d=\"M3.5 10.5L12 3.5l8.5 7V19.5a1.5 1.5 0 0 1-1.5 1.5H15v-5.5a3 3 0 0 0-6 0V21H5a1.5 1.5 0 0 1-1.5-1.5z\"/></svg>\n                            <svg class=\"ico-solid\" viewBox=\"0 0 24 24\"><path d=\"M3.5 10.5L12 3.5l8.5 7V19.5a1.5 1.5 0 0 1-1.5 1.5H15v-5.5a3 3 0 0 0-6 0V21H5a1.5 1.5 0 0 1-1.5-1.5z\" fill=\"currentColor\" stroke=\"currentColor\"/></svg>\n                        </span>\n                        <span>首页</span>\n                    </button>\n                    <button type=\"button\" class=\"wb-bnav-btn\" data-wb-bnav=\"video\" onclick=\"switchWeiboBottomTab('video')\">\n                        <span class=\"wb-bnav-ico\">\n                            <svg class=\"ico-outline\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"4.5\" width=\"18\" height=\"13\" rx=\"2.8\"/><polygon points=\"10.2,8.5 15.2,11 10.2,13.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"/><line x1=\"8\" y1=\"20.5\" x2=\"16\" y2=\"20.5\"/></svg>\n                            <svg class=\"ico-solid\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"4.5\" width=\"18\" height=\"13\" rx=\"2.8\" fill=\"currentColor\"/><polygon points=\"10.2,8.5 15.2,11 10.2,13.5\" fill=\"#fff\" stroke=\"none\"/><line x1=\"8\" y1=\"20.5\" x2=\"16\" y2=\"20.5\" stroke=\"currentColor\" stroke-width=\"2\"/></svg>\n                            <span class=\"wb-nav-badge\" id=\"wb-video-badge\">1</span>\n                        </span>\n                        <span>视频</span>\n                    </button>\n                    <button type=\"button\" class=\"wb-bnav-btn active\" data-wb-bnav=\"discover\" onclick=\"switchWeiboBottomTab('discover')\">\n                        <span class=\"wb-bnav-ico\">\n                            <svg class=\"ico-outline\" viewBox=\"0 0 24 24\"><circle cx=\"11\" cy=\"11\" r=\"6.8\"/><line x1=\"16.2\" y1=\"16.2\" x2=\"20.8\" y2=\"20.8\"/></svg>\n                            <svg class=\"ico-solid\" viewBox=\"0 0 24 24\"><circle cx=\"11\" cy=\"11\" r=\"6.8\" stroke-width=\"2.6\"/><line x1=\"16.2\" y1=\"16.2\" x2=\"20.8\" y2=\"20.8\" stroke-width=\"2.8\"/></svg>\n                        </span>\n                        <span>发现</span>\n                    </button>\n                    <button type=\"button\" class=\"wb-bnav-btn\" data-wb-bnav=\"messages\" onclick=\"switchWeiboBottomTab('messages')\">\n                        <span class=\"wb-bnav-ico\">\n                            <svg class=\"ico-outline\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2.2\"/><polyline points=\"3.8,6.2 12,13 20.2,6.2\"/></svg>\n                            <svg class=\"ico-solid\" viewBox=\"0 0 24 24\"><rect x=\"2.5\" y=\"4.8\" width=\"19\" height=\"14.4\" rx=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><polyline points=\"3.5,6.2 12,12.8 20.5,6.2\" stroke=\"#ffffff\" stroke-width=\"2.1\" fill=\"none\"/></svg>\n                            <span class=\"wb-nav-badge\" id=\"wb-msg-badge\">0</span>\n                        </span>\n                        <span>消息</span>\n                    </button>\n                    <button type=\"button\" class=\"wb-bnav-btn\" data-wb-bnav=\"me\" onclick=\"switchWeiboBottomTab('me')\">\n                        <span class=\"wb-bnav-ico\">\n                            <svg class=\"ico-outline\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"8\" r=\"3.8\"/><path d=\"M4.8 20a7.2 7.2 0 0 1 14.4 0\"/></svg>\n                            <svg class=\"ico-solid\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"8\" r=\"3.8\" fill=\"currentColor\" stroke=\"currentColor\"/><path d=\"M4.8 20a7.2 7.2 0 0 1 14.4 0\" fill=\"currentColor\" stroke=\"currentColor\"/></svg>\n                        </span>\n                        <span>我</span>\n                    </button>\n                </div>\n                <div class=\"wb-home-indicator\"></div>\n            </div>\n\n            <!-- 微博正文详情覆盖层 -->\n            <div id=\"tw-detail\" class=\"wb-detail\"></div>\n\n            <!-- 💌 微博私信聊天室覆盖层 -->\n            <div id=\"wb-dm-detail\" class=\"wb-dm-detail\">\n                <div class=\"wb-dm-detail-header\">\n                    <div class=\"wb-msg-back\" onclick=\"closeWeiboDmRoom()\">‹</div>\n                    <div class=\"wb-dm-detail-info\">\n                        <div class=\"wb-dm-detail-name\" id=\"wb-dm-detail-name\">私信</div>\n                        <div class=\"wb-dm-detail-sub\" id=\"wb-dm-detail-sub\">微博私信 · 偷偷私联中</div>\n                    </div>\n                    <div class=\"kt-detail-actions\">\n                        <button type=\"button\" class=\"kt-detail-icon-btn primary\" id=\"btn-wb-dm-room-ping\" onclick=\"requestWeiboCharDm()\" title=\"让 TA 再发来一波符合人设的暧昧私联\"><span class=\"regen-icon\">💌</span></button>\n                        <button type=\"button\" class=\"kt-detail-icon-btn\" onclick=\"clearWeiboDmMessages()\" title=\"清空微博私信记录\">🗑️</button>\n                    </div>\n                </div>\n                <div class=\"wb-dm-notice-bar\">🔒 微博私信 · 仅你与对方可见（符合人设的私下暧昧私联）</div>\n                <div class=\"wb-dm-chat-area\" id=\"wb-dm-chat-area\"></div>\n                <div class=\"wb-dm-typing\" id=\"wb-dm-typing\">\n                    <span class=\"kt-typing-dots\"><i></i><i></i><i></i></span>\n                    <span id=\"wb-dm-typing-text\">对方正在输入私信...</span>\n                </div>\n                <div class=\"wb-dm-input-bar\">\n                    <input type=\"text\" id=\"wb-dm-input\" class=\"wb-dm-input\" placeholder=\"发条微博私信回复 TA...\" onkeydown=\"if(event.key==='Enter'){event.preventDefault();sendWeiboDmReply();}\">\n                    <button type=\"button\" class=\"wb-dm-send-btn\" id=\"btn-wb-dm-send\" onclick=\"sendWeiboDmReply()\">发送</button>\n                </div>\n            </div>\n        </div>\n\n        <!-- 抖音 -->\n        <div id=\"tk-page\" class=\"app-page\">\n            <div class=\"tk-header\">\n                <div class=\"nav-back\" onclick=\"openApp('desktop-page')\">‹</div>\n                <div class=\"tk-logo\">抖音</div>\n                <button class=\"nav-regen\" id=\"regen-btn-tk\" onclick=\"requestRegen('tk')\"><span class=\"regen-icon\">🔄</span> 重生成</button>\n            </div>\n            <div id=\"tk-feed\" class=\"forum-list tk-feed\"></div>\n            <div id=\"tk-detail\" class=\"social-detail\"></div>\n        </div>\n\n        <!-- B站 (bilibili) -->\n        <div id=\"yt-page\" class=\"app-page\">\n            <div class=\"yt-header\">\n                <div class=\"nav-back\" onclick=\"openApp('desktop-page')\">‹</div>\n                <div class=\"yt-logo\">bilibili</div>\n                <button class=\"nav-regen\" id=\"regen-btn-yt\" onclick=\"requestRegen('yt')\"><span class=\"regen-icon\">🔄</span> 重生成</button>\n            </div>\n            <div id=\"yt-feed\" class=\"forum-list\"></div>\n            <div id=\"yt-detail\" class=\"social-detail\"></div>\n        </div>\n\n        <!-- 设置 App -->\n        <div id=\"settings-page\" class=\"app-page\">\n            <div class=\"app-header set-header\">\n                <div class=\"nav-back\" onclick=\"openApp('desktop-page')\">‹</div>\n                <div style=\"font-size:15.5px;font-weight:800;\">⚙️ 小手机设置中心</div>\n            </div>\n\n            <div class=\"set-tabs\">\n                <button class=\"set-tab-btn active\" data-tab=\"tab-api\" onclick=\"switchSettingsTab('tab-api')\">🔌 API连接</button>\n                <button class=\"set-tab-btn\" data-tab=\"tab-theme\" onclick=\"switchSettingsTab('tab-theme')\">🎨 界面美化</button>\n                <button class=\"set-tab-btn\" data-tab=\"tab-emoji\" onclick=\"switchSettingsTab('tab-emoji')\">😊 表情包</button>\n                <button class=\"set-tab-btn\" data-tab=\"tab-modules\" onclick=\"switchSettingsTab('tab-modules')\">📱 模块与记忆</button>\n                <button class=\"set-tab-btn\" data-tab=\"tab-rule\" onclick=\"switchSettingsTab('tab-rule')\">📜 规范</button>\n            </div>\n\n            <div class=\"set-body\">\n                <!-- 分类 1: API 连接 -->\n                <div id=\"tab-api\" class=\"set-tab-panel active\">\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>💾 API 方案预设（一键切换）</span>\n                            <span id=\"api-profile-count\" class=\"set-accent-badge\">0 个已存方案</span>\n                        </div>\n                        <div class=\"set-field\">\n                            <select class=\"set-select\" id=\"cfg-api-profile-select\" onchange=\"onSwitchApiProfile()\">\n                                <option value=\"\">-- 选择已保存的 API 方案 --</option>\n                            </select>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn\" onclick=\"createApiProfile()\">+ 存为新方案</button>\n                            <button class=\"set-btn primary\" onclick=\"updateCurrentApiProfile()\">更新方案</button>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn\" onclick=\"renameCurrentApiProfile()\">✏️ 重命名</button>\n                            <button class=\"set-btn danger\" onclick=\"deleteCurrentApiProfile()\">删除方案</button>\n                        </div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>🔌 接口模式与连接</span>\n                            <span id=\"api-test-badge\" class=\"set-accent-badge\">未测试</span>\n                        </div>\n                        <label class=\"set-switch-row\">\n                            <span>主 API 回复后自动生成小手机</span>\n                            <input type=\"checkbox\" id=\"cfg-auto-gen\" onchange=\"toggleAutoGenerate(this.checked)\">\n                        </label>\n                        <label class=\"set-switch-row\">\n                            <span>启用流式传输（stream: true，防 Cloudflare 524 超时）</span>\n                            <input type=\"checkbox\" id=\"cfg-enable-stream\" checked>\n                        </label>\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">接口来源模式</span>\n                            <select class=\"set-select\" id=\"cfg-api-mode\" onchange=\"onChangeApiMode()\">\n                                <option value=\"custom\">独立副 API（自己填地址和密钥）</option>\n                                <option value=\"st_follow\">跟随酒馆主连接（复用地址密钥，自选副模型）</option>\n                            </select>\n                        </div>\n\n                        <div id=\"api-custom-fields\" style=\"display:flex;flex-direction:column;gap:10px;\">\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">API Base URL</span>\n                                <input type=\"text\" class=\"set-input\" id=\"cfg-base-url\" placeholder=\"https://api.openai.com/v1\">\n                            </div>\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">API Key（可选，仅保存在本地）</span>\n                                <div class=\"set-row\">\n                                    <input type=\"password\" class=\"set-input\" id=\"cfg-api-key\" placeholder=\"sk-...（无需密钥可留空）\">\n                                    <button class=\"set-btn\" style=\"flex:0 0 auto;\" onclick=\"toggleKeyVis()\">👁</button>\n                                </div>\n                            </div>\n                            <label class=\"set-switch-row\">\n                                <span>通过酒馆后端转发（解决局域网/反代 Failed to fetch）</span>\n                                <input type=\"checkbox\" id=\"cfg-use-st-proxy\" checked>\n                            </label>\n                        </div>\n\n                        <div id=\"api-st-follow-note\" class=\"set-note\" style=\"display:none;\">\n                            🌸 <b>跟随酒馆模式</b>：自动复用你当前酒馆 Chat Completion 配置的接口地址与 API Key，无需重复填写；只需在下方拉取或输入你想用来生成小手机的模型名。\n                        </div>\n\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">副模型名称（可拉取或手动输入）</span>\n                            <div class=\"set-row\">\n                                <input type=\"text\" class=\"set-input\" id=\"cfg-model\" placeholder=\"gpt-4o-mini / gemini-2.5-flash\">\n                                <button class=\"set-btn\" style=\"flex:0 0 auto;\" id=\"btn-fetch-models\" onclick=\"fetchModels()\">拉取模型</button>\n                            </div>\n                            <select class=\"set-select\" id=\"cfg-model-select\" style=\"margin-top:5px;\" onchange=\"onSelectModel()\">\n                                <option value=\"\">-- 点击上方“拉取模型”获取列表 --</option>\n                            </select>\n                        </div>\n\n                        <div class=\"set-row\">\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">Temperature</span>\n                                <input type=\"number\" step=\"0.05\" min=\"0\" max=\"2\" class=\"set-input\" id=\"cfg-temp\" value=\"0.85\">\n                            </div>\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">最大输出(≤65536)</span>\n                                <input type=\"number\" step=\"512\" min=\"1024\" max=\"65536\" class=\"set-input\" id=\"cfg-max-tokens\" value=\"16384\">\n                            </div>\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">读取近期楼数</span>\n                                <input type=\"number\" min=\"1\" max=\"8\" class=\"set-input\" id=\"cfg-recent-floors\" value=\"2\">\n                            </div>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn\" onclick=\"testApi()\">测试连接</button>\n                            <button class=\"set-btn primary\" onclick=\"saveSettingsFromUI()\">保存设置</button>\n                        </div>\n                        <div class=\"set-note\" id=\"api-status-msg\">配置完成后，主 API 只需专心写小说正文，小手机由指定模型独立生成。</div>\n                    </div>\n                </div>\n\n                <!-- 分类 2: 界面美化（美化方案 + 夜间模式 + 机身顶栏/边框 + 壁纸 + 字体） -->\n                <div id=\"tab-theme\" class=\"set-tab-panel\">\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>💾 我的美化方案（一键切换）</span>\n                            <span id=\"theme-profile-count\" class=\"set-accent-badge\">0 个已存方案</span>\n                        </div>\n                        <div class=\"set-note\">可将当前<b>顶栏配色/透明度、横线、边框色、日历点缀色、桌面壁纸、网页字体与昼夜模式</b>打包存为自己的专属方案，随时一键切换（不动任何 App 原生样式）。</div>\n                        <div class=\"set-field\">\n                            <select class=\"set-select\" id=\"cfg-theme-profile-select\" onchange=\"onSwitchThemeProfile()\">\n                                <option value=\"\">-- 当前临时美化 / 选择已存方案 --</option>\n                            </select>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn\" onclick=\"createThemeProfile()\">+ 存为新方案</button>\n                            <button class=\"set-btn primary\" onclick=\"updateCurrentThemeProfile()\">更新方案</button>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn\" onclick=\"renameCurrentThemeProfile()\">✏️ 重命名</button>\n                            <button class=\"set-btn danger\" onclick=\"deleteCurrentThemeProfile()\">删除方案</button>\n                        </div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>🌙 显示主题模式</span>\n                            <span id=\"theme-mode-badge\" class=\"set-accent-badge\">🌸 日间樱花模式</span>\n                        </div>\n                        <label class=\"set-switch-row\">\n                            <span>开启夜间护眼模式（深色界面）</span>\n                            <input type=\"checkbox\" id=\"cfg-dark-mode\" onchange=\"toggleDarkMode(this.checked)\">\n                        </label>\n                        <div class=\"set-note\">采用低眩光暮夜深灰蓝配色，并自动为桌面壁纸叠加柔和夜色滤镜，夜晚使用更护眼；也可直接在桌面快捷栏点 🌙/☀️ 一键切换。</div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>📱 机身顶栏、横线与边框配色</span>\n                            <span id=\"shell-theme-badge\" class=\"set-accent-badge\">🌸 默认樱花极光</span>\n                        </div>\n                        <div class=\"set-note\">仅自定义<b>顶部状态栏背景/透明度</b>、<b>顶栏与壁纸间的横线</b>以及<b>手机外边框</b>，所有 App 样式及昼夜模式保持原样不变。</div>\n                        <div class=\"shell-preset-grid\" id=\"shell-preset-grid\"></div>\n                        <div class=\"set-row\">\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">顶栏填充方式</span>\n                                <select class=\"set-select\" id=\"cfg-shell-fill-type\" onchange=\"onShellColorInputChange()\">\n                                    <option value=\"gradient\">双色渐变</option>\n                                    <option value=\"solid\">纯色</option>\n                                </select>\n                            </div>\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">顶栏文字图标色</span>\n                                <select class=\"set-select\" id=\"cfg-shell-fg-mode\" onchange=\"onShellColorInputChange()\">\n                                    <option value=\"auto\">自动适配深浅</option>\n                                    <option value=\"light\">纯白文字</option>\n                                    <option value=\"dark\">深色文字</option>\n                                </select>\n                            </div>\n                        </div>\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">顶栏背景透明度（0% 完全透明全露壁纸 · 100% 不透明）</span>\n                            <div class=\"shell-range-row\">\n                                <input type=\"range\" class=\"shell-range-input\" id=\"cfg-shell-opacity\" min=\"0\" max=\"100\" step=\"5\" value=\"92\" oninput=\"onShellColorInputChange()\">\n                                <span class=\"shell-range-val\" id=\"val-shell-opacity\">92%</span>\n                            </div>\n                        </div>\n                        <div class=\"shell-color-row\">\n                            <div class=\"shell-color-box\">\n                                <span class=\"set-label\" id=\"lbl-shell-c1\">顶栏渐变起色</span>\n                                <input type=\"color\" class=\"shell-color-input\" id=\"cfg-shell-c1\" value=\"#ffb7c5\" oninput=\"onShellColorInputChange()\">\n                            </div>\n                            <div class=\"shell-color-box\" id=\"wrap-shell-c2\">\n                                <span class=\"set-label\">顶栏渐变副色</span>\n                                <input type=\"color\" class=\"shell-color-input\" id=\"cfg-shell-c2\" value=\"#a2c2ff\" oninput=\"onShellColorInputChange()\">\n                            </div>\n                            <div class=\"shell-color-box\">\n                                <span class=\"set-label\">手机边框色</span>\n                                <input type=\"color\" class=\"shell-color-input\" id=\"cfg-shell-border\" value=\"#f2e1e4\" oninput=\"onShellColorInputChange()\">\n                            </div>\n                        </div>\n                        <div class=\"set-row\">\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">顶栏与壁纸中间横线</span>\n                                <select class=\"set-select\" id=\"cfg-shell-divider-mode\" onchange=\"onShellColorInputChange()\">\n                                    <option value=\"default\">默认半透细线</option>\n                                    <option value=\"transparent\">完全透明（无横线）</option>\n                                    <option value=\"custom\">自定义横线颜色</option>\n                                </select>\n                            </div>\n                            <div class=\"set-field\" id=\"wrap-shell-divider-color\" style=\"flex:0 0 96px;\">\n                                <span class=\"set-label\">横线颜色</span>\n                                <input type=\"color\" class=\"shell-color-input\" id=\"cfg-shell-divider-color\" value=\"#ffffff\" oninput=\"onShellColorInputChange()\">\n                            </div>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn primary\" onclick=\"saveShellTheme()\">保存机身配色</button>\n                            <button class=\"set-btn\" onclick=\"resetShellTheme()\">恢复默认樱花极光</button>\n                        </div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>📅 桌面「日程与备忘」点缀色</span>\n                            <span id=\"cal-accent-badge\" class=\"set-accent-badge\">默认红</span>\n                        </div>\n                        <div class=\"set-note\">自定义桌面日历卡片中的<b>「日程与备忘」标题与图标</b>、<b>三条日程左侧竖线</b>以及<b>右上角「刷新」按钮</b>颜色（可随「我的美化方案」一起保存切换）。</div>\n                        <div class=\"cal-swatch-grid\" id=\"cal-swatch-grid\"></div>\n                        <div class=\"set-row\">\n                            <div class=\"set-field\" style=\"flex:0 0 108px;\">\n                                <span class=\"set-label\">自由取色</span>\n                                <input type=\"color\" class=\"shell-color-input\" id=\"cfg-cal-accent-color\" value=\"#ff3b30\" oninput=\"onCalAccentInput(false)\" onchange=\"onCalAccentInput(true)\">\n                            </div>\n                            <div class=\"set-field\" style=\"justify-content:flex-end;\">\n                                <span class=\"set-label\">&nbsp;</span>\n                                <button class=\"set-btn\" onclick=\"resetCalAccentColor()\">恢复默认红</button>\n                            </div>\n                        </div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>🖼️ 桌面壁纸设置</span>\n                            <span id=\"wp-active-badge\" class=\"set-accent-badge\">默认樱花壁纸</span>\n                        </div>\n                        <div class=\"wp-preview-box\" id=\"wp-preview-box\">\n                            <span class=\"wp-preview-tag\">当前桌面壁纸预览</span>\n                        </div>\n                        <div class=\"set-row\">\n                            <input type=\"file\" id=\"cfg-wp-file\" accept=\"image/*\" style=\"display:none;\" onchange=\"handleWallpaperFileUpload(this)\">\n                            <button class=\"set-btn pink\" onclick=\"document.getElementById('cfg-wp-file').click()\">📷 上传手机相册图片</button>\n                            <button class=\"set-btn\" onclick=\"resetWallpaper()\">恢复默认壁纸</button>\n                        </div>\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">或输入图床图片链接（URL）</span>\n                            <div class=\"set-row\">\n                                <input type=\"text\" class=\"set-input\" id=\"cfg-wp-url\" placeholder=\"https://.../wallpaper.jpg\">\n                                <button class=\"set-btn primary\" style=\"flex:0 0 auto;\" onclick=\"applyWallpaperUrl()\">应用链接</button>\n                            </div>\n                        </div>\n                        <div class=\"set-note\" id=\"wp-status-msg\">本地上传图片会自动高清压缩保存在浏览器本地数据库，不占主 API 上下文。</div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>🔤 手机自定义网页字体</span>\n                            <span id=\"font-active-badge\" class=\"set-accent-badge\">默认字体</span>\n                        </div>\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">字体 CSS 网址（或直接粘贴整段 @import 代码）</span>\n                            <input type=\"text\" class=\"set-input\" id=\"cfg-font-url\" placeholder=\"https://fontsapi.zeoseven.com/285/main/result.css\">\n                        </div>\n                        <div class=\"set-row\">\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">字体名称（可留空自动识别）</span>\n                                <input type=\"text\" class=\"set-input\" id=\"cfg-font-family\" placeholder=\"例如：Noto Serif CJK\">\n                            </div>\n                            <div class=\"set-field\" style=\"flex:0 0 110px;\">\n                                <span class=\"set-label\">字重</span>\n                                <select class=\"set-select\" id=\"cfg-font-weight\">\n                                    <option value=\"normal\">常规 (normal)</option>\n                                    <option value=\"300\">细体 (300)</option>\n                                    <option value=\"500\">中等 (500)</option>\n                                    <option value=\"600\">偏粗 (600)</option>\n                                    <option value=\"bold\">粗体 (bold)</option>\n                                </select>\n                            </div>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn primary\" onclick=\"applyAndSaveFont()\">应用并保存字体</button>\n                            <button class=\"set-btn\" onclick=\"resetPhoneFont()\">恢复默认字体</button>\n                        </div>\n                        <div class=\"set-note\" id=\"font-status-msg\">支持 ZeoSeven / Google Fonts 等网页字体链接；直接粘贴网址点击应用即可生效。</div>\n                    </div>\n                </div>\n\n                <!-- 分类 3: 表情包库（默认收起分组，支持点开查看 & 批量选中移动分组） -->\n                <div id=\"tab-emoji\" class=\"set-tab-panel\">\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>📁 表情包分组与启用控制</span>\n                            <span id=\"sticker-active-total-badge\" class=\"set-accent-badge\">本轮生效 40 个</span>\n                        </div>\n                        <div class=\"set-note\">\n                            💡 点击下方任意分组胶囊即可<b>展开查看该组表情</b>（再点一次可收起）；只有「已启用分组」且「左上角打勾 ✓」的表情包才会发给 AI。\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn\" style=\"padding:5px 8px;font-size:11px;\" onclick=\"quickSelectStickerScope('all')\">全部启用</button>\n                            <button class=\"set-btn\" style=\"padding:5px 8px;font-size:11px;\" onclick=\"quickSelectStickerScope('custom_only')\">仅用自添</button>\n                            <button class=\"set-btn\" style=\"padding:5px 8px;font-size:11px;\" onclick=\"quickSelectStickerScope('builtin_only')\">仅用内置</button>\n                        </div>\n\n                        <div class=\"stk-group-bar\" id=\"stk-group-bar\"></div>\n\n                        <div id=\"stk-expanded-area\" style=\"display:none;flex-direction:column;gap:8px;\">\n                            <div class=\"stk-group-ctrl-box\" id=\"stk-group-ctrl-box\">\n                                <label class=\"set-switch-row\">\n                                    <span id=\"stk-cur-group-label\">本轮生成启用此分组</span>\n                                    <input type=\"checkbox\" id=\"cfg-cur-group-enabled\" checked onchange=\"toggleCurrentGroupEnabled(this.checked)\">\n                                </label>\n                                <div class=\"set-row\">\n                                    <button class=\"set-btn\" style=\"padding:5px 8px;font-size:11px;\" onclick=\"renameCurrentStickerGroup()\">✏️ 重命名</button>\n                                    <button class=\"set-btn pink\" id=\"btn-toggle-batch-move\" style=\"padding:5px 8px;font-size:11px;\" onclick=\"toggleStickerBatchMode()\">☑️ 多选移动分组</button>\n                                    <button class=\"set-btn danger\" id=\"btn-del-stk-group\" style=\"padding:5px 8px;font-size:11px;\" onclick=\"deleteCurrentStickerGroup()\">🗑️ 删组</button>\n                                </div>\n                            </div>\n\n                            <div class=\"stk-batch-bar\" id=\"stk-batch-bar\" style=\"display:none;\">\n                                <div class=\"set-row\" style=\"justify-content:space-between;\">\n                                    <span id=\"stk-batch-count-label\" style=\"font-size:11.5px;font-weight:700;\">已选中 0 个表情（点击下方卡片选中）</span>\n                                    <button class=\"set-btn\" style=\"flex:0 0 auto;padding:3px 8px;font-size:10.5px;\" onclick=\"selectAllInCurrentGroup()\">全选本组</button>\n                                </div>\n                                <div class=\"set-row\">\n                                    <select class=\"set-select\" id=\"cfg-batch-move-target\" style=\"padding:6px 8px;font-size:11.5px;\"></select>\n                                    <button class=\"set-btn primary\" style=\"flex:0 0 auto;padding:6px 10px;font-size:11.5px;\" onclick=\"executeBatchMoveStickers()\">确认移动</button>\n                                    <button class=\"set-btn\" style=\"flex:0 0 auto;padding:6px 8px;font-size:11.5px;\" onclick=\"toggleStickerBatchMode(false)\">完成</button>\n                                </div>\n                            </div>\n\n                            <div class=\"set-card-title\" style=\"margin-top:2px;\">\n                                <span id=\"custom-stk-grid-title\">分组内的表情包</span>\n                                <div style=\"display:flex;gap:5px;\">\n                                    <button class=\"set-btn danger\" style=\"padding:3px 8px;font-size:10.5px;\" onclick=\"clearCustomStickers()\">清空本组</button>\n                                    <button class=\"set-btn\" style=\"padding:3px 8px;font-size:10.5px;\" onclick=\"collapseStickerGroup()\">收起 ▲</button>\n                                </div>\n                            </div>\n                            <div class=\"sticker-grid\" id=\"custom-sticker-grid\"></div>\n                        </div>\n\n                        <div class=\"stk-collapsed-hint\" id=\"stk-collapsed-hint\">\n                            📂 表情包列表默认已收起，点击上方任意<b>分组名称</b>即可展开查看、勾选或移动分组\n                        </div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>➕ 添加新表情包到分组</span>\n                            <span id=\"sticker-count-badge\" class=\"set-accent-badge\">已自添 0 个</span>\n                        </div>\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">添加到目标分组</span>\n                            <div class=\"set-row\">\n                                <select class=\"set-select\" id=\"cfg-stk-target-group\"></select>\n                                <button class=\"set-btn\" style=\"flex:0 0 auto;\" onclick=\"createStickerGroup()\">+ 新建分组</button>\n                            </div>\n                        </div>\n                        <div class=\"set-row\">\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">表情描述（AI靠它选图）</span>\n                                <input type=\"text\" class=\"set-input\" id=\"cfg-stk-name\" placeholder=\"例如：小猫比心\">\n                            </div>\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">图片ID 或 完整图片网址</span>\n                                <input type=\"text\" class=\"set-input\" id=\"cfg-stk-src\" placeholder=\"https://... 或 rpWLvR1r/xxx.jpg\">\n                            </div>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn primary\" onclick=\"addCustomStickerByUrl()\">+ 添加网址/ID</button>\n                            <input type=\"file\" id=\"cfg-stk-file\" accept=\"image/*\" style=\"display:none;\" onchange=\"handleStickerFileUpload(this)\">\n                            <button class=\"set-btn pink\" onclick=\"document.getElementById('cfg-stk-file').click()\">📷 上传本地表情图</button>\n                        </div>\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">批量粘贴导入到上方所选分组（每行一条：描述:图片ID或网址）</span>\n                            <textarea class=\"set-textarea\" style=\"min-height:72px;\" id=\"cfg-stk-batch\" placeholder=\"开心转圈:https://example.com/1.gif&#10;委屈巴巴:rpWLvR1r/2.jpg\"></textarea>\n                            <button class=\"set-btn\" style=\"margin-top:4px;\" onclick=\"batchImportStickers()\">批量导入到所选分组</button>\n                        </div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>📦 内置表情包分组（共 40 个）</span>\n                            <div style=\"display:flex;align-items:center;gap:6px;\">\n                                <span id=\"builtin-active-badge\" class=\"set-accent-badge\">已选 40/40</span>\n                                <button class=\"set-btn\" id=\"btn-toggle-builtin-collapse\" style=\"padding:3px 8px;font-size:10.5px;\" onclick=\"toggleBuiltinGridCollapse()\">展开预览 ▾</button>\n                            </div>\n                        </div>\n                        <label class=\"set-switch-row\">\n                            <span>本轮生成启用内置表情包分组</span>\n                            <input type=\"checkbox\" id=\"cfg-enable-builtin-stickers\" checked onchange=\"toggleBuiltinStickers(this.checked)\">\n                        </label>\n                        <div class=\"sticker-grid\" id=\"builtin-sticker-grid\" style=\"display:none;\"></div>\n                    </div>\n                </div>\n\n                <!-- 分类 4: 每轮模块与记忆状态 -->\n                <div id=\"tab-modules\" class=\"set-tab-panel\">\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>📱 每轮生成模块选择</span>\n                            <div style=\"display:flex;gap:5px;\">\n                                <button class=\"set-btn\" style=\"padding:3px 7px;font-size:10.5px;\" onclick=\"setPresetModules('all')\">全选</button>\n                                <button class=\"set-btn\" style=\"padding:3px 7px;font-size:10.5px;\" onclick=\"setPresetModules('five')\">五项基础</button>\n                            </div>\n                        </div>\n                        <div class=\"set-mod-grid\" id=\"set-mod-grid\"></div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>🔗 是否延续上轮记录与防重</span>\n                            <span id=\"cont-mode-badge\" class=\"set-accent-badge\">已开启</span>\n                        </div>\n                        <label class=\"set-switch-row\">\n                            <span><b>延续上一轮记录内容</b>（关闭则生成本轮不显示上一轮记录）</span>\n                            <input type=\"checkbox\" id=\"cfg-carry-over-records\" checked onchange=\"toggleCarryOverPrevRecords(this.checked)\">\n                        </label>\n                        <div class=\"set-note\" id=\"carry-over-desc-note\" style=\"margin:0;\">\n                            ✅ <b>已开启延续</b>：生成新一轮时保留上一轮记录（微信/Bubble 累积对话、公开平台新内容置顶并保留上轮动态、未勾选模块不清空）；切回历史轮次仍可查看各轮存档。\n                        </div>\n                        <div id=\"cfg-cont-master-wrap\" style=\"display:flex;flex-direction:column;gap:8px;border-top:1px dashed rgba(128,128,128,0.22);padding-top:8px;\">\n                        <label class=\"set-switch-row\">\n                            <span>生成时发送上一轮手机参考（关闭则完全不发）</span>\n                            <input type=\"checkbox\" id=\"cfg-cont-enabled\" checked onchange=\"saveContinuitySettings()\">\n                        </label>\n                        <div id=\"cfg-cont-sub-options\" style=\"display:flex;flex-direction:column;gap:8px;\">\n                            <label class=\"set-switch-row\">\n                                <span>发送已发内容防重清单（重点防 B站/豆瓣/微博/微信重复）</span>\n                                <input type=\"checkbox\" id=\"cfg-cont-antirepeat\" checked onchange=\"saveContinuitySettings()\">\n                            </label>\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">微信群聊默认继承方式</span>\n                                <select class=\"set-select\" id=\"cfg-cont-kkt-mode\" onchange=\"saveContinuitySettings()\">\n                                    <option value=\"auto\">智能延续（AI自选1~2个旧群推进，其余换新）</option>\n                                    <option value=\"selected_only\">仅延续我手动勾选的群聊（未勾则全部换新）</option>\n                                    <option value=\"none\">每次全部换新群聊（不强制继承旧群）</option>\n                                </select>\n                            </div>\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">⭐ 常驻追踪的小红书 / 微博大粉、站姐或营销号（选填，逗号或换行分隔）</span>\n                                <textarea class=\"set-input\" id=\"cfg-cont-tracked\" rows=\"2\" style=\"resize:vertical;line-height:1.45;\" placeholder=\"例如：peach_archive, 站姐小桃&#10;填在这里的小红书 / 微博账号每轮会自动带入上轮动态保持连续性（自动生成也生效）\" onchange=\"saveContinuitySettings()\"></textarea>\n                            </div>\n                        </div>\n                        </div>\n                        <div class=\"set-note\">💡 手动点击「生成本轮 / 重roll / 单App重生成」时，弹窗内也可以临时开关「延续上一轮记录内容」，或在桌面控制台直接一键切换。</div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>🔄 正文气泡同步与删楼保护</span>\n                            <span id=\"story-sync-mode-badge\" class=\"set-accent-badge\">自动同步·删楼清理</span>\n                        </div>\n                        <label class=\"set-switch-row\">\n                            <span>正文生成后自动同步气泡到微信</span>\n                            <input type=\"checkbox\" id=\"cfg-auto-sync-story\" checked onchange=\"saveStorySyncSettings()\">\n                        </label>\n                        <label class=\"set-switch-row\">\n                            <span>正文删楼 / 换页(Swipe) 时自动撤回废楼层气泡</span>\n                            <input type=\"checkbox\" id=\"cfg-auto-prune-story\" checked onchange=\"saveStorySyncSettings()\">\n                        </label>\n                        <button type=\"button\" class=\"set-btn\" onclick=\"requestManualPruneDeletedStoryBubbles()\">🧹 立即核对并清理已删楼层残留气泡</button>\n                        <div class=\"set-note\" id=\"story-sync-status-note\">\n                            💡 适配正文聊天气泡规范（自动跳过应用推送通知，仅保留聊天消息与加好友/拉黑等系统提示）。删楼或换页时自动撤回废楼层气泡；手动挪动过的消息永久锁定归属；小手机手发与副 API 续写 100% 受保护。\n                        </div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\"><span>🧠 记忆与人设注入状态</span></div>\n                        <label class=\"set-switch-row\">\n                            <span>每轮注入用户人设（Persona）</span>\n                            <input type=\"checkbox\" id=\"cfg-inject-persona\" checked onchange=\"toggleInjectPersona(this.checked)\">\n                        </label>\n                        <label class=\"set-switch-row\" id=\"cfg-custom-persona-row\">\n                            <span>使用小手机本地编辑版人设（不影响酒馆本体）</span>\n                            <input type=\"checkbox\" id=\"cfg-use-custom-persona\" onchange=\"toggleUseCustomPersona(this.checked)\">\n                        </label>\n                        <div class=\"persona-editor-box\" id=\"persona-editor-box\">\n                            <div class=\"set-row\">\n                                <button type=\"button\" class=\"set-btn\" onclick=\"importSTPersonaToLocal()\">📥 导入当前酒馆人设</button>\n                                <button type=\"button\" class=\"set-btn primary\" onclick=\"saveLocalPersonaText()\">💾 保存本地人设</button>\n                                <button type=\"button\" class=\"set-btn danger\" style=\"flex:0 0 auto;\" onclick=\"clearLocalPersonaText()\">清空</button>\n                            </div>\n                            <textarea class=\"prompt-slot-textarea\" id=\"cfg-custom-persona-text\" rows=\"5\" placeholder=\"点击「📥 导入当前酒馆人设」后，可在这里自由删减或修改内容，仅作用于小手机生成，绝不修改酒馆本体人设。\" onchange=\"saveLocalPersonaText(true)\"></textarea>\n                            <div class=\"set-note\" id=\"custom-persona-status\" style=\"margin:0;\">开启后将优先发送此处编辑的人设文本。</div>\n                        </div>\n                        <div style=\"border-top:1px dashed rgba(128,128,128,0.22);margin:6px 0;padding-top:6px;display:flex;flex-direction:column;gap:6px;\">\n                            <label class=\"set-switch-row\">\n                                <span>每轮注入角色卡人设（{{char}}，防 OOC）</span>\n                                <input type=\"checkbox\" id=\"cfg-inject-char-persona\" checked onchange=\"toggleInjectCharPersona(this.checked)\">\n                            </label>\n                            <label class=\"set-switch-row\" id=\"cfg-char-mes-example-row\">\n                                <span>同时读取角色卡对话示例（把握口癖语气）</span>\n                                <input type=\"checkbox\" id=\"cfg-inject-char-mes-example\" checked onchange=\"toggleInjectCharMesExample(this.checked)\">\n                            </label>\n                            <label class=\"set-switch-row\" id=\"cfg-custom-char-persona-row\">\n                                <span>使用小手机本地编辑版角色设定（不影响原卡）</span>\n                                <input type=\"checkbox\" id=\"cfg-use-custom-char-persona\" onchange=\"toggleUseCustomCharPersona(this.checked)\">\n                            </label>\n                            <div class=\"persona-editor-box\" id=\"char-persona-editor-box\">\n                                <div class=\"set-row\">\n                                    <button type=\"button\" class=\"set-btn\" onclick=\"importSTCharPersonaToLocal()\">📥 导入当前角色卡</button>\n                                    <button type=\"button\" class=\"set-btn primary\" onclick=\"saveLocalCharPersonaText()\">💾 保存本地角色设定</button>\n                                    <button type=\"button\" class=\"set-btn danger\" style=\"flex:0 0 auto;\" onclick=\"clearLocalCharPersonaText()\">清空</button>\n                                </div>\n                                <textarea class=\"prompt-slot-textarea\" id=\"cfg-custom-char-persona-text\" rows=\"5\" placeholder=\"点击「📥 导入当前角色卡」后，可在这里精简或补充角色人设，仅作用于小手机，绝不修改原角色卡。\" onchange=\"saveLocalCharPersonaText(true)\"></textarea>\n                                <div class=\"set-note\" id=\"custom-char-persona-status\" style=\"margin:0;\">开启后将优先发送此处编辑的角色设定文本。</div>\n                            </div>\n                        </div>\n                        <div style=\"border-top:1px dashed rgba(128,128,128,0.22);margin:6px 0;padding-top:6px;display:flex;flex-direction:column;gap:6px;\">\n                            <label class=\"set-switch-row\">\n                                <span>自动读取当前角色全部世界书与 NPC 人设（不读其他角色卡）</span>\n                                <input type=\"checkbox\" id=\"cfg-inject-npc-persona\" checked onchange=\"toggleInjectNpcPersona(this.checked)\">\n                            </label>\n                            <label class=\"set-switch-row\" id=\"cfg-custom-npc-persona-row\">\n                                <span>追加手动补充 NPC 人设（选填，不覆盖自动读取）</span>\n                                <input type=\"checkbox\" id=\"cfg-use-custom-npc-persona\" onchange=\"toggleUseCustomNpcPersona(this.checked)\">\n                            </label>\n                            <div class=\"persona-editor-box\" id=\"npc-persona-editor-box\">\n                                <div class=\"set-row\">\n                                    <button type=\"button\" class=\"set-btn primary\" onclick=\"saveLocalNpcPersonaText()\">💾 保存补充设定</button>\n                                    <button type=\"button\" class=\"set-btn danger\" style=\"flex:0 0 auto;\" onclick=\"clearLocalNpcPersonaText()\">清空</button>\n                                </div>\n                                <textarea class=\"prompt-slot-textarea\" id=\"cfg-custom-npc-persona-text\" rows=\"4\" placeholder=\"可手动补充未写进世界书/角色卡的群聊 NPC，如：&#10;某经纪人：毒舌抠门但护短，说话总带叹气&#10;某队友：话少慢热，很少发表情包\" onchange=\"saveLocalNpcPersonaText(true)\"></textarea>\n                                <div class=\"set-note\" id=\"custom-npc-persona-status\" style=\"margin:0;\">开启后将与世界书、其他同名角色卡和柏宝书一起自动匹配注入。</div>\n                            </div>\n                        </div>\n                                                <div style=\"border-top:1px dashed rgba(128,128,128,0.22);margin:6px 0;padding-top:6px;display:flex;flex-direction:column;gap:6px;\">\n                            <label class=\"set-switch-row\">\n                                <span>严格聚焦 {{char}} / 世界书 / 正文已有角色（禁止编造无关虚构艺人）</span>\n                                <input type=\"checkbox\" id=\"cfg-only-char-related\" checked onchange=\"toggleOnlyCharRelated(this.checked)\">\n                            </label>\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">当前角色世界书绿灯读取策略（仅读当前角色绑定/额外/内嵌/聊天世界书，不读其他角色卡）</span>\n                                <select class=\"set-select\" id=\"cfg-wi-green-mode\" onchange=\"changeWorldInfoGreenMode(this.value)\">\n                                    <option value=\"all_books\">🟢 蓝灯 + 绿灯全部一起读（推荐 · 完整读取当前角色所有世界书）</option>\n                                    <option value=\"matched_only\">🔎 仅蓝灯常驻 + 关键词/递归命中的绿灯（省 Token）</option>\n                                </select>\n                            </div>\n                            <label class=\"set-switch-row\">\n                                <span>不读取世界书中已关闭条目（自动跳过禁用/熄灯条目）</span>\n                                <input type=\"checkbox\" id=\"cfg-skip-disabled-wi\" checked onchange=\"toggleSkipDisabledWorldInfo(this.checked)\">\n                            </label>\n                            <label class=\"set-switch-row\">\n                                <span>额外附带酒馆全局世界书（默认关闭 · 保持只读当前角色世界书）</span>\n                                <input type=\"checkbox\" id=\"cfg-include-global-wi\" onchange=\"toggleIncludeGlobalWorldbooks(this.checked)\">\n                            </label>\n                            <button type=\"button\" class=\"set-btn primary\" onclick=\"requestInspectContextDebug()\">🔍 预览本轮实际读取到的人设与世界书</button>\n                            <div class=\"set-note\" id=\"context-debug-box\" style=\"display:none;margin:0;white-space:pre-wrap;font-size:11px;line-height:1.5;max-height:240px;overflow-y:auto;\"></div>\n                        </div>\n                        <div class=\"set-note\" id=\"memory-status-box\">正在同步当前聊天状态...</div>\n                        <div class=\"set-row\">\n                            <button type=\"button\" class=\"set-btn\" onclick=\"requestRecoverKtFromRounds()\" title=\"从历史轮次存档中扫描并补回缺失的自动生成微信消息\">♻️ 从历史轮次补回微信</button>\n                        </div>\n                        <div class=\"set-row\">\n                            <button type=\"button\" class=\"set-btn primary\" onclick=\"requestExportChatBackup()\">📦 导出当前存档(JSON)</button>\n                            <button type=\"button\" class=\"set-btn\" onclick=\"document.getElementById('cfg-import-backup-file').click()\">📂 导入恢复存档</button>\n                            <input type=\"file\" id=\"cfg-import-backup-file\" accept=\".json,application/json\" style=\"display:none;\" onchange=\"handleImportChatBackupFile(this)\">\n                        </div>\n                        <div class=\"set-note\" id=\"backup-status-note\" style=\"display:none;margin:0;\"></div>\n                        <button class=\"set-btn danger\" onclick=\"clearCurrentChatData()\">清空当前聊天的小手机数据</button>\n                    </div>\n\n                    <div class=\"set-card set-danger-card\">\n                        <div class=\"set-card-title\">\n                            <span>⚠️ 恢复出厂设置（清空所有数据）</span>\n                            <span class=\"set-danger-badge\">谨慎使用</span>\n                        </div>\n                        <div class=\"set-note\" style=\"color:inherit;\">\n                            卸载/重装插件不会清理浏览器本地缓存。若设置异常或想彻底重来，可使用此功能<b>永久清空小手机全部本地数据</b>（不可撤销）：\n                        </div>\n                        <ul class=\"factory-warn-list\">\n                            <li>清空所有 <b>API 地址、密钥、模型参数与接口预设</b>；</li>\n                            <li>清空所有 <b>自定义规范预设、连续性设置与悬浮球位置</b>；</li>\n                            <li>清空所有 <b>自定义壁纸、美化方案、网页字体与自添表情包（含分组）</b>；</li>\n                            <li>清空 <b>全部角色卡与所有聊天</b> 的历史小手机存档。</li>\n                        </ul>\n                        <div class=\"factory-safe-tip\">🛡️ 安全说明：仅清理本小手机插件数据，<b>绝不会影响</b>酒馆本体聊天记录、角色卡、人设或柏宝书记忆。</div>\n                        <button type=\"button\" class=\"set-btn danger\" id=\"btn-open-factory-reset\" onclick=\"openFactoryResetConfirm()\">⚠️ 清空所有并恢复出厂（谨慎使用）</button>\n                        <div class=\"factory-confirm-box\" id=\"factory-reset-confirm-box\">\n                            <label class=\"factory-confirm-check\">\n                                <input type=\"checkbox\" id=\"chk-factory-reset-ack\" onchange=\"updateFactoryResetConfirmState()\">\n                                <span>我已知晓以上全部小手机数据将被永久清空且无法恢复</span>\n                            </label>\n                            <div class=\"set-field\">\n                                <span class=\"set-label\">请输入 <b>恢复出厂</b> 四个字确认（防误触）：</span>\n                                <input type=\"text\" class=\"set-input\" id=\"inp-factory-reset-word\" placeholder=\"在此输入：恢复出厂\" oninput=\"updateFactoryResetConfirmState()\">\n                            </div>\n                            <div class=\"set-row\">\n                                <button type=\"button\" class=\"set-btn\" onclick=\"cancelFactoryReset()\">取消</button>\n                                <button type=\"button\" class=\"set-btn danger-solid\" id=\"btn-exec-factory-reset\" style=\"flex:1.6;\" disabled onclick=\"executeFactoryReset()\">确认彻底恢复出厂</button>\n                            </div>\n                        </div>\n                        <div class=\"factory-status-msg\" id=\"factory-reset-status\"></div>\n                    </div>\n                </div>\n\n                <!-- 分类 5: 规范预设管理 -->\n                <div id=\"tab-rule\" class=\"set-tab-panel\">\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\">\n                            <span>🧩 自定义提示词注入槽位</span>\n                            <span id=\"prompt-slots-badge\" class=\"set-accent-badge\">已启用 0 项</span>\n                        </div>\n                        <div class=\"set-note\">\n                            ✨ 默认全部为空白槽位，可按需填入文风要求、输出完整度提示并逐条开关。「前置」放在提示词最前面，「后置」放在提示词最后面；支持 <code>{{user}}</code>、<code>{{char}}</code> 与 <code>{{random::A::B}}</code> 宏。\n                        </div>\n                        <div class=\"set-row\">\n                            <button type=\"button\" class=\"set-btn\" onclick=\"addCustomPromptSlot('head')\">+ 新增前置槽位</button>\n                            <button type=\"button\" class=\"set-btn\" onclick=\"addCustomPromptSlot('tail')\">+ 新增后置槽位</button>\n                            <button type=\"button\" class=\"set-btn primary\" style=\"flex:0 0 auto;\" onclick=\"saveCustomPromptSlots(false)\">💾 保存</button>\n                        </div>\n                        <div class=\"prompt-slot-list\" id=\"custom-prompt-slot-list\"></div>\n                        <div class=\"set-note\" id=\"prompt-slots-status\" style=\"margin:0;\">修改内容或勾选开关后会自动生效并保存在本地。</div>\n                    </div>\n\n                    <div class=\"set-card\">\n                        <div class=\"set-card-title\"><span>📜 小手机生成规范预设</span></div>\n                        <div class=\"set-note\">\n                            ✨ 表情包资源库已单独分离，无论你切换到哪个自定义规范、或怎么修改下方文本，系统都会自动把已启用的内置/自定义表情包发送给 AI，无需在规范里手动维护长串图片 ID。\n                        </div>\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">当前启用规范</span>\n                            <select class=\"set-select\" id=\"cfg-preset-select\" onchange=\"onSwitchPreset()\"></select>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn\" onclick=\"createNewPreset()\">+ 新建保存</button>\n                            <button class=\"set-btn primary\" onclick=\"saveCurrentPreset()\">保存修改</button>\n                        </div>\n                        <div class=\"set-row\">\n                            <button class=\"set-btn danger\" onclick=\"deleteCurrentPreset()\">删除预设</button>\n                            <button class=\"set-btn\" onclick=\"resetToDefaultRule()\">重置为默认</button>\n                        </div>\n                        <div class=\"set-field\">\n                            <span class=\"set-label\">规范提示词内容</span>\n                            <textarea class=\"set-textarea\" style=\"min-height:220px;\" id=\"cfg-rule-text\"></textarea>\n                        </div>\n                    </div>\n                </div>\n            </div>\n        </div>\n    </div>\n\n\n    <!-- 点击头像快捷更换角色/群成员头像弹窗 -->\n    <input type=\"file\" id=\"kt-avatar-file-input\" accept=\"image/*\" style=\"display:none;\" onchange=\"handleKtAvatarFileSelected(this)\">\n    <div id=\"s26-avatar-modal\" class=\"kt-move-overlay\" style=\"z-index:95;\" onclick=\"if(event.target===this)closeAvatarQuickModal()\">\n        <div class=\"kt-move-box\" style=\"max-width:310px;\">\n            <div class=\"kt-move-head\">\n                <span id=\"s26-av-modal-title\">📷 更换头像</span>\n                <button type=\"button\" class=\"kt-move-close\" onclick=\"closeAvatarQuickModal()\">✕</button>\n            </div>\n            <div class=\"s26-av-modal-body\">\n                <div class=\"s26-av-modal-preview-row\">\n                    <div class=\"s26-av-modal-img\" id=\"s26-av-modal-img\"></div>\n                    <div class=\"s26-av-modal-info\">\n                        <div class=\"s26-av-modal-name\" id=\"s26-av-modal-name\">角色</div>\n                        <div class=\"s26-av-modal-status\" id=\"s26-av-modal-status\">当前为默认头像</div>\n                    </div>\n                </div>\n                <div class=\"s26-av-modal-actions\">\n                    <button type=\"button\" class=\"s26-av-act-btn primary\" onclick=\"pickAvatarQuickUpload()\">📷 从相册 / 本地上传图片</button>\n                    <button type=\"button\" class=\"s26-av-act-btn\" onclick=\"pickAvatarQuickUrl()\">🔗 填写图片链接 (URL)</button>\n                    <button type=\"button\" class=\"s26-av-act-btn danger\" id=\"btn-s26-av-quick-reset\" style=\"display:none;\" onclick=\"pickAvatarQuickReset()\">↺ 恢复默认头像</button>\n                </div>\n            </div>\n            <div class=\"kt-move-foot\">\n                <button type=\"button\" class=\"kt-move-foot-btn\" onclick=\"closeAvatarQuickModal()\">取消</button>\n            </div>\n        </div>\n    </div>\n\n    <!-- 生成前内容偏好与楼层确认弹窗 -->\n    <div id=\"s26-dir-modal\" class=\"s26-dir-overlay\" onclick=\"if(event.target===this)closeDirectionModal()\">\n        <div class=\"s26-dir-box\">\n            <div class=\"s26-dir-title\">\n                <span id=\"dir-modal-title\">✨ 本轮生成内容偏好</span>\n                <button class=\"set-btn\" style=\"padding:3px 8px;font-size:11px;\" onclick=\"closeDirectionModal()\">✕</button>\n            </div>\n            <div class=\"s26-dir-sub\" id=\"dir-modal-sub\">\n                仅指定你想看的话题、人物或剧情侧重，<b>不会改动底层格式与字数规范</b>；留空直接点确认即可按默认生成。\n            </div>\n            <div class=\"set-field\" id=\"dir-floor-wrap\" style=\"display:none;\">\n                <span class=\"set-label\" id=\"dir-floor-label\">📍 读取正文与柏宝书记忆楼层（只读此楼及之前，不剧透后续）：</span>\n                <select class=\"set-select\" id=\"dir-floor-select\" style=\"padding:6px 8px;font-size:11.5px;\" onchange=\"onDirFloorSelectChange()\"></select>\n            </div>\n            <div id=\"dir-single-wrap\" style=\"display:none;flex-direction:column;gap:5px;\">\n                <span class=\"set-label\" id=\"dir-single-label\">本模块内容侧重（可选）：</span>\n                <textarea class=\"set-input\" id=\"dir-single-input\" rows=\"4\" style=\"resize:vertical;line-height:1.45;\"></textarea>\n            </div>\n            <div id=\"dir-all-wrap\" style=\"display:none;flex-direction:column;gap:8px;\">\n                <div class=\"set-field\">\n                    <span class=\"set-label\" id=\"dir-overall-label\">本轮整体想侧重看哪方面（可选）：</span>\n                    <textarea class=\"set-input\" id=\"dir-overall-input\" rows=\"3\" style=\"resize:vertical;line-height:1.45;\" placeholder=\"例如：多围绕刚才舞台/热搜发酵，或者多一点轻松日常与暧昧互动...\"></textarea>\n                </div>\n                <details class=\"s26-dir-details\" id=\"dir-perapp-details\">\n                    <summary id=\"dir-perapp-summary\">▾ 按单个 App 分别指定侧重（可选）</summary>\n                    <div class=\"s26-dir-perapp-list\" id=\"dir-perapp-list\"></div>\n                </details>\n            </div>\n            <label class=\"dir-carry-banner\" id=\"dir-carry-banner\">\n                <div class=\"dir-carry-text\">\n                    <span class=\"dir-carry-title\">🔗 延续上一轮记录内容</span>\n                    <span class=\"dir-carry-desc\" id=\"dir-carry-desc\">开启：保留并延续上轮各 App 记录；关闭：本轮仅显示新生成内容，不显示上轮记录</span>\n                </div>\n                <input type=\"checkbox\" id=\"dir-carry-over-records\" checked onchange=\"onDirContinuityControlChange()\">\n            </label>\n            <details class=\"s26-dir-details\" id=\"dir-cont-details\">\n                <summary id=\"dir-cont-summary\">▾ 🔗 本轮继承上一轮内容与防重（点击展开自由勾选）</summary>\n                <div class=\"s26-cont-panel\">\n                    <div class=\"s26-cont-top-checks\">\n                        <label class=\"s26-cont-check-lbl\">\n                            <input type=\"checkbox\" id=\"dir-cont-enabled\" checked onchange=\"onDirContinuityControlChange()\">\n                            <span>发送上一轮手机参考</span>\n                        </label>\n                        <label class=\"s26-cont-check-lbl\" id=\"dir-cont-ar-wrap\">\n                            <input type=\"checkbox\" id=\"dir-cont-antirepeat\" checked onchange=\"onDirContinuityControlChange()\">\n                            <span>带防重清单（防B站/聊天重复）</span>\n                        </label>\n                    </div>\n                    <div id=\"dir-cont-body\" style=\"display:flex;flex-direction:column;gap:7px;\">\n                        <div class=\"s26-cont-subsec\" id=\"dir-cont-src-sec\">\n                            <div class=\"s26-cont-subhead\">\n                                <span>📌 延续来源轮次（默认自动锁定上一轮）</span>\n                            </div>\n                            <select class=\"set-select\" id=\"dir-cont-source-select\" style=\"padding:4px 7px;font-size:11px;\" onchange=\"onDirContinuitySourceChange()\"></select>\n                        </div>\n                        <div class=\"s26-cont-subsec\" id=\"dir-cont-kkt-sec\">\n                            <div class=\"s26-cont-subhead\">\n                                <span>💬 勾选本轮要保留延续的微信群聊</span>\n                                <div style=\"display:flex;gap:4px;\">\n                                    <button type=\"button\" class=\"s26-cont-mini-btn\" onclick=\"batchCheckDirContinuity('kkt', true)\">全选</button>\n                                    <button type=\"button\" class=\"s26-cont-mini-btn\" onclick=\"batchCheckDirContinuity('kkt', false)\">全不选</button>\n                                </div>\n                            </div>\n                            <select class=\"set-select\" id=\"dir-cont-kkt-mode\" style=\"padding:4px 7px;font-size:11px;\" onchange=\"onDirContinuityControlChange()\">\n                                <option value=\"selected_only\">仅延续下方勾选的群聊（未勾则全部换新）</option>\n                                <option value=\"auto\">智能延续（若全未勾则AI自选1~2个旧群）</option>\n                                <option value=\"none\">全部换新群聊（不继承任何旧群）</option>\n                            </select>\n                            <div class=\"s26-cont-list\" id=\"dir-cont-kkt-list\"></div>\n                        </div>\n                        <div class=\"s26-cont-subsec\" id=\"dir-cont-social-sec\">\n                            <div class=\"s26-cont-subhead\">\n                                <span>✨ 勾选要延续连续性的小红书 / 微博站子或大粉</span>\n                                <button type=\"button\" class=\"s26-cont-mini-btn\" onclick=\"batchCheckDirContinuity('social', false)\">清空勾选</button>\n                            </div>\n                            <div class=\"s26-cont-list\" id=\"dir-cont-social-list\"></div>\n                        </div>\n                    </div>\n                </div>\n            </details>\n            <div class=\"set-row\" style=\"margin-top:2px;\">\n                <button class=\"set-btn\" onclick=\"closeDirectionModal()\">取消</button>\n                <button class=\"set-btn pink\" id=\"dir-confirm-btn\" style=\"flex:2;\" onclick=\"confirmDirectionGenerate()\">🚀 立即生成</button>\n            </div>\n        </div>\n    </div>\n</div>\n\n<script>\nconst MODULES = [\n    { key: 'calendar', label: '日程与备忘', short: '日程' },\n    { key: 'tw', label: '微博', short: '微博' },\n    { key: 'tq', label: '豆瓣小组', short: '豆瓣' },\n    { key: 'pn', label: 'Bubble 泡泡', short: '泡泡' },\n    { key: 'kt', label: '微信', short: '微信' },\n    { key: 'ins', label: '小红书', short: '小红书' },\n    { key: 'tk', label: '抖音', short: '抖音' },\n    { key: 'yt', label: 'B站', short: 'B站' }\n];\n\nlet appState = {\n    settings: {\n        autoGenerate: false,\n        apiMode: 'custom',\n        useStProxy: true,\n        enableStream: true,\n        baseUrl: 'https://api.openai.com/v1',\n        apiKey: '',\n        model: '',\n        temperature: 0.85,\n        maxTokens: 16384,\n        recentFloors: 2,\n        autoSyncStoryToKt: true,\n        autoPruneDeletedStoryBubbles: true,\n        injectUserPersona: true,\n        useCustomPersona: false,\n        customPersonaText: '',\n        injectCharPersona: true,\n        injectCharMesExample: true,\n        useCustomCharPersona: false,\n        customCharPersonaText: '',\n        injectNpcPersona: true,\n        useCustomNpcPersona: false,\n        customNpcPersonaText: '',\n        onlyCharRelated: true,\n        worldInfoGreenMode: 'all_books',\n        includeGlobalWorldbooks: false,\n        skipDisabledWorldInfo: true,\n        customPromptSlots: [\n            { id: 'slot_head_1', name: '前置槽位 1', position: 'head', enabled: false, content: '' },\n            { id: 'slot_head_2', name: '前置槽位 2', position: 'head', enabled: false, content: '' },\n            { id: 'slot_head_3', name: '前置槽位 3', position: 'head', enabled: false, content: '' },\n            { id: 'slot_tail_1', name: '后置槽位 1', position: 'tail', enabled: false, content: '' },\n            { id: 'slot_tail_2', name: '后置槽位 2', position: 'tail', enabled: false, content: '' }\n        ],\n        carryOverPrevRecords: true,\n        continuityEnabled: true,\n        continuitySendAntiRepeat: true,\n        continuityKktDefaultMode: 'auto',\n        continuityTrackedAccounts: '',\n        darkMode: false,\n        enableBuiltinStickers: true,\n        disabledBuiltinIds: [],\n        enabledModules: { calendar: true, tq: true, kt: true, pn: true, ins: true, tw: true, tk: true, yt: true },\n        activePresetId: 'default',\n        presets: [],\n        activeApiProfileId: '',\n        apiProfiles: [],\n        fontUrl: '',\n        fontFamily: '',\n        fontWeight: 'normal',\n        wallpaperUrl: '',\n        shellCustomEnabled: false,\n        shellPresetId: 'default',\n        shellFillType: 'gradient',\n        shellStatusColor1: '#ffb7c5',\n        shellStatusColor2: '#a2c2ff',\n        shellBorderColor: '#f2e1e4',\n        shellFgMode: 'auto',\n        shellStatusOpacity: 92,\n        shellDividerMode: 'default',\n        shellDividerColor: '#ffffff',\n        calAccentEnabled: false,\n        calAccentColor: '#ff3b30',\n        activeThemeProfileId: '',\n        ktTheme: { presetId: 'kkt_sky', color1: '#EDEDED', color2: '#E7E9ED', bgUrl: '', veilOpacity: 6, bgBlur: 0, fontSize: 13.5, activeProfileId: '', bubbleShape: 'classic', bubbleCustomEnabled: false, bubblePresetId: 'classic_kkt', meBubbleColor: '#95EC69', meTextColor: '#191919', charBubbleColor: '#FFFFFF', charTextColor: '#191919', otherBubbleColor: '#FFFFFF', otherTextColor: '#191919', bubbleAutoText: true, bubbleOpacity: 98 }\n    },\n    assets: {\n        wallpaperDataUrl: '',\n        ktBgDataUrl: '',\n        ktThemeProfiles: [],\n        customAvatars: {},\n        customStickers: [],\n        stickerGroups: [{ id: 'default', name: '默认分组', enabled: true }],\n        themeProfiles: []\n    },\n    builtinStickers: [],\n    defaultRule: '',\n    phoneData: { calendar: {}, tq: [], kt_chats: [], pn: [], ins: [], tw: [], tk: [], yt: [] },\n    ktStore: { contacts: [], threads: {}, deletedMsgSigs: [], deletedStoryKeys: [], storyRedirects: {} },\n    bubbleStore: { channels: [], threads: {} },\n    weiboDmStore: { unread: 0, charName: '', messages: [] },\n    seenApps: { tq: false, kt: false, pn: false, ins: false, tw: false, tk: false, yt: false },\n    userName: '我',\n    charName: '',\n    memoryInfo: {},\n    historyMeta: { total: 0, cursor: -1, currentFloor: null, latestAiFloor: null, isOldRound: false, aiFloors: [] },\n    continuityRounds: [],\n    isGenerating: false,\n    regenTarget: null\n};\n\nlet isControlCardExpanded = false;\n\nfunction toggleControlCard(forceState) {\n    isControlCardExpanded = typeof forceState === 'boolean' ? forceState : !isControlCardExpanded;\n    const card = document.getElementById('quick-control-card');\n    if (card) card.classList.toggle('collapsed', !isControlCardExpanded);\n}\n\nfunction switchHistoryRound(delta) {\n    postToHost({ type: 'S26_SWITCH_ROUND', delta });\n}\n\nfunction formatFloorBadge(floorNum) {\n    return typeof floorNum === 'number' && floorNum >= 0 ? `#${floorNum}楼` : '未标楼层';\n}\n\nfunction deleteCurrentHistoryRound(rerollAfter = false) {\n    const meta = appState.historyMeta || { total: 0, cursor: -1, currentFloor: null, latestAiFloor: null, isOldRound: false, aiFloors: [] };\n    if (meta.total <= 0) return;\n    if (rerollAfter) {\n        // 直接打开偏好与楼层确认弹窗，可填写重roll侧重点；点确认后才替换该轮\n        openDirectionModal('reroll');\n        return;\n    }\n    const isLatest = meta.cursor < 0 || meta.cursor >= meta.total - 1;\n    const displayIdx = isLatest ? meta.total : (meta.cursor + 1);\n    const floorTip = typeof meta.currentFloor === 'number' ? `（对应酒馆 #${meta.currentFloor} 楼）` : '';\n    const tip = `确定删除当前第 ${displayIdx}/${meta.total} 轮存档${floorTip}吗？（删除后将自动切回相邻轮次，不影响其他轮）`;\n    if (!confirm(tip)) return;\n    postToHost({ type: 'S26_DELETE_ROUND' });\n}\n\nfunction renderHistoryBar() {\n    const bar = document.getElementById('qc-history-bar');\n    const lbl = document.getElementById('qc-history-label');\n    const prevBtn = document.getElementById('btn-hist-prev');\n    const nextBtn = document.getElementById('btn-hist-next');\n    const delBtn = document.getElementById('btn-hist-del');\n    const rerollBtn = document.getElementById('btn-hist-reroll');\n    const pillInfo = document.getElementById('qc-dock-pill-info');\n    const meta = appState.historyMeta || { total: 0, cursor: -1, currentFloor: null, latestAiFloor: null, isOldRound: false, aiFloors: [] };\n    if (!bar) return;\n    bar.style.display = 'flex';\n    if (meta.total <= 0) {\n        lbl.innerText = typeof meta.latestAiFloor === 'number'\n            ? `暂无存档 · 酒馆最新 #${meta.latestAiFloor}楼`\n            : '存档：暂无历史轮次';\n        prevBtn.disabled = true;\n        prevBtn.style.opacity = '0.38';\n        nextBtn.disabled = true;\n        nextBtn.style.opacity = '0.38';\n        if (delBtn) delBtn.disabled = true;\n        if (rerollBtn) rerollBtn.disabled = true;\n        if (pillInfo && !appState.isGenerating) {\n            pillInfo.innerText = '暂无存档';\n        }\n        return;\n    }\n    const isLatest = meta.cursor < 0 || meta.cursor >= meta.total - 1;\n    const displayIdx = isLatest ? meta.total : (meta.cursor + 1);\n    const effectiveDisplayFloor = typeof meta.currentFloor === 'number'\n        ? meta.currentFloor\n        : (isLatest && typeof meta.latestAiFloor === 'number' ? meta.latestAiFloor : null);\n    const floorTag = formatFloorBadge(effectiveDisplayFloor);\n    lbl.innerText = isLatest\n        ? `第 ${displayIdx}/${meta.total} 轮 · ${floorTag} (最新)`\n        : `历史 ${displayIdx}/${meta.total} 轮 · ${floorTag}`;\n    prevBtn.disabled = displayIdx <= 1;\n    prevBtn.style.opacity = displayIdx <= 1 ? '0.38' : '1';\n    nextBtn.disabled = isLatest;\n    nextBtn.style.opacity = isLatest ? '0.38' : '1';\n    if (delBtn) delBtn.disabled = false;\n    if (rerollBtn) rerollBtn.disabled = false;\n    if (pillInfo && !appState.isGenerating) {\n        pillInfo.innerText = isLatest ? `第 ${displayIdx}/${meta.total} 轮` : `历史 ${displayIdx}/${meta.total}`;\n    }\n}\n\n// KKT active contact managed in KKT engine\n\n// 时钟\nsetInterval(() => {\n    const d = new Date();\n    const t = `${d.getHours().toString().padStart(2,'0')}:${d.getMinutes().toString().padStart(2,'0')}:${d.getSeconds().toString().padStart(2,'0')}`;\n    document.querySelectorAll('.clock').forEach(e => e.textContent = t);\n}, 1000);\n\nfunction postToHost(payload) {\n    window.parent.postMessage({ source: 's26cnp-phone-iframe', ...payload }, '*');\n}\n\nfunction markAppSeenLocalAndHost(appKey) {\n    if (!['tq', 'kt', 'pn', 'ins', 'tw', 'tk', 'yt'].includes(appKey)) return;\n    if (!appState.seenApps || typeof appState.seenApps !== 'object') {\n        appState.seenApps = { tq: false, kt: false, pn: false, ins: false, tw: false, tk: false, yt: false };\n    }\n    const wasUnseen = !appState.seenApps[appKey];\n    appState.seenApps[appKey] = true;\n    const badge = document.getElementById(`badge-${appKey}`);\n    if (badge) badge.style.display = 'none';\n    if (wasUnseen) postToHost({ type: 'S26_MARK_APP_SEEN', appKey });\n}\n\nfunction openApp(pageId) {\n    document.querySelectorAll('.app-page').forEach(p => p.classList.remove('active'));\n    const el = document.getElementById(pageId);\n    if (el) el.classList.add('active');\n    const prefix = pageId.split('-')[0];\n    const badge = document.getElementById(`badge-${prefix}`);\n    if (badge) badge.style.display = 'none';\n    markAppSeenLocalAndHost(prefix);\n}\n\nfunction switchSettingsTab(tabId) {\n    document.querySelectorAll('.set-tab-btn').forEach(b => {\n        b.classList.toggle('active', b.getAttribute('data-tab') === tabId);\n    });\n    document.querySelectorAll('.set-tab-panel').forEach(p => {\n        p.classList.toggle('active', p.id === tabId);\n    });\n}\n\n// 文本清洗与双语格式化\nfunction cleanSocialText(text, username = '') {\n    if (text == null) return '';\n    let value = String(text).trim();\n    const user = String(username || '').trim();\n    if (!user) return value;\n    const escaped = user.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&');\n    const prefix = new RegExp('^@?' + escaped + '\\\\s*(?:[:：、·-]\\\\s*|\\\\n+)', 'i');\n    return value.replace(prefix, '').trim();\n}\n\nfunction formatBilingual(text, username = '') {\n    const cleaned = cleanSocialText(text, username);\n    if (!cleaned) return '';\n    const match = cleaned.match(/^([\\s\\S]*?)(?:\\n?\\s*)[（(]([^()（）]+)[）)]\\s*$/);\n    if (match) {\n        return `<span class=\"bilingual\"><span class=\"foreign-text\">${escapeHtml(match[1].trim())}</span><span class=\"cn-translation\">（${escapeHtml(match[2].trim())}）</span></span>`;\n    }\n    return `<span class=\"bilingual\"><span class=\"foreign-text\">${escapeHtml(cleaned)}</span></span>`;\n}\n\nfunction escapeHtml(str) {\n    return String(str ?? '')\n        .replace(/&/g, '&amp;')\n        .replace(/</g, '&lt;')\n        .replace(/>/g, '&gt;')\n        .replace(/\"/g, '&quot;');\n}\n\nconst isExplicitVerified = (flag) => {\n    const v = String(flag ?? '').trim().toLowerCase();\n    return ['是','yes','true','1','verified','verify','认证','已认证','蓝v','蓝v认证','官方认证'].includes(v);\n};\n\nconst isVerifiedAccount = (username, explicitFlag = '') => {\n    const lower = String(username || '').trim().replace(/^@/, '').toLowerCase();\n    if (lower === 'user') return true;\n    return isExplicitVerified(explicitFlag);\n};\n\nfunction normalizeSocialComments(rawComments) {\n    const arr = (rawComments || []).map(x => String(x || '').trim()).filter(Boolean);\n    if (!arr.length) return [];\n    const usernameLike = (s) => {\n        const v = String(s || '').trim().replace(/^@/, '');\n        return v.length > 0 && v.length <= 80 && !/\\s/.test(v) && !/[，。！？、；：]/.test(v);\n    };\n    const verifiedFlagLike = (s) => /^v\\s*=\\s*(是|否|yes|no|true|false|verified|认证|已认证|蓝v|蓝V)$/i.test(String(s || '').trim());\n    const isPlaceholderUser = (s) => /^(user|我|me)$/i.test(String(s || '').trim());\n    const result = [];\n    let i = 0;\n    while (i < arr.length) {\n        if (isPlaceholderUser(arr[i]) && i + 2 < arr.length && usernameLike(arr[i + 1]) && !verifiedFlagLike(arr[i + 1])) {\n            const user = arr[i + 1];\n            const next = arr[i + 2];\n            if (verifiedFlagLike(next) && i + 3 < arr.length) {\n                result.push(`${user}|${next}|${arr[i + 3]}`);\n                i += 4;\n            } else {\n                result.push(`${user}|${next}`);\n                i += 3;\n            }\n            continue;\n        }\n        if (i + 2 < arr.length && usernameLike(arr[i]) && verifiedFlagLike(arr[i + 1])) {\n            result.push(`${arr[i]}|${arr[i + 1]}|${arr[i + 2]}`);\n            i += 3;\n            continue;\n        }\n        if (i + 1 < arr.length && usernameLike(arr[i]) && !verifiedFlagLike(arr[i + 1])) {\n            result.push(`${arr[i]}|${arr[i + 1]}`);\n            i += 2;\n            continue;\n        }\n        result.push(arr[i]);\n        i += 1;\n    }\n    return result;\n}\n\nconst LIVELY_NETIZEN_FALLBACKS = [\n    'momo', '用户73918462', '今天不想早起', '空调开26度', '芋泥波波少冰',\n    '晚风吹过街角', '刚睡醒好饿', 'xixi_04', '西红柿加糖', '阿噗',\n    '楼下大橘又胖了', '早睡失败者', '椰椰厚乳', 'qwer__9', '半夜煮泡面',\n    '抹茶奶绿三分糖', '周末别下雨', 'kiki_', '土豆泥拌饭', '旧胶片卡带',\n    '随便逛逛呗', '用户4920185', '南山雾散了', '草莓牛奶', '小陈今天摸鱼',\n    '别熬夜了求你', '橙子味汽水', '七点起不来', 'momo_07', '想喝热可可',\n    '一只小柴', '不吃香菜谢谢', '困成一团', '吃饱再减肥', '一坨小云', '路灯下发呆'\n];\nfunction pickFallbackNetizenName(seed = 0) {\n    const idx = Math.abs(Math.floor(Number(seed) || 0)) % LIVELY_NETIZEN_FALLBACKS.length;\n    return LIVELY_NETIZEN_FALLBACKS[idx];\n}\nfunction pickDoubanReplyName(postIdx, replyIdx, isAnon) {\n    if (isAnon) {\n        const anonPool = ['匿名豆友', 'momo', '匿名豆友', 'momo', '匿名豆友', '已注销'];\n        return anonPool[Math.abs(postIdx * 13 + replyIdx * 7) % anonPool.length];\n    }\n    const dbPool = [\n        'momo', 'momo', '今晚不吃夜宵', '芋泥波波少冰', '周末别下雨', '今天也很困',\n        '不爱吃香菜', '空调二十六度', 'Kiki_', '旧磁带', '西红柿加糖', '早睡失败者',\n        '阿呆不呆', '一坨小云', '路灯下发呆', 'xixi_09', '不想改名了', '土豆泥拌饭',\n        '晚风别吹了', '半夜饿醒', '椰子水好喝', '七点起不来', 'kk_', '一只小柴',\n        '草莓牛奶', '用户491028', '随便逛逛呗', '想喝热可可', '别熬夜了求你', '小陈今天摸鱼',\n        '橙子味汽水', '困成一团', 'qwer_02', '大橘已定', '南山雾散了', '吃饱再减肥', 'momo'\n    ];\n    // 同一帖子内按步长跳跃，尽量避免相邻楼层重名（除真实的多个 momo 外）\n    const pick = (Math.abs(postIdx * 19 + 5) + replyIdx * 7) % dbPool.length;\n    return dbPool[pick];\n}\n\nfunction parseSocialComment(rawComment) {\n    const raw = String(rawComment || '').trim();\n    if (!raw) return { user: '', text: '', verified: false };\n    if (raw.includes('|')) {\n        const parts = raw.split('|');\n        const user = (parts.shift() || '').trim();\n        let verified = false;\n        if (parts.length && /^v\\s*=/i.test(parts[0])) {\n            verified = isExplicitVerified(parts.shift().split('=').slice(1).join('=').trim());\n        }\n        return { user, text: cleanSocialText(parts.join('|').trim(), user), verified };\n    }\n    const colonMatch = raw.match(/^([^:：\\n]{1,80})\\s*[:：]\\s*([\\s\\S]+)$/);\n    if (colonMatch) {\n        const user = colonMatch[1].trim();\n        let rest = colonMatch[2].trim();\n        let verified = false;\n        const flagMatch = rest.match(/^v\\s*=\\s*([^:：]+)[:：]\\s*([\\s\\S]+)$/i);\n        if (flagMatch) {\n            verified = isExplicitVerified(flagMatch[1]);\n            rest = flagMatch[2].trim();\n        }\n        return { user, text: cleanSocialText(rest, user), verified };\n    }\n    return { user: '', text: raw, verified: false };\n}\n\n// 表情包自愈清洗器：自动修复 AI 漏写右括号、顺序写反、缺描述或误用全角括号等情况\nfunction getAllAvailableStickers() {\n    const out = [];\n    if (appState.settings?.enableBuiltinStickers !== false) {\n        (appState.builtinStickers || []).forEach(s => {\n            if (s && s.id && s.name) out.push({ id: String(s.id).trim(), name: String(s.name).trim(), src: 'https://i.postimg.cc/' + String(s.id).trim() });\n        });\n    }\n    (appState.assets?.customStickers || []).forEach(s => {\n        if (s && s.id && s.name) out.push({ id: String(s.id).trim(), name: String(s.name).trim(), src: s.src || (/^https?:\\/\\//i.test(s.id) ? s.id : 'https://i.postimg.cc/' + s.id) });\n    });\n    return out;\n}\n\nfunction looksLikeStickerId(val) {\n    const s = String(val || '').trim();\n    if (!s) return false;\n    if (/^(https?:\\/\\/|data:image\\/|local_)/i.test(s)) return true;\n    if (/^[A-Za-z0-9_-]+\\/[A-Za-z0-9._()-]+$/.test(s)) return true;\n    if (/\\.(jpg|jpeg|png|gif|webp)(\\?.*)?$/i.test(s)) return true;\n    return false;\n}\n\nfunction sanitizeKakaoStickerTokens(rawText) {\n    let text = String(rawText ?? '');\n    if (!text.includes('bqb')) return text;\n\n    const allStickers = getAllAvailableStickers();\n    const byId = new Map();\n    const byName = new Map();\n    allStickers.forEach(s => {\n        byId.set(s.id, s);\n        byName.set(s.name, s);\n    });\n\n    // 1) 统一全角方括号/圆括号写法为半角 [bqb:...]\n    text = text.replace(/【\\s*bqb\\s*:([^】\\n]+)】/gi, '[bqb:$1]');\n    text = text.replace(/\\(\\s*bqb\\s*:([^)\\n]+)\\)/gi, '[bqb:$1]');\n\n    // 1.5) 自动修复旧版被括号提前截断并已存档的残缺表情包（如 [bqb:id:你这里]（脑袋）没事吧?]）\n    text = text.replace(/\\[\\s*bqb\\s*:([^|\\]\\n]+)\\]([（(][^\\[\\]\\n]+?)\\]/gi, (full, inner, tail) => {\n        return `[bqb:${inner}${tail}]`;\n    });\n\n    // 2) 仅对确实漏写闭合右括号的 [bqb:... 补全 ]；已经正常闭合的 [bqb:...]（即使描述里包含中英文括号）原样保留不被截断\n    text = text.replace(/\\[\\s*bqb\\s*:([^\\[\\]\\n]+)\\]|\\[\\s*bqb\\s*:([^\\[\\]\\n]+?)(?=\\s*(?:\\[|\\n|$))/gi, (full, closedInner, unclosedInner, offset) => {\n        if (closedInner !== undefined) return `[bqb:${closedInner}]`;\n        const beforeText = text.slice(0, offset).trim();\n        const hasUntranslatedForeignBefore = beforeText.length > 0 && /[\\uac00-\\ud7af\\u3040-\\u30ff]/.test(beforeText) && !/[（(][^()（）]*[\\u4e00-\\u9fff][^()（）]*[）)]\\s*$/.test(beforeText);\n        if (hasUntranslatedForeignBefore) {\n            const mTail = unclosedInner.match(/^(.*?)([（(][^()（）]*[\\u4e00-\\u9fff][^()（）]*[）)]\\s*)$/);\n            if (mTail && mTail[1].trim()) {\n                // 若整个 unclosedInner 尾部并不是该表情包自身的已登记名字，才把尾部中文翻译拆出去\n                const cand = mTail[1].trim();\n                const fullColon = unclosedInner.indexOf(':');\n                const maybeId = fullColon > 0 ? unclosedInner.slice(0, fullColon).trim() : '';\n                const regName = byId.get(maybeId)?.name || '';\n                if (!regName || !unclosedInner.trim().endsWith(regName)) {\n                    return `[bqb:${cand}]${mTail[2]}`;\n                }\n            }\n        }\n        return `[bqb:${unclosedInner.trim()}]`;\n    });\n\n    // 3) 规范化每个 [bqb:...] 内部结构（修复顺序颠倒、补全缺失描述/ID、拦截无效编造ID）\n    text = text.replace(/\\[\\s*bqb\\s*:([^|\\]\\n]+)\\]/gi, (full, innerRaw) => {\n        const inner = String(innerRaw || '').trim();\n        if (!inner) return '';\n\n        let colonIdx = -1;\n        const protoMatch = inner.match(/^(?:https?:\\/\\/|data:image\\/[^;]+;base64,)/i);\n        if (protoMatch) {\n            colonIdx = inner.indexOf(':', protoMatch[0].length);\n        } else {\n            colonIdx = inner.indexOf(':');\n        }\n\n        let id = '';\n        let desc = '';\n        if (colonIdx < 0) {\n            // 只写了描述或只写了 ID\n            if (byName.has(inner)) {\n                const hit = byName.get(inner);\n                id = hit.id;\n                desc = hit.name;\n            } else if (byId.has(inner)) {\n                const hit = byId.get(inner);\n                id = hit.id;\n                desc = hit.name;\n            } else if (looksLikeStickerId(inner)) {\n                id = inner;\n                desc = '表情包';\n            } else {\n                return `[${inner}]`;\n            }\n        } else {\n            let left = inner.slice(0, colonIdx).trim();\n            let right = inner.slice(colonIdx + 1).trim();\n            // 若写成了 [bqb:表情描述:图片ID]，自动交换顺序\n            if (!looksLikeStickerId(left) && !byId.has(left) && (looksLikeStickerId(right) || byId.has(right))) {\n                const tmp = left;\n                left = right;\n                right = tmp;\n            }\n            id = left;\n            desc = right || (byId.get(id)?.name) || '表情包';\n        }\n\n        // 若 ID 不在白名单且也不是合法图片链接，尝试按描述从白名单找回真实 ID\n        if (!byId.has(id) && !looksLikeStickerId(id)) {\n            if (byName.has(desc)) {\n                id = byName.get(desc).id;\n            } else {\n                return `[${desc}]`;\n            }\n        }\n        return `[bqb:${id}:${desc}]`;\n    });\n\n    // 4) 若 AI 把中文翻译误写到了表情包后面（如 `韩语原文[bqb:id:desc]（中文翻译）`），自动移回表情包前面\n    text = text.replace(/^([^\\n\\[\\]]+?)\\s*((?:\\[bqb:[^\\]]+\\]\\s*)+)[（(]([^()（）]*[\\u4e00-\\u9fff][^()（）]*)[）)]\\s*$/g, (full, preText, stickers, cnTrans) => {\n        const cleanPre = preText.trim();\n        if (!cleanPre || /[（(][^()（）]*[\\u4e00-\\u9fff][^()（）]*[）)]\\s*$/.test(cleanPre)) {\n            return full;\n        }\n        return `${cleanPre}（${cnTrans.trim()}）${stickers.trim()}`;\n    });\n\n    return text;\n}\n\n// 解析表情包地址：支持本地上传 ID、任意完整 http(s) 网址、以及 postimg 短 ID\nfunction resolveStickerSrc(rawId) {\n    const id = String(rawId || '').trim();\n    const list = appState.assets?.customStickers || [];\n    const found = list.find(s => s.id === id || s.src === id);\n    if (found && found.src) return found.src;\n    if (/^(https?:\\/\\/|data:image\\/)/i.test(id)) return id;\n    return 'https://i.postimg.cc/' + id;\n}\n\n// =========================================================================\n// 💬 S26 K-POP KakaoTalk 永久累积、原创美化与互动引擎 (v5.0.0)\n// =========================================================================\nconst DEFAULT_KT_THEME = {\n    presetId: 'kkt_sky', color1: '#EDEDED', color2: '#E7E9ED', bgUrl: '', veilOpacity: 6, bgBlur: 0, fontSize: 13.5, activeProfileId: '',\n    bubbleShape: 'classic', bubbleCustomEnabled: false, bubblePresetId: 'classic_kkt',\n    meBubbleColor: '#95EC69', meTextColor: '#191919', charBubbleColor: '#FFFFFF', charTextColor: '#191919',\n    otherBubbleColor: '#FFFFFF', otherTextColor: '#191919', bubbleAutoText: true, bubbleOpacity: 98\n};\nconst KT_BG_PRESETS = [\n    { id: 'kkt_sky', name: '经典微信灰', c1: '#EDEDED', c2: '#E7E9ED', veil: 4, blur: 0 },\n    { id: 'sakura_mist', name: '樱花粉雾', c1: '#FDECF2', c2: '#F1EFFC', veil: 10, blur: 0 },\n    { id: 'idol_lilac', name: '香芋星紫', c1: '#EAE2FA', c2: '#F6F1FF', veil: 10, blur: 0 },\n    { id: 'mint_breeze', name: '薄荷清风', c1: '#E3F5EC', c2: '#F2FAF6', veil: 10, blur: 0 },\n    { id: 'warm_cream', name: '奶杏暖光', c1: '#FDF3E7', c2: '#F8EAE0', veil: 10, blur: 0 },\n    { id: 'cloud_blue', name: '海盐晴空', c1: '#DFEEFC', c2: '#F2F8FF', veil: 10, blur: 0 },\n    { id: 'dark_cocoa', name: '暗夜微信', c1: '#111115', c2: '#1C1E26', veil: 6, blur: 0 },\n    { id: 'stage_night', name: '星河极夜', c1: '#1B162C', c2: '#1A243B', veil: 6, blur: 0 }\n];\nconst KT_BUBBLE_PRESETS = [\n    { id: 'classic_kkt', name: '💚 经典微信绿', me: '#95EC69', char: '#FFFFFF', other: '#FFFFFF', op: 98, isDefault: true },\n    { id: 'sakura_soda', name: '🌸 樱花汽水', me: '#FFD8E6', char: '#FFFFFF', other: '#F4EEFF', op: 94 },\n    { id: 'stage_neon', name: '💜 舞台星紫', me: '#D9CCFF', char: '#FFFFFF', other: '#EEF4FF', op: 94 },\n    { id: 'mint_latte', name: '🌿 薄荷拿铁', me: '#CBEFDA', char: '#FFFFFF', other: '#F3F7F5', op: 94 },\n    { id: 'sky_cloud', name: '☁️ 晴空海盐', me: '#C7E4FF', char: '#FFFFFF', other: '#F2F6FA', op: 94 },\n    { id: 'idol_dark', name: '🖤 暗夜影棚', me: '#2B6E42', char: '#242838', other: '#2A2E3D', op: 96 }\n];\nconst KP_AVATAR_GRADIENTS = [\n    'linear-gradient(135deg, #ff85a1, #ffb3c6)', 'linear-gradient(135deg, #7b9cff, #a9c4ff)',\n    'linear-gradient(135deg, #a78bfa, #d4b8ff)', 'linear-gradient(135deg, #52c7a0, #95e3c7)',\n    'linear-gradient(135deg, #f6ad55, #fbd38d)', 'linear-gradient(135deg, #63b3ed, #90cdf4)',\n    'linear-gradient(135deg, #f687b3, #fbb6ce)', 'linear-gradient(135deg, #68d391, #9ae6b4)'\n];\nconst KO_REGION_DICT_IFRAME = {\n    '서울': '首尔', '서울시': '首尔市', '서울특별시': '首尔特别市',\n    '강남구': '江南区', '서초구': '瑞草区', '용산구': '龙山区', '종로구': '钟路区',\n    '중구': '中区', '마포구': '麻浦区', '송파구': '松坡区', '성북구': '城北区',\n    '영등포구': '永登浦区', '성동구': '城东区', '광진구': '广津区', '서대문구': '西大门区',\n    '청담동': '清潭洞', '압구정동': '狎鸥亭洞', '압구정': '狎鸥亭', '신사동': '新沙洞',\n    '논현동': '论岘洞', '삼성동': '三成洞', '역삼동': '驿三洞', '도곡동': '道谷洞',\n    '대치동': '大峙洞', '한남동': '汉南洞', '이태원': '梨泰院', '이태원동': '梨泰院洞',\n    '성수동': '圣水洞', '성수': '圣水', '합정동': '合井洞', '상암동': '上岩洞', '상암': '上岩',\n    '여의도': '汝矣岛', '여의도동': '汝矣岛洞', '명동': '明洞', '홍대': '弘大',\n    '잠실': '蚕室', '잠실동': '蚕室洞', '고척동': '高尺洞', '반포동': '盘浦洞',\n    '부산': '釜山', '인천': '仁川', '제주': '济州', '제주도': '济州岛',\n    '경기도': '京畿道', '분당': '盆唐', '판교': '板桥',\n    '도쿄': '东京', '오사카': '大阪', '미국': '美国', '로스앤젤레스': '洛杉矶', '뉴욕': '纽约'\n};\n\nlet activeKtTab = 'chats';\nlet activeKakaoContactId = '';\nlet ktManageMode = false;\nlet ktHomeBatchMode = false;\nconst selectedKtContactIds = new Set();\nlet ktMembersDrawerOpen = false;\nlet ktAddMemberPanelOpen = false;\nconst selectedKtMsgIds = new Set();\nlet pendingMoveMsgIds = [];\nlet ktSyncFloorCache = [];\nconst selectedSyncFloorSet = new Set();\nlet ktComposerDrawerMode = '';\nlet ktStickerPickerTab = 'all';\nlet ktActiveRichKind = '';\nlet ktForceScrollBottomNext = false;\nlet pendingAvatarUploadKey = '';\nlet pendingAvatarUploadLabel = '';\n\nconst KT_SEND_PLANE_SVG = '<svg viewBox=\"0 0 24 24\"><path d=\"M2.01 21L23 12 2.01 3 2 10l15 2-15 2z\"/></svg>';\nconst KT_SEND_SPARKLE_HTML = '✨';\n\nfunction isSenderMe(sender, explicitAvatar = '') {\n    if (String(explicitAvatar || '').trim() === '__USER__') return true;\n    const s = String(sender || '').trim();\n    if (!s) return false;\n    const low = s.toLowerCase();\n    if (low === 'me' || low === 'user' || low === '__user__' || s === '我' || low === '{{user}}') return true;\n    const uName = String(appState.userName || '').trim();\n    if (uName && (s === uName || s.includes(uName) || (s.length >= 2 && uName.includes(s)))) return true;\n    return false;\n}\nfunction getCanonNameIframe(rawName) {\n    const s = String(rawName || '').trim();\n    if (!s) return '';\n    const m = s.match(/[（(]([^（）()]+)[）)]/);\n    if (m && m[1].trim()) return m[1].trim().replace(/\\s+/g, '');\n    return s.replace(/\\s+/g, '');\n}\nfunction splitBilingualTitle(rawName) {\n    const s = String(rawName || 'Chat').trim();\n    const m = s.match(/^([\\s\\S]*?)\\s*[（(]([^()（）]+)[）)]\\s*$/);\n    if (m && m[1].trim() && m[2].trim()) return { main: m[1].trim(), cn: m[2].trim() };\n    return { main: s, cn: '' };\n}\nfunction shortMemberName(rawName) { const { main, cn } = splitBilingualTitle(rawName); return cn || main; }\nfunction hashStrIdx(str, mod) {\n    let h = 0;\n    const s = String(str || '');\n    for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;\n    return Math.abs(h) % mod;\n}\nfunction getAvatarGradientForName(name) { return KP_AVATAR_GRADIENTS[hashStrIdx(name || 'K', KP_AVATAR_GRADIENTS.length)]; }\nfunction getAvatarInitial(name) {\n    const sn = shortMemberName(name || '');\n    const clean = sn.replace(/[^一-龥가-힣A-Za-z0-9]/g, '');\n    if (!clean) return '★';\n    return /^[A-Za-z0-9]/.test(clean) ? clean.slice(0, 2).toUpperCase() : clean.slice(-2);\n}\nfunction getCustomAvatarKeyForSender(sender, explicitAvatar = '') {\n    if (isSenderMe(sender, explicitAvatar)) return '__USER__';\n    return getCanonNameIframe(sender) || String(sender || '').trim();\n}\nfunction resolveCustomAvatarUrl(sender, explicitAvatar = '') {\n    const map = appState.assets?.customAvatars;\n    if (map && typeof map === 'object') {\n        if (isSenderMe(sender, explicitAvatar) && map['__USER__']) return map['__USER__'];\n        const canon = getCanonNameIframe(sender);\n        if (canon && map[canon]) return map[canon];\n        const rawKey = String(sender || '').trim();\n        if (rawKey && map[rawKey]) return map[rawKey];\n    }\n    const exp = String(explicitAvatar || '').trim();\n    if (/^(https?:\\/\\/|data:image\\/)/i.test(exp)) return exp;\n    return '';\n}\nfunction renderAvatarBoxStyleAndText(sender, explicitAvatar = '') {\n    const url = resolveCustomAvatarUrl(sender, explicitAvatar);\n    if (url) return { style: `background-image:url('${escapeHtml(url)}');`, text: '' };\n    const bg = getAvatarGradientForName(getCustomAvatarKeyForSender(sender, explicitAvatar));\n    const txt = isSenderMe(sender, explicitAvatar) ? getAvatarInitial(appState.userName || '我') : getAvatarInitial(sender);\n    return { style: `background:${bg};`, text: escapeHtml(txt) };\n}\nfunction getDuoRightCanon(contact, msgs = []) {\n    if (!contact || !contact.isDuo) return '';\n    if (contact.rightMember) return getCanonNameIframe(contact.rightMember);\n    const mems = Array.isArray(contact.members) ? contact.members : [];\n    if (mems.length >= 2) return getCanonNameIframe(mems[1]);\n    const seen = [];\n    for (const m of (msgs || [])) {\n        if (!m?.sender || m.kind === 'date' || m.kind === 'system') continue;\n        const c = getCanonNameIframe(m.sender);\n        if (c && !seen.includes(c)) seen.push(c);\n        if (seen.length >= 2) return seen[1];\n    }\n    return '';\n}\nfunction isDuoSenderOnRight(sender, contact, msgs = []) {\n    if (!contact || !contact.isDuo) return false;\n    const rightCanon = getDuoRightCanon(contact, msgs);\n    const senderCanon = getCanonNameIframe(sender);\n    return !!rightCanon && !!senderCanon && senderCanon === rightCanon;\n}\nfunction isSenderPrimaryPartner(sender, isGroupChat) {\n    if (!isGroupChat) return true;\n    const s = String(sender || '').trim();\n    const cName = String(appState.charName || '').trim();\n    return !!(cName && (s === cName || s.includes(cName)));\n}\nfunction getKpRoleClass(sender, chatCtx, explicitAvatar = '', allMsgs = []) {\n    const isDuo = !!(chatCtx && typeof chatCtx === 'object' && chatCtx.isDuo);\n    const isGroupChat = typeof chatCtx === 'object' ? !!chatCtx?.isGroup : !!chatCtx;\n    if (isDuo) return (isSenderMe(sender, explicitAvatar) || isDuoSenderOnRight(sender, chatCtx, allMsgs)) ? 'kp-me' : 'kp-char';\n    if (isSenderMe(sender, explicitAvatar)) return 'kp-me';\n    return isSenderPrimaryPartner(sender, isGroupChat) ? 'kp-char' : 'kp-other';\n}\nfunction parseKakaoEmoji(text) {\n    let parsedText = escapeHtml(sanitizeKakaoStickerTokens(String(text ?? '')));\n    parsedText = parsedText.replace(/\\[bqb:([^|\\]]+):([^\\]]+)\\]/g, (full, imageId, description) => {\n        const src = resolveStickerSrc(imageId);\n        const desc = String(description).trim();\n        return `<img src=\"${src}\" class=\"kt-emoji\" alt=\"${desc}\" title=\"${desc}\">`;\n    });\n    return parsedText;\n}\nfunction renderPhotoOrTextHtml(rawText) {\n    const s = String(rawText ?? '');\n    if (s.includes('╒═════') && s.includes('╘═════')) {\n        return s.replace(/╒═════([\\s\\S]*?)╘═════/g, (_, desc) => `<span class=\"kp-photo-card\"><details><summary><span class=\"kp-photo-front\"><span class=\"kp-photo-cam\">📷</span><span class=\"kp-photo-pill\">点一下看图图</span></span><span class=\"kp-photo-back\"><span class=\"kp-photo-back-text\">${formatBilingual(desc.trim())}</span><span class=\"kp-photo-back-tip\">再点收起</span></span></summary></details></span>`);\n    }\n    return formatBilingual(s);\n}\nfunction iframeNeedsCnTrans(str) {\n    const t = String(str || '').trim();\n    if (!t) return false;\n    if (/[（(][^()（）]*[\\u4e00-\\u9fff][^()（）]*[）)]\\s*$/.test(t)) return false;\n    if (/[\\uac00-\\ud7af\\u3040-\\u30ff]/.test(t)) return true;\n    if (/[A-Za-z]{2,}\\s+[A-Za-z]{2,}/.test(t) && !/[\\u4e00-\\u9fff]/.test(t)) return true;\n    return false;\n}\nfunction autoTranslateKoRegionIframe(rawRegion) {\n    const s = String(rawRegion || '').trim();\n    if (!s || !iframeNeedsCnTrans(s)) return s;\n    const tokens = s.split(/[-·,\\s]+/).map(x => x.trim()).filter(Boolean);\n    if (!tokens.length) return s;\n    const translated = tokens.map(tk => KO_REGION_DICT_IFRAME[tk] || '');\n    return translated.every(Boolean) ? `${s}（${translated.join('-')}）` : s;\n}\nfunction translateKakaoLocationMsg(msgId, btnEl) {\n    if (!activeKakaoContactId || !msgId) return;\n    if (btnEl) { btnEl.disabled = true; btnEl.textContent = '⏳ 正在翻译...'; }\n    postToHost({ type: 'S26_KT_TRANSLATE_LOCATION', contactId: activeKakaoContactId, msgId });\n}\n\nfunction renderSingleKakaoRichMessage(msg, chatCtx, allMsgs = []) {\n    if (!msg) return '';\n    const kind = msg.kind || 'text';\n    const sender = msg.sender || msg.n || '';\n    const time = msg.time || msg.t || '';\n    const dispSender = isSenderMe(sender, msg.avatar) ? (appState.userName || '我') : sender;\n    const isUnreadByOther = msg.read === false;\n    const readLabel = isUnreadByOther ? '未读' : '已读';\n    const readExtraCls = isUnreadByOther ? ' kp-unread-state' : '';\n    const safeMsgId = escapeHtml(msg.id || '');\n    const isChecked = selectedKtMsgIds.has(msg.id || '');\n    const selectChk = `<input type=\"checkbox\" class=\"kt-msg-select-chk\" data-msg-id=\"${safeMsgId}\" ${isChecked ? 'checked' : ''} onchange=\"toggleKtMsgSelection('${safeMsgId}', this.checked)\" title=\"勾选以批量删除或移动\">`;\n    const actionCol = `<div class=\"kt-msg-action-col\"><button type=\"button\" class=\"kt-single-move-btn\" onclick=\"openKtMoveModal(['${safeMsgId}'])\" title=\"移到其他对话\">↪</button><button type=\"button\" class=\"kt-single-del-btn\" onclick=\"deleteSingleKakaoMessage('${safeMsgId}')\" title=\"删除此条\">✕</button></div>`;\n\n    let innerHtml = '';\n    if (kind === 'date') {\n        innerHtml = `<div class=\"kp-date-wrap\"><span class=\"kp-date-pill\">📅 ${escapeHtml(msg.text || '')}</span></div>`;\n    } else if (kind === 'system') {\n        innerHtml = `<div class=\"kp-sys-wrap\"><span class=\"kp-sys-pill\"><span>${formatBilingual(msg.text || '')}</span>${time ? `<span class=\"kp-sys-time\">${escapeHtml(time)}</span>` : ''}</span></div>`;\n    } else {\n        const roleCls = getKpRoleClass(sender, chatCtx, msg.avatar, allMsgs);\n        const avInfo = renderAvatarBoxStyleAndText(sender, msg.avatar);\n        const metaHtml = `<div class=\"kp-meta\"><span class=\"kp-read${readExtraCls}\">${readLabel}</span><span>${escapeHtml(time)}</span></div>`;\n        let bodyStackHtml = '';\n        if (kind === 'voice') {\n            bodyStackHtml = `<div class=\"kp-line-wrap\"><details class=\"kp-voice-details\"><summary class=\"kp-voice-sum\"><span class=\"kp-voice-play\"></span><span class=\"kp-voice-wave\"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><span class=\"kp-voice-dur\">${escapeHtml(msg.duration || \"5''\")}</span></summary><div class=\"kp-voice-trans\">${formatBilingual(msg.text || '')}</div></details>${metaHtml}</div>`;\n        } else if (kind === 'quote') {\n            const qType = msg.quoteType || '文字';\n            const qClean = String(msg.quoteContent || '').replace(/╒═════|╘═════/g, '').trim();\n            const qPrefix = qType === '语音' ? '🎙️ ' : qType === '图片' ? '🖼️ ' : qType === '定位' ? '📍 ' : qType === '转账' ? '💸 ' : '';\n            bodyStackHtml = `<div class=\"kp-line-wrap\"><div class=\"kp-bub\"><div class=\"kp-quote-box\"><span class=\"kp-quote-who\">${escapeHtml(msg.quoteSender || '')}</span><span class=\"kp-quote-prev\">${qPrefix}${formatBilingual(qClean)}</span></div><div>${formatBilingual(msg.text || '')}</div></div>${metaHtml}</div>`;\n        } else if (kind === 'location') {\n            const rawTitle = String(msg.locTitle || msg.text || '').trim();\n            const rawRegion = String(msg.locRegion || '').trim();\n            const fullTitle = (msg.locTitleCn && !/[（(][^()（）]*[\\u4e00-\\u9fff][^()（）]*[）)]\\s*$/.test(rawTitle)) ? `${rawTitle}（${msg.locTitleCn}）` : rawTitle;\n            const fullRegion = (msg.locRegionCn && !/[（(][^()（）]*[\\u4e00-\\u9fff][^()（）]*[）)]\\s*$/.test(rawRegion)) ? `${rawRegion}（${msg.locRegionCn}）` : autoTranslateKoRegionIframe(rawRegion);\n            const footHtml = (iframeNeedsCnTrans(fullTitle) || iframeNeedsCnTrans(fullRegion))\n                ? `<button type=\"button\" class=\"kp-loc-foot kp-loc-trans-btn\" onclick=\"translateKakaoLocationMsg('${safeMsgId}', this)\">🌐 点击翻译此地点</button>`\n                : `<span class=\"kp-loc-foot\">查看位置</span>`;\n            bodyStackHtml = `<div class=\"kp-line-wrap\"><div class=\"kp-loc-card\"><div class=\"kp-loc-map\"><span class=\"kp-loc-pin\"></span></div><div class=\"kp-loc-info\"><span class=\"kp-loc-title\">${formatBilingual(fullTitle)}</span>${fullRegion ? `<span class=\"kp-loc-desc\">${formatBilingual(fullRegion)}</span>` : ''}${footHtml}</div></div>${metaHtml}</div>`;\n        } else if (kind === 'transfer') {\n            const statusTxt = roleCls === 'kp-me' ? '已发送一笔转账' : '收到一笔转账';\n            bodyStackHtml = `<div class=\"kp-line-wrap\"><div class=\"kp-pay-card\"><div class=\"kp-pay-head\"><span class=\"kp-pay-ico\">¥</span><div><span class=\"kp-pay-brand-m\">微信转账</span><span class=\"kp-pay-brand-s\">转账消息</span></div></div><div class=\"kp-pay-body\"><span class=\"kp-pay-lbl\">${statusTxt}</span><span class=\"kp-pay-amt\">${escapeHtml(msg.amount || '')}</span>${msg.note ? `<span class=\"kp-pay-note\">${formatBilingual(msg.note)}</span>` : ''}</div><span class=\"kp-pay-foot\">查看转账</span></div>${metaHtml}</div>`;\n        } else if (kind === 'recall') {\n            bodyStackHtml = `<div class=\"kp-line-wrap\"><div class=\"kp-recall-bub\"><details><summary class=\"kp-recall-sum\"><span>✕ 消息已被撤回</span><span class=\"kp-recall-hint\">偷看一下</span></summary><span class=\"kp-recall-hidden\">${formatBilingual(msg.text || '')}</span></details></div>${metaHtml}</div>`;\n        } else {\n            const raw = sanitizeKakaoStickerTokens(String(msg.text ?? msg.m ?? ''));\n            const tokenRegex = /\\[bqb:([^|\\]]+):([^\\]]+)\\]/g;\n            const parts = [];\n            let lastIdx = 0, match;\n            while ((match = tokenRegex.exec(raw)) !== null) {\n                if (match.index > lastIdx) parts.push({ type: 'text', value: raw.slice(lastIdx, match.index) });\n                parts.push({ type: 'emoji', value: match[0] });\n                lastIdx = match.index + match[0].length;\n            }\n            if (lastIdx < raw.length) parts.push({ type: 'text', value: raw.slice(lastIdx) });\n            const contentParts = parts.filter(p => p.type === 'emoji' || p.value.trim() !== '');\n            if (!contentParts.length) contentParts.push({ type: 'text', value: raw });\n            bodyStackHtml = contentParts.map((part, idx) => {\n                const mHtml = (idx === contentParts.length - 1) ? metaHtml : '';\n                if (part.type === 'emoji') return `<div class=\"kp-line-wrap\"><div style=\"line-height:0;\">${parseKakaoEmoji(part.value)}</div>${mHtml}</div>`;\n                const tv = part.value.trim();\n                if (tv.startsWith('╒═════') && tv.endsWith('╘═════')) return `<div class=\"kp-line-wrap\">${renderPhotoOrTextHtml(tv)}${mHtml}</div>`;\n                return `<div class=\"kp-line-wrap\"><div class=\"kp-bub\">${renderPhotoOrTextHtml(part.value)}</div>${mHtml}</div>`;\n            }).join('');\n        }\n        const avKeyMsg = getCustomAvatarKeyForSender(sender, msg.avatar);\n        const avTipMsg = isSenderMe(sender, msg.avatar) ? '点击更换我的头像' : `点击更换「${dispSender}」的头像`;\n        innerHtml = `<div class=\"kp-msg-block\"><div class=\"kp-row ${roleCls}\"><div class=\"kp-av kp-av-clickable\" style=\"${avInfo.style}\" data-av-key=\"${escapeHtml(avKeyMsg)}\" data-av-label=\"${escapeHtml(dispSender)}\" onclick=\"event.stopPropagation();openAvatarQuickModalFromEl(this)\" title=\"${escapeHtml(avTipMsg)}\">${avInfo.text}</div><div class=\"kp-col\"><div class=\"kp-sender\">${escapeHtml(dispSender)}</div><div class=\"kp-stack\">${bodyStackHtml}</div></div></div></div>`;\n    }\n    return `<div class=\"kt-msg-wrapper\" data-msg-id=\"${safeMsgId}\">${selectChk}<div class=\"kt-msg-inner\">${innerHtml}</div>${actionCol}</div>`;\n}\n\nfunction extractConcisePreviewStr(rawText) {\n    const flat = String(rawText ?? '').replace(/\\s+/g, ' ').trim();\n    if (!flat) return '';\n    const m = flat.match(/^([\\s\\S]*?)[（(]([^()（）]{2,})[）)]\\s*$/);\n    if (m && /[一-龥]/.test(m[2]) && /[가-힣A-Za-z]/.test(m[1])) return m[2].trim();\n    return flat;\n}\nfunction kakaoPreviewText(msg, isGroup = false) {\n    if (!msg) return '暂无消息';\n    if (typeof msg === 'string') msg = { kind: 'text', text: msg };\n    const kind = msg.kind || 'text';\n    let body = '';\n    if (kind === 'voice') body = `[语音 ${msg.duration || ''}] ${extractConcisePreviewStr(msg.text || '')}`;\n    else if (kind === 'transfer') { const note = extractConcisePreviewStr(msg.note || ''); body = `[转账 ${msg.amount || ''}]${note ? ' ' + note : ''}`; }\n    else if (kind === 'location') body = `[定位] ${msg.locTitleCn || extractConcisePreviewStr(msg.locTitle || msg.locRegion || '')}`;\n    else if (kind === 'recall') body = '撤回了一条消息';\n    else if (kind === 'quote') body = `[回复] ${extractConcisePreviewStr(msg.text || '')}`;\n    else if (kind === 'system') body = `[系统] ${extractConcisePreviewStr(msg.text || '')}`;\n    else if (kind === 'date') body = `📅 ${msg.text || ''}`;\n    else {\n        const healed = sanitizeKakaoStickerTokens(String(msg.text ?? msg.m ?? ''));\n        if (healed.includes('╒═════')) body = '[图片] ' + extractConcisePreviewStr(healed.replace(/╒═════|╘═════/g, '').trim());\n        else { const val = healed.replace(/\\[bqb:([^|\\]]+):([^\\]]+)\\]/g, '[$2]').trim(); body = val ? extractConcisePreviewStr(val) : '[表情包]'; }\n    }\n    if (isGroup && msg.sender && kind !== 'date' && kind !== 'system') body = `${isSenderMe(msg.sender, msg.avatar) ? '我' : shortMemberName(msg.sender)}: ${body}`;\n    return escapeHtml(body.replace(/\\s+/g, ' ').trim());\n}\nfunction kakaoChatInitial(name) {\n    const clean = String(name || 'Chat').replace(/\\s*[（(][^）)]*[）)]\\s*$/, '').trim();\n    return clean.replace(/[^가-힣A-Za-z0-9一-龥]/g, '').slice(0, 2) || 'KT';\n}\nfunction switchKakaoTab(tab) {\n    activeKtTab = tab || 'chats';\n    document.querySelectorAll('.kt-tab').forEach(el => el.classList.toggle('active', el.getAttribute('data-kt-tab') === activeKtTab));\n    document.querySelectorAll('.kt-tab-pane').forEach(el => el.classList.toggle('active', el.id === `kt-pane-${activeKtTab}`));\n    const batchBtn = document.getElementById('btn-kt-home-batch');\n    if (batchBtn) batchBtn.style.display = activeKtTab === 'theme' ? 'none' : 'inline-block';\n    if (activeKtTab === 'theme') {\n        if (ktHomeBatchMode) toggleKtHomeBatchMode(false);\n        renderKtThemeUI();\n    } else if (ktHomeBatchMode) {\n        updateKtHomeBatchUI();\n    }\n}\n\nfunction getVisibleHomeContactIds() {\n    const store = appState.ktStore || { contacts: [], threads: {} };\n    const contacts = Array.isArray(store.contacts) ? store.contacts : [];\n    if (activeKtTab === 'chats') {\n        return contacts.filter(c => (store.threads?.[c.id]?.messages || []).length > 0).map(c => c.id);\n    }\n    return contacts.map(c => c.id);\n}\n\nfunction updateKtHomeBatchUI() {\n    // 清理已不存在的选中 ID\n    const validIds = new Set((appState.ktStore?.contacts || []).map(c => c.id));\n    Array.from(selectedKtContactIds).forEach(id => { if (!validIds.has(id)) selectedKtContactIds.delete(id); });\n\n    const homeEl = document.getElementById('kt-home');\n    const barEl = document.getElementById('kt-home-batch-bar');\n    const btnToggle = document.getElementById('btn-kt-home-batch');\n    const infoEl = document.getElementById('kt-home-batch-info');\n    const delBtn = document.getElementById('btn-kt-home-del');\n    const mergeBtn = document.getElementById('btn-kt-home-merge');\n    const cnt = selectedKtContactIds.size;\n\n    homeEl?.classList.toggle('home-batch-mode', ktHomeBatchMode);\n    barEl?.classList.toggle('open', ktHomeBatchMode && activeKtTab !== 'theme');\n    if (btnToggle) {\n        btnToggle.classList.toggle('active', ktHomeBatchMode);\n        btnToggle.textContent = ktHomeBatchMode ? '✓ 完成' : '☑️ 多选';\n    }\n    if (infoEl) infoEl.textContent = cnt > 0 ? `已选 ${cnt} 项` : '点击卡片勾选重复项';\n    if (delBtn) {\n        delBtn.disabled = cnt === 0;\n        delBtn.textContent = `🗑️ 删除(${cnt})`;\n    }\n    if (mergeBtn) {\n        mergeBtn.disabled = cnt < 2;\n        mergeBtn.textContent = `🔗 合并(${cnt})`;\n    }\n}\n\nfunction toggleKtHomeBatchMode(forceVal) {\n    ktHomeBatchMode = typeof forceVal === 'boolean' ? forceVal : !ktHomeBatchMode;\n    if (!ktHomeBatchMode) selectedKtContactIds.clear();\n    updateKtHomeBatchUI();\n    renderKakaoChatList();\n}\n\nfunction toggleKtContactSelection(contactId, forceChecked) {\n    if (!contactId) return;\n    const next = typeof forceChecked === 'boolean' ? forceChecked : !selectedKtContactIds.has(contactId);\n    if (next) selectedKtContactIds.add(contactId);\n    else selectedKtContactIds.delete(contactId);\n    updateKtHomeBatchUI();\n    renderKakaoChatList();\n}\n\nfunction onKtHomeRowClick(contactId) {\n    if (ktHomeBatchMode) {\n        toggleKtContactSelection(contactId);\n    } else {\n        openKakaoChat(contactId);\n    }\n}\n\nfunction selectAllVisibleKtContacts(selectAll) {\n    const visibleIds = getVisibleHomeContactIds();\n    if (selectAll) visibleIds.forEach(id => selectedKtContactIds.add(id));\n    else selectedKtContactIds.clear();\n    updateKtHomeBatchUI();\n    renderKakaoChatList();\n}\n\nfunction deleteSelectedKtContacts() {\n    const ids = Array.from(selectedKtContactIds);\n    if (!ids.length) return;\n    const store = appState.ktStore || { contacts: [] };\n    const names = ids.map(id => store.contacts.find(c => c.id === id)?.name).filter(Boolean);\n    const preview = names.slice(0, 4).join('、') + (names.length > 4 ? ` 等 ${names.length} 项` : '');\n    if (!confirm(`确定彻底批量删除选中的 ${ids.length} 个联系人/群聊及其全部聊天记录吗？\\n（${preview}）\\n删除后不会自动复活。`)) return;\n    if (ids.includes(activeKakaoContactId)) closeKakaoChat();\n    selectedKtContactIds.clear();\n    updateKtHomeBatchUI();\n    postToHost({ type: 'S26_KT_DELETE_CONTACTS', contactIds: ids });\n}\n\nfunction mergeSelectedKtContacts() {\n    const ids = Array.from(selectedKtContactIds);\n    if (ids.length < 2) return;\n    const store = appState.ktStore || { contacts: [] };\n    const targetContact = (store.contacts || []).find(c => c.id === ids[0]);\n    const otherNames = ids.slice(1).map(id => store.contacts.find(c => c.id === id)?.name).filter(Boolean);\n    if (!targetContact) return;\n    const tip = `确定将以下 ${ids.length - 1} 个重复对话的聊天记录合并保留到第 1 个选中项中吗？\\n\\n✅ 保留主对话：${targetContact.name}\\n↪ 合并并删除：${otherNames.slice(0, 5).join('、')}${otherNames.length > 5 ? ' 等' : ''}\\n\\n（提示：最先勾选的那个会作为保留项；消息会自动按时间合并且不再弹回重复项）`;\n    if (!confirm(tip)) return;\n    selectedKtContactIds.clear();\n    updateKtHomeBatchUI();\n    postToHost({ type: 'S26_KT_MERGE_CONTACTS', contactIds: ids });\n}\nfunction renderKtContactAvatarHtml(c, isSmall = false) {\n    const baseCls = isSmall ? 'kt-move-target-av' : 'kt-row-avatar-wrap';\n    if (c?.isDuo) {\n        const mems = Array.isArray(c.members) ? c.members : [];\n        const a = renderAvatarBoxStyleAndText(mems[0] || c.name, '');\n        const b = renderAvatarBoxStyleAndText(mems[1] || '', '');\n        return `<div class=\"${baseCls} duo\"><span class=\"kt-duo-av a\" style=\"${a.style}\">${a.text}</span><span class=\"kt-duo-av b\" style=\"${b.style}\">${b.text}</span></div>`;\n    }\n    if (c?.isGroup) return `<div class=\"${baseCls} group\">${escapeHtml(kakaoChatInitial(c.name))}</div>`;\n    const av = renderAvatarBoxStyleAndText(c?.name || '', c?.avatar || '');\n    return `<div class=\"${baseCls}\" style=\"${av.style}\">${av.text}</div>`;\n}\nfunction getGroupDisplayCount(contact) {\n    if (!contact) return 2;\n    return Math.max(Number(contact.totalCount) || 0, Array.isArray(contact.members) ? contact.members.length : 0) || 2;\n}\nfunction renderKtNameHtml(contact, showPill = true) {\n    const { main, cn } = splitBilingualTitle(contact?.name || 'Chat');\n    let pill = '';\n    if (showPill) {\n        if (contact?.isDuo) pill = `<span class=\"kt-duo-pill\">私聊</span>`;\n        else if (contact?.isGroup) pill = `<span class=\"kt-group-pill\">群 ${getGroupDisplayCount(contact)}</span>`;\n    }\n    if (cn) return `<div class=\"kt-chat-name-block\"><div class=\"kt-chat-name\">${escapeHtml(main)}${pill}</div><div class=\"kt-chat-name-cn\">${escapeHtml(cn)}</div></div>`;\n    return `<div class=\"kt-chat-name-block\"><div class=\"kt-chat-name\">${escapeHtml(main)}${pill}</div></div>`;\n}\nfunction renderKakaoContactsList() {\n    const store = appState.ktStore || { contacts: [], threads: {} };\n    const contacts = Array.isArray(store.contacts) ? store.contacts : [];\n    const singles = contacts.filter(c => !c.isGroup && !c.isDuo);\n    const duos = contacts.filter(c => !!c.isDuo);\n    const groups = contacts.filter(c => !!c.isGroup && !c.isDuo);\n    if (document.getElementById('kt-single-count-label')) document.getElementById('kt-single-count-label').textContent = `👤 单人联系人 (${singles.length})`;\n    if (document.getElementById('kt-duo-count-label')) document.getElementById('kt-duo-count-label').textContent = `💬 双人私聊 (${duos.length})`;\n    if (document.getElementById('kt-group-count-label')) document.getElementById('kt-group-count-label').textContent = `👥 群聊列表 (${groups.length})`;\n    const renderRow = (c) => {\n        const msgCount = (store.threads?.[c.id]?.messages || []).length;\n        const subText = c.isDuo\n            ? (Array.isArray(c.members) && c.members.length >= 2 ? `窥屏私聊 · ${shortMemberName(c.members[0])} ↔ ${shortMemberName(c.members[1])}` : (c.sub || '双人私聊'))\n            : (c.isGroup ? (Array.isArray(c.members) && c.members.length ? c.members.map(shortMemberName).join(' · ') + (Number(c.totalCount) > c.members.length ? ` 等共${c.totalCount}人` : '') : (c.sub || '微信群聊')) : (c.sub || '微信好友'));\n        const safeId = escapeHtml(c.id).replace(/'/g, \"\\\\'\");\n        const isPicked = selectedKtContactIds.has(c.id);\n        return `<div class=\"kt-chat-row ${isPicked ? 'batch-picked' : ''}\" onclick=\"onKtHomeRowClick('${safeId}')\"><input type=\"checkbox\" class=\"kt-home-select-chk\" ${isPicked ? 'checked' : ''} onclick=\"event.stopPropagation();toggleKtContactSelection('${safeId}', this.checked)\">${renderKtContactAvatarHtml(c, false)}<div class=\"kt-chat-main\"><div class=\"kt-chat-row-top\">${renderKtNameHtml(c, true)}<div class=\"kt-chat-time\">${msgCount} 条</div></div><div class=\"kt-chat-row-bottom\"><div class=\"kt-chat-preview members-sub\">${escapeHtml(subText)}</div><div class=\"kt-row-bottom-actions\"><button type=\"button\" class=\"kt-row-del-btn\" onclick=\"event.stopPropagation();deleteKakaoContact('${safeId}')\" title=\"删除\">🗑️</button></div></div></div></div>`;\n    };\n    const sEl = document.getElementById('kt-contacts-single'), dEl = document.getElementById('kt-contacts-duo'), gEl = document.getElementById('kt-contacts-group');\n    if (sEl) sEl.innerHTML = singles.length ? singles.map(renderRow).join('') : '<div class=\"kt-list-empty\" style=\"padding:14px;\">暂无单人联系人。正文中产生对话或生成微信后会自动添加，也可点右上角「+ 添加单人」。</div>';\n    if (dEl) dEl.innerHTML = duos.length ? duos.map(renderRow).join('') : '<div class=\"kt-list-empty\" style=\"padding:14px;\">暂无双人私聊。点右上角「+ 新建双人私聊」或生成两位角色私聊即可自动收录。</div>';\n    if (gEl) gEl.innerHTML = groups.length ? groups.map(renderRow).join('') : '<div class=\"kt-list-empty\" style=\"padding:14px;\">暂无保存的群聊。生成群聊或点右上角「+ 新建群聊」后会自动保存在这里。</div>';\n}\nfunction renderKakaoChatList() {\n    renderKakaoContactsList();\n    const list = document.getElementById('kakao-chat-list');\n    if (!list) return;\n    const store = appState.ktStore || { contacts: [], threads: {} };\n    const activeChats = (Array.isArray(store.contacts) ? store.contacts : [])\n        .map(c => ({ contact: c, thread: store.threads?.[c.id] || { messages: [] } }))\n        .filter(item => (item.thread.messages || []).length > 0)\n        .sort((a, b) => (b.contact.updatedAt || 0) - (a.contact.updatedAt || 0));\n    if (!activeChats.length) {\n        list.innerHTML = '<div class=\"kt-list-empty\">暂无聊天记录<br>可点上方「📥 同步正文」拉取正文气泡，或点「✨ 续写」/ 桌面「✨ 生成本轮」</div>';\n        updateKtHomeBatchUI();\n        return;\n    }\n    list.innerHTML = activeChats.map(({ contact, thread }) => {\n        const msgs = thread.messages || [];\n        const last = msgs[msgs.length - 1] || null;\n        const unread = Number(thread.unread || 0);\n        const safeId = escapeHtml(contact.id).replace(/'/g, \"\\\\'\");\n        const isPicked = selectedKtContactIds.has(contact.id);\n        return `<div class=\"kt-chat-row ${isPicked ? 'batch-picked' : ''}\" onclick=\"onKtHomeRowClick('${safeId}')\"><input type=\"checkbox\" class=\"kt-home-select-chk\" ${isPicked ? 'checked' : ''} onclick=\"event.stopPropagation();toggleKtContactSelection('${safeId}', this.checked)\">${renderKtContactAvatarHtml(contact, false)}<div class=\"kt-chat-main\"><div class=\"kt-chat-row-top\">${renderKtNameHtml(contact, true)}<div class=\"kt-chat-time\">${escapeHtml(last?.time || last?.t || '')}</div></div><div class=\"kt-chat-row-bottom\"><div class=\"kt-chat-preview\">${kakaoPreviewText(last, !!(contact.isGroup || contact.isDuo))}</div><div class=\"kt-row-bottom-actions\">${unread > 0 ? `<div class=\"kt-unread\">${unread > 99 ? '99+' : unread}</div>` : ''}<button type=\"button\" class=\"kt-row-del-btn\" onclick=\"event.stopPropagation();deleteKakaoThread('${safeId}')\" title=\"清空该对话消息\">🗑️</button></div></div></div></div>`;\n    }).join('');\n    updateKtHomeBatchUI();\n}\nfunction toggleKtMembersDrawer(forceVal) {\n    const grpDrawer = document.getElementById('kt-members-drawer'), sglDrawer = document.getElementById('kt-single-avatar-drawer');\n    const contact = (appState.ktStore?.contacts || []).find(c => c.id === activeKakaoContactId);\n    if (!contact) { ktMembersDrawerOpen = false; grpDrawer?.classList.remove('open'); sglDrawer?.classList.remove('open'); return; }\n    ktMembersDrawerOpen = typeof forceVal === 'boolean' ? forceVal : !ktMembersDrawerOpen;\n    if (contact.isGroup || contact.isDuo) { grpDrawer?.classList.toggle('open', ktMembersDrawerOpen); sglDrawer?.classList.remove('open'); }\n    else { grpDrawer?.classList.remove('open'); sglDrawer?.classList.toggle('open', ktMembersDrawerOpen); }\n}\nfunction openKakaoChat(contactId, preserveScroll = false) {\n    const store = appState.ktStore || { contacts: [], threads: {} };\n    const contact = (store.contacts || []).find(c => c.id === contactId);\n    if (!contact) return;\n    const isSameChat = activeKakaoContactId === contactId;\n    activeKakaoContactId = contactId;\n    if (!isSameChat) { ktMembersDrawerOpen = false; ktAddMemberPanelOpen = false; }\n    const thread = store.threads?.[contactId] || { messages: [], unread: 0 };\n    if (thread.unread > 0) { thread.unread = 0; postToHost({ type: 'S26_KT_MARK_READ', contactId }); }\n    const { main, cn } = splitBilingualTitle(contact.name || 'Chat');\n    const titleEl = document.getElementById('kt-title');\n    if (titleEl) titleEl.innerHTML = cn ? `${escapeHtml(main)}<span class=\"kt-detail-name-cn\">${escapeHtml(cn)}</span>` : escapeHtml(main);\n\n    const members = Array.isArray(contact.members) ? contact.members : [];\n    const chipEl = document.getElementById('kt-member-toggle-chip'), subEl = document.getElementById('kt-sub');\n    const drawerEl = document.getElementById('kt-members-drawer'), drawerLbl = document.getElementById('kt-members-drawer-label'), drawerChips = document.getElementById('kt-members-chips');\n    const msgs = thread.messages || [], swapBtn = document.getElementById('btn-kt-swap-duo'), ktInputEl = document.getElementById('kt-input');\n\n    if (contact.isDuo) {\n        if (swapBtn) swapBtn.style.display = 'inline-flex';\n        const activePingBtn = document.getElementById('btn-kt-active-ping'); if (activePingBtn) activePingBtn.style.display = 'none';\n        if (chipEl) { chipEl.textContent = '💬 成员/改名 ▾'; chipEl.classList.add('visible'); }\n        const rightCanon = getDuoRightCanon(contact, msgs);\n        const m0 = members[0] ? shortMemberName(members[0]) : '左侧', m1 = members[1] ? shortMemberName(members[1]) : '右侧';\n        const isM0Right = members[0] && getCanonNameIframe(members[0]) === rightCanon;\n        const leftName = isM0Right ? m1 : m0, rightName = isM0Right ? m0 : m1;\n        if (subEl) subEl.textContent = `左：${leftName} ｜ 右：${rightName}（点顶栏改名 / 点 ⇄ 换边）`;\n        if (drawerLbl) drawerLbl.textContent = '双人私聊角色（点 ✎ 可改名）';\n        ['btn-kt-toggle-add-member', 'btn-kt-rename-group', 'btn-kt-edit-group-count', 'btn-kt-convert-duo'].forEach(id => {\n            const b = document.getElementById(id); if (b) b.style.display = 'none';\n        });\n        if (drawerChips) {\n            drawerChips.innerHTML = members.map(m => {\n                const av = renderAvatarBoxStyleAndText(m, '');\n                const avKey = getCustomAvatarKeyForSender(m, '');\n                const safeM = escapeHtml(m).replace(/'/g, \"\\\\'\");\n                return `<span class=\"kt-member-chip\"><span class=\"kt-member-chip-av clickable\" style=\"${av.style}\" data-av-key=\"${escapeHtml(avKey)}\" data-av-label=\"${escapeHtml(m)}\" onclick=\"event.stopPropagation();openAvatarQuickModalFromEl(this)\" title=\"点击更换「${escapeHtml(m)}」的头像\">${av.text}</span><span>${escapeHtml(m)}</span><button type=\"button\" class=\"kt-member-chip-edit\" onclick=\"event.stopPropagation();promptRenameGroupMember('${safeM}')\" title=\"修改该角色名字\">✎</button></span>`;\n            }).join('');\n        }\n        drawerEl?.classList.toggle('open', ktMembersDrawerOpen);\n        document.getElementById('kt-add-member-panel')?.classList.remove('open');\n        document.getElementById('kt-single-avatar-drawer')?.classList.remove('open');\n        if (ktInputEl) ktInputEl.placeholder = `输入私聊方向，点 ✨ 让 ${leftName} 和 ${rightName} 接着聊...`;\n        setKtComposerModeForChat(contact, msgs);\n    } else if (contact.isGroup) {\n        if (swapBtn) swapBtn.style.display = 'none';\n        const memCount = getGroupDisplayCount(contact), hasExtra = memCount > members.length;\n        const activePingBtnG = document.getElementById('btn-kt-active-ping'); if (activePingBtnG) activePingBtnG.style.display = 'none';\n        if (chipEl) { chipEl.textContent = `👥 ${memCount}人 ▾`; chipEl.classList.add('visible'); }\n        if (subEl) {\n            const namesLine = members.length ? members.map(shortMemberName).join('、') : (contact.sub || '点击查看群成员');\n            subEl.textContent = (members.length && hasExtra) ? `${namesLine} 等${memCount}人` : namesLine;\n        }\n        ['btn-kt-toggle-add-member', 'btn-kt-rename-group', 'btn-kt-edit-group-count'].forEach(id => {\n            const b = document.getElementById(id); if (b) b.style.display = '';\n        });\n        if (drawerLbl) drawerLbl.textContent = hasExtra ? `重要成员 (${members.length}) · 全群共 ${memCount} 人（点 ✎ 改名）` : `群聊成员 (${memCount} · 点 ✎ 可改名)`;\n        const convBtn = document.getElementById('btn-kt-convert-duo');\n        if (convBtn) convBtn.style.display = (members.length === 2 && !(Number(contact.totalCount) >= 3)) ? 'inline-block' : 'none';\n        if (drawerChips) {\n            const list = members.length ? members : String(contact.sub || '').split(/[,，、;；]+/).map(s => s.trim()).filter(Boolean);\n            const extraChip = hasExtra ? `<span class=\"kt-member-chip more-chip\">+ 其他 ${memCount - list.length} 位成员</span>` : '';\n            drawerChips.innerHTML = list.length\n                ? list.map(m => {\n                    const isMe = isSenderMe(m), dispName = isMe ? (appState.userName || m || '我') : m;\n                    const av = renderAvatarBoxStyleAndText(m, isMe ? '__USER__' : '');\n                    const avKey = getCustomAvatarKeyForSender(m, isMe ? '__USER__' : '');\n                    const avTip = isMe ? '点击更换我的头像' : `点击更换「${dispName}」的头像`;\n                    const safeM = escapeHtml(m).replace(/'/g, \"\\\\'\");\n                    const editBtn = isMe ? '' : `<button type=\"button\" class=\"kt-member-chip-edit\" onclick=\"event.stopPropagation();promptRenameGroupMember('${safeM}')\" title=\"修改该角色名字\">✎</button>`;\n                    return `<span class=\"kt-member-chip${isMe ? ' me-chip' : ''}\"><span class=\"kt-member-chip-av clickable\" style=\"${av.style}\" data-av-key=\"${escapeHtml(avKey)}\" data-av-label=\"${escapeHtml(dispName)}\" onclick=\"event.stopPropagation();openAvatarQuickModalFromEl(this)\" title=\"${escapeHtml(avTip)}\">${av.text}</span><span>${escapeHtml(dispName)}</span>${isMe ? '<span class=\"kt-member-me-tag\">我</span>' : ''}${editBtn}<button type=\"button\" class=\"kt-member-chip-del\" onclick=\"event.stopPropagation();removeGroupMemberByName('${safeM}')\" title=\"移出群成员\">×</button></span>`;\n                }).join('') + extraChip\n                : '<span style=\"font-size:11px;color:#889;\">暂无成员，点上方「+ 加成员」添加</span>';\n            renderKtQuickPickCandidates(contact);\n        }\n        drawerEl?.classList.toggle('open', ktMembersDrawerOpen);\n        document.getElementById('kt-single-avatar-drawer')?.classList.remove('open');\n        document.getElementById('kt-add-member-panel')?.classList.toggle('open', ktMembersDrawerOpen && ktAddMemberPanelOpen);\n        document.getElementById('btn-kt-toggle-add-member')?.classList.toggle('active', ktAddMemberPanelOpen);\n        if (ktInputEl) ktInputEl.placeholder = '点 ↵ 连发上屏 · 点纸飞机让群里回复';\n        setKtComposerModeForChat(contact, msgs);\n    } else {\n        if (swapBtn) swapBtn.style.display = 'none';\n        chipEl?.classList.remove('visible');\n        const activePingBtnS = document.getElementById('btn-kt-active-ping'); if (activePingBtnS) activePingBtnS.style.display = 'inline-flex';\n        if (subEl) subEl.textContent = (contact.sub && contact.sub !== '微信好友') ? `${contact.sub} · 点顶栏改名/换头像` : '微信好友 · 点顶栏可改名/换头像';\n        drawerEl?.classList.remove('open');\n        const sglDrawer = document.getElementById('kt-single-avatar-drawer'), sglTitle = document.getElementById('kt-single-av-title'), sglPrev = document.getElementById('kt-single-av-preview'), sglReset = document.getElementById('btn-kt-single-av-reset');\n        const avKey = getCustomAvatarKeyForSender(contact.name, contact.avatar);\n        const av = renderAvatarBoxStyleAndText(contact.name, contact.avatar);\n        if (sglTitle) sglTitle.textContent = `${shortMemberName(contact.name)} 资料与头像`;\n        if (sglPrev) { sglPrev.setAttribute('style', av.style); sglPrev.innerHTML = av.text; }\n        if (sglReset) sglReset.style.display = (appState.assets?.customAvatars && appState.assets.customAvatars[avKey]) ? 'inline-block' : 'none';\n        sglDrawer?.classList.toggle('open', ktMembersDrawerOpen);\n        if (ktInputEl) ktInputEl.placeholder = '点 ↵ 连发上屏 · 点纸飞机让对方回复';\n        setKtComposerModeForChat(contact, msgs);\n    }\n\n    applyKtThemeToDOM();\n    const chatArea = document.getElementById('kakao-chat');\n    const prevTop = chatArea.scrollTop, prevCount = Number(chatArea.dataset.msgCount || 0);\n    const wasNearBottom = (chatArea.scrollHeight - chatArea.scrollTop - chatArea.clientHeight) < 130;\n    chatArea.dataset.msgCount = String(msgs.length);\n    chatArea.innerHTML = msgs.length\n        ? msgs.map(m => renderSingleKakaoRichMessage(m, contact, msgs)).join('')\n        : (contact.isDuo ? '<div class=\"kt-list-empty\">暂无双人私聊记录，点右上角「✨」或在下方输入话题让他们开始私聊</div>' : '<div class=\"kt-list-empty\">暂无聊天记录，可点左下角 ＋ / ☺ 或输入消息开始聊天</div>');\n    chatArea.classList.toggle('manage-mode', ktManageMode);\n    document.getElementById('kt-edit-banner')?.classList.toggle('open', ktManageMode);\n    document.getElementById('btn-kt-manage-msg')?.classList.toggle('active-del', ktManageMode);\n    document.getElementById('kt-detail').classList.add('active');\n    const shouldJumpBottom = !preserveScroll || !isSameChat || (msgs.length > prevCount && wasNearBottom) || ktForceScrollBottomNext;\n    ktForceScrollBottomNext = false;\n    setTimeout(() => { chatArea.scrollTop = shouldJumpBottom ? chatArea.scrollHeight : prevTop; }, 30);\n}\nfunction closeKakaoChat() {\n    activeKakaoContactId = ''; ktManageMode = false; selectedKtMsgIds.clear();\n    closeKtMoveModal(); closeKtComposerDrawers(); closeKtRichModal();\n    ktMembersDrawerOpen = false; ktAddMemberPanelOpen = false;\n    document.getElementById('kt-add-member-panel')?.classList.remove('open');\n    document.getElementById('kt-detail').classList.remove('active');\n    document.getElementById('kt-members-drawer')?.classList.remove('open');\n    document.getElementById('kt-single-avatar-drawer')?.classList.remove('open');\n    document.getElementById('kt-edit-banner')?.classList.remove('open');\n    document.getElementById('btn-kt-manage-msg')?.classList.remove('active-del');\n    renderKakaoChatList();\n}\nfunction updateKtManageBannerUI() {\n    const cnt = selectedKtMsgIds.size;\n    const moveBtn = document.getElementById('btn-kt-batch-move'), delBtn = document.getElementById('btn-kt-batch-del'), txt = document.getElementById('kt-edit-banner-text');\n    if (moveBtn) { moveBtn.style.display = cnt > 0 ? 'inline-block' : 'none'; moveBtn.textContent = `↪ 移走(${cnt})`; }\n    if (delBtn) { delBtn.style.display = cnt > 0 ? 'inline-block' : 'none'; delBtn.textContent = `🗑️ 删除(${cnt})`; }\n    if (txt) txt.textContent = cnt > 0 ? `已选 ${cnt} 条` : '点 ↪ 移动 / ✕ 删除 / 勾选批量操作';\n}\nfunction deleteSelectedKtMsgs() {\n    if (!activeKakaoContactId) return;\n    const ids = Array.from(selectedKtMsgIds);\n    if (!ids.length || !confirm(`确定批量删除选中的 ${ids.length} 条消息吗？`)) return;\n    selectedKtMsgIds.clear(); updateKtManageBannerUI();\n    postToHost({ type: 'S26_KT_DELETE_MSGS', contactId: activeKakaoContactId, msgIds: ids });\n}\nfunction toggleKtMsgSelection(msgId, checked) {\n    if (!msgId) return;\n    if (checked) selectedKtMsgIds.add(msgId); else selectedKtMsgIds.delete(msgId);\n    updateKtManageBannerUI();\n}\nfunction toggleKtManageMode(forceVal) {\n    ktManageMode = typeof forceVal === 'boolean' ? forceVal : !ktManageMode;\n    if (!ktManageMode) { selectedKtMsgIds.clear(); closeKtMoveModal(); }\n    document.getElementById('kakao-chat')?.classList.toggle('manage-mode', ktManageMode);\n    document.getElementById('kt-edit-banner')?.classList.toggle('open', ktManageMode);\n    document.getElementById('btn-kt-manage-msg')?.classList.toggle('active-del', ktManageMode);\n    updateKtManageBannerUI();\n}\nfunction openMoveSelectedMsgsModal() { const ids = Array.from(selectedKtMsgIds); if (ids.length) openKtMoveModal(ids); }\nfunction openKtMoveModal(msgIds) {\n    if (!activeKakaoContactId || !Array.isArray(msgIds) || !msgIds.length) return;\n    pendingMoveMsgIds = msgIds.filter(Boolean);\n    if (!pendingMoveMsgIds.length) return;\n    const store = appState.ktStore || { contacts: [], threads: {} };\n    const pickedMsgs = (store.threads?.[activeKakaoContactId]?.messages || []).filter(m => pendingMoveMsgIds.includes(m.id));\n    if (document.getElementById('kt-move-title')) document.getElementById('kt-move-title').textContent = pendingMoveMsgIds.length > 1 ? `↪ 将选中的 ${pendingMoveMsgIds.length} 条消息移至...` : '↪ 将此消息移至其他对话';\n    if (document.getElementById('kt-move-preview')) {\n        document.getElementById('kt-move-preview').innerHTML = pickedMsgs.length === 1\n            ? `<b>待移动：</b>${kakaoPreviewText(pickedMsgs[0], false)}`\n            : `<b>已选 ${pickedMsgs.length} 条：</b>${pickedMsgs.slice(0, 2).map(m => kakaoPreviewText(m, false)).join(' / ')}${pickedMsgs.length > 2 ? ' ...' : ''}`;\n    }\n    const others = (store.contacts || []).filter(c => c.id !== activeKakaoContactId);\n    const singles = others.filter(c => !c.isGroup && !c.isDuo), duos = others.filter(c => !!c.isDuo), groups = others.filter(c => !!c.isGroup && !c.isDuo);\n    const renderTarget = (c) => {\n        const sub = c.isDuo ? (Array.isArray(c.members) && c.members.length >= 2 ? `${shortMemberName(c.members[0])} ↔ ${shortMemberName(c.members[1])}` : '双人私聊') : (c.isGroup ? (Array.isArray(c.members) && c.members.length ? c.members.map(shortMemberName).join(' · ') : (c.sub || '群聊')) : (c.sub || '单人聊天'));\n        return `<div class=\"kt-move-target-row\" onclick=\"confirmMoveKtMsgsTo('${escapeHtml(c.id)}')\">${renderKtContactAvatarHtml(c, true)}<div class=\"kt-move-target-info\"><div class=\"kt-move-target-name\">${escapeHtml(c.name)}</div><div class=\"kt-move-target-sub\">${escapeHtml(sub)}</div></div><span style=\"font-size:12px;color:#5b3cc4;font-weight:800;\">移入 ›</span></div>`;\n    };\n    const listEl = document.getElementById('kt-move-list');\n    if (listEl) {\n        if (!others.length) listEl.innerHTML = '<div class=\"kt-list-empty\" style=\"padding:20px 10px;\">目前没有其他对话，可点下方按钮新建单人、双人私聊或群聊并直接移入。</div>';\n        else {\n            let html = '';\n            if (duos.length) html += '<div class=\"kt-move-sec-lbl\">💬 双人私聊</div>' + duos.map(renderTarget).join('');\n            if (singles.length) html += '<div class=\"kt-move-sec-lbl\" style=\"margin-top:4px;\">👤 单人联系人</div>' + singles.map(renderTarget).join('');\n            if (groups.length) html += '<div class=\"kt-move-sec-lbl\" style=\"margin-top:4px;\">👥 群聊</div>' + groups.map(renderTarget).join('');\n            listEl.innerHTML = html;\n        }\n    }\n    document.getElementById('kt-move-modal')?.classList.add('open');\n}\nfunction closeKtMoveModal() { pendingMoveMsgIds = []; document.getElementById('kt-move-modal')?.classList.remove('open'); }\nfunction confirmMoveKtMsgsTo(targetContactId) {\n    if (!activeKakaoContactId || !targetContactId || !pendingMoveMsgIds.length) return;\n    const idsToMove = [...pendingMoveMsgIds];\n    idsToMove.forEach(id => selectedKtMsgIds.delete(id));\n    closeKtMoveModal(); updateKtManageBannerUI();\n    postToHost({ type: 'S26_KT_MOVE_MSGS', sourceContactId: activeKakaoContactId, targetContactId, msgIds: idsToMove });\n}\nfunction movePendingMsgsToNewContact(mode) {\n    if (!activeKakaoContactId || !pendingMoveMsgIds.length) return;\n    let createNew = null;\n    if (mode === 'duo') {\n        const p1 = prompt('请输入双人私聊的第 1 位角色（左侧气泡，如：林屿）：'); if (!p1 || !p1.trim()) return;\n        const p2 = prompt('请输入双人私聊的第 2 位角色（右侧气泡，如：周明轩）：'); if (!p2 || !p2.trim()) return;\n        createNew = { isDuo: true, isGroup: false, name: '', members: [p1.trim(), p2.trim()], sub: '' };\n    } else if (mode === 'group' || mode === true) {\n        const name = prompt('请输入新群聊名称：'); if (!name || !name.trim()) return;\n        let members = [], sub = '';\n        const memStr = prompt('请输入群成员（用顿号或逗号分隔，可选）：', '');\n        if (memStr && memStr.trim()) { members = memStr.split(/[,，、;；]+/).map(x => x.trim()).filter(Boolean); sub = members.join('、'); }\n        createNew = { isGroup: true, isDuo: false, name: name.trim(), members, sub };\n    } else {\n        const name = prompt('请输入目标联系人姓名（如：林屿）：'); if (!name || !name.trim()) return;\n        createNew = { isGroup: false, isDuo: false, name: name.trim(), members: [], sub: '' };\n    }\n    const idsToMove = [...pendingMoveMsgIds];\n    idsToMove.forEach(id => selectedKtMsgIds.delete(id));\n    closeKtMoveModal(); updateKtManageBannerUI();\n    postToHost({ type: 'S26_KT_MOVE_MSGS', sourceContactId: activeKakaoContactId, targetContactId: '', createNew, msgIds: idsToMove });\n}\nfunction swapDuoPerspective() { if (activeKakaoContactId) postToHost({ type: 'S26_KT_SWAP_DUO_SIDE', contactId: activeKakaoContactId }); }\nfunction convertCurrentGroupToDuo() { if (activeKakaoContactId) postToHost({ type: 'S26_KT_CONVERT_TO_DUO', contactId: activeKakaoContactId }); }\nfunction toggleKtAddMemberPanel(forceVal) {\n    ktAddMemberPanelOpen = typeof forceVal === 'boolean' ? forceVal : !ktAddMemberPanelOpen;\n    if (ktAddMemberPanelOpen && !ktMembersDrawerOpen) { ktMembersDrawerOpen = true; document.getElementById('kt-members-drawer')?.classList.add('open'); }\n    document.getElementById('kt-add-member-panel')?.classList.toggle('open', ktAddMemberPanelOpen);\n    document.getElementById('btn-kt-toggle-add-member')?.classList.toggle('active', ktAddMemberPanelOpen);\n    if (ktAddMemberPanelOpen) {\n        const contact = (appState.ktStore?.contacts || []).find(c => c.id === activeKakaoContactId);\n        if (contact) renderKtQuickPickCandidates(contact);\n        setTimeout(() => document.getElementById('kt-add-member-input')?.focus(), 50);\n    }\n}\nfunction renderKtQuickPickCandidates(contact) {\n    const wrap = document.getElementById('kt-quick-pick-wrap');\n    if (!wrap || !contact) return;\n    const members = Array.isArray(contact.members) ? contact.members : [];\n    const existingCanons = new Set(members.map(m => getCanonNameIframe(m)).filter(Boolean));\n    const pool = [], seen = new Set();\n    if (!members.some(m => isSenderMe(m))) {\n        const myName = String(appState.userName || '').trim() || '我';\n        pool.push({ label: myName === '我' ? '我 (User)' : `${myName} (我)`, value: '__USER__', isMe: true });\n    }\n    for (const c of (appState.ktStore?.contacts || [])) {\n        if (!c || c.isGroup || c.isDuo) continue;\n        const canon = getCanonNameIframe(c.name);\n        if (canon && !existingCanons.has(canon) && !seen.has(canon) && !isSenderMe(c.name)) {\n            seen.add(canon);\n            pool.push({ label: shortMemberName(c.name), value: c.name, isMe: false });\n        }\n    }\n    wrap.innerHTML = pool.length\n        ? pool.map(item => `<button type=\"button\" class=\"kt-quick-pick-chip${item.isMe ? ' me-pick' : ''}\" onclick=\"quickAddGroupMember('${escapeHtml(item.value).replace(/'/g, \"\\\\'\")}')\">+ ${escapeHtml(item.label)}</button>`).join('')\n        : '<span style=\"font-size:10.5px;color:#889;\">可在下方直接输入艺人/角色名字加入</span>';\n}\nfunction quickAddGroupMember(name) { if (activeKakaoContactId && name) postToHost({ type: 'S26_KT_ADD_GROUP_MEMBER', contactId: activeKakaoContactId, names: [name] }); }\nfunction addGroupMemberFromInput() {\n    if (!activeKakaoContactId) return;\n    const inp = document.getElementById('kt-add-member-input');\n    const names = (inp?.value || '').trim().split(/[,，、;；\\n]+/).map(x => x.trim()).filter(Boolean);\n    if (!names.length) return;\n    if (inp) inp.value = '';\n    postToHost({ type: 'S26_KT_ADD_GROUP_MEMBER', contactId: activeKakaoContactId, names });\n}\nfunction promptRenameGroupMember(oldName) {\n    if (!activeKakaoContactId || !oldName) return;\n    const nextName = prompt(`修改群聊角色「${oldName}」的名字：\\n（将同步修正本对话内该角色的历史气泡，并防止后续续写变回旧名）`, oldName);\n    if (nextName === null) return;\n    const clean = nextName.trim();\n    if (!clean || clean === oldName) return;\n    postToHost({ type: 'S26_KT_RENAME_MEMBER', contactId: activeKakaoContactId, oldName, newName: clean });\n}\nfunction removeGroupMemberByName(memberName) {\n    if (!activeKakaoContactId || !memberName) return;\n    if (!confirm(`确定将「${shortMemberName(memberName)}」移出本群成员列表吗？\\n（移除后下次续写不会再让 TA 在本群发言，随时可再点「+ 加成员」拉回）`)) return;\n    postToHost({ type: 'S26_KT_REMOVE_GROUP_MEMBER', contactId: activeKakaoContactId, memberName });\n}\nfunction promptRenameGroup() {\n    if (!activeKakaoContactId) return;\n    const contact = (appState.ktStore?.contacts || []).find(c => c.id === activeKakaoContactId && c.isGroup);\n    if (!contact) return;\n    const nextName = prompt('请输入新的群聊名称（如：巡演后台小群 / 控评反黑作战组）：', contact.name || '');\n    if (nextName === null) return;\n    const trimmed = nextName.trim();\n    if (!trimmed || trimmed === contact.name) return;\n    postToHost({ type: 'S26_KT_RENAME_GROUP', contactId: activeKakaoContactId, newName: trimmed });\n}\nfunction promptRenameSingleContact() {\n    if (!activeKakaoContactId) return;\n    const contact = (appState.ktStore?.contacts || []).find(c => c.id === activeKakaoContactId && !c.isGroup && !c.isDuo);\n    if (!contact) return;\n    const nextName = prompt('请输入新的人物名称（如：林屿 / 经纪人陈姐）：\\n（保存后会自动修正本对话内旧气泡的错名，并记住旧名防止以后同步重复建人）', contact.name || '');\n    if (nextName === null) return;\n    const trimmed = nextName.trim();\n    if (!trimmed || trimmed === contact.name) return;\n    postToHost({ type: 'S26_KT_RENAME_CONTACT', contactId: activeKakaoContactId, newName: trimmed });\n}\nfunction promptEditSingleContactSub() {\n    if (!activeKakaoContactId) return;\n    const contact = (appState.ktStore?.contacts || []).find(c => c.id === activeKakaoContactId && !c.isGroup && !c.isDuo);\n    if (!contact) return;\n    const nextSub = prompt('请输入新的人物备注/简介（留空恢复默认「微信好友」）：', contact.sub === '微信好友' ? '' : (contact.sub || ''));\n    if (nextSub === null) return;\n    postToHost({ type: 'S26_KT_EDIT_CONTACT_SUB', contactId: activeKakaoContactId, newSub: nextSub.trim() });\n}\nfunction promptEditGroupTotalCount() {\n    if (!activeKakaoContactId) return;\n    const contact = (appState.ktStore?.contacts || []).find(c => c.id === activeKakaoContactId && c.isGroup);\n    if (!contact) return;\n    const val = prompt(`设置「${contact.name}」的群聊总人数（大群可填 20 或 30，成员栏仍只列重要角色；填 0 恢复按已列成员数显示）：`, String(getGroupDisplayCount(contact)));\n    if (val === null) return;\n    const num = parseInt(String(val).trim(), 10);\n    if (Number.isNaN(num) || num < 0 || num > 999) { alert('请输入 0~999 之间的整数。'); return; }\n    postToHost({ type: 'S26_KT_SET_GROUP_COUNT', contactId: activeKakaoContactId, totalCount: num });\n}\nfunction deleteSingleKakaoMessage(msgId) {\n    if (!activeKakaoContactId || !msgId) return;\n    selectedKtMsgIds.delete(msgId); updateKtManageBannerUI();\n    postToHost({ type: 'S26_KT_DELETE_MSG', contactId: activeKakaoContactId, msgId });\n}\nfunction clearCurrentChatMessages() {\n    if (activeKakaoContactId && confirm('确定清空这个聊天的全部消息记录吗？（联系人会保留）')) postToHost({ type: 'S26_KT_CLEAR_THREAD', contactId: activeKakaoContactId });\n}\nfunction deleteKakaoThread(contactId) {\n    if (!contactId) return;\n    const contact = (appState.ktStore?.contacts || []).find(c => c.id === contactId);\n    if (confirm(`确定清空「${contact?.name || '该会话'}」的聊天记录吗？（联系人仍会保留）`)) postToHost({ type: 'S26_KT_CLEAR_THREAD', contactId });\n}\nfunction deleteKakaoContact(contactId) {\n    if (!contactId) return;\n    const contact = (appState.ktStore?.contacts || []).find(c => c.id === contactId);\n    if (!confirm(`确定删除联系人/群聊「${contact?.name || '该联系人'}」及其全部聊天记录吗？`)) return;\n    if (activeKakaoContactId === contactId) closeKakaoChat();\n    postToHost({ type: 'S26_KT_DELETE_CONTACT', contactId });\n}\nfunction promptCreateContact(mode) {\n    if (mode === 'duo') {\n        const p1 = prompt('请输入双人私聊的第 1 位角色（左侧气泡，如：林屿）：'); if (!p1 || !p1.trim()) return;\n        const p2 = prompt('请输入双人私聊的第 2 位角色（右侧气泡，如：周明轩）：'); if (!p2 || !p2.trim()) return;\n        postToHost({ type: 'S26_KT_CREATE_CONTACT', isDuo: true, isGroup: false, name: '', members: [p1.trim(), p2.trim()], sub: '' });\n        return;\n    }\n    const isGroup = mode === 'group' || mode === true;\n    const name = prompt(isGroup ? '请输入新群聊名称（如：剧组收工干饭群 / 拼车切卡小分队）：' : '请输入联系人姓名（如：经纪人老周 / 队友林屿）：');\n    if (!name || !name.trim()) return;\n    let members = [], sub = '', totalCount = 0;\n    if (isGroup) {\n        const memStr = prompt('请输入群内重要角色（顿号或逗号分隔，如：林屿、苏晚、经纪人老周）：', '');\n        if (memStr && memStr.trim()) { members = memStr.split(/[,，、;；]+/).map(x => x.trim()).filter(Boolean); sub = members.join('、'); }\n        const cntStr = prompt('群总人数（可选：大群填人数，留空按已填成员数计算）：', '');\n        if (cntStr && cntStr.trim()) { const n = parseInt(cntStr.trim(), 10); if (!Number.isNaN(n) && n >= 3 && n <= 999) totalCount = n; }\n    } else sub = prompt('备注/简介（可选，如：前辈 / 同组合）：', '') || '';\n    postToHost({ type: 'S26_KT_CREATE_CONTACT', isGroup: !!isGroup, isDuo: false, name: name.trim(), members, sub: sub.trim(), totalCount });\n}\n\nfunction requestSyncStoryToKKT() {\n    selectedSyncFloorSet.clear();\n    const listEl = document.getElementById('kt-sync-floor-list');\n    if (listEl) listEl.innerHTML = '<div class=\"kt-list-empty\" style=\"padding:24px 12px;\">正在扫描当前对话全部楼层...</div>';\n    updateKtSyncConfirmBtn();\n    document.getElementById('kt-sync-modal')?.classList.add('open');\n    postToHost({ type: 'S26_KT_LIST_STORY_FLOORS' });\n}\nfunction closeKtSyncFloorModal() { document.getElementById('kt-sync-modal')?.classList.remove('open'); }\nfunction updateKtSyncConfirmBtn() {\n    const btn = document.getElementById('btn-kt-sync-confirm');\n    if (!btn) return;\n    const cnt = selectedSyncFloorSet.size;\n    btn.textContent = `📥 同步已选楼层 (${cnt})`; btn.disabled = cnt === 0; btn.style.opacity = cnt === 0 ? '0.52' : '1';\n}\nfunction getVisibleSyncFloors() { return document.getElementById('kt-sync-only-bubbles')?.checked ? ktSyncFloorCache.filter(f => Number(f.bubbleCount || 0) > 0) : ktSyncFloorCache; }\nfunction renderKtSyncFloorList() {\n    const listEl = document.getElementById('kt-sync-floor-list');\n    const titleEl = document.getElementById('kt-sync-modal-title');\n    if (titleEl) {\n        const totalFloors = ktSyncFloorCache.length;\n        const withBub = ktSyncFloorCache.filter(f => Number(f.bubbleCount || 0) > 0).length;\n        titleEl.textContent = totalFloors > 0 ? `📥 选择同步楼层（含气泡 ${withBub}/${totalFloors} 层）` : '📥 选择要同步的正文楼层';\n    }\n    if (!listEl) return;\n    const visible = getVisibleSyncFloors();\n    if (!visible.length) {\n        listEl.innerHTML = ktSyncFloorCache.length > 0 ? '<div class=\"kt-list-empty\" style=\"padding:22px 12px;\">未检测到含气泡楼层，可取消勾选左上角「仅看含气泡楼层」查看全部楼层。</div>' : '<div class=\"kt-list-empty\" style=\"padding:22px 12px;\">当前聊天暂无可同步的正文楼层。</div>';\n        updateKtSyncConfirmBtn(); return;\n    }\n    listEl.innerHTML = visible.map(f => {\n        const checked = selectedSyncFloorSet.has(f.floor);\n        const roleTag = f.isUser ? '<span class=\"kt-sync-role-tag user\">我</span>' : '<span class=\"kt-sync-role-tag\">AI 正文</span>';\n        const hiddenTag = f.isHidden ? '<span class=\"kt-sync-role-tag hidden-fl\">已隐藏</span>' : '';\n        const bubbleBadge = f.bubbleCount > 0 ? `<span class=\"kt-sync-bubble-badge\">💬 ${f.bubbleCount} 条气泡</span>` : '<span class=\"kt-sync-bubble-badge empty\">无气泡</span>';\n        const sendersHtml = f.senders?.length ? `<div class=\"kt-sync-floor-senders\">涉及：${escapeHtml(f.senders.join('、'))}</div>` : '';\n        return `<div class=\"kt-sync-floor-row ${checked ? 'selected' : ''}\" onclick=\"toggleSyncFloorPick(${f.floor})\"><input type=\"checkbox\" ${checked ? 'checked' : ''} onclick=\"event.stopPropagation();toggleSyncFloorPick(${f.floor})\"><div class=\"kt-sync-floor-main\"><div class=\"kt-sync-floor-top\"><span class=\"kt-sync-floor-num\">#${f.floor} 楼</span>${roleTag}${hiddenTag}${bubbleBadge}</div>${sendersHtml}<div class=\"kt-sync-floor-prev\">${escapeHtml(f.preview || '（空白楼层）')}</div></div></div>`;\n    }).join('');\n    updateKtSyncConfirmBtn();\n}\nfunction toggleSyncFloorPick(floorIdx) { if (selectedSyncFloorSet.has(floorIdx)) selectedSyncFloorSet.delete(floorIdx); else selectedSyncFloorSet.add(floorIdx); renderKtSyncFloorList(); }\nfunction selectAllVisibleSyncFloors(selectAll) { getVisibleSyncFloors().forEach(f => { if (selectAll) selectedSyncFloorSet.add(f.floor); else selectedSyncFloorSet.delete(f.floor); }); renderKtSyncFloorList(); }\nfunction quickSyncLatestFloors() { const forceResync = !!document.getElementById('kt-sync-force-resync')?.checked; closeKtSyncFloorModal(); postToHost({ type: 'S26_KT_SYNC_STORY', forceResync }); }\nfunction confirmSyncSelectedFloors() {\n    const picked = Array.from(selectedSyncFloorSet).sort((a, b) => a - b);\n    if (!picked.length) return;\n    const forceResync = !!document.getElementById('kt-sync-force-resync')?.checked;\n    closeKtSyncFloorModal();\n    postToHost({ type: 'S26_KT_SYNC_STORY', selectedFloors: picked, forceResync });\n}\nlet pushBannerTimer = null;\nlet pushBannerTargetContactId = '';\n\nfunction requestCharProactiveMsg(targetContactId = '') {\n    if (appState.isGenerating) return;\n    if (!isApiConfigured(appState.settings)) {\n        alert('请先进入「⚙️ 设置 → API连接」配置副 API 接口与模型！');\n        openApp('settings-page');\n        return;\n    }\n    const isInKtDetail = document.getElementById('kt-page')?.classList.contains('active')\n        && document.getElementById('kt-detail')?.classList.contains('active');\n    const curOpenId = isInKtDetail ? activeKakaoContactId : '';\n    if (curOpenId && (!targetContactId || targetContactId === curOpenId)) {\n        ktForceScrollBottomNext = true;\n    }\n    postToHost({\n        type: 'S26_CHAR_PROACTIVE_MSG',\n        contactId: targetContactId || '',\n        activeOpenContactId: curOpenId\n    });\n}\n\nfunction showPushBanner({ contactId = '', sender = '', preview = '', count = 1, time = '' } = {}) {\n    const el = document.getElementById('s26-push-banner');\n    if (!el || !contactId) return;\n    const isViewingSameChat = document.getElementById('kt-page')?.classList.contains('active')\n        && document.getElementById('kt-detail')?.classList.contains('active')\n        && activeKakaoContactId === contactId;\n    if (isViewingSameChat) return;\n\n    pushBannerTargetContactId = contactId;\n    const av = renderAvatarBoxStyleAndText(sender || appState.charName || 'TA', '');\n    const avEl = document.getElementById('s26-push-av');\n    if (avEl) { avEl.setAttribute('style', av.style); avEl.innerHTML = av.text; }\n    const senderEl = document.getElementById('s26-push-sender');\n    if (senderEl) senderEl.textContent = shortMemberName(sender || appState.charName || 'TA');\n    const tagEl = document.getElementById('s26-push-tag');\n    if (tagEl) tagEl.textContent = count > 1 ? `微信 · ${count}条新消息` : `微信 · ${time || '刚刚'}`;\n    const txtEl = document.getElementById('s26-push-text');\n    if (txtEl) txtEl.textContent = preview || '发来了一条新消息';\n\n    el.classList.add('show');\n    if (pushBannerTimer) clearTimeout(pushBannerTimer);\n    pushBannerTimer = setTimeout(() => { hidePushBanner(); }, 6500);\n}\n\nfunction hidePushBanner() {\n    if (pushBannerTimer) { clearTimeout(pushBannerTimer); pushBannerTimer = null; }\n    document.getElementById('s26-push-banner')?.classList.remove('show');\n}\n\nfunction onClickPushBanner() {\n    const targetId = pushBannerTargetContactId;\n    hidePushBanner();\n    if (!targetId) return;\n    openApp('kt-page');\n    switchKakaoTab('chats');\n    openKakaoChat(targetId, false);\n}\n\nfunction requestSingleChatGenerate() {\n    if (!activeKakaoContactId || appState.isGenerating) return;\n    const contact = (appState.ktStore?.contacts || []).find(c => c.id === activeKakaoContactId);\n    const dir = prompt(`为「${contact?.name || '当前聊天'}」单独生成后续聊天记录（可选填剧情方向，留空直接生成）：`, '');\n    if (dir !== null) postToHost({ type: 'S26_KT_GENERATE_CHAT', contactId: activeKakaoContactId, direction: dir.trim() });\n}\n\nfunction getCurrentKtTimeStr() {\n    const d = new Date();\n    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;\n}\nfunction countTrailingUserMsgs(msgs) {\n    if (!Array.isArray(msgs) || !msgs.length) return 0;\n    let cnt = 0;\n    for (let i = msgs.length - 1; i >= 0; i--) {\n        const m = msgs[i];\n        if (!m) break;\n        if (m.kind === 'date' || m.kind === 'system') continue;\n        if (m.source === 'user' || isSenderMe(m.sender, m.avatar)) cnt += 1; else break;\n    }\n    return cnt;\n}\nfunction setKtComposerModeForChat(contact, msgs) {\n    const isDuo = !!contact?.isDuo;\n    ['kt-btn-rich-drawer', 'kt-btn-sticker-drawer', 'kt-stage-btn'].forEach(id => { const el = document.getElementById(id); if (el) el.style.display = isDuo ? 'none' : 'inline-flex'; });\n    if (isDuo) closeKtComposerDrawers();\n    if (document.getElementById('kt-send-icon')) document.getElementById('kt-send-icon').innerHTML = isDuo ? KT_SEND_SPARKLE_HTML : KT_SEND_PLANE_SVG;\n    if (document.getElementById('kt-send-btn')) document.getElementById('kt-send-btn').title = isDuo ? '生成双人私聊后续对话' : '确认发送并让对方回复';\n    if (document.getElementById('kt-typing-text')) document.getElementById('kt-typing-text').textContent = contact?.isGroup ? '群成员正在输入...' : '对方正在输入...';\n}\nfunction closeKtComposerDrawers() {\n    ktComposerDrawerMode = '';\n    document.getElementById('kt-rich-drawer')?.classList.remove('open');\n    document.getElementById('kt-sticker-drawer')?.classList.remove('open');\n    document.getElementById('kt-btn-rich-drawer')?.classList.remove('active');\n    document.getElementById('kt-btn-sticker-drawer')?.classList.remove('active');\n}\nfunction toggleKtComposerDrawer(mode) {\n    if (ktComposerDrawerMode === mode) { closeKtComposerDrawers(); return; }\n    ktComposerDrawerMode = mode;\n    document.getElementById('kt-rich-drawer')?.classList.toggle('open', mode === 'rich');\n    document.getElementById('kt-sticker-drawer')?.classList.toggle('open', mode === 'sticker');\n    document.getElementById('kt-btn-rich-drawer')?.classList.toggle('active', mode === 'rich');\n    document.getElementById('kt-btn-sticker-drawer')?.classList.toggle('active', mode === 'sticker');\n    if (mode === 'sticker') renderKtStickerPicker();\n}\nfunction renderKtStickerPicker() {\n    const tabsEl = document.getElementById('kt-stk-tabs'), gridEl = document.getElementById('kt-stk-grid');\n    if (!tabsEl || !gridEl) return;\n    const disabledBuiltins = new Set(Array.isArray(appState.settings?.disabledBuiltinIds) ? appState.settings.disabledBuiltinIds : []);\n    const builtins = (appState.builtinStickers || []).filter(s => !disabledBuiltins.has(s.id)).map(s => ({ id: s.id, name: s.name, src: resolveStickerSrc(s.id), tabKey: 'builtin' }));\n    const groups = Array.isArray(appState.assets?.stickerGroups) && appState.assets.stickerGroups.length ? appState.assets.stickerGroups : [{ id: 'default', name: '自定义', enabled: true }];\n    const customList = (appState.assets?.customStickers || []).map(s => ({ id: s.id, name: s.name || '表情', src: s.src || resolveStickerSrc(s.id), tabKey: 'grp:' + (s.group || 'default') }));\n    const tabs = [{ key: 'all', label: `全部 (${builtins.length + customList.length})` }];\n    if (builtins.length) tabs.push({ key: 'builtin', label: `内置 (${builtins.length})` });\n    for (const g of groups) { const cnt = customList.filter(s => s.tabKey === 'grp:' + g.id).length; if (cnt > 0) tabs.push({ key: 'grp:' + g.id, label: `${g.name} (${cnt})` }); }\n    if (!tabs.some(t => t.key === ktStickerPickerTab)) ktStickerPickerTab = 'all';\n    tabsEl.innerHTML = tabs.map(t => `<button type=\"button\" class=\"kt-stk-tab ${t.key === ktStickerPickerTab ? 'active' : ''}\" onclick=\"switchKtStickerTab('${escapeHtml(t.key).replace(/'/g, \"\\\\'\")}')\">${escapeHtml(t.label)}</button>`).join('');\n    const allItems = [...customList, ...builtins];\n    const visible = ktStickerPickerTab === 'all' ? allItems : allItems.filter(s => s.tabKey === ktStickerPickerTab);\n    gridEl.innerHTML = visible.length\n        ? visible.map(s => `<button type=\"button\" class=\"kt-stk-cell\" onclick=\"sendKtStickerToScreen('${escapeHtml(s.id).replace(/'/g, \"\\\\'\")}', '${escapeHtml(s.name).replace(/'/g, \"\\\\'\")}')\" title=\"点击发到屏幕（不触发回复）\"><img src=\"${escapeHtml(s.src)}\" alt=\"${escapeHtml(s.name)}\" loading=\"lazy\"><span>${escapeHtml(s.name)}</span></button>`).join('')\n        : '<div style=\"grid-column:1/-1;text-align:center;padding:24px 10px;font-size:11.5px;color:#889;\">暂无可用表情包，可在「设置 → 表情包」添加</div>';\n}\nfunction switchKtStickerTab(tabKey) { ktStickerPickerTab = tabKey || 'all'; renderKtStickerPicker(); }\nfunction sendKtStickerToScreen(stickerId, stickerName) {\n    if (!activeKakaoContactId || !stickerId) return;\n    const cleanName = String(stickerName || '表情').replace(/[|\\[\\]]/g, '').trim() || '表情';\n    ktForceScrollBottomNext = true;\n    postToHost({ type: 'S26_KT_STAGE_MSG', contactId: activeKakaoContactId, msgPayload: { kind: 'text', text: `[bqb:${stickerId}:${cleanName}]`, time: getCurrentKtTimeStr() } });\n}\nfunction stageKTMessage() {\n    const inputEl = document.getElementById('kt-input'), text = (inputEl?.value || '').trim();\n    if (!activeKakaoContactId) return;\n    if ((appState.ktStore?.contacts || []).find(c => c.id === activeKakaoContactId)?.isDuo) { triggerKTReply(); return; }\n    if (!text) return;\n    inputEl.value = ''; ktForceScrollBottomNext = true;\n    postToHost({ type: 'S26_KT_STAGE_MSG', contactId: activeKakaoContactId, msgPayload: { kind: 'text', text, time: getCurrentKtTimeStr() } });\n}\nfunction triggerKTReply() {\n    if (!activeKakaoContactId || appState.isGenerating) return;\n    const inputEl = document.getElementById('kt-input'), text = (inputEl?.value || '').trim();\n    const curContact = (appState.ktStore?.contacts || []).find(c => c.id === activeKakaoContactId);\n    if (curContact?.isDuo) { if (inputEl) inputEl.value = ''; postToHost({ type: 'S26_KT_GENERATE_CHAT', contactId: activeKakaoContactId, direction: text }); return; }\n    const thread = appState.ktStore?.threads?.[activeKakaoContactId] || { messages: [] };\n    if (!text && countTrailingUserMsgs(thread.messages || []) === 0 && (thread.messages || []).length === 0) { alert('请先输入想说的话、发表情包或富媒体消息，再点纸飞机发送给对方。'); return; }\n    if (inputEl && text) inputEl.value = '';\n    closeKtComposerDrawers(); ktForceScrollBottomNext = true;\n    postToHost({ type: 'S26_KT_TRIGGER_REPLY', contactId: activeKakaoContactId, pendingText: text, timeStr: getCurrentKtTimeStr() });\n}\nfunction sendKTMessage() { triggerKTReply(); }\ndocument.getElementById('kt-input').addEventListener('keydown', (e) => {\n    if (e.key === 'Enter' && !e.shiftKey) {\n        e.preventDefault();\n        if ((appState.ktStore?.contacts || []).find(c => c.id === activeKakaoContactId)?.isDuo) triggerKTReply();\n        else stageKTMessage();\n    }\n});\nfunction openKtRichModal(kind) {\n    if (!activeKakaoContactId) return;\n    ktActiveRichKind = kind; closeKtComposerDrawers();\n    const titleEl = document.getElementById('kt-rich-modal-title'), bodyEl = document.getElementById('kt-rich-form-body');\n    if (!bodyEl) return;\n    if (kind === 'photo') {\n        if (titleEl) titleEl.textContent = '🖼️ 发送照片卡片';\n        bodyEl.innerHTML = `<div class=\"kt-rich-field\"><label>照片画面内容描述（对方能读到你拍了什么）</label><textarea id=\"kt-rich-photo-desc\" placeholder=\"例如：练习室镜子前的自拍，手边放着一杯冰美式和刚拆封的歌词本\"></textarea></div>`;\n    } else if (kind === 'voice') {\n        if (titleEl) titleEl.textContent = '🎙️ 发送语音消息';\n        bodyEl.innerHTML = `<div class=\"kt-rich-field\"><label>语音内容（对方听到的文字，点气泡可展开查看）</label><textarea id=\"kt-rich-voice-text\" placeholder=\"例如：喂？彩排结束了吗，我在保姆车这边等你哦\"></textarea></div><div class=\"kt-rich-field\"><label>语音时长（留空自动估算，如 6''）</label><input type=\"text\" id=\"kt-rich-voice-dur\" placeholder=\"留空自动估算，或手动填 8''\"></div>`;\n    } else if (kind === 'location') {\n        if (titleEl) titleEl.textContent = '📍 发送定位卡片';\n        bodyEl.innerHTML = `<div class=\"kt-rich-field\"><label>具体地点名称（必填）</label><input type=\"text\" id=\"kt-rich-loc-title\" placeholder=\"例如：北京三里屯太古里 / 朝阳大悦城\"></div><div class=\"kt-rich-field\"><label>所在区域 / 街道（选填）</label><input type=\"text\" id=\"kt-rich-loc-region\" placeholder=\"例如：北京-朝阳区 / 上海-静安区\" value=\"北京-朝阳区\"></div>`;\n    } else if (kind === 'transfer') {\n        if (titleEl) titleEl.textContent = '💸 发送转账卡片';\n        bodyEl.innerHTML = `<div class=\"kt-rich-field\"><label>转账金额（必填）</label><input type=\"text\" id=\"kt-rich-pay-amount\" placeholder=\"例如：¥520.00\" value=\"¥200.00\"></div><div class=\"kt-rich-field\"><label>转账备注（选填，对方能看到）</label><input type=\"text\" id=\"kt-rich-pay-note\" placeholder=\"例如：刚刚的咖啡钱！\"></div>`;\n    } else if (kind === 'quote') {\n        if (titleEl) titleEl.textContent = '↩️ 发送引用回复';\n        const recent = (appState.ktStore?.threads?.[activeKakaoContactId]?.messages || []).filter(m => m && m.kind !== 'date' && m.kind !== 'system').slice(-12).reverse();\n        const optsHtml = recent.length\n            ? recent.map((m, idx) => `<option value=\"${idx}\">${escapeHtml(isSenderMe(m.sender, m.avatar) ? (appState.userName || '我') : shortMemberName(m.sender || ''))}: ${kakaoPreviewText(m, false).replace(/<[^>]+>/g, '').slice(0, 36)}</option>`).join('')\n            : '<option value=\"\">（当前无历史消息可引用）</option>';\n        bodyEl.innerHTML = `<div class=\"kt-rich-field\"><label>选择要引用的消息</label><select id=\"kt-rich-quote-idx\">${optsHtml}</select></div><div class=\"kt-rich-field\"><label>你的回复内容</label><textarea id=\"kt-rich-quote-reply\" placeholder=\"输入回复这句话的内容...\"></textarea></div>`;\n    }\n    document.getElementById('kt-rich-modal')?.classList.add('open');\n    setTimeout(() => bodyEl.querySelector('textarea, input')?.focus(), 50);\n}\nfunction closeKtRichModal() { ktActiveRichKind = ''; document.getElementById('kt-rich-modal')?.classList.remove('open'); }\nfunction submitKtRichMessage(alsoTriggerReply = false) {\n    if (!activeKakaoContactId || !ktActiveRichKind) return;\n    const time = getCurrentKtTimeStr();\n    let msgPayload = null;\n    if (ktActiveRichKind === 'photo') {\n        const desc = (document.getElementById('kt-rich-photo-desc')?.value || '').trim(); if (!desc) { alert('请填写照片画面描述'); return; }\n        msgPayload = { kind: 'text', text: `╒═════ ${desc} ╘═════`, time };\n    } else if (ktActiveRichKind === 'voice') {\n        const text = (document.getElementById('kt-rich-voice-text')?.value || '').trim(); if (!text) { alert('请填写语音内容'); return; }\n        let dur = (document.getElementById('kt-rich-voice-dur')?.value || '').trim();\n        if (!dur) dur = `${Math.max(2, Math.min(59, Math.round(text.length / 3.5)))}''`;\n        else if (/^\\d+$/.test(dur)) dur = `${dur}''`;\n        msgPayload = { kind: 'voice', duration: dur, text, time };\n    } else if (ktActiveRichKind === 'location') {\n        const locTitle = (document.getElementById('kt-rich-loc-title')?.value || '').trim(), locRegion = (document.getElementById('kt-rich-loc-region')?.value || '').trim();\n        if (!locTitle) { alert('请填写具体地点名称'); return; }\n        msgPayload = { kind: 'location', locRegion, locTitle, text: locTitle, time };\n    } else if (ktActiveRichKind === 'transfer') {\n        const amount = (document.getElementById('kt-rich-pay-amount')?.value || '').trim(), note = (document.getElementById('kt-rich-pay-note')?.value || '').trim();\n        if (!amount) { alert('请填写转账金额'); return; }\n        msgPayload = { kind: 'transfer', amount, note, text: note, time };\n    } else if (ktActiveRichKind === 'quote') {\n        const reply = (document.getElementById('kt-rich-quote-reply')?.value || '').trim(), idxStr = document.getElementById('kt-rich-quote-idx')?.value;\n        if (!reply) { alert('请填写回复内容'); return; }\n        const recent = (appState.ktStore?.threads?.[activeKakaoContactId]?.messages || []).filter(m => m && m.kind !== 'date' && m.kind !== 'system').slice(-12).reverse();\n        const picked = idxStr !== '' ? recent[Number(idxStr)] : null;\n        if (!picked) { alert('当前没有可引用的消息'); return; }\n        const qSender = isSenderMe(picked.sender, picked.avatar) ? (appState.userName || '我') : (picked.sender || '');\n        let qType = '文字', qContent = String(picked.text || '');\n        if (picked.kind === 'voice') { qType = '语音'; qContent = picked.duration || \"5''\"; }\n        else if (picked.kind === 'location') { qType = '定位'; qContent = picked.locTitle || picked.locRegion || '定位'; }\n        else if (picked.kind === 'transfer') { qType = '转账'; qContent = picked.amount || '转账'; }\n        else if (qContent.includes('╒═════')) { qType = '图片'; qContent = qContent.replace(/╒═════|╘═════/g, '').trim().slice(0, 32); }\n        else qContent = qContent.replace(/\\[bqb:([^|\\]]+):([^\\]]+)\\]/g, '[$2]').trim().slice(0, 40);\n        msgPayload = { kind: 'quote', quoteSender: qSender, quoteType: qType, quoteContent: qContent, text: reply, time };\n    }\n    if (!msgPayload) return;\n    closeKtRichModal(); ktForceScrollBottomNext = true;\n    if (alsoTriggerReply) postToHost({ type: 'S26_KT_TRIGGER_REPLY', contactId: activeKakaoContactId, pendingPayload: msgPayload, timeStr: time });\n    else postToHost({ type: 'S26_KT_STAGE_MSG', contactId: activeKakaoContactId, msgPayload });\n}\n\nfunction getKtTheme() { return { ...DEFAULT_KT_THEME, ...(appState.settings?.ktTheme || {}) }; }\nfunction computeKpBubbleColors(hex, alpha, autoText, manualFg) {\n    const { r, g, b } = hexToRgb(hex || '#ffffff');\n    const isDark = (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.52;\n    const fg = autoText ? (isDark ? '#f2f5fc' : '#1f222d') : (manualFg || (isDark ? '#f2f5fc' : '#1f222d'));\n    const cn = isDark ? 'rgba(232, 238, 255, 0.72)' : 'rgba(62, 66, 78, 0.68)';\n    const a = Number(Math.min(1, Math.max(0.55, alpha)).toFixed(2));\n    return { bg: `rgba(${r},${g},${b},${a})`, fg, cn, sub: isDark ? 'rgba(255,255,255,0.10)' : 'rgba(20,24,36,0.07)', bd: isDark ? 'rgba(255,255,255,0.14)' : `rgba(${Math.max(0, r - 28)},${Math.max(0, g - 28)},${Math.max(0, b - 28)},0.30)` };\n}\nfunction applyKtThemeToDOM() {\n    const t = getKtTheme();\n    const bgLayer = document.getElementById('kt-chat-bg-layer'), veilLayer = document.getElementById('kt-chat-bg-veil'), chatArea = document.getElementById('kakao-chat');\n    const customImg = appState.assets?.ktBgDataUrl || t.bgUrl || '';\n    const isDarkMode = document.body.classList.contains('dark-mode');\n    const isDarkPreset = t.presetId === 'dark_cocoa' || t.presetId === 'stage_night';\n    const useAutoDarkBg = isDarkMode && !customImg && (!t.presetId || t.presetId === 'kkt_sky');\n    if (bgLayer) {\n        if (customImg) { bgLayer.style.backgroundImage = `url(\"${customImg.replace(/\"/g, '\\\\\"')}\")`; bgLayer.style.backgroundSize = 'cover'; bgLayer.style.backgroundPosition = 'center'; }\n        else if (useAutoDarkBg) bgLayer.style.backgroundImage = 'linear-gradient(160deg, #131724 0%, #1c2235 100%)';\n        else bgLayer.style.backgroundImage = `linear-gradient(160deg, ${t.color1 || '#B2C7D9'} 0%, ${t.color2 || '#C6D8E8'} 100%)`;\n        bgLayer.style.filter = Number(t.bgBlur) > 0 ? `blur(${Number(t.bgBlur)}px)` : 'none';\n        bgLayer.style.transform = Number(t.bgBlur) > 0 ? 'scale(1.06)' : 'none';\n    }\n    if (veilLayer) {\n        const op = Math.min(Math.max(0, Number(t.veilOpacity ?? 8)), 85) / 100;\n        veilLayer.style.background = (useAutoDarkBg || isDarkPreset) ? `rgba(12, 16, 28, ${Math.min(op, 0.35).toFixed(2)})` : `rgba(255, 255, 255, ${op.toFixed(2)})`;\n    }\n    if (chatArea) {\n        chatArea.style.setProperty('--kt-font-size', (Number(t.fontSize) || 13.5) + 'px');\n        chatArea.classList.toggle('kt-dark-bg', useAutoDarkBg || isDarkPreset);\n        const shape = ['classic', 'pill', 'glass'].includes(t.bubbleShape) ? t.bubbleShape : 'classic';\n        chatArea.classList.remove('kp-style-classic', 'kp-style-pill', 'kp-style-glass');\n        chatArea.classList.add(`kp-style-${shape}`);\n        const alpha = Math.min(100, Math.max(60, Number(t.bubbleOpacity ?? 96))) / 100, autoTxt = t.bubbleAutoText !== false, useDarkAutoBub = isDarkMode && !t.bubbleCustomEnabled;\n        const meP = computeKpBubbleColors(useDarkAutoBub ? '#2b6e42' : (t.meBubbleColor || '#95EC69'), alpha, autoTxt, t.meTextColor);\n        const chP = computeKpBubbleColors(useDarkAutoBub ? '#252a3b' : (t.charBubbleColor || '#FFFFFF'), alpha, autoTxt, t.charTextColor);\n        const otP = computeKpBubbleColors(useDarkAutoBub ? '#212636' : (t.otherBubbleColor || '#F6F7F9'), alpha, autoTxt, t.otherTextColor);\n        [['me', meP], ['char', chP], ['other', otP]].forEach(([k, p]) => {\n            chatArea.style.setProperty(`--kp-bub-${k}-bg`, p.bg);\n            chatArea.style.setProperty(`--kp-bub-${k}-fg`, p.fg);\n            chatArea.style.setProperty(`--kp-bub-${k}-cn`, p.cn);\n            chatArea.style.setProperty(`--kp-bub-${k}-sub`, p.sub);\n            chatArea.style.setProperty(`--kp-bub-${k}-bd`, p.bd);\n        });\n    }\n}\nfunction updateKtBubblePreviewStrip(t) {\n    const alpha = Math.min(100, Math.max(60, Number(t.bubbleOpacity ?? 96))) / 100, autoTxt = t.bubbleAutoText !== false;\n    const radius = t.bubbleShape === 'pill' ? '18px' : '13px';\n    [['kt-bp-me', computeKpBubbleColors(t.meBubbleColor || '#FEE500', alpha, autoTxt, t.meTextColor)],\n     ['kt-bp-char', computeKpBubbleColors(t.charBubbleColor || '#FFFFFF', alpha, autoTxt, t.charTextColor)],\n     ['kt-bp-other', computeKpBubbleColors(t.otherBubbleColor || '#F6F7F9', alpha, autoTxt, t.otherTextColor)]].forEach(([id, p]) => {\n        const el = document.getElementById(id);\n        if (el) { el.style.background = p.bg; el.style.color = p.fg; el.style.borderColor = p.bd; el.style.borderRadius = radius; }\n    });\n}\nfunction renderKtThemeUI() {\n    const t = getKtTheme();\n    const grid = document.getElementById('kt-bg-presets');\n    if (grid) grid.innerHTML = KT_BG_PRESETS.map(p => `<button type=\"button\" class=\"kt-preset-chip ${t.presetId === p.id ? 'active' : ''}\" onclick=\"selectKtBgPreset('${p.id}')\"><span class=\"kt-preset-swatch\" style=\"background:linear-gradient(135deg,${p.c1},${p.c2});\"></span><span>${escapeHtml(p.name)}</span></button>`).join('');\n    if (document.getElementById('kt-bg-c1')) document.getElementById('kt-bg-c1').value = t.color1 || '#B2C7D9';\n    if (document.getElementById('kt-bg-c2')) document.getElementById('kt-bg-c2').value = t.color2 || '#C6D8E8';\n    const url = document.getElementById('kt-bg-url'); if (url && document.activeElement !== url) url.value = t.bgUrl || '';\n    if (document.getElementById('kt-bg-veil')) document.getElementById('kt-bg-veil').value = t.veilOpacity ?? 8;\n    if (document.getElementById('kt-bg-blur')) document.getElementById('kt-bg-blur').value = t.bgBlur ?? 0;\n    if (document.getElementById('kt-font-size')) document.getElementById('kt-font-size').value = t.fontSize ?? 13.5;\n    if (document.getElementById('kt-veil-val')) document.getElementById('kt-veil-val').textContent = `${t.veilOpacity ?? 8}%`;\n    if (document.getElementById('kt-blur-val')) document.getElementById('kt-blur-val').textContent = `${t.bgBlur ?? 0}px`;\n    if (document.getElementById('kt-font-val')) document.getElementById('kt-font-val').textContent = `${t.fontSize ?? 13.5}px`;\n    document.querySelectorAll('#kp-shape-grid .kp-shape-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-shape') === (t.bubbleShape || 'classic')));\n    const bubGrid = document.getElementById('kt-bubble-presets'), activeBubId = t.bubbleCustomEnabled ? (t.bubblePresetId || 'custom') : 'classic_kkt';\n    if (bubGrid) bubGrid.innerHTML = KT_BUBBLE_PRESETS.map(p => `<button type=\"button\" class=\"kt-preset-chip ${activeBubId === p.id ? 'active' : ''}\" onclick=\"selectKtBubblePreset('${p.id}')\"><span class=\"kt-preset-swatch\" style=\"background:linear-gradient(135deg,${p.char} 50%,${p.me} 50%);\"></span><span>${escapeHtml(p.name)}</span></button>`).join('');\n    const bubBadge = document.getElementById('kt-bubble-badge');\n    if (bubBadge) bubBadge.textContent = !t.bubbleCustomEnabled ? '💚 经典微信绿' : (KT_BUBBLE_PRESETS.find(x => x.id === t.bubblePresetId)?.name || '🎨 自定义气泡');\n    const autoTxt = t.bubbleAutoText !== false;\n    if (document.getElementById('kt-bub-me')) document.getElementById('kt-bub-me').value = t.meBubbleColor || '#FEE500';\n    if (document.getElementById('kt-bub-char')) document.getElementById('kt-bub-char').value = t.charBubbleColor || '#FFFFFF';\n    if (document.getElementById('kt-bub-other')) document.getElementById('kt-bub-other').value = t.otherBubbleColor || '#F6F7F9';\n    if (document.getElementById('kt-bub-auto-text')) document.getElementById('kt-bub-auto-text').checked = autoTxt;\n    if (document.getElementById('kt-bub-text-colors-wrap')) document.getElementById('kt-bub-text-colors-wrap').style.display = autoTxt ? 'none' : 'grid';\n    if (document.getElementById('kt-bub-me-fg')) document.getElementById('kt-bub-me-fg').value = t.meTextColor || '#1f1f1f';\n    if (document.getElementById('kt-bub-char-fg')) document.getElementById('kt-bub-char-fg').value = t.charTextColor || '#1f1f1f';\n    if (document.getElementById('kt-bub-other-fg')) document.getElementById('kt-bub-other-fg').value = t.otherTextColor || '#1f1f1f';\n    const bubOp = Number(t.bubbleOpacity ?? 96);\n    if (document.getElementById('kt-bub-opacity')) document.getElementById('kt-bub-opacity').value = bubOp;\n    if (document.getElementById('kt-bub-op-val')) document.getElementById('kt-bub-op-val').textContent = `${bubOp}%`;\n    updateKtBubblePreviewStrip(t);\n    const profiles = Array.isArray(appState.assets?.ktThemeProfiles) ? appState.assets.ktThemeProfiles : [];\n    if (document.getElementById('kt-theme-profile-count')) document.getElementById('kt-theme-profile-count').textContent = `${profiles.length} 个方案`;\n    const sel = document.getElementById('kt-theme-profile-select');\n    if (sel) sel.innerHTML = `<option value=\"\">-- 当前临时方案 / 选择已存方案 --</option>` + profiles.map(p => `<option value=\"${escapeHtml(p.id)}\" ${p.id === t.activeProfileId ? 'selected' : ''}>${escapeHtml(p.name)}</option>`).join('');\n    renderKtAvatarManagerUI();\n}\nfunction saveKtThemeNow(msgText = '') {\n    applyKtThemeToDOM(); renderKtThemeUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    if (msgText && document.getElementById('kt-theme-status')) document.getElementById('kt-theme-status').textContent = msgText;\n}\nfunction selectKtBgPreset(presetId) {\n    const p = KT_BG_PRESETS.find(x => x.id === presetId); if (!p) return;\n    appState.settings.ktTheme = { ...getKtTheme(), presetId: p.id, color1: p.c1, color2: p.c2, bgUrl: '', veilOpacity: p.veil, bgBlur: p.blur };\n    if (appState.assets.ktBgDataUrl) { appState.assets.ktBgDataUrl = ''; postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets }); }\n    saveKtThemeNow(`✅ 已应用聊天背景「${p.name}」`);\n}\nfunction onKtThemeInputChange() {\n    appState.settings.ktTheme = { ...getKtTheme(), presetId: 'custom', color1: document.getElementById('kt-bg-c1')?.value || '#B2C7D9', color2: document.getElementById('kt-bg-c2')?.value || '#C6D8E8', bgUrl: (document.getElementById('kt-bg-url')?.value || '').trim(), veilOpacity: Number(document.getElementById('kt-bg-veil')?.value ?? 8), bgBlur: Number(document.getElementById('kt-bg-blur')?.value ?? 0), fontSize: Number(document.getElementById('kt-font-size')?.value ?? 13.5) };\n    saveKtThemeNow('✅ KKT 聊天背景已保存并生效');\n}\nfunction handleKtBgUpload(input) {\n    const file = input?.files?.[0]; if (!file) return;\n    const reader = new FileReader();\n    reader.onload = () => { appState.assets.ktBgDataUrl = String(reader.result || ''); appState.settings.ktTheme = { ...getKtTheme(), presetId: 'custom_img' }; postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets }); saveKtThemeNow('✅ 已上传本地聊天背景图'); };\n    reader.readAsDataURL(file); input.value = '';\n}\nfunction clearKtBgImage() { appState.assets.ktBgDataUrl = ''; appState.settings.ktTheme = { ...getKtTheme(), bgUrl: '' }; postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets }); saveKtThemeNow('✅ 已清除聊天背景图'); }\nfunction selectKtBubbleShape(shape) { appState.settings.ktTheme = { ...getKtTheme(), bubbleShape: shape }; saveKtThemeNow('✅ 已切换聊天气泡造型'); }\nfunction selectKtBubblePreset(presetId) {\n    const p = KT_BUBBLE_PRESETS.find(x => x.id === presetId); if (!p) return;\n    if (p.isDefault) { resetKtBubbleColors(); return; }\n    appState.settings.ktTheme = { ...getKtTheme(), bubbleCustomEnabled: true, bubblePresetId: p.id, meBubbleColor: p.me, charBubbleColor: p.char, otherBubbleColor: p.other, bubbleAutoText: true, bubbleOpacity: p.op ?? 94 };\n    saveKtThemeNow(`✅ 已应用气泡配色「${p.name}」`);\n}\nfunction onKtBubbleColorInput(shouldSave = true) {\n    appState.settings.ktTheme = { ...getKtTheme(), bubbleCustomEnabled: true, bubblePresetId: 'custom', meBubbleColor: document.getElementById('kt-bub-me')?.value || '#FEE500', charBubbleColor: document.getElementById('kt-bub-char')?.value || '#FFFFFF', otherBubbleColor: document.getElementById('kt-bub-other')?.value || '#F6F7F9', bubbleAutoText: !!document.getElementById('kt-bub-auto-text')?.checked, meTextColor: document.getElementById('kt-bub-me-fg')?.value || '#1f1f1f', charTextColor: document.getElementById('kt-bub-char-fg')?.value || '#1f1f1f', otherTextColor: document.getElementById('kt-bub-other-fg')?.value || '#1f1f1f', bubbleOpacity: Number(document.getElementById('kt-bub-opacity')?.value ?? 96) };\n    if (shouldSave) saveKtThemeNow('✅ 聊天气泡配色已保存并实时生效');\n    else { applyKtThemeToDOM(); if (document.getElementById('kt-bub-op-val')) document.getElementById('kt-bub-op-val').textContent = `${appState.settings.ktTheme.bubbleOpacity}%`; updateKtBubblePreviewStrip(appState.settings.ktTheme); }\n}\nfunction resetKtBubbleColors() {\n    appState.settings.ktTheme = { ...getKtTheme(), bubbleCustomEnabled: false, bubblePresetId: 'classic_kkt', meBubbleColor: '#95EC69', meTextColor: '#191919', charBubbleColor: '#FFFFFF', charTextColor: '#191919', otherBubbleColor: '#FFFFFF', otherTextColor: '#191919', bubbleAutoText: true, bubbleOpacity: 98 };\n    saveKtThemeNow('✅ 已恢复为经典微信绿白气泡配色');\n}\nfunction onSwitchKtThemeProfile() {\n    const id = document.getElementById('kt-theme-profile-select')?.value || '', t = getKtTheme();\n    t.activeProfileId = id;\n    if (!id) { appState.settings.ktTheme = t; saveKtThemeNow(); return; }\n    const found = (appState.assets?.ktThemeProfiles || []).find(p => p.id === id); if (!found) return;\n    appState.settings.ktTheme = { ...DEFAULT_KT_THEME, ...(found.ktTheme || {}), activeProfileId: id };\n    appState.assets.ktBgDataUrl = found.ktBgDataUrl || '';\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    saveKtThemeNow(`✅ 已切换到 KKT 美化方案「${found.name}」`);\n}\nfunction createKtThemeProfile() {\n    const name = prompt('请输入微信美化方案名称：', '经典微信绿方案'); if (!name || !name.trim()) return;\n    const id = 'kttheme_' + Date.now();\n    if (!Array.isArray(appState.assets.ktThemeProfiles)) appState.assets.ktThemeProfiles = [];\n    const cur = getKtTheme(); cur.activeProfileId = id;\n    appState.assets.ktThemeProfiles.push({ id, name: name.trim(), ktTheme: { ...cur }, ktBgDataUrl: appState.assets.ktBgDataUrl || '' });\n    appState.settings.ktTheme = cur;\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    saveKtThemeNow(`✅ 已保存 KKT 美化方案「${name.trim()}」`);\n}\nfunction updateKtThemeProfile() {\n    const t = getKtTheme(); if (!t.activeProfileId) { createKtThemeProfile(); return; }\n    const target = (appState.assets?.ktThemeProfiles || []).find(p => p.id === t.activeProfileId); if (!target) { createKtThemeProfile(); return; }\n    target.ktTheme = { ...t }; target.ktBgDataUrl = appState.assets.ktBgDataUrl || '';\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    saveKtThemeNow(`✅ 已更新 KKT 美化方案「${target.name}」`);\n}\nfunction renameKtThemeProfile() {\n    const t = getKtTheme(); if (!t.activeProfileId) { alert('请先在下拉框中选择一个已保存的 KKT 美化方案。'); return; }\n    const target = (appState.assets?.ktThemeProfiles || []).find(p => p.id === t.activeProfileId); if (!target) return;\n    const nextName = prompt('请输入新的 KKT 美化方案名称：', target.name || ''); if (nextName === null) return;\n    const clean = nextName.trim().slice(0, 28); if (!clean || clean === target.name) return;\n    target.name = clean;\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    saveKtThemeNow(`✅ KKT 美化方案已重命名为「${clean}」`);\n}\nfunction deleteKtThemeProfile() {\n    const t = getKtTheme(); if (!t.activeProfileId) { alert('请先选择一个已保存的 KKT 美化方案。'); return; }\n    if (!confirm('确定删除该 KKT 美化方案吗？')) return;\n    appState.assets.ktThemeProfiles = (appState.assets.ktThemeProfiles || []).filter(p => p.id !== t.activeProfileId);\n    t.activeProfileId = ''; appState.settings.ktTheme = t;\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    saveKtThemeNow('✅ 已删除该 KKT 美化方案');\n}\n\nfunction compressAvatarSquareDataUrl(file, size = 220) {\n    return new Promise((resolve, reject) => {\n        const reader = new FileReader();\n        reader.onload = () => {\n            const img = new Image();\n            img.onload = () => {\n                const side = Math.min(img.width, img.height), sx = Math.max(0, Math.floor((img.width - side) / 2)), sy = Math.max(0, Math.floor((img.height - side) / 2));\n                const canvas = document.createElement('canvas'); canvas.width = size; canvas.height = size;\n                canvas.getContext('2d').drawImage(img, sx, sy, side, side, 0, 0, size, size);\n                let dataUrl = ''; try { dataUrl = canvas.toDataURL('image/webp', 0.88); } catch {}\n                if (!dataUrl || !dataUrl.startsWith('data:image/webp')) dataUrl = canvas.toDataURL('image/jpeg', 0.88);\n                resolve(dataUrl);\n            };\n            img.onerror = () => reject(new Error('图片解码失败'));\n            img.src = reader.result;\n        };\n        reader.onerror = () => reject(new Error('文件读取失败'));\n        reader.readAsDataURL(file);\n    });\n}\nfunction renderKtAvatarManagerUI() {\n    const listEl = document.getElementById('kt-avatar-mgr-list'), badgeEl = document.getElementById('kt-avatar-custom-count');\n    const map = (appState.assets && typeof appState.assets.customAvatars === 'object' && appState.assets.customAvatars) ? appState.assets.customAvatars : {};\n    const customKeys = Object.keys(map).filter(k => !!map[k]);\n    if (badgeEl) badgeEl.textContent = `已自定义 ${customKeys.length} 个`;\n    if (!listEl) return;\n    const entries = [], seen = new Set();\n    const pushEntry = (key, label, previewSender, explicitAvatar = '') => {\n        if (!key || seen.has(key)) return;\n        seen.add(key);\n        entries.push({ key, label, av: renderAvatarBoxStyleAndText(previewSender, explicitAvatar), isCustom: !!map[key] });\n    };\n    const myName = String(appState.userName || '').trim() || '我';\n    pushEntry('__USER__', myName === '我' ? '我 (User)' : `${myName}（我）`, myName, '__USER__');\n    for (const c of (appState.ktStore?.contacts || [])) {\n        if (!c || c.isGroup || c.isDuo) continue;\n        pushEntry(getCustomAvatarKeyForSender(c.name, c.avatar), c.name, c.name, c.avatar);\n    }\n    for (const c of (appState.ktStore?.contacts || [])) {\n        if (!c || (!c.isGroup && !c.isDuo)) continue;\n        for (const m of (c.members || [])) {\n            if (!m || isSenderMe(m)) continue;\n            pushEntry(getCustomAvatarKeyForSender(m, ''), m, m, '');\n        }\n    }\n    for (const ch of (appState.bubbleStore?.channels || [])) {\n        if (!ch || !ch.name) continue;\n        pushEntry(getCustomAvatarKeyForSender(ch.name, ch.avatar), `${ch.name}（Bubble）`, ch.name, ch.avatar);\n    }\n    customKeys.forEach(k => pushEntry(k, k === '__USER__' ? '我' : k, k, ''));\n    listEl.innerHTML = entries.map(item => {\n        const safeKey = escapeHtml(item.key).replace(/'/g, \"\\\\'\"), safeLbl = escapeHtml(item.label).replace(/'/g, \"\\\\'\");\n        return `<div class=\"kt-avatar-mgr-row\"><div class=\"kt-avatar-mgr-img\" style=\"${item.av.style}\">${item.av.text}</div><div class=\"kt-avatar-mgr-info\"><div class=\"kt-avatar-mgr-name\">${escapeHtml(item.label)}</div><div class=\"kt-avatar-mgr-tag ${item.isCustom ? 'custom' : ''}\">${item.isCustom ? '✅ 已使用自定义头像' : '默认头像'}</div></div><div class=\"kt-avatar-mgr-btns\"><button type=\"button\" class=\"kt-avatar-mini-btn\" onclick=\"triggerKtAvatarUpload('${safeKey}', '${safeLbl}')\">📷 上传</button><button type=\"button\" class=\"kt-avatar-mini-btn\" onclick=\"promptKtAvatarUrl('${safeKey}', '${safeLbl}')\" title=\"填写头像图片链接\">🔗</button>${item.isCustom ? `<button type=\"button\" class=\"kt-avatar-mini-btn danger\" onclick=\"resetKtCustomAvatar('${safeKey}', '${safeLbl}')\" title=\"恢复默认头像\">↺</button>` : ''}</div></div>`;\n    }).join('');\n}\nfunction saveCustomAvatarForKey(key, dataOrUrl, label = '') {\n    if (!key) return;\n    if (!appState.assets.customAvatars || typeof appState.assets.customAvatars !== 'object') appState.assets.customAvatars = {};\n    if (dataOrUrl) appState.assets.customAvatars[key] = dataOrUrl; else delete appState.assets.customAvatars[key];\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    renderKtAvatarManagerUI(); renderKakaoChatList();\n    if (activeKakaoContactId && document.getElementById('kt-detail')?.classList.contains('active')) openKakaoChat(activeKakaoContactId, true);\n    try {\n        if (typeof renderBubbleChannelList === 'function') renderBubbleChannelList();\n        if (typeof activeBubbleChannelId !== 'undefined' && activeBubbleChannelId && document.getElementById('bb-detail')?.classList.contains('active')) openBubbleChannel(activeBubbleChannelId, true);\n    } catch {}\n    if (document.getElementById('kt-theme-status')) document.getElementById('kt-theme-status').textContent = dataOrUrl ? `✅ 已更新「${label || key}」的头像并全局生效！` : `✅ 已恢复「${label || key}」为默认头像。`;\n}\n\nlet activeQuickAvKey = '';\nlet activeQuickAvLabel = '';\n\nfunction openAvatarQuickModalFromEl(el) {\n    if (!el) return;\n    const key = el.getAttribute('data-av-key') || '';\n    const label = el.getAttribute('data-av-label') || key;\n    openAvatarQuickModal(key, label);\n}\n\nfunction openActiveSingleAvatarQuickModal() {\n    const c = (appState.ktStore?.contacts || []).find(x => x.id === activeKakaoContactId && !x.isGroup && !x.isDuo);\n    if (c) openAvatarQuickModal(getCustomAvatarKeyForSender(c.name, c.avatar), shortMemberName(c.name));\n}\n\nfunction openAvatarQuickModal(key, label = '') {\n    if (!key) return;\n    activeQuickAvKey = key;\n    activeQuickAvLabel = label || (key === '__USER__' ? '我' : key);\n    const map = appState.assets?.customAvatars || {};\n    const isCustom = !!map[key];\n    const isMe = key === '__USER__';\n    const av = renderAvatarBoxStyleAndText(isMe ? (appState.userName || '我') : activeQuickAvLabel, isMe ? '__USER__' : '');\n    const titleEl = document.getElementById('s26-av-modal-title');\n    const imgEl = document.getElementById('s26-av-modal-img');\n    const nameEl = document.getElementById('s26-av-modal-name');\n    const stEl = document.getElementById('s26-av-modal-status');\n    const resetBtn = document.getElementById('btn-s26-av-quick-reset');\n    if (titleEl) titleEl.textContent = isMe ? '📷 更换我的头像' : `📷 更换「${activeQuickAvLabel}」的头像`;\n    if (imgEl) { imgEl.setAttribute('style', av.style); imgEl.innerHTML = av.text; }\n    if (nameEl) nameEl.textContent = isMe ? (appState.userName || '我') : activeQuickAvLabel;\n    if (stEl) {\n        stEl.textContent = isCustom ? '✅ 已使用自定义头像（群聊/私聊/Bubble 同步）' : '当前为默认字母头像';\n        stEl.classList.toggle('custom', isCustom);\n    }\n    if (resetBtn) resetBtn.style.display = isCustom ? 'flex' : 'none';\n    document.getElementById('s26-avatar-modal')?.classList.add('open');\n}\n\nfunction closeAvatarQuickModal() {\n    document.getElementById('s26-avatar-modal')?.classList.remove('open');\n    activeQuickAvKey = '';\n    activeQuickAvLabel = '';\n}\n\nfunction pickAvatarQuickUpload() {\n    const key = activeQuickAvKey, label = activeQuickAvLabel;\n    closeAvatarQuickModal();\n    if (key) triggerKtAvatarUpload(key, label);\n}\n\nfunction pickAvatarQuickUrl() {\n    const key = activeQuickAvKey, label = activeQuickAvLabel;\n    closeAvatarQuickModal();\n    if (key) promptKtAvatarUrl(key, label);\n}\n\nfunction pickAvatarQuickReset() {\n    const key = activeQuickAvKey, label = activeQuickAvLabel;\n    closeAvatarQuickModal();\n    if (key) resetKtCustomAvatar(key, label);\n}\n\nfunction triggerKtAvatarUpload(key, label = '') {\n    if (!key) return;\n    pendingAvatarUploadKey = key; pendingAvatarUploadLabel = label || key;\n    const inp = document.getElementById('kt-avatar-file-input'); if (inp) { inp.value = ''; inp.click(); }\n}\nasync function handleKtAvatarFileSelected(inputEl) {\n    const file = inputEl?.files?.[0], key = pendingAvatarUploadKey, label = pendingAvatarUploadLabel;\n    pendingAvatarUploadKey = ''; pendingAvatarUploadLabel = '';\n    if (!file || !key) return;\n    try { saveCustomAvatarForKey(key, await compressAvatarSquareDataUrl(file, 220), label); }\n    catch (e) { alert('头像上传失败：' + (e?.message || e)); }\n    finally { inputEl.value = ''; }\n}\nfunction promptKtAvatarUrl(key, label = '') {\n    if (!key) return;\n    const cur = appState.assets?.customAvatars?.[key] || '';\n    const url = prompt(`请输入「${label || key}」的头像图片网址（https://...）：`, /^https?:\\/\\//i.test(cur) ? cur : '');\n    if (url === null) return;\n    const clean = url.trim();\n    if (!clean) { resetKtCustomAvatar(key, label); return; }\n    if (!/^(https?:\\/\\/|data:image\\/)/i.test(clean)) { alert('请输入以 http:// 或 https:// 开头的有效图片链接。'); return; }\n    saveCustomAvatarForKey(key, clean, label);\n}\nfunction resetKtCustomAvatar(key, label = '') { if (key) saveCustomAvatarForKey(key, '', label); }\nfunction promptAddCustomAvatarCharacter() {\n    const raw = prompt('请输入要自定义头像的艺人/角色名称：');\n    if (!raw || !raw.trim()) return;\n    const key = getCustomAvatarKeyForSender(raw.trim(), '');\n    if (key) triggerKtAvatarUpload(key, raw.trim());\n}\nfunction triggerActiveSingleAvatarUpload() { const c = (appState.ktStore?.contacts || []).find(x => x.id === activeKakaoContactId && !x.isGroup && !x.isDuo); if (c) triggerKtAvatarUpload(getCustomAvatarKeyForSender(c.name, c.avatar), shortMemberName(c.name)); }\nfunction promptActiveSingleAvatarUrl() { const c = (appState.ktStore?.contacts || []).find(x => x.id === activeKakaoContactId && !x.isGroup && !x.isDuo); if (c) promptKtAvatarUrl(getCustomAvatarKeyForSender(c.name, c.avatar), shortMemberName(c.name)); }\nfunction resetActiveSingleAvatar() { const c = (appState.ktStore?.contacts || []).find(x => x.id === activeKakaoContactId && !x.isGroup && !x.isDuo); if (c) resetKtCustomAvatar(getCustomAvatarKeyForSender(c.name, c.avatar), shortMemberName(c.name)); }\n\n// 清洗论坛评论\nfunction normalizeForumComments(rawReplies) {\n    const arr = (rawReplies || []).map(x => String(x || '').trim()).filter(Boolean);\n    if (!arr.length) return [];\n    const isStandaloneId = (s) => {\n        if (!s || s.length > 42) return false;\n        if (/^(user|me|我|ㅇㅇ|무명의\\s*더쿠)$/i.test(s)) return true;\n        return /^[A-Za-z0-9_.-]+$/.test(s);\n    };\n    const cleaned = [];\n    for (let i = 0; i < arr.length; i++) {\n        const cur = arr[i];\n        if (cur.includes('|')) {\n            const parts = cur.split('|').map(p => p.trim()).filter(Boolean);\n            if (parts.length >= 2 && isStandaloneId(parts[0])) {\n                cleaned.push(parts.slice(1).join(' '));\n                continue;\n            }\n        }\n        if (isStandaloneId(cur) && i + 1 < arr.length && !isStandaloneId(arr[i + 1])) continue;\n        if (isStandaloneId(cur)) continue;\n        cleaned.push(cur);\n    }\n    return cleaned;\n}\n\n// 豆瓣小组分类与标题渲染\nlet activeDoubanFilter = 'all';\nlet activeWeiboFilter = 'all';\n\nfunction setDoubanFilter(cat) {\n    activeDoubanFilter = cat || 'all';\n    document.querySelectorAll('#db-filter-bar .cn-tab-pill').forEach(b => {\n        b.classList.toggle('active-db', b.getAttribute('data-db-cat') === activeDoubanFilter);\n    });\n    renderAllPhoneData();\n}\n\nlet weiboSearchKeyword = '';\nlet weiboHotExpanded = false;\n\nfunction setWeiboFilter(cat) {\n    activeWeiboFilter = cat || 'all';\n    document.querySelectorAll('#wb-filter-bar .wb-ch-btn').forEach(b => {\n        b.classList.toggle('active', b.getAttribute('data-wb-cat') === activeWeiboFilter);\n    });\n    renderWeiboDiscoverPage();\n}\n\nfunction onWeiboSearchInput(val) {\n    weiboSearchKeyword = String(val || '').trim();\n    const clr = document.getElementById('wb-search-clear');\n    if (clr) clr.classList.toggle('visible', weiboSearchKeyword.length > 0);\n    renderWeiboDiscoverPage();\n}\n\nfunction runWeiboSearch() {\n    const inp = document.getElementById('wb-search-input');\n    weiboSearchKeyword = String(inp?.value || '').trim();\n    const clr = document.getElementById('wb-search-clear');\n    if (clr) clr.classList.toggle('visible', weiboSearchKeyword.length > 0);\n    renderWeiboDiscoverPage();\n}\n\nfunction clearWeiboSearch() {\n    weiboSearchKeyword = '';\n    const inp = document.getElementById('wb-search-input');\n    if (inp) inp.value = '';\n    document.getElementById('wb-search-clear')?.classList.remove('visible');\n    renderWeiboDiscoverPage();\n}\n\nfunction toggleWeiboHotExpand() {\n    weiboHotExpanded = !weiboHotExpanded;\n    renderWeiboDiscoverPage();\n}\n\nlet activeWeiboBottomTab = 'discover';\nlet isWeiboDmRoomOpen = false;\nlet wbDmAutoTriggeredForChat = false;\n\nfunction resetWeiboDiscoverView() {\n    closeWeiboDmRoom();\n    window.closeSocialDetail('tw');\n    clearWeiboSearch();\n    setWeiboFilter('all');\n    switchWeiboBottomTab('discover');\n    const sc = document.getElementById('wb-discover-scroll');\n    if (sc) sc.scrollTop = 0;\n}\n\nfunction switchWeiboBottomTab(tab) {\n    if (tab === 'video') {\n        openApp('tk-page');\n        return;\n    }\n    if (tab === 'me') {\n        openApp('desktop-page');\n        return;\n    }\n    activeWeiboBottomTab = tab || 'discover';\n    window.closeSocialDetail('tw');\n    closeWeiboDmRoom();\n\n    const discoverWrap = document.getElementById('wb-discover-wrap');\n    const hotCard = document.getElementById('wb-hot-card');\n    const msgView = document.getElementById('wb-messages-view');\n    const isMsg = activeWeiboBottomTab === 'messages';\n    const isHome = activeWeiboBottomTab === 'home';\n\n    if (discoverWrap) discoverWrap.style.display = isMsg ? 'none' : 'flex';\n    if (hotCard) hotCard.style.display = isHome ? 'none' : 'block';\n    if (msgView) msgView.classList.toggle('active', isMsg);\n\n    document.querySelectorAll('#wb-bottom-bar .wb-bnav-btn').forEach(btn => {\n        btn.classList.toggle('active', btn.getAttribute('data-wb-bnav') === activeWeiboBottomTab);\n    });\n\n    if (isMsg) {\n        renderWeiboMessagesView();\n        // 首次进入消息页且暂无私信时，自动触发接收来自 char 的暧昧私联\n        const dmMsgs = appState.weiboDmStore?.messages || [];\n        if (dmMsgs.length === 0 && !appState.isGenerating && isApiConfigured(appState.settings) && !wbDmAutoTriggeredForChat) {\n            wbDmAutoTriggeredForChat = true;\n            requestWeiboCharDm();\n        }\n    } else {\n        const sc = document.getElementById('wb-discover-scroll');\n        if (sc) sc.scrollTop = 0;\n    }\n}\n\nfunction requestWeiboCharDm() {\n    if (appState.isGenerating) return;\n    if (!isApiConfigured(appState.settings)) {\n        alert('请先进入「⚙️ 设置 → API连接」配置副 API 接口与模型！');\n        openApp('settings-page');\n        return;\n    }\n    postToHost({ type: 'S26_WB_DM_RECEIVE', isInDmRoom: !!isWeiboDmRoomOpen });\n}\n\nfunction openWeiboDmRoom() {\n    isWeiboDmRoomOpen = true;\n    const store = appState.weiboDmStore || { unread: 0, charName: '', messages: [] };\n    if (store.unread > 0) {\n        store.unread = 0;\n        postToHost({ type: 'S26_WB_DM_MARK_READ' });\n    }\n    document.getElementById('wb-dm-detail')?.classList.add('active');\n    renderWeiboDmRoom();\n    renderWeiboNavBadges();\n}\n\nfunction closeWeiboDmRoom() {\n    isWeiboDmRoomOpen = false;\n    document.getElementById('wb-dm-detail')?.classList.remove('active');\n    renderWeiboMessagesView();\n}\n\nfunction sendWeiboDmReply() {\n    if (appState.isGenerating) return;\n    const inp = document.getElementById('wb-dm-input');\n    const text = String(inp?.value || '').trim();\n    if (!text) return;\n    if (!isApiConfigured(appState.settings)) {\n        alert('请先进入「⚙️ 设置 → API连接」配置副 API 接口与模型！');\n        openApp('settings-page');\n        return;\n    }\n    if (inp) inp.value = '';\n    postToHost({ type: 'S26_WB_DM_SEND', text });\n}\n\nfunction clearWeiboDmMessages() {\n    if (!confirm('确定清空当前微博私信记录吗？')) return;\n    wbDmAutoTriggeredForChat = true;\n    postToHost({ type: 'S26_WB_DM_CLEAR' });\n}\n\nfunction formatWbDmPreview(m) {\n    if (!m) return '暂无私信，点右上角「💌 收私联」接收 TA 的偷偷私信';\n    if (m.kind === 'recall') return '[撤回了一条消息]';\n    if (m.kind === 'voice') return `[语音 ${m.duration || ''}] ${m.text || ''}`;\n    const raw = String(m.text || '');\n    if (raw.includes('╒═════')) return '[图片] ' + raw.replace(/╒═════|╘═════/g, '').trim();\n    return raw.replace(/\\[bqb:[^|\\]]+:([^\\]]+)\\]/g, '[$1]').trim() || '[表情]';\n}\n\nfunction renderWeiboNavBadges() {\n    const dmUnread = Number(appState.weiboDmStore?.unread || 0);\n    const msgBadge = document.getElementById('wb-msg-badge');\n    if (msgBadge) {\n        msgBadge.textContent = dmUnread > 99 ? '99+' : String(dmUnread);\n        msgBadge.classList.toggle('show', dmUnread > 0);\n    }\n    const vidCount = (appState.phoneData?.tk || []).length;\n    const vidBadge = document.getElementById('wb-video-badge');\n    if (vidBadge) {\n        const showVid = vidCount > 0 && !(appState.seenApps?.tk);\n        vidBadge.textContent = vidCount > 99 ? '99+' : String(Math.min(vidCount, 99));\n        vidBadge.classList.toggle('show', showVid);\n    }\n}\n\nfunction renderWeiboMessagesView() {\n    renderWeiboNavBadges();\n    const listEl = document.getElementById('wb-dm-list');\n    if (!listEl) return;\n    const store = appState.weiboDmStore || { unread: 0, charName: '', messages: [] };\n    const msgs = Array.isArray(store.messages) ? store.messages : [];\n    const cName = store.charName || appState.charName || 'TA';\n    const av = renderAvatarBoxStyleAndText(cName, '');\n    const last = msgs.length ? msgs[msgs.length - 1] : null;\n    const unread = Number(store.unread || 0);\n\n    if (!msgs.length) {\n        listEl.innerHTML = `\n            <div class=\"wb-dm-row\" onclick=\"openWeiboDmRoom()\">\n                <div class=\"wb-dm-av-wrap\">\n                    <div class=\"wb-dm-av\" style=\"${av.style}\">${av.text}</div>\n                    <span class=\"wb-av-v gold\">V</span>\n                </div>\n                <div class=\"wb-dm-main\">\n                    <div class=\"wb-dm-top\">\n                        <div class=\"wb-dm-name-wrap\">\n                            <span class=\"wb-dm-name\">${escapeHtml(cName)}</span>\n                            <span class=\"wb-secret-pill\">💌 偷偷私联</span>\n                        </div>\n                        <span class=\"wb-dm-time\">待接收</span>\n                    </div>\n                    <div class=\"wb-dm-bottom\">\n                        <span class=\"wb-dm-prev\">点击右上角「💌 收私联」接收来自 ${escapeHtml(cName)} 的暧昧私信</span>\n                    </div>\n                </div>\n            </div>\n            <div class=\"wb-dm-empty-box\">\n                <div>🌙 <b>微博私信 · 隐秘私联通道</b><br>点击下方按钮，让 <b>${escapeHtml(cName)}</b> 悄悄切号或趁夜色给你发来符合人设的暧昧私信～</div>\n                <button type=\"button\" class=\"wb-msg-ping-btn\" onclick=\"requestWeiboCharDm()\">💌 立即接收 ${escapeHtml(cName)} 的私联</button>\n            </div>\n        `;\n        return;\n    }\n\n    listEl.innerHTML = `\n        <div class=\"wb-dm-row\" onclick=\"openWeiboDmRoom()\">\n            <div class=\"wb-dm-av-wrap\">\n                <div class=\"wb-dm-av\" style=\"${av.style}\">${av.text}</div>\n                <span class=\"wb-av-v gold\">V</span>\n            </div>\n            <div class=\"wb-dm-main\">\n                <div class=\"wb-dm-top\">\n                    <div class=\"wb-dm-name-wrap\">\n                        <span class=\"wb-dm-name\">${escapeHtml(cName)}</span>\n                        <span class=\"wb-secret-pill\">💌 私联</span>\n                    </div>\n                    <span class=\"wb-dm-time\">${escapeHtml(last?.time || '')}</span>\n                </div>\n                <div class=\"wb-dm-bottom\">\n                    <span class=\"wb-dm-prev\">${escapeHtml(formatWbDmPreview(last))}</span>\n                    ${unread > 0 ? `<span class=\"wb-dm-unread\">${unread > 99 ? '99+' : unread}</span>` : ''}\n                </div>\n            </div>\n        </div>\n    `;\n}\n\nfunction renderWeiboDmRoom() {\n    const area = document.getElementById('wb-dm-chat-area');\n    if (!area) return;\n    const store = appState.weiboDmStore || { unread: 0, charName: '', messages: [] };\n    const msgs = Array.isArray(store.messages) ? store.messages : [];\n    const cName = store.charName || appState.charName || 'TA';\n    const nameEl = document.getElementById('wb-dm-detail-name');\n    if (nameEl) nameEl.innerHTML = `${escapeHtml(cName)} <span class=\"wb-v-gold\">V</span> <span class=\"wb-secret-pill\">私联</span>`;\n    const subEl = document.getElementById('wb-dm-detail-sub');\n    if (subEl) subEl.textContent = `微博私信 · 共 ${msgs.length} 条记录`;\n\n    if (!msgs.length) {\n        area.innerHTML = `<div class=\"wb-dm-empty-box\"><div>还没有私信记录，点右上角 <b>💌</b> 让 <b>${escapeHtml(cName)}</b> 悄悄先发消息给你，或直接在下方发私信撩 TA～</div><button type=\"button\" class=\"wb-msg-ping-btn\" onclick=\"requestWeiboCharDm()\">💌 让 ${escapeHtml(cName)} 主动私联</button></div>`;\n        return;\n    }\n\n    const myAv = renderAvatarBoxStyleAndText(appState.userName || '我', '__USER__');\n    const charAv = renderAvatarBoxStyleAndText(cName, '');\n    const charAvKey = getCustomAvatarKeyForSender(cName, '');\n\n    area.innerHTML = msgs.map(m => {\n        const isMe = m.role === 'user';\n        const av = isMe ? myAv : charAv;\n        const avKey = isMe ? '__USER__' : charAvKey;\n        const avLabel = isMe ? (appState.userName || '我') : cName;\n        let bodyHtml = '';\n        if (m.kind === 'recall') {\n            bodyHtml = `<div class=\"kp-recall-bub\" style=\"background:rgba(255,130,0,0.10);border-color:rgba(255,130,0,0.22);\"><details><summary class=\"kp-recall-sum\"><span>✕ 对方撤回了一条私信</span><span class=\"kp-recall-hint\">偷看原话</span></summary><span class=\"kp-recall-hidden\">${escapeHtml(m.text || '')}</span></details></div>`;\n        } else if (m.kind === 'voice') {\n            bodyHtml = `<details class=\"kp-voice-details\"><summary class=\"kp-voice-sum\" style=\"background:${isMe ? '#FF8200' : '#fff'};color:${isMe ? '#fff' : '#222'};\"><span class=\"kp-voice-play\"></span><span class=\"kp-voice-wave\"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><span class=\"kp-voice-dur\">${escapeHtml(m.duration || \"5''\")}</span></summary><div class=\"kp-voice-trans\">${escapeHtml(m.text || '')}</div></details>`;\n        } else {\n            const raw = sanitizeKakaoStickerTokens(String(m.text || ''));\n            if (/^\\[bqb:([^|\\]]+):([^\\]]+)\\]$/.test(raw.trim())) {\n                bodyHtml = `<div style=\"line-height:0;\">${parseKakaoEmoji(raw.trim())}</div>`;\n            } else if (raw.trim().startsWith('╒═════') && raw.trim().endsWith('╘═════')) {\n                bodyHtml = renderPhotoOrTextHtml(raw.trim());\n            } else {\n                bodyHtml = `<div class=\"wb-dm-bub\">${renderPhotoOrTextHtml(raw)}</div>`;\n            }\n        }\n        return `<div class=\"wb-dm-msg-row ${isMe ? 'me' : 'char'}\">\n            <div class=\"wb-dm-msg-av kp-av-clickable\" style=\"${av.style}\" data-av-key=\"${escapeHtml(avKey)}\" data-av-label=\"${escapeHtml(avLabel)}\" onclick=\"event.stopPropagation();openAvatarQuickModalFromEl(this)\" title=\"点击更换头像\">${av.text}</div>\n            <div class=\"wb-dm-msg-col\">\n                ${bodyHtml}\n                <span class=\"wb-dm-msg-time\">${escapeHtml(m.time || '')}</span>\n            </div>\n        </div>`;\n    }).join('');\n    setTimeout(() => { area.scrollTop = area.scrollHeight; }, 30);\n}\n\nfunction parseWeiboMetricNum(val) {\n    const s = String(val || '').trim();\n    const m = s.match(/([\\d.]+)\\s*万/);\n    if (m) return parseFloat(m[1]) * 10000;\n    const n = parseFloat(s.replace(/[^\\d.]/g, ''));\n    return Number.isFinite(n) ? n : 0;\n}\n\nfunction extractWeiboHotTopicTitle(post, idx) {\n    const body = String(post?.b || '').trim();\n    const topicMatch = body.match(/#([^#\\n]{2,26})#/);\n    if (topicMatch && topicMatch[1].trim()) return topicMatch[1].trim();\n    const cleaned = body\n        .replace(/^(?:投\\s*[|｜:：]?|稿\\s*[:：|｜]?|投稿\\s*[:：|｜]?|姐妹们快看\\s*[，,：:!]?)/i, '')\n        .replace(/^[【\\[（(][^】\\]）)]{1,8}[】\\]）)]\\s*/, '')\n        .replace(/\\s+/g, ' ')\n        .trim();\n    if (cleaned) return cleaned.slice(0, 15);\n    return String(post?.u || `热议话题 ${idx + 1}`).slice(0, 14);\n}\n\nfunction renderWeiboDiscoverPage() {\n    renderWeiboMessagesView();\n    if (isWeiboDmRoomOpen) renderWeiboDmRoom();\n    const data = appState.phoneData || {};\n    const allTw = (data.tw || []).map((p, i) => ({ p, i }));\n    const hotGrid = document.getElementById('wb-hot-grid');\n    const searchInp = document.getElementById('wb-search-input');\n    const colors = ['#ff6b6b', '#ff8200', '#e6162d', '#fb7299', '#764ba2', '#007722', '#4a90e2', '#20b2aa'];\n\n    // 1. 微博热搜双列卡片\n    if (hotGrid) {\n        if (!allTw.length) {\n            hotGrid.innerHTML = '<div style=\"grid-column:1/-1;font-size:12px;color:#999;padding:8px 0;text-align:center;\">暂无实时热搜，点击右上角 🔄 生成微博动态</div>';\n            if (searchInp) searchInp.placeholder = '猜你想搜：今日娱乐热搜';\n        } else {\n            const ranked = [...allTw].sort((a, b) => (parseWeiboMetricNum(b.p.likes) + parseWeiboMetricNum(b.p.rt) * 2) - (parseWeiboMetricNum(a.p.likes) + parseWeiboMetricNum(a.p.rt) * 2));\n            const topTitle = extractWeiboHotTopicTitle(ranked[0].p, ranked[0].i);\n            if (searchInp) searchInp.placeholder = `猜你想搜：${topTitle.slice(0, 14)}`;\n            const maxSlots = weiboHotExpanded ? Math.min(ranked.length, 15) : Math.min(ranked.length, 9);\n            const hotHtml = ranked.slice(0, maxSlots).map(({ p, i }, rankIdx) => {\n                const title = extractWeiboHotTopicTitle(p, i);\n                const catKey = detectWeiboCat(p);\n                let tagHtml = '';\n                if (rankIdx === 0) tagHtml = '<span class=\"wb-hot-tag bao\">爆</span>';\n                else if (rankIdx === 1) tagHtml = '<span class=\"wb-hot-tag re\">热</span>';\n                else if (rankIdx === 2) tagHtml = '<span class=\"wb-hot-tag jian\">荐</span>';\n                else if (catKey === 'toilet' && rankIdx <= 5) tagHtml = '<span class=\"wb-hot-tag xin\">新</span>';\n                else if (catKey === 'yxh' && rankIdx <= 7) tagHtml = '<span class=\"wb-hot-tag yu\">娱</span>';\n                return `<div class=\"wb-hot-item\" onclick=\"window.openSocialDetail('tw', ${i})\" title=\"${escapeHtml(title)}\"><span class=\"wb-hot-text\">${escapeHtml(title)}</span>${tagHtml}</div>`;\n            }).join('');\n            const moreTxt = weiboHotExpanded ? '收起热搜 ▴' : '更多热搜 ›';\n            hotGrid.innerHTML = hotHtml + `<div class=\"wb-hot-more\" onclick=\"toggleWeiboHotExpand()\">${moreTxt}</div>`;\n        }\n    }\n\n    // 2. 筛选 + 搜索 + 排序后的微博信息流\n    let visibleTw = allTw;\n    if (activeWeiboFilter === 'hot_rt') {\n        visibleTw = [...allTw].sort((a, b) => (parseWeiboMetricNum(b.p.rt) + parseWeiboMetricNum(b.p.likes)) - (parseWeiboMetricNum(a.p.rt) + parseWeiboMetricNum(a.p.likes)));\n    } else if (activeWeiboFilter !== 'all') {\n        visibleTw = allTw.filter(item => detectWeiboCat(item.p) === activeWeiboFilter);\n    }\n    if (weiboSearchKeyword) {\n        const kw = weiboSearchKeyword.toLowerCase();\n        visibleTw = visibleTw.filter(({ p }) => (\n            String(p.u || '').toLowerCase().includes(kw) ||\n            String(p.b || '').toLowerCase().includes(kw) ||\n            String(p.cat || '').toLowerCase().includes(kw)\n        ));\n    }\n\n    const feedEl = document.getElementById('tw-feed');\n    if (!feedEl) return;\n    const timeLabels = ['刚刚', '4分钟前', '12分钟前', '28分钟前', '1小时前', '2小时前', '3小时前', '5小时前'];\n    feedEl.innerHTML = visibleTw.length ? visibleTw.map(({ p, i }, idx) => {\n        const catKey = detectWeiboCat(p);\n        const catCls = catKey === 'toilet' ? 'cat-toilet' : (catKey === 'yxh' ? 'cat-yxh' : 'cat-chaohua');\n        const catLabel = p.cat || (catKey === 'toilet' ? '饭圈厕所' : (catKey === 'yxh' ? '营销号' : '超话'));\n        const vStr = String(p.v || '').trim();\n        const isBlueV = /蓝v|蓝V|官方|工作室|品牌/i.test(vStr);\n        const isGoldV = !isBlueV && (isExplicitVerified(vStr) || /金v|金V|红v|红V|橙v|橙V|黄v|黄V|大v|大V/i.test(vStr));\n        const avBadge = isBlueV ? '<span class=\"wb-av-v blue\">V</span>' : (isGoldV ? '<span class=\"wb-av-v gold\">V</span>' : '');\n        const subMeta = isBlueV ? '官方认证账号' : (catKey === 'yxh' ? '娱乐博主' : (catKey === 'toilet' ? '饭圈投稿树洞' : (isGoldV ? '超话大咖' : '来自 微博客户端')));\n        const tLbl = timeLabels[idx % timeLabels.length];\n        const cLen = normalizeSocialComments(p.comments).length;\n        return `<div class=\"wb-card\" onclick=\"window.openSocialDetail('tw', ${i})\">\n            <div class=\"wb-card-head\">\n                <div class=\"wb-card-av-wrap\">\n                    <div class=\"wb-card-av\" style=\"background:${colors[i % colors.length]};\">${escapeHtml(String(p.u || '微').charAt(0).toUpperCase())}</div>\n                    ${avBadge}\n                </div>\n                <div class=\"wb-card-user\">\n                    <div class=\"wb-card-name-row\">\n                        <span class=\"wb-card-name ${isGoldV ? 'vip' : ''}\">${escapeHtml(p.u)}</span>\n                        <span class=\"wb-cat-pill ${catCls}\">${escapeHtml(catLabel)}</span>\n                    </div>\n                    <div class=\"wb-card-sub\">${tLbl} · ${subMeta}</div>\n                </div>\n                <span class=\"wb-card-more\">⌄</span>\n            </div>\n            <div class=\"wb-card-body\">${highlightWeiboText(p.b, p.u)}</div>\n            <div class=\"wb-card-foot\">\n                <button type=\"button\" class=\"wb-foot-btn\" onclick=\"event.stopPropagation();window.openSocialDetail('tw', ${i})\">🔁 ${escapeHtml(p.rt || '0')}</button>\n                <button type=\"button\" class=\"wb-foot-btn\" onclick=\"event.stopPropagation();window.openSocialDetail('tw', ${i})\">💬 ${cLen}</button>\n                <button type=\"button\" class=\"wb-foot-btn\" onclick=\"event.stopPropagation();this.classList.toggle('liked')\">👍 ${escapeHtml(p.likes || '0')}</button>\n            </div>\n        </div>`;\n    }).join('') : `<div class=\"empty-placeholder\">${weiboSearchKeyword ? `未找到包含「${escapeHtml(weiboSearchKeyword)}」的微博` : '该分区暂无微博动态'}</div>`;\n}\n\nfunction detectDoubanCat(post) {\n    const raw = String(post?.group || post?.t || '');\n    if (/匿名|吐槽|树洞|发疯|避雷|黑料|塌房/.test(raw)) return 'anon';\n    if (/商务|代言|顶奢|红血|蓝血|五大|金九|银十|高定|时装周|销量|实绩|杂志|毒饼/.test(raw)) return 'biz';\n    if (/CP|磕|嗑|拉郎|拆家|歪屁股|wpg|公公|嬷嬷|双人|专组/i.test(raw)) return 'cp';\n    return 'gua';\n}\n\nfunction detectWeiboCat(post) {\n    const rawCat = String(post?.cat || '').trim();\n    const u = String(post?.u || '');\n    if (/厕|投稿|bot|喊话|树洞/i.test(rawCat)) return 'toilet';\n    if (/营销号|娱乐|瓜田|爆料|扒皮|吃瓜|狗仔|首曝|速报/.test(rawCat)) return 'yxh';\n    if (/超话|安利|大粉|站姐|战斗粉|数据|反黑/.test(rawCat)) return 'chaohua';\n    const merged = rawCat + ' ' + u;\n    if (/厕|投稿|bot|隔空喊话|嫂子|收容所|观察日记|观察局|树洞|别闹|糊了吗|退圈了吗|单飞了吗|倒闭了|别再|麦麸|拆家|发疯|别硬嗑|别吹了|分了吗/i.test(merged)) return 'toilet';\n    if (/营销号|娱乐|瓜田|爆料|扒皮|吃瓜|狗仔|速报|显微镜|搬砖工|老阿姨/.test(merged)) return 'yxh';\n    return 'chaohua';\n}\n\nfunction renderWeiboBadge(vFlag) {\n    const v = String(vFlag || '').trim();\n    if (/蓝v|蓝V|官方|工作室|品牌/i.test(v)) return '<span class=\"wb-v-blue\" title=\"蓝V官方认证\">V</span>';\n    if (isExplicitVerified(v) || /金v|金V|红v|红V|橙v|橙V|黄v|黄V|大v|大V/i.test(v)) return '<span class=\"wb-v-gold\" title=\"认证账号\">V</span>';\n    return '';\n}\n\nfunction highlightWeiboText(rawText, username = '') {\n    const cleaned = cleanSocialText(rawText, username);\n    if (!cleaned) return '';\n    let esc = escapeHtml(cleaned);\n    esc = esc.replace(/(#[^#\\n]{1,42}#)/g, '<span class=\"wb-topic\">$1</span>');\n    return esc;\n}\n\nfunction formatForumTitle(rawTitle, allowHotTag = true, groupLabel = '') {\n    let t = String(rawTitle || '').trim();\n    let badgeHtml = '';\n    if (/^(?:[\\[\\【]\\s*爆\\s*[\\]\\】]|爆\\s*[:：\\-·]?)/i.test(t)) {\n        t = t.replace(/^(?:[\\[\\【]\\s*爆\\s*[\\]\\】]|爆\\s*[:：\\-·]?)\\s*/i, '').trim();\n        if (allowHotTag) badgeHtml += '<span class=\"boom-tag\">爆</span>';\n    } else if (/^(?:[\\[\\【]\\s*(?:HOT|热)\\s*[\\]\\】]|(?:HOT\\b(?!\\.)|热(?=\\s|[:：\\-·])))\\s*[:：\\-·]?\\s*/i.test(t)) {\n        t = t.replace(/^(?:[\\[\\【]\\s*(?:HOT|热)\\s*[\\]\\】]|(?:HOT\\b(?!\\.)|热(?=\\s|[:：\\-·])))\\s*[:：\\-·]?\\s*/i, '').trim();\n        if (allowHotTag) badgeHtml += '<span class=\"hot-tag\">热</span>';\n    }\n    let grp = String(groupLabel || '').trim();\n    const gm = t.match(/^[\\[【]([^\\]】]{2,12})[\\]】]\\s*/);\n    if (gm) {\n        if (!grp) grp = gm[1].trim();\n        t = t.slice(gm[0].length).trim();\n    }\n    const grpHtml = grp ? `<span class=\"db-group-tag\">${escapeHtml(grp)}</span>` : '';\n    return `${badgeHtml}${grpHtml}${escapeHtml(t)}`;\n}\n\nwindow.openForumDetail = function(app, index) {\n    const detailEl = document.getElementById(`${app}-detail`);\n    const listEl = document.getElementById(`${app}-list`);\n    const dataKey = app === 'theqoo' ? 'tq' : 'pn';\n    const post = appState.phoneData[dataKey]?.[index];\n    if (!post) return;\n    const displayTitle = formatForumTitle(post.t || '', true, post.group || '');\n    const validReplies = normalizeForumComments(post.r);\n    const isAnonGroup = detectDoubanCat(post) === 'anon';\n\n    detailEl.innerHTML = `\n        <div class=\"detail-back\" onclick=\"window.closeForumDetail('${app}')\">‹ 返回小组列表</div>\n        <div class=\"post-title\" style=\"cursor:default;\"><span>${displayTitle}</span></div>\n        <div class=\"post-body\">${escapeHtml(post.b || '')}</div>\n        <div class=\"comment-section\">\n            <span class=\"comment-section-title\" style=\"color:#007722;\">最赞回应 (${validReplies.length})</span>\n            ${validReplies.map((r, idx) => {\n                const floorName = `${escapeHtml(pickDoubanReplyName(index, idx, isAnonGroup))} · ${idx + 1}楼`;\n                return `\n                <div class=\"comment\">\n                    <div class=\"c-header\">${floorName}</div>\n                    <div class=\"c-text\">${escapeHtml(r)}</div>\n                    <div class=\"c-actions\"><span onclick=\"window.vote(this)\">👍 <b>${Math.floor(Math.random()*980)+66}</b></span></div>\n                </div>`;\n            }).join('')}\n        </div>`;\n    listEl.style.display = 'none';\n    const fbar = document.getElementById('db-filter-bar');\n    if (fbar) fbar.style.display = 'none';\n    detailEl.classList.add('active');\n};\n\nwindow.closeForumDetail = function(app) {\n    document.getElementById(`${app}-detail`)?.classList.remove('active');\n    const listEl = document.getElementById(`${app}-list`);\n    if (listEl) listEl.style.display = 'block';\n    const fbar = document.getElementById('db-filter-bar');\n    if (fbar) fbar.style.display = 'flex';\n};\n\n// =========================================================================\n// 🫧 互动式粉丝视角 Bubble 泡泡引擎\n// =========================================================================\nlet activeBubbleChannelId = '';\nlet bbForceScrollBottomNext = false;\n\nfunction renderBubbleChannelList() {\n    const listEl = document.getElementById('bubble-channel-list');\n    if (!listEl) return;\n    const store = appState.bubbleStore || { channels: [], threads: {} };\n    const channels = Array.isArray(store.channels) ? store.channels : [];\n    if (!channels.length) {\n        listEl.innerHTML = '<div class=\"kt-list-empty\">暂无订阅艺人泡泡<br>点右上角「+ 订阅」添加角色，或点「🔄 刷新」接收 TA 的最新泡泡广播～</div>';\n        return;\n    }\n    const sorted = [...channels].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));\n    listEl.innerHTML = sorted.map(ch => {\n        const th = store.threads?.[ch.id] || { messages: [], unread: 0 };\n        const msgs = Array.isArray(th.messages) ? th.messages : [];\n        const last = msgs[msgs.length - 1] || null;\n        const unread = Number(th.unread || 0);\n        const av = renderAvatarBoxStyleAndText(ch.name, ch.avatar || '');\n        const safeId = escapeHtml(ch.id).replace(/'/g, \"\\\\'\");\n        const preview = last ? (last.isArtist ? kakaoPreviewText(last, false) : `我: ${kakaoPreviewText(last, false)}`) : '点进来接收 TA 的专属泡泡广播 ✨';\n        const days = Number(ch.days) > 0 ? Number(ch.days) : 128;\n        return `<div class=\"kt-chat-row\" onclick=\"openBubbleChannel('${safeId}')\">\n            <div class=\"kt-row-avatar-wrap\" style=\"border-radius:50%;${av.style}\">${av.text}</div>\n            <div class=\"kt-chat-main\">\n                <div class=\"kt-chat-row-top\">\n                    <div class=\"kt-chat-name-block\"><div class=\"kt-chat-name\">${escapeHtml(ch.name)}<span class=\"bb-days-pill\">♥ +${days}天</span></div></div>\n                    <div class=\"kt-chat-time\">${escapeHtml(last?.time || '')}</div>\n                </div>\n                <div class=\"kt-chat-row-bottom\">\n                    <div class=\"kt-chat-preview\">${preview}</div>\n                    <div class=\"kt-row-bottom-actions\">\n                        ${unread > 0 ? `<div class=\"kt-unread\">${unread > 99 ? '99+' : unread}</div>` : ''}\n                        <button type=\"button\" class=\"kt-row-del-btn\" onclick=\"event.stopPropagation();promptRenameBubbleChannel('${safeId}')\" title=\"修改该泡泡角色名字\">✏️</button>\n                        <button type=\"button\" class=\"kt-row-del-btn\" onclick=\"event.stopPropagation();deleteBubbleChannel('${safeId}')\" title=\"取消订阅该泡泡频道\">🗑️</button>\n                    </div>\n                </div>\n            </div>\n        </div>`;\n    }).join('');\n}\n\nfunction renderSingleBubbleMessage(msg, channel) {\n    if (!msg) return '';\n    const isArtist = !!msg.isArtist;\n    const rowCls = isArtist ? 'bb-artist' : 'bb-fan';\n    const time = msg.time || '';\n    const av = isArtist\n        ? renderAvatarBoxStyleAndText(channel.name, channel.avatar || '')\n        : renderAvatarBoxStyleAndText(appState.userName || '我', '__USER__');\n    const metaHtml = isArtist\n        ? `<div class=\"bb-meta\"><span>${escapeHtml(time)}</span></div>`\n        : `<div class=\"bb-meta\">${msg.read === false ? '<span class=\"bb-unread-one\">1</span>' : ''}<span>${escapeHtml(time)}</span></div>`;\n\n    let bodyHtml = '';\n    if (msg.kind === 'voice') {\n        bodyHtml = `<div class=\"bb-line\"><details class=\"kp-voice-details\"><summary class=\"kp-voice-sum\" style=\"background:${isArtist ? '#fff' : 'linear-gradient(135deg,#6EA8FE,#8A8BFF)'};color:${isArtist ? '#1e2333' : '#fff'};\"><span class=\"kp-voice-play\"></span><span class=\"kp-voice-wave\"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><span class=\"kp-voice-dur\">${escapeHtml(msg.duration || \"7''\")}</span></summary><div class=\"kp-voice-trans\">${escapeHtml(msg.text || '')}</div></details>${metaHtml}</div>`;\n    } else {\n        const raw = sanitizeKakaoStickerTokens(String(msg.text || ''));\n        if (raw.includes('[bqb:')) {\n            bodyHtml = `<div class=\"bb-line\"><div style=\"line-height:0;\">${parseKakaoEmoji(raw)}</div>${metaHtml}</div>`;\n        } else if (raw.includes('╒═════') && raw.includes('╘═════')) {\n            bodyHtml = `<div class=\"bb-line\">${renderPhotoOrTextHtml(raw)}${metaHtml}</div>`;\n        } else {\n            bodyHtml = `<div class=\"bb-line\"><div class=\"bb-bub\">${escapeHtml(raw)}</div>${metaHtml}</div>`;\n        }\n    }\n    const senderHtml = isArtist\n        ? `<div class=\"bb-sender\">${escapeHtml(channel.name)} <span class=\"bb-artist-tag\">ARTIST</span></div>`\n        : `<div class=\"bb-sender\">${escapeHtml(appState.userName || '我')}</div>`;\n    const bbAvKey = isArtist ? getCustomAvatarKeyForSender(channel.name, channel.avatar || '') : '__USER__';\n    const bbAvLabel = isArtist ? channel.name : (appState.userName || '我');\n    return `<div class=\"bb-row ${rowCls}\"><div class=\"bb-av bb-av-clickable\" style=\"${av.style}\" data-av-key=\"${escapeHtml(bbAvKey)}\" data-av-label=\"${escapeHtml(bbAvLabel)}\" onclick=\"event.stopPropagation();openAvatarQuickModalFromEl(this)\" title=\"点击更换「${escapeHtml(bbAvLabel)}」的头像\">${av.text}</div><div class=\"bb-col\">${senderHtml}${bodyHtml}</div></div>`;\n}\n\nfunction openBubbleChannel(channelId, preserveScroll = false) {\n    const store = appState.bubbleStore || { channels: [], threads: {} };\n    const ch = (store.channels || []).find(c => c.id === channelId);\n    if (!ch) return;\n    const isSame = activeBubbleChannelId === channelId;\n    activeBubbleChannelId = channelId;\n    const th = store.threads?.[channelId] || { messages: [], unread: 0 };\n    if (th.unread > 0) { th.unread = 0; postToHost({ type: 'S26CNP_BB_MARK_READ', channelId }); }\n    const days = Number(ch.days) > 0 ? Number(ch.days) : 128;\n    const nameEl = document.getElementById('bb-detail-name');\n    const subEl = document.getElementById('bb-detail-sub');\n    if (nameEl) nameEl.innerHTML = `${escapeHtml(ch.name)}<span class=\"bb-days-pill\">♥ +${days}天</span>`;\n    if (subEl) subEl.textContent = `${ch.sub || '已订阅 · 粉丝视角泡泡'} · 点顶栏改天数/换头像`;\n    const area = document.getElementById('bb-chat-area');\n    const msgs = Array.isArray(th.messages) ? th.messages : [];\n    const prevTop = area ? area.scrollTop : 0;\n    if (area) {\n        area.innerHTML = msgs.length\n            ? msgs.map(m => renderSingleBubbleMessage(m, ch)).join('')\n            : '<div class=\"kt-list-empty\">还没有收到 TA 的泡泡～<br>可以点右上角「✨」让 TA 发来今日营业泡泡，或在下方发送粉丝留言互动！</div>';\n    }\n    document.getElementById('bb-detail')?.classList.add('active');\n    const jumpBottom = !preserveScroll || !isSame || bbForceScrollBottomNext;\n    bbForceScrollBottomNext = false;\n    if (area) setTimeout(() => { area.scrollTop = jumpBottom ? area.scrollHeight : prevTop; }, 30);\n}\n\nfunction closeBubbleChannel() {\n    activeBubbleChannelId = '';\n    document.getElementById('bb-detail')?.classList.remove('active');\n    renderBubbleChannelList();\n}\n\nfunction promptAddBubbleArtist() {\n    const name = prompt('请输入要订阅 Bubble 泡泡的角色姓名（请填写角色卡或世界书已有角色）：', appState.charName || '');\n    if (!name || !name.trim()) return;\n    const daysRaw = prompt('已订阅天数（填数字，默认 128）：', '128');\n    const days = Math.max(1, parseInt(String(daysRaw || '128').trim(), 10) || 128);\n    postToHost({ type: 'S26CNP_BB_ADD_CHANNEL', name: name.trim(), days });\n}\n\nfunction promptRenameBubbleChannel(channelId) {\n    const cid = channelId || activeBubbleChannelId;\n    if (!cid) return;\n    const ch = (appState.bubbleStore?.channels || []).find(c => c.id === cid);\n    if (!ch) return;\n    const nextName = prompt(`修改 Bubble 角色「${ch.name}」的名字：\\n（改名后将记住旧名防止重复建频道，并自动同步头像）`, ch.name || '');\n    if (nextName === null) return;\n    const clean = nextName.trim();\n    if (!clean || clean === ch.name) return;\n    postToHost({ type: 'S26CNP_BB_RENAME_CHANNEL', channelId: cid, newName: clean });\n}\n\nfunction promptEditBubbleChannel() {\n    if (!activeBubbleChannelId) return;\n    const ch = (appState.bubbleStore?.channels || []).find(c => c.id === activeBubbleChannelId);\n    if (!ch) return;\n    const action = prompt(`管理「${ch.name}」泡泡频道：\n输入 1 = 修改角色名字\n输入 2 = 修改订阅天数（当前 +${ch.days || 128}天）\n输入 3 = 上传/更换角色头像\n输入 4 = 修改简介备注`, '1');\n    if (action === '1') {\n        promptRenameBubbleChannel(activeBubbleChannelId);\n    } else if (action === '2') {\n        const d = prompt('请输入新的订阅天数（纯数字）：', String(ch.days || 128));\n        if (d !== null) {\n            const num = Math.max(1, parseInt(String(d).trim(), 10) || 128);\n            postToHost({ type: 'S26CNP_BB_EDIT_CHANNEL', channelId: activeBubbleChannelId, days: num });\n        }\n    } else if (action === '3') {\n        triggerKtAvatarUpload(getCustomAvatarKeyForSender(ch.name, ch.avatar || ''), ch.name);\n    } else if (action === '4') {\n        const sub = prompt('请输入新的泡泡频道备注：', ch.sub || '');\n        if (sub !== null) postToHost({ type: 'S26CNP_BB_EDIT_CHANNEL', channelId: activeBubbleChannelId, sub: sub.trim() });\n    }\n}\n\nfunction deleteBubbleChannel(channelId) {\n    const ch = (appState.bubbleStore?.channels || []).find(c => c.id === channelId);\n    if (!confirm(`确定取消订阅并删除「${ch?.name || '该艺人'}」的泡泡记录吗？`)) return;\n    if (activeBubbleChannelId === channelId) closeBubbleChannel();\n    postToHost({ type: 'S26CNP_BB_DELETE_CHANNEL', channelId });\n}\n\nfunction clearCurrentBubbleMessages() {\n    if (!activeBubbleChannelId) return;\n    if (!confirm('确定清空当前艺人的泡泡历史记录吗？（订阅频道会保留）')) return;\n    postToHost({ type: 'S26CNP_BB_CLEAR_THREAD', channelId: activeBubbleChannelId });\n}\n\nfunction stageBubbleFanMessage() {\n    if (!activeBubbleChannelId) return;\n    const inp = document.getElementById('bb-input');\n    const text = (inp?.value || '').trim();\n    if (!text) return;\n    inp.value = '';\n    bbForceScrollBottomNext = true;\n    postToHost({ type: 'S26CNP_BB_STAGE_FAN_MSG', channelId: activeBubbleChannelId, text, timeStr: getCurrentKtTimeStr() });\n}\n\nfunction triggerBubbleArtistReply() {\n    if (!activeBubbleChannelId || appState.isGenerating) return;\n    const inp = document.getElementById('bb-input');\n    const text = (inp?.value || '').trim();\n    if (inp && text) inp.value = '';\n    bbForceScrollBottomNext = true;\n    postToHost({ type: 'S26CNP_BB_TRIGGER_REPLY', channelId: activeBubbleChannelId, pendingText: text, timeStr: getCurrentKtTimeStr() });\n}\n\nfunction requestBubbleArtistWave() {\n    if (!activeBubbleChannelId || appState.isGenerating) return;\n    const ch = (appState.bubbleStore?.channels || []).find(c => c.id === activeBubbleChannelId);\n    const topic = prompt(`让「${ch?.name || 'TA'}」发来新一波泡泡广播（可选填主题，如：近况随手聊 / 分享一张照片 / 简短语音；留空按人设自由发挥）：`, '');\n    if (topic === null) return;\n    bbForceScrollBottomNext = true;\n    postToHost({ type: 'S26CNP_BB_TRIGGER_REPLY', channelId: activeBubbleChannelId, pendingText: '', topic: topic.trim(), timeStr: getCurrentKtTimeStr() });\n}\n\ndocument.getElementById('bb-input')?.addEventListener('keydown', (e) => {\n    if (e.key === 'Enter' && !e.shiftKey) {\n        e.preventDefault();\n        stageBubbleFanMessage();\n    }\n});\n\n// 统一社交详情页 (支持 微博 / 抖音 / B站)\nwindow.openSocialDetail = function(app, index) {\n    const detailEl = document.getElementById(`${app}-detail`);\n    const listEl = document.getElementById(`${app}-feed`);\n    const post = appState.phoneData[app]?.[index];\n    if (!post || !detailEl || !listEl) return;\n\n    const colors = ['#ff6b6b', '#ff8200', '#e6162d', '#fb7299', '#764ba2', '#007722', '#4a90e2', '#20b2aa'];\n    const vIcon = `<svg class=\"verified\" viewBox=\"0 0 24 24\" style=\"width:13px;height:13px;margin-left:3px;display:inline-block;vertical-align:middle;\"><path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.9 14.7L6 12.6l-1.5-1.5 2.6 2.6 6.4-6.4 1.5 1.5-7.9 7.9z\"/></svg>`;\n    const comments = normalizeSocialComments(post.comments);\n\n    let headerHtml = '';\n    if (app === 'tw') {\n        const catKey = detectWeiboCat(post);\n        const catCls = catKey === 'toilet' ? 'cat-toilet' : (catKey === 'yxh' ? 'cat-yxh' : 'cat-chaohua');\n        const catTag = post.cat ? `<span class=\"wb-cat-pill ${catCls}\">${escapeHtml(post.cat)}</span>` : '';\n        headerHtml = `\n            <div class=\"tweet-item\" style=\"border-bottom:none;cursor:default;\">\n                <div class=\"tw-avatar\" style=\"background:${colors[index%colors.length]};\">${escapeHtml(String(post.u||'微').charAt(0).toUpperCase())}</div>\n                <div class=\"tw-content\">\n                    <div class=\"tw-user-info\"><span class=\"tw-name\">${escapeHtml(post.u)}</span>${renderWeiboBadge(post.v)}${catTag}</div>\n                    <div class=\"tw-text\" style=\"margin-top:8px;\">${highlightWeiboText(post.b, post.u)}</div>\n                    <div class=\"tw-actions tw-detail-actions\">\n                        <div>🔁 转发 ${escapeHtml(post.rt)}</div>\n                        <div>💬 评论 ${comments.length}</div>\n                        <div>👍 赞 ${escapeHtml(post.likes)}</div>\n                    </div>\n                </div>\n            </div>`;\n        // tw-detail 覆盖全屏，无需隐藏底层列表，返回时自动保持滚动位置\n    } else if (app === 'tk') {\n        headerHtml = `\n            <div style=\"padding:16px;border-bottom:1px solid #333;background:#000;color:#fff;\">\n                <div class=\"tk-user\" style=\"margin-bottom:8px;\">@${escapeHtml(post.u)} ${isVerifiedAccount(post.u, post.v) ? vIcon : ''}</div>\n                <div style=\"font-size:12.5px;color:#bbb;margin-bottom:8px;\">[视频画面: ${escapeHtml(post.desc)}]</div>\n                <div class=\"tk-caption\" style=\"color:#fff;\">${highlightWeiboText(post.caption, post.u)}</div>\n                <div style=\"margin-top:10px;color:#aaa;font-size:12.5px;\">❤️ ${escapeHtml(post.likes)}　💬 ${comments.length}</div>\n            </div>`;\n    } else if (app === 'yt') {\n        headerHtml = `\n            <div class=\"yt-thumbnail\" style=\"aspect-ratio:16/9;\"><div>▶ ${escapeHtml(post.title || '')}</div></div>\n            <div class=\"yt-detail-meta-box\">\n                <div class=\"yt-title\" style=\"font-size:16px;margin-bottom:8px;\">${escapeHtml(post.title || '')}</div>\n                <div class=\"yt-sub\" style=\"margin-bottom:12px;\">${escapeHtml(post.views)} 播放 · ${escapeHtml(post.time)}</div>\n                <div style=\"display:flex;align-items:center;gap:10px;\">\n                    <div class=\"yt-channel-avatar\" style=\"background:${colors[index%colors.length]};display:flex;justify-content:center;align-items:center;color:#fff;font-weight:700;\">${escapeHtml((post.channel||'B').charAt(0).toUpperCase())}</div>\n                    <div style=\"font-weight:700;font-size:14px;\">UP主 · ${escapeHtml(post.channel)} ${isVerifiedAccount(post.channel, post.v) ? vIcon : ''}</div>\n                </div>\n            </div>\n            <div style=\"padding:12px 14px 4px;font-weight:700;font-size:14px;\">热门评论 ${comments.length}</div>`;\n    }\n\n    detailEl.innerHTML = `\n        <div class=\"detail-back\" onclick=\"window.closeSocialDetail('${app}')\">‹ ${app === 'tw' ? '微博正文' : '返回'}</div>\n        <div class=\"${app === 'tw' ? 'wb-detail-scroll' : ''}\">\n        ${headerHtml}\n        <div class=\"comments-list\" style=\"padding-top:14px;\">\n            ${comments.map((c, i) => {\n                const parsed = parseSocialComment(c);\n                const cUser = parsed.user || pickFallbackNetizenName(index * 11 + i);\n                const cV = app === 'tw' ? renderWeiboBadge(parsed.verified ? '是' : '否') : (isVerifiedAccount(cUser, parsed.verified ? '是' : '否') ? vIcon : '');\n                if (app === 'yt') {\n                    return `<div class=\"yt-comment-item\"><div class=\"yt-comment-avatar\" style=\"background:${colors[(i+3)%colors.length]};\">${escapeHtml(cUser.charAt(0).toUpperCase())}</div><div class=\"yt-comment-main\"><div class=\"yt-comment-user\">${escapeHtml(cUser)}${cV}</div><div class=\"yt-comment-text\">${escapeHtml(parsed.text)}</div></div></div>`;\n                }\n                return `<div class=\"comment-item\" style=\"padding:8px 14px;margin-bottom:0;\">\n                    <div class=\"comment-left\">\n                        <div class=\"comment-avatar\" style=\"background:${colors[(i+3)%colors.length]};\">${escapeHtml(cUser.charAt(0).toUpperCase())}</div>\n                        <div class=\"comment-body\"><div class=\"comment-user-text\"><span class=\"username\">${escapeHtml(cUser)}${cV}</span> <span>${highlightWeiboText(parsed.text, cUser)}</span></div></div>\n                    </div>\n                    <div class=\"comment-right\"><svg class=\"comment-like-icon\" onclick=\"window.toggleLike(this)\" viewBox=\"0 0 24 24\"><path d=\"M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3z\"/></svg></div>\n                </div>`;\n            }).join('')}\n        </div></div>`;\n\n    if (app !== 'tw') listEl.style.display = 'none';\n    detailEl.classList.add('active');\n};\n\nwindow.closeSocialDetail = function(app) {\n    const detail = document.getElementById(`${app}-detail`);\n    const feed = document.getElementById(`${app}-feed`);\n    if (detail) detail.classList.remove('active');\n    if (feed && app !== 'tw') feed.style.display = 'block';\n};\n\nwindow.vote = function(el) {\n    if (el.style.pointerEvents === 'none') return;\n    const b = el.querySelector('b');\n    b.innerText = parseInt(b.innerText, 10) + 1;\n    el.style.color = '#ff2a2a';\n    el.style.pointerEvents = 'none';\n};\n\nwindow.toggleLike = function(el) {\n    el.classList.toggle('liked');\n};\n\n// 渲染全部数据\n\nlet activeXhsTab = 'discover';\nconst XHS_COVER_THEMES = [\n    'linear-gradient(155deg, #ffe5ec 0%, #fff0f5 55%, #f5e6ff 100%)',\n    'linear-gradient(155deg, #e7f0ff 0%, #f3f7ff 55%, #e8fbf4 100%)',\n    'linear-gradient(155deg, #fff3e0 0%, #fff8ec 55%, #ffe6eb 100%)',\n    'linear-gradient(155deg, #eef2ff 0%, #f7f3ff 55%, #ffe9f0 100%)',\n    'linear-gradient(155deg, #e6f7f2 0%, #f2fbf7 55%, #edf3ff 100%)',\n    'linear-gradient(155deg, #f9ece4 0%, #fdf6f0 55%, #f3ebf8 100%)'\n];\nconst XHS_RATIO_CLASSES = ['xhs-cover-r0', 'xhs-cover-r2', 'xhs-cover-r1', 'xhs-cover-r3', 'xhs-cover-r2', 'xhs-cover-r0'];\n\nfunction setXhsTab(tab) {\n    activeXhsTab = tab || 'discover';\n    document.querySelectorAll('.xhs-tab-btn').forEach(b => {\n        b.classList.toggle('active', b.getAttribute('data-xhs-tab') === activeXhsTab);\n    });\n    renderXhsMasonryFeed();\n}\n\nfunction xhsGoHome() {\n    window.closeXhsDetail();\n    setXhsTab('discover');\n    const sc = document.getElementById('xhs-feed-scroll');\n    if (sc) sc.scrollTop = 0;\n}\n\nfunction splitXhsTitleAndBody(rawCaption, username = '') {\n    const cleaned = cleanSocialText(rawCaption || '', username);\n    if (!cleaned) return { title: '小红书日常分享', body: '' };\n    const lines = cleaned.split(/\\n+/).map(x => x.trim()).filter(Boolean);\n    if (lines.length >= 2) {\n        return { title: lines[0].slice(0, 40), body: lines.slice(1).join('\\n') };\n    }\n    const firstSentence = cleaned.match(/^([^。！？!?\\n#]{4,30}[！？!?]?)/);\n    if (firstSentence) {\n        return { title: firstSentence[1].trim(), body: cleaned };\n    }\n    return { title: cleaned.slice(0, 28), body: cleaned };\n}\n\nfunction renderXhsMasonryFeed() {\n    const feedEl = document.getElementById('ins-feed');\n    if (!feedEl) return;\n    const rawList = Array.isArray(appState.phoneData?.ins) ? appState.phoneData.ins : [];\n    const indexed = rawList.map((item, origIdx) => ({ item, origIdx }));\n    let list = indexed;\n    if (activeXhsTab === 'follow') {\n        const filtered = indexed.filter(({ item }) => isVerifiedAccount(item.u, item.v));\n        if (filtered.length) list = filtered;\n    } else if (activeXhsTab === 'nearby') {\n        const filtered = indexed.filter(({ item }) => item.loc && !/未知/.test(String(item.loc)));\n        if (filtered.length) list = filtered;\n    }\n    if (!list.length) {\n        feedEl.innerHTML = '<div class=\"empty-placeholder\">暂无小红书笔记<br>点击右上角 🔄 或底部红框 ＋ 生成新一轮笔记</div>';\n        return;\n    }\n    const avPalette = ['#ff6b81', '#5f8cff', '#9b72ff', '#2ec4b6', '#ff9f43', '#ff7eb3'];\n    const leftCards = [], rightCards = [];\n    list.forEach(({ item: f, origIdx }, visualIdx) => {\n        const imgDescs = String(f.imgDesc || '').split(',').map(s => s.trim()).filter(Boolean);\n        const coverDesc = imgDescs[0] || '生活分享配图';\n        const { title } = splitXhsTitleAndBody(f.caption, f.u);\n        const bgTheme = XHS_COVER_THEMES[origIdx % XHS_COVER_THEMES.length];\n        const ratioCls = XHS_RATIO_CLASSES[visualIdx % XHS_RATIO_CLASSES.length];\n        const author = String(f.u || '').trim() || pickFallbackNetizenName(origIdx * 5 + 2);\n        const avBg = avPalette[origIdx % avPalette.length];\n        const multiTag = imgDescs.length > 1 ? `<span class=\"xhs-cover-badge\">1/${imgDescs.length}</span>` : '';\n        const locTag = f.loc && !/未知/.test(String(f.loc)) ? `<span class=\"xhs-cover-loc\">📍 ${escapeHtml(String(f.loc).slice(0, 14))}</span>` : '';\n        const cardHtml = `<div class=\"xhs-card\" onclick=\"window.openXhsDetail(${origIdx})\">\n            <div class=\"xhs-cover ${ratioCls}\" style=\"background:${bgTheme};\">\n                ${multiTag}\n                <div class=\"xhs-cover-text\">${escapeHtml(coverDesc)}</div>\n                ${locTag}\n            </div>\n            <div class=\"xhs-card-title\">${escapeHtml(title)}</div>\n            <div class=\"xhs-card-foot\">\n                <div class=\"xhs-author\">\n                    <div class=\"xhs-mini-av\" style=\"background:${avBg};\">${escapeHtml(author.charAt(0).toUpperCase())}</div>\n                    <span class=\"xhs-author-name\">${escapeHtml(author)}</span>\n                </div>\n                <button type=\"button\" class=\"xhs-like-btn\" onclick=\"event.stopPropagation();window.toggleXhsCardLike(this)\">\n                    <svg viewBox=\"0 0 24 24\"><path d=\"M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3z\"/></svg>\n                    <span>${escapeHtml(f.likes || '99')}</span>\n                </button>\n            </div>\n        </div>`;\n        if (visualIdx % 2 === 0) leftCards.push(cardHtml);\n        else rightCards.push(cardHtml);\n    });\n    feedEl.innerHTML = `<div class=\"xhs-masonry\"><div class=\"xhs-col\">${leftCards.join('')}</div><div class=\"xhs-col\">${rightCards.join('')}</div></div>`;\n}\n\nwindow.toggleXhsCardLike = function(btn) {\n    if (!btn) return;\n    btn.classList.toggle('liked');\n};\n\nwindow.openXhsDetail = function(index) {\n    const f = appState.phoneData?.ins?.[index];\n    const detailEl = document.getElementById('ins-detail');\n    if (!f || !detailEl) return;\n    const vIcon = `<svg class=\"verified\" viewBox=\"0 0 24 24\"><path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.9 14.7L6 12.6l-1.5-1.5 2.6 2.6 6.4-6.4 1.5 1.5-7.9 7.9z\"/></svg>`;\n    const colors = ['#ff6b81', '#5f8cff', '#9b72ff', '#2ec4b6', '#ff9f43', '#ff7eb3'];\n    const author = String(f.u || '').trim() || pickFallbackNetizenName(index * 5 + 2);\n    const imgDescs = String(f.imgDesc || '').split(',').map(s => s.trim()).filter(Boolean);\n    const bgTheme = XHS_COVER_THEMES[index % XHS_COVER_THEMES.length];\n    const carouselHtml = (imgDescs.length ? imgDescs : ['笔记配图']).map((desc, idx) => `\n        <div class=\"photo-mock\" style=\"background:${bgTheme};\">\n            ${imgDescs.length > 1 ? `<div class=\"photo-counter\">${idx + 1} / ${imgDescs.length}</div>` : ''}\n            <div class=\"photo-text\" style=\"background:rgba(255,255,255,0.75);padding:12px 14px;border-radius:10px;color:#222;\">${escapeHtml(desc)}</div>\n        </div>`).join('');\n    const { title, body } = splitXhsTitleAndBody(f.caption, f.u);\n    const bodyHtml = body && body !== title ? `<div class=\"xhs-detail-text\">${highlightWeiboText(body, f.u)}</div>` : '';\n    const comments = normalizeSocialComments(f.comments);\n    detailEl.innerHTML = `\n        <div class=\"xhs-detail-bar\">\n            <div class=\"xhs-top-back\" onclick=\"window.closeXhsDetail()\">‹</div>\n            <div class=\"xhs-detail-author\">\n                <div class=\"xhs-detail-av\" style=\"background:${colors[index % colors.length]};\">${escapeHtml(author.charAt(0).toUpperCase())}</div>\n                <div class=\"username\" style=\"white-space:nowrap;overflow:hidden;text-overflow:ellipsis;\">${escapeHtml(author)}${isVerifiedAccount(author, f.v) ? vIcon : ''}</div>\n            </div>\n            <button type=\"button\" class=\"xhs-follow-pill\" onclick=\"this.classList.toggle('followed');this.textContent=this.classList.contains('followed')?'已关注':'关注'\">关注</button>\n        </div>\n        <div class=\"xhs-detail-body\">\n            <div class=\"post-image-container\">${carouselHtml}</div>\n            <div class=\"xhs-detail-content\">\n                <div class=\"xhs-detail-title\">${escapeHtml(title)}</div>\n                ${bodyHtml}\n                <div class=\"xhs-detail-meta\">\n                    <span>📍 ${escapeHtml(f.loc || 'IP属地 未知')}</span>\n                    <span>❤️ ${escapeHtml(f.likes || '99')} 赞</span>\n                </div>\n            </div>\n            <div style=\"padding:10px 14px 6px;font-size:12px;font-weight:700;color:#666;\">共 ${comments.length} 条评论</div>\n            <div class=\"comments-list\">\n                ${comments.length ? comments.map((c, i) => {\n                    const parsed = parseSocialComment(c);\n                    const cUser = parsed.user || pickFallbackNetizenName(i * 3 + 5);\n                    const cV = isVerifiedAccount(cUser, parsed.verified ? '是' : '否') ? vIcon : '';\n                    return `<div class=\"comment-item\">\n                        <div class=\"comment-left\">\n                            <div class=\"comment-avatar\" style=\"background:${colors[i % colors.length]};\">${escapeHtml(cUser.charAt(0).toUpperCase())}</div>\n                            <div class=\"comment-body\"><div class=\"comment-user-text\"><span class=\"username\">${escapeHtml(cUser)}${cV}</span> <span>${highlightWeiboText(parsed.text, cUser)}</span></div></div>\n                        </div>\n                        <svg class=\"comment-like-icon\" onclick=\"window.toggleLike(this)\" viewBox=\"0 0 24 24\"><path d=\"M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3z\"/></svg>\n                    </div>`;\n                }).join('') : '<div style=\"text-align:center;color:#999;font-size:12px;padding:16px 0;\">暂无评论</div>'}\n            </div>\n        </div>`;\n    detailEl.classList.add('active');\n};\n\nwindow.closeXhsDetail = function() {\n    document.getElementById('ins-detail')?.classList.remove('active');\n};\n\nfunction renderAllPhoneData() {\n    const data = appState.phoneData || {};\n    const updateBadge = (id, count) => {\n        const badge = document.getElementById(id);\n        if (!badge) return;\n        if (count > 0) {\n            badge.style.display = 'block';\n            badge.innerText = count > 99 ? '99+' : count;\n        } else {\n            badge.style.display = 'none';\n        }\n    };\n    const seen = appState.seenApps || {};\n    updateBadge('badge-tq', seen.tq ? 0 : (data.tq || []).length);\n    const ktUnreadTotal = Object.values(appState.ktStore?.threads || {}).reduce((acc, th) => acc + Number(th?.unread || 0), 0);\n    updateBadge('badge-kt', seen.kt ? 0 : ktUnreadTotal);\n    const bbUnreadTotal = Object.values(appState.bubbleStore?.threads || {}).reduce((acc, th) => acc + Number(th?.unread || 0), 0);\n    updateBadge('badge-pn', seen.pn ? 0 : bbUnreadTotal);\n    updateBadge('badge-ins', seen.ins ? 0 : (data.ins || []).length);\n    const wbDmUnread = Number(appState.weiboDmStore?.unread || 0);\n    updateBadge('badge-tw', (seen.tw ? 0 : (data.tw || []).length) + wbDmUnread);\n    updateBadge('badge-tk', seen.tk ? 0 : (data.tk || []).length);\n    updateBadge('badge-yt', seen.yt ? 0 : (data.yt || []).length);\n\n    // Calendar Widget\n    const cal = data.calendar || {};\n    const renderEvent = (evt) => {\n        if (!evt) return '';\n        const match = String(evt).match(/^(\\d{1,2}:\\d{2})\\s+(.*)$/);\n        if (match) return `<div class=\"cal-event\"><span class=\"cal-event-time\">${escapeHtml(match[1])}</span><span>${escapeHtml(match[2])}</span></div>`;\n        return `<div class=\"cal-event\"><span>${escapeHtml(evt)}</span></div>`;\n    };\n    document.getElementById('desktop-widgets').innerHTML = `\n        <div class=\"widget-calendar\">\n            <div class=\"cal-header-row\">\n                <div class=\"cal-header\"><svg class=\"cal-icon-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z\"/></svg><span>日程与备忘</span></div>\n                <button class=\"cal-regen-btn\" id=\"regen-btn-calendar\" onclick=\"requestRegen('calendar')\"><span class=\"regen-icon\"><svg class=\"cal-regen-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z\"/></svg></span> 刷新</button>\n            </div>\n            <div class=\"cal-date\">${escapeHtml(cal.date || '等待同步故事日期...')}</div>\n            ${renderEvent(cal.event1)}\n            ${renderEvent(cal.event2)}\n            ${renderEvent(cal.event3)}\n        </div>`;\n\n    // 豆瓣小组 (tq)\n    const tqList = document.getElementById('theqoo-list');\n    const allTq = (data.tq || []).map((p, i) => ({ p, i }));\n    const visibleTq = activeDoubanFilter === 'all' ? allTq : allTq.filter(item => detectDoubanCat(item.p) === activeDoubanFilter);\n    tqList.innerHTML = visibleTq.length ? visibleTq.map(({ p, i }) => {\n        const displayTitle = formatForumTitle(p.t || '', true, p.group || '');\n        return `<div class=\"post-item\" onclick=\"window.openForumDetail('theqoo', ${i})\">\n            <div class=\"post-title\">\n                <span style=\"flex:1;padding-right:10px;line-height:1.45;\">${displayTitle}</span>\n                <span class=\"post-meta\">👁 ${Math.floor(Math.random()*25+3)}万<br>💬 ${normalizeForumComments(p.r).length}</span>\n            </div>\n        </div>`;\n    }).join('') : '<div class=\"empty-placeholder\">该分组暂无豆瓣帖子</div>';\n\n    // 微信（永久累积库）\n    applyKtThemeToDOM();\n    renderKakaoChatList();\n    if (activeKakaoContactId && (appState.ktStore?.contacts || []).some(c => c.id === activeKakaoContactId)) {\n        openKakaoChat(activeKakaoContactId, true);\n    } else if (activeKakaoContactId) {\n        closeKakaoChat();\n    }\n\n    // Bubble 泡泡（永久订阅库）\n    renderBubbleChannelList();\n    if (activeBubbleChannelId && (appState.bubbleStore?.channels || []).some(c => c.id === activeBubbleChannelId)) {\n        openBubbleChannel(activeBubbleChannelId, true);\n    } else if (activeBubbleChannelId) {\n        closeBubbleChannel();\n    }\n\n    const colors = ['#ff6b6b', '#ff8200', '#e6162d', '#fb7299', '#764ba2', '#007722', '#4a90e2', '#20b2aa'];\n    const vIcon = `<svg class=\"verified\" viewBox=\"0 0 24 24\"><path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.9 14.7L6 12.6l-1.5-1.5 2.6 2.6 6.4-6.4 1.5 1.5-7.9 7.9z\"/></svg>`;\n\n    // 小红书 (ins · 双列瀑布流发现页)\n    renderXhsMasonryFeed();\n\n    // 微博 (tw · 发现页热搜 + 信息流)\n    renderWeiboDiscoverPage();\n\n    // 抖音 (tk)\n    document.getElementById('tk-feed').innerHTML = (data.tk || []).length ? data.tk.map((p, i) => `\n        <div class=\"tk-video-item\" onclick=\"window.openSocialDetail('tk', ${i})\">\n            <div class=\"tk-video-mock\"><div class=\"tk-video-desc\">[抖音视频: ${escapeHtml(p.desc)}]</div></div>\n            <div class=\"tk-overlay\">\n                <div class=\"tk-user\">@${escapeHtml(p.u)} ${isVerifiedAccount(p.u, p.v) ? vIcon : ''}</div>\n                <div class=\"tk-caption\">${highlightWeiboText(p.caption, p.u)}</div>\n            </div>\n            <div class=\"tk-side-actions\">\n                <div><div class=\"tk-action-icon\" style=\"background:#eee;color:#000;font-weight:800;\">${escapeHtml((p.u||'抖').charAt(0).toUpperCase())}</div></div>\n                <div><div class=\"tk-action-icon\">❤️</div><div class=\"tk-action-text\">${escapeHtml(p.likes)}</div></div>\n                <div><div class=\"tk-action-icon\">💬</div><div class=\"tk-action-text\">${normalizeSocialComments(p.comments).length}</div></div>\n            </div>\n        </div>`).join('') : '<div class=\"empty-placeholder\" style=\"color:#aaa;\">暂无抖音短视频</div>';\n\n    // B站 (yt)\n    document.getElementById('yt-feed').innerHTML = (data.yt || []).length ? data.yt.map((p, i) => `\n        <div class=\"yt-video-item\" onclick=\"window.openSocialDetail('yt', ${i})\">\n            <div class=\"yt-thumbnail\"><div>[B站封面: ${escapeHtml(p.title || '')}]</div><div class=\"yt-duration\">04:12</div></div>\n            <div class=\"yt-info\">\n                <div class=\"yt-channel-avatar\" style=\"background:${colors[i%colors.length]};display:flex;justify-content:center;align-items:center;color:#fff;font-weight:700;\">${escapeHtml((p.channel||'B').charAt(0).toUpperCase())}</div>\n                <div class=\"yt-meta\">\n                    <div class=\"yt-title\">${escapeHtml(p.title || '')}</div>\n                    <div class=\"yt-sub\">${escapeHtml(p.channel)} ${isVerifiedAccount(p.channel, p.v) ? vIcon : ''} · ${escapeHtml(p.views)} 播放 · ${escapeHtml(p.time)}</div>\n                </div>\n            </div>\n        </div>`).join('') : '<div class=\"empty-placeholder\">暂无B站视频</div>';\n}\n\n// 渲染模块勾选控件（默认收起，点击展开）\nlet isModuleChipsExpanded = false;\n\nfunction toggleModuleChipsCollapse(forceState) {\n    isModuleChipsExpanded = typeof forceState === 'boolean' ? forceState : !isModuleChipsExpanded;\n    const bar = document.getElementById('qc-mod-toggle-bar');\n    const body = document.getElementById('qc-mod-collapse-body');\n    if (bar) bar.classList.toggle('expanded', isModuleChipsExpanded);\n    if (body) body.classList.toggle('expanded', isModuleChipsExpanded);\n    renderModuleToggles();\n}\n\nfunction renderModuleToggles() {\n    const enabled = appState.settings.enabledModules || {};\n    const activeCount = MODULES.filter(m => enabled[m.key]).length;\n    const sumEl = document.getElementById('qc-mod-summary');\n    if (sumEl) {\n        sumEl.innerText = isModuleChipsExpanded\n            ? `本轮生成模块（点击收起 · 已选 ${activeCount}/${MODULES.length}）`\n            : `本轮生成模块（点击展开 · 已选 ${activeCount}/${MODULES.length}）`;\n    }\n    const chipsEl = document.getElementById('qc-module-chips');\n    const gridEl = document.getElementById('set-mod-grid');\n    if (chipsEl) {\n        chipsEl.innerHTML = MODULES.map(m => `\n            <div class=\"qc-chip ${enabled[m.key] ? 'active' : ''}\" onclick=\"toggleModule('${m.key}')\">${enabled[m.key] ? '✓ ' : ''}${m.short}</div>\n        `).join('');\n    }\n    if (gridEl) {\n        gridEl.innerHTML = MODULES.map(m => `\n            <label class=\"set-mod-item\">\n                <input type=\"checkbox\" ${enabled[m.key] ? 'checked' : ''} onchange=\"toggleModule('${m.key}', this.checked)\">\n                <span>${m.label}</span>\n            </label>\n        `).join('');\n    }\n}\n\nfunction toggleModule(key, forceVal) {\n    const cur = !!appState.settings.enabledModules[key];\n    appState.settings.enabledModules[key] = typeof forceVal === 'boolean' ? forceVal : !cur;\n    renderModuleToggles();\n    postToHost({ type: 'S26_UPDATE_MODULES', enabledModules: appState.settings.enabledModules });\n}\n\nfunction setPresetModules(mode) {\n    MODULES.forEach(m => {\n        if (mode === 'all') {\n            appState.settings.enabledModules[m.key] = true;\n        } else if (mode === 'five') {\n            appState.settings.enabledModules[m.key] = ['calendar', 'tq', 'kt', 'pn', 'ins', 'tw'].includes(m.key);\n        }\n    });\n    renderModuleToggles();\n    postToHost({ type: 'S26_UPDATE_MODULES', enabledModules: appState.settings.enabledModules });\n}\n\n// 手机机身配色与自定义美化方案控制（仅改顶栏/横线/边框/壁纸/字体，绝不动 App 原生样式与昼夜模式）\nconst SHELL_PRESETS = [\n    { id: 'default', name: '🌸 樱花极光', fillType: 'gradient', c1: '#ffb7c5', c2: '#a2c2ff', border: '#f2e1e4', opacity: 92, dividerMode: 'default', dividerColor: '#ffffff', fgMode: 'light', isDefault: true },\n    { id: 'full_glass', name: '✨ 全透明露壁纸', fillType: 'solid', c1: '#ffffff', c2: '#ffffff', border: '#e8e4ee', opacity: 0, dividerMode: 'transparent', dividerColor: '#ffffff', fgMode: 'dark' },\n    { id: 'sea_salt', name: '🌊 海盐冰蓝', fillType: 'gradient', c1: '#9ad0ff', c2: '#cfe8ff', border: '#d4e9fa', opacity: 85, dividerMode: 'transparent', dividerColor: '#ffffff', fgMode: 'auto' },\n    { id: 'peach_cream', name: '🍑 蜜桃奶油', fillType: 'gradient', c1: '#ffbfa8', c2: '#ffe1d2', border: '#f7d8cc', opacity: 85, dividerMode: 'transparent', dividerColor: '#ffffff', fgMode: 'auto' },\n    { id: 'matcha', name: '🌿 抹茶青提', fillType: 'gradient', c1: '#a8d8b5', c2: '#d8eedc', border: '#cfe5d3', opacity: 85, dividerMode: 'transparent', dividerColor: '#ffffff', fgMode: 'auto' },\n    { id: 'taro_lilac', name: '💜 香芋星紫', fillType: 'gradient', c1: '#c4aef8', c2: '#e4d5ff', border: '#dcd0f5', opacity: 85, dividerMode: 'transparent', dividerColor: '#ffffff', fgMode: 'auto' },\n    { id: 'pearl_white', name: '🤍 珍珠陶瓷', fillType: 'solid', c1: '#f5f6f9', c2: '#f5f6f9', border: '#e3e5ec', opacity: 95, dividerMode: 'default', dividerColor: '#d9dce6', fgMode: 'dark' },\n    { id: 'titanium_dark', name: '🖤 钛金暗夜', fillType: 'gradient', c1: '#232736', c2: '#3a4058', border: '#2f3448', opacity: 95, dividerMode: 'transparent', dividerColor: '#3a4058', fgMode: 'light' }\n];\n\nfunction hexToRgb(hex) {\n    const clean = String(hex || '').replace('#', '').trim();\n    if (!/^[0-9a-f]{6}$/i.test(clean)) return { r: 200, g: 200, b: 200 };\n    return {\n        r: parseInt(clean.slice(0, 2), 16),\n        g: parseInt(clean.slice(2, 4), 16),\n        b: parseInt(clean.slice(4, 6), 16)\n    };\n}\n\nfunction hexToRgbaStr(hex, alpha) {\n    const { r, g, b } = hexToRgb(hex);\n    return `rgba(${r}, ${g}, ${b}, ${alpha})`;\n}\n\nfunction computeStatusFgColor(fillType, c1, c2, fgMode, opacity) {\n    if (fgMode === 'light') return '#ffffff';\n    if (fgMode === 'dark') return '#222634';\n    if (opacity <= 20) {\n        return appState.settings?.darkMode ? '#ffffff' : '#222634';\n    }\n    const rgb1 = hexToRgb(c1);\n    const rgb2 = fillType === 'solid' ? rgb1 : hexToRgb(c2);\n    const lum1 = (0.299 * rgb1.r + 0.587 * rgb1.g + 0.114 * rgb1.b) / 255;\n    const lum2 = (0.299 * rgb2.r + 0.587 * rgb2.g + 0.114 * rgb2.b) / 255;\n    const avgLum = (lum1 + lum2) / 2;\n    return avgLum > 0.72 ? '#222634' : '#ffffff';\n}\n\nfunction applyShellThemeToDOM() {\n    const s = appState.settings || {};\n    const enabled = !!s.shellCustomEnabled;\n    document.body.classList.toggle('custom-shell', enabled);\n\n    const root = document.documentElement;\n    if (enabled) {\n        const fillType = s.shellFillType === 'solid' ? 'solid' : 'gradient';\n        const c1 = s.shellStatusColor1 || '#ffb7c5';\n        const c2 = s.shellStatusColor2 || '#a2c2ff';\n        const border = s.shellBorderColor || '#f2e1e4';\n        const opacity = typeof s.shellStatusOpacity === 'number' ? Math.min(100, Math.max(0, s.shellStatusOpacity)) : 92;\n        const alpha = Number((opacity / 100).toFixed(2));\n        const fg = computeStatusFgColor(fillType, c1, c2, s.shellFgMode || 'auto', opacity);\n        const isDarkFg = fg !== '#ffffff';\n\n        const statusBg = opacity === 0\n            ? 'transparent'\n            : (fillType === 'solid'\n                ? hexToRgbaStr(c1, alpha)\n                : `linear-gradient(135deg, ${hexToRgbaStr(c1, alpha)}, ${hexToRgbaStr(c2, alpha)})`);\n\n        const divMode = s.shellDividerMode || 'default';\n        const divColor = s.shellDividerColor || '#ffffff';\n        let dividerCss = isDarkFg ? '1px solid rgba(0, 0, 0, 0.12)' : '1px solid rgba(255, 255, 255, 0.42)';\n        if (divMode === 'transparent') {\n            dividerCss = '1px solid transparent';\n        } else if (divMode === 'custom') {\n            dividerCss = `1px solid ${divColor}`;\n        }\n\n        root.style.setProperty('--custom-status-bg', statusBg);\n        root.style.setProperty('--custom-status-blur', opacity === 0 ? 'none' : (opacity < 100 ? 'blur(12px)' : 'none'));\n        root.style.setProperty('--custom-status-divider', dividerCss);\n        root.style.setProperty('--custom-status-fg', fg);\n        root.style.setProperty('--custom-status-pill-bg', isDarkFg ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.24)');\n        root.style.setProperty('--custom-status-border', isDarkFg ? 'rgba(0, 0, 0, 0.14)' : 'rgba(255, 255, 255, 0.42)');\n        root.style.setProperty('--custom-status-shadow', isDarkFg ? 'none' : '0 1px 4px rgba(0,0,0,0.28)');\n        postToHost({ type: 'S26_PREVIEW_BORDER', borderColor: border });\n    } else {\n        postToHost({ type: 'S26_PREVIEW_BORDER', borderColor: s.darkMode ? '#2c3042' : '#f2e1e4' });\n    }\n\n    const badge = document.getElementById('shell-theme-badge');\n    if (badge) {\n        if (!enabled) {\n            badge.innerText = '🌸 默认樱花极光';\n        } else {\n            const p = SHELL_PRESETS.find(x => x.id === s.shellPresetId);\n            badge.innerText = p ? p.name : '🎨 自定义机身配色';\n        }\n    }\n}\n\nfunction renderShellThemeUI() {\n    const s = appState.settings || {};\n    const grid = document.getElementById('shell-preset-grid');\n    if (grid) {\n        const activeId = s.shellCustomEnabled ? (s.shellPresetId || 'custom') : 'default';\n        grid.innerHTML = SHELL_PRESETS.map(p => {\n            const bg = p.opacity === 0\n                ? 'repeating-conic-gradient(#d8dce8 0% 25%, #fff 0% 50%) 50% / 8px 8px'\n                : (p.fillType === 'solid' ? p.c1 : `linear-gradient(135deg, ${p.c1}, ${p.c2})`);\n            return `\n                <button type=\"button\" class=\"shell-preset-btn ${activeId === p.id ? 'active' : ''}\" onclick=\"selectShellPreset('${p.id}')\">\n                    <span class=\"shell-swatch\" style=\"background:${bg};border-color:${p.border};\"></span>\n                    <span>${escapeHtml(p.name)}</span>\n                </button>\n            `;\n        }).join('');\n    }\n    const fillEl = document.getElementById('cfg-shell-fill-type');\n    const fgEl = document.getElementById('cfg-shell-fg-mode');\n    const opEl = document.getElementById('cfg-shell-opacity');\n    const opValEl = document.getElementById('val-shell-opacity');\n    const c1El = document.getElementById('cfg-shell-c1');\n    const c2El = document.getElementById('cfg-shell-c2');\n    const bEl = document.getElementById('cfg-shell-border');\n    const divModeEl = document.getElementById('cfg-shell-divider-mode');\n    const divColEl = document.getElementById('cfg-shell-divider-color');\n    const divColWrap = document.getElementById('wrap-shell-divider-color');\n    const c2Wrap = document.getElementById('wrap-shell-c2');\n    const lbl1 = document.getElementById('lbl-shell-c1');\n\n    const opNum = typeof s.shellStatusOpacity === 'number' ? s.shellStatusOpacity : 92;\n    if (fillEl) fillEl.value = s.shellFillType || 'gradient';\n    if (fgEl) fgEl.value = s.shellFgMode || 'auto';\n    if (opEl) opEl.value = opNum;\n    if (opValEl) opValEl.innerText = `${opNum}%`;\n    if (c1El) c1El.value = s.shellStatusColor1 || '#ffb7c5';\n    if (c2El) c2El.value = s.shellStatusColor2 || '#a2c2ff';\n    if (bEl) bEl.value = s.shellBorderColor || '#f2e1e4';\n    if (divModeEl) divModeEl.value = s.shellDividerMode || 'default';\n    if (divColEl) divColEl.value = s.shellDividerColor || '#ffffff';\n\n    const isSolid = (s.shellFillType || 'gradient') === 'solid';\n    if (c2Wrap) c2Wrap.style.opacity = isSolid ? '0.38' : '1';\n    if (c2El) c2El.disabled = isSolid;\n    if (lbl1) lbl1.innerText = isSolid ? '顶栏纯色' : '顶栏渐变起色';\n\n    const isCustomDiv = (s.shellDividerMode || 'default') === 'custom';\n    if (divColWrap) divColWrap.style.opacity = isCustomDiv ? '1' : '0.38';\n    if (divColEl) divColEl.disabled = !isCustomDiv;\n\n    applyShellThemeToDOM();\n}\n\nfunction selectShellPreset(presetId) {\n    const p = SHELL_PRESETS.find(x => x.id === presetId);\n    if (!p) return;\n    if (p.isDefault) {\n        resetShellTheme();\n        return;\n    }\n    appState.settings.shellCustomEnabled = true;\n    appState.settings.shellPresetId = p.id;\n    appState.settings.shellFillType = p.fillType;\n    appState.settings.shellStatusColor1 = p.c1;\n    appState.settings.shellStatusColor2 = p.c2;\n    appState.settings.shellStatusOpacity = typeof p.opacity === 'number' ? p.opacity : 92;\n    appState.settings.shellDividerMode = p.dividerMode || 'default';\n    appState.settings.shellDividerColor = p.dividerColor || '#ffffff';\n    appState.settings.shellBorderColor = p.border;\n    appState.settings.shellFgMode = p.fgMode || 'auto';\n    renderShellThemeUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction onShellColorInputChange() {\n    appState.settings.shellCustomEnabled = true;\n    appState.settings.shellPresetId = 'custom';\n    appState.settings.shellFillType = document.getElementById('cfg-shell-fill-type')?.value || 'gradient';\n    appState.settings.shellFgMode = document.getElementById('cfg-shell-fg-mode')?.value || 'auto';\n    const rawOp = parseInt(document.getElementById('cfg-shell-opacity')?.value ?? '92', 10);\n    appState.settings.shellStatusOpacity = Number.isNaN(rawOp) ? 92 : Math.min(100, Math.max(0, rawOp));\n    appState.settings.shellStatusColor1 = document.getElementById('cfg-shell-c1')?.value || '#ffb7c5';\n    appState.settings.shellStatusColor2 = document.getElementById('cfg-shell-c2')?.value || '#a2c2ff';\n    appState.settings.shellBorderColor = document.getElementById('cfg-shell-border')?.value || '#f2e1e4';\n    appState.settings.shellDividerMode = document.getElementById('cfg-shell-divider-mode')?.value || 'default';\n    appState.settings.shellDividerColor = document.getElementById('cfg-shell-divider-color')?.value || '#ffffff';\n    renderShellThemeUI();\n}\n\nfunction saveShellTheme() {\n    onShellColorInputChange();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction resetShellTheme() {\n    appState.settings.shellCustomEnabled = false;\n    appState.settings.shellPresetId = 'default';\n    appState.settings.shellFillType = 'gradient';\n    appState.settings.shellStatusColor1 = '#ffb7c5';\n    appState.settings.shellStatusColor2 = '#a2c2ff';\n    appState.settings.shellStatusOpacity = 92;\n    appState.settings.shellDividerMode = 'default';\n    appState.settings.shellDividerColor = '#ffffff';\n    appState.settings.shellBorderColor = '#f2e1e4';\n    appState.settings.shellFgMode = 'auto';\n    renderShellThemeUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\n// --- 桌面「日程与备忘」点缀色控制 ---\nconst CAL_ACCENT_PRESETS = [\n    { id: 'default', name: '默认红', color: '#ff3b30', isDefault: true },\n    { id: 'sakura', name: '樱花粉', color: '#f07195' },\n    { id: 'ice_blue', name: '冰川蓝', color: '#4d93d9' },\n    { id: 'lilac', name: '香芋紫', color: '#8f7ae6' },\n    { id: 'matcha', name: '抹茶绿', color: '#4ca674' },\n    { id: 'caramel', name: '焦糖棕', color: '#b57852' },\n    { id: 'slate', name: '墨岩灰', color: '#4c566a' },\n    { id: 'gold', name: '奶杏金', color: '#d49442' }\n];\n\nfunction applyCalAccentToDOM() {\n    const s = appState.settings || {};\n    const enabled = !!s.calAccentEnabled && /^#[0-9a-f]{6}$/i.test(String(s.calAccentColor || '').trim());\n    document.body.classList.toggle('custom-cal-accent', enabled);\n    const root = document.documentElement;\n    if (enabled) {\n        const col = String(s.calAccentColor).trim();\n        root.style.setProperty('--custom-cal-accent', col);\n        root.style.setProperty('--custom-cal-accent-border', hexToRgbaStr(col, 0.36));\n    }\n    const badge = document.getElementById('cal-accent-badge');\n    if (badge) {\n        if (!enabled) {\n            badge.innerText = '默认红';\n        } else {\n            const matched = CAL_ACCENT_PRESETS.find(p => !p.isDefault && p.color.toLowerCase() === String(s.calAccentColor).toLowerCase());\n            badge.innerText = matched ? matched.name : String(s.calAccentColor).toUpperCase();\n        }\n    }\n}\n\nfunction renderCalAccentUI() {\n    const s = appState.settings || {};\n    const enabled = !!s.calAccentEnabled;\n    const curColor = (s.calAccentColor || '#ff3b30').toLowerCase();\n    const grid = document.getElementById('cal-swatch-grid');\n    if (grid) {\n        grid.innerHTML = CAL_ACCENT_PRESETS.map(p => {\n            const isAct = p.isDefault ? !enabled : (enabled && curColor === p.color.toLowerCase());\n            return `\n                <button type=\"button\" class=\"cal-swatch-btn ${isAct ? 'active' : ''}\" onclick=\"selectCalAccentPreset('${p.id}')\">\n                    <span class=\"cal-swatch-dot\" style=\"background:${p.color};\"></span>\n                    <span>${escapeHtml(p.name)}</span>\n                </button>\n            `;\n        }).join('');\n    }\n    const picker = document.getElementById('cfg-cal-accent-color');\n    if (picker) picker.value = /^#[0-9a-f]{6}$/i.test(curColor) ? curColor : '#ff3b30';\n    applyCalAccentToDOM();\n}\n\nfunction selectCalAccentPreset(presetId) {\n    const p = CAL_ACCENT_PRESETS.find(x => x.id === presetId);\n    if (!p) return;\n    if (p.isDefault) {\n        resetCalAccentColor();\n        return;\n    }\n    appState.settings.calAccentEnabled = true;\n    appState.settings.calAccentColor = p.color;\n    renderCalAccentUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction onCalAccentInput(shouldSave) {\n    const col = document.getElementById('cfg-cal-accent-color')?.value || '#ff3b30';\n    appState.settings.calAccentEnabled = true;\n    appState.settings.calAccentColor = col;\n    renderCalAccentUI();\n    if (shouldSave) {\n        postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    }\n}\n\nfunction resetCalAccentColor() {\n    appState.settings.calAccentEnabled = false;\n    appState.settings.calAccentColor = '#ff3b30';\n    renderCalAccentUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\n// --- 自定义美化方案（保存/切换/更新/删除，连同本地壁纸一起存 IndexedDB） ---\nfunction buildCurrentThemeSnapshot(id, name) {\n    const s = appState.settings || {};\n    return {\n        id,\n        name,\n        darkMode: !!s.darkMode,\n        shellCustomEnabled: !!s.shellCustomEnabled,\n        shellPresetId: s.shellPresetId || 'default',\n        shellFillType: s.shellFillType || 'gradient',\n        shellStatusColor1: s.shellStatusColor1 || '#ffb7c5',\n        shellStatusColor2: s.shellStatusColor2 || '#a2c2ff',\n        shellStatusOpacity: typeof s.shellStatusOpacity === 'number' ? s.shellStatusOpacity : 92,\n        shellDividerMode: s.shellDividerMode || 'default',\n        shellDividerColor: s.shellDividerColor || '#ffffff',\n        shellBorderColor: s.shellBorderColor || '#f2e1e4',\n        shellFgMode: s.shellFgMode || 'auto',\n        calAccentEnabled: !!s.calAccentEnabled,\n        calAccentColor: s.calAccentColor || '#ff3b30',\n        wallpaperUrl: s.wallpaperUrl || '',\n        wallpaperDataUrl: appState.assets?.wallpaperDataUrl || '',\n        fontUrl: s.fontUrl || '',\n        fontFamily: s.fontFamily || '',\n        fontWeight: s.fontWeight || 'normal'\n    };\n}\n\nfunction renderThemeProfilesUI() {\n    const profiles = Array.isArray(appState.assets?.themeProfiles) ? appState.assets.themeProfiles : [];\n    const cntEl = document.getElementById('theme-profile-count');\n    if (cntEl) cntEl.innerText = `${profiles.length} 个已存方案`;\n    const sel = document.getElementById('cfg-theme-profile-select');\n    if (!sel) return;\n    const activeId = appState.settings?.activeThemeProfileId || '';\n    sel.innerHTML = `<option value=\"\">-- 当前临时美化 / 选择已存方案 --</option>` +\n        profiles.map(p => `<option value=\"${escapeHtml(p.id)}\" ${p.id === activeId ? 'selected' : ''}>${escapeHtml(p.name)}</option>`).join('');\n}\n\nfunction onSwitchThemeProfile() {\n    const id = document.getElementById('cfg-theme-profile-select')?.value || '';\n    appState.settings.activeThemeProfileId = id;\n    if (!id) {\n        postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n        return;\n    }\n    const found = (appState.assets?.themeProfiles || []).find(p => p.id === id);\n    if (!found) return;\n\n    Object.assign(appState.settings, {\n        darkMode: !!found.darkMode,\n        shellCustomEnabled: !!found.shellCustomEnabled,\n        shellPresetId: found.shellPresetId || 'default',\n        shellFillType: found.shellFillType || 'gradient',\n        shellStatusColor1: found.shellStatusColor1 || '#ffb7c5',\n        shellStatusColor2: found.shellStatusColor2 || '#a2c2ff',\n        shellStatusOpacity: typeof found.shellStatusOpacity === 'number' ? found.shellStatusOpacity : 92,\n        shellDividerMode: found.shellDividerMode || 'default',\n        shellDividerColor: found.shellDividerColor || '#ffffff',\n        shellBorderColor: found.shellBorderColor || '#f2e1e4',\n        shellFgMode: found.shellFgMode || 'auto',\n        calAccentEnabled: !!found.calAccentEnabled,\n        calAccentColor: found.calAccentColor || '#ff3b30',\n        wallpaperUrl: found.wallpaperUrl || '',\n        fontUrl: found.fontUrl || '',\n        fontFamily: found.fontFamily || '',\n        fontWeight: found.fontWeight || 'normal'\n    });\n    appState.assets.wallpaperDataUrl = found.wallpaperDataUrl || '';\n\n    applyDarkModeToDOM();\n    renderSettingsUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction createThemeProfile() {\n    const defaultName = appState.settings?.darkMode ? '我的夜间美化' : '我的日间美化';\n    const name = prompt('请输入美化方案名称（例如：纯白透明雪景 / 暗夜黑金）：', defaultName);\n    if (!name || !name.trim()) return;\n    const id = 'theme_' + Date.now().toString(36);\n    if (!Array.isArray(appState.assets.themeProfiles)) appState.assets.themeProfiles = [];\n    appState.assets.themeProfiles.push(buildCurrentThemeSnapshot(id, name.trim().slice(0, 24)));\n    appState.settings.activeThemeProfileId = id;\n    renderThemeProfilesUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction updateCurrentThemeProfile() {\n    const id = appState.settings?.activeThemeProfileId || '';\n    if (!id) {\n        createThemeProfile();\n        return;\n    }\n    const list = appState.assets?.themeProfiles || [];\n    const idx = list.findIndex(p => p.id === id);\n    if (idx < 0) {\n        createThemeProfile();\n        return;\n    }\n    list[idx] = buildCurrentThemeSnapshot(id, list[idx].name);\n    renderThemeProfilesUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    alert(`已更新美化方案「${list[idx].name}」！`);\n}\n\nfunction renameCurrentThemeProfile() {\n    const id = appState.settings?.activeThemeProfileId || '';\n    if (!id) { alert('请先在下拉框中选择一个已保存的美化方案。'); return; }\n    const target = (appState.assets?.themeProfiles || []).find(p => p.id === id); if (!target) return;\n    const nextName = prompt('请输入新的美化方案名称：', target.name || ''); if (nextName === null) return;\n    const clean = nextName.trim().slice(0, 24); if (!clean || clean === target.name) return;\n    target.name = clean; renderThemeProfilesUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nfunction deleteCurrentThemeProfile() {\n    const id = appState.settings?.activeThemeProfileId || '';\n    if (!id) {\n        alert('请先在下拉框中选择一个已保存的美化方案。');\n        return;\n    }\n    const found = (appState.assets?.themeProfiles || []).find(p => p.id === id);\n    if (!confirm(`确定删除美化方案「${found?.name || ''}」吗？`)) return;\n    appState.assets.themeProfiles = (appState.assets.themeProfiles || []).filter(p => p.id !== id);\n    appState.settings.activeThemeProfileId = '';\n    renderThemeProfilesUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\n// 壁纸控制\nfunction applyWallpaperToDOM() {\n    const localData = appState.assets?.wallpaperDataUrl || '';\n    const urlVal = appState.settings?.wallpaperUrl || '';\n    const activeSrc = localData || urlVal;\n    const root = document.documentElement;\n    if (activeSrc) {\n        const safeUrl = activeSrc.replace(/'/g, \"\\\\'\");\n        root.style.setProperty('--desktop-bg', `url('${safeUrl}')`);\n    } else {\n        root.style.setProperty('--desktop-bg', 'var(--default-desktop-bg)');\n    }\n    const badge = document.getElementById('wp-active-badge');\n    if (badge) {\n        badge.innerText = localData ? '✅ 相册本地壁纸' : (urlVal ? '✅ 图床链接壁纸' : '默认樱花壁纸');\n    }\n}\n\nfunction compressImageToDataUrl(file, maxDim, mimeType, quality) {\n    return new Promise((resolve, reject) => {\n        const reader = new FileReader();\n        reader.onload = () => {\n            const img = new Image();\n            img.onload = () => {\n                let w = img.width;\n                let h = img.height;\n                if (w > maxDim || h > maxDim) {\n                    if (w >= h) {\n                        h = Math.round(h * maxDim / w);\n                        w = maxDim;\n                    } else {\n                        w = Math.round(w * maxDim / h);\n                        h = maxDim;\n                    }\n                }\n                const canvas = document.createElement('canvas');\n                canvas.width = w;\n                canvas.height = h;\n                const ctx = canvas.getContext('2d');\n                ctx.drawImage(img, 0, 0, w, h);\n                resolve(canvas.toDataURL(mimeType, quality));\n            };\n            img.onerror = () => reject(new Error('图片解码失败'));\n            img.src = reader.result;\n        };\n        reader.onerror = () => reject(new Error('文件读取失败'));\n        reader.readAsDataURL(file);\n    });\n}\n\nasync function handleWallpaperFileUpload(inputEl) {\n    const file = inputEl.files?.[0];\n    if (!file) return;\n    const statusEl = document.getElementById('wp-status-msg');\n    statusEl.innerText = '正在处理相册壁纸...';\n    try {\n        const dataUrl = await compressImageToDataUrl(file, 1080, 'image/jpeg', 0.86);\n        appState.assets.wallpaperDataUrl = dataUrl;\n        appState.settings.wallpaperUrl = '';\n        document.getElementById('cfg-wp-url').value = '';\n        applyWallpaperToDOM();\n        postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n        postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n        statusEl.innerText = '✅ 已应用相册壁纸并保存到本地！';\n    } catch (e) {\n        statusEl.innerText = '❌ 壁纸上传失败：' + (e?.message || e);\n    } finally {\n        inputEl.value = '';\n    }\n}\n\nfunction applyWallpaperUrl() {\n    const url = document.getElementById('cfg-wp-url').value.trim();\n    const statusEl = document.getElementById('wp-status-msg');\n    if (!url) {\n        statusEl.innerText = '⚠️ 请先输入图床图片链接';\n        return;\n    }\n    appState.settings.wallpaperUrl = url;\n    appState.assets.wallpaperDataUrl = '';\n    applyWallpaperToDOM();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    statusEl.innerText = '✅ 已应用图床壁纸并保存！';\n}\n\nfunction resetWallpaper() {\n    appState.settings.wallpaperUrl = '';\n    appState.assets.wallpaperDataUrl = '';\n    document.getElementById('cfg-wp-url').value = '';\n    applyWallpaperToDOM();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('wp-status-msg').innerText = '✅ 已恢复为默认樱花壁纸。';\n}\n\n// 字体控制\nfunction parseFontInput(rawUrlOrCss, rawFamily) {\n    let url = String(rawUrlOrCss || '').trim();\n    let family = String(rawFamily || '').trim().replace(/^[\"']|[\"']$/g, '');\n    const urlMatch = url.match(/url\\(\\s*[\"']?([^\"')]+)[\"']?\\s*\\)/i);\n    if (urlMatch) {\n        url = urlMatch[1].trim();\n    } else if (/^https?:\\/\\//i.test(url)) {\n        url = url.split(/\\s+/)[0].replace(/[;)'\"]+$/, '');\n    }\n    if (!family) {\n        const famMatch = String(rawUrlOrCss || '').match(/font-family\\s*:\\s*[\"']?([^\"';}]+)/i);\n        if (famMatch) {\n            family = famMatch[1].split(',')[0].trim().replace(/^[\"']|[\"']$/g, '');\n        }\n    }\n    return { url, family };\n}\n\nasync function detectFontFamilyFromCssUrl(cssUrl) {\n    if (!cssUrl) return '';\n    try {\n        const res = await fetch(cssUrl);\n        if (!res.ok) return '';\n        const cssText = await res.text();\n        const m = cssText.match(/font-family\\s*:\\s*[\"']?([^\"';}]+)/i);\n        if (m && m[1]) {\n            return m[1].split(',')[0].trim().replace(/^[\"']|[\"']$/g, '');\n        }\n    } catch {}\n    return '';\n}\n\nfunction applyPhoneFontToDOM(fontUrl, fontFamily, fontWeight) {\n    const existingLink = document.getElementById('s26-custom-font-link');\n    if (fontUrl) {\n        if (existingLink) {\n            if (existingLink.getAttribute('href') !== fontUrl) existingLink.setAttribute('href', fontUrl);\n        } else {\n            const link = document.createElement('link');\n            link.id = 's26-custom-font-link';\n            link.rel = 'stylesheet';\n            link.href = fontUrl;\n            document.head.appendChild(link);\n        }\n    } else if (existingLink) {\n        existingLink.remove();\n    }\n\n    const root = document.documentElement;\n    const fallbackStack = \"'Nunito', 'Noto Sans KR', 'M PLUS Rounded 1c', -apple-system, BlinkMacSystemFont, sans-serif\";\n    if (fontFamily) {\n        const safeFam = fontFamily.replace(/[\"\\\\]/g, '');\n        root.style.setProperty('--phone-font-family', `\"${safeFam}\", ${fallbackStack}`);\n    } else {\n        root.style.setProperty('--phone-font-family', fallbackStack);\n    }\n    root.style.setProperty('--phone-font-weight', fontWeight || 'normal');\n\n    const badge = document.getElementById('font-active-badge');\n    if (badge) {\n        badge.innerText = fontFamily ? `✅ ${fontFamily}` : (fontUrl ? '✅ 已加载网页字体' : '默认字体');\n    }\n}\n\nasync function applyAndSaveFont() {\n    const rawUrl = document.getElementById('cfg-font-url').value;\n    const rawFam = document.getElementById('cfg-font-family').value;\n    const weight = document.getElementById('cfg-font-weight').value || 'normal';\n    const statusEl = document.getElementById('font-status-msg');\n\n    let { url, family } = parseFontInput(rawUrl, rawFam);\n    if (!url && !family) {\n        statusEl.innerText = '⚠️ 请先输入字体 CSS 网址';\n        return;\n    }\n\n    statusEl.innerText = '正在加载字体样式...';\n    if (url && !family) {\n        const detected = await detectFontFamilyFromCssUrl(url);\n        if (detected) {\n            family = detected;\n            document.getElementById('cfg-font-family').value = family;\n        }\n    }\n    if (url) document.getElementById('cfg-font-url').value = url;\n\n    appState.settings.fontUrl = url;\n    appState.settings.fontFamily = family;\n    appState.settings.fontWeight = weight;\n    applyPhoneFontToDOM(url, family, weight);\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    statusEl.innerText = family\n        ? `✅ 已应用字体「${family}」并保存！`\n        : '✅ 已加载字体网址！如果画面未变化，请在上方补充填写字体名称（font-family）。';\n}\n\nfunction resetPhoneFont() {\n    appState.settings.fontUrl = '';\n    appState.settings.fontFamily = '';\n    appState.settings.fontWeight = 'normal';\n    document.getElementById('cfg-font-url').value = '';\n    document.getElementById('cfg-font-family').value = '';\n    document.getElementById('cfg-font-weight').value = 'normal';\n    applyPhoneFontToDOM('', '', 'normal');\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('font-status-msg').innerText = '✅ 已恢复为小手机默认字体。';\n}\n\n// 表情包分组与库管理（默认收起 + 点击分组展开 + 批量选中移动分组 + 独立内置40个）\nlet expandedStickerGroupId = ''; // 空字符串表示默认收起状态\nlet stickerBatchMode = false;\nlet selectedStickerIndices = new Set();\nlet isBuiltinGridExpanded = false;\n\nfunction ensureStickerGroupsInitialized() {\n    if (!Array.isArray(appState.assets.stickerGroups) || appState.assets.stickerGroups.length === 0) {\n        appState.assets.stickerGroups = [{ id: 'default', name: '默认分组', enabled: true }];\n    }\n    if (!appState.assets.stickerGroups.some(g => g.id === 'default')) {\n        appState.assets.stickerGroups.unshift({ id: 'default', name: '默认分组', enabled: true });\n    }\n    const validIds = new Set(appState.assets.stickerGroups.map(g => g.id));\n    (appState.assets.customStickers || []).forEach(s => {\n        if (!s.group || !validIds.has(s.group)) s.group = 'default';\n        if (typeof s.enabled !== 'boolean') s.enabled = true;\n    });\n}\n\nfunction getEffectiveActiveStickerStats() {\n    ensureStickerGroupsInitialized();\n    const disabledBuiltins = new Set(appState.settings.disabledBuiltinIds || []);\n    const builtinEnabled = appState.settings.enableBuiltinStickers !== false;\n    const activeBuiltinCount = builtinEnabled\n        ? (appState.builtinStickers || []).filter(s => !disabledBuiltins.has(s.id)).length\n        : 0;\n\n    const groupEnabledMap = new Map((appState.assets.stickerGroups || []).map(g => [g.id, g.enabled !== false]));\n    const activeCustomCount = (appState.assets.customStickers || []).filter(s => {\n        const gOk = groupEnabledMap.get(s.group || 'default') !== false;\n        return gOk && s.enabled !== false;\n    }).length;\n\n    return {\n        activeBuiltinCount,\n        activeCustomCount,\n        totalActive: activeBuiltinCount + activeCustomCount\n    };\n}\n\nfunction updateStickerSummaryBadges() {\n    const stats = getEffectiveActiveStickerStats();\n    const totalBadge = document.getElementById('sticker-active-total-badge');\n    if (totalBadge) totalBadge.innerText = `本轮生效 ${stats.totalActive} 个`;\n    const customBadge = document.getElementById('sticker-count-badge');\n    if (customBadge) customBadge.innerText = `已自添 ${(appState.assets.customStickers || []).length} 个`;\n    const builtinBadge = document.getElementById('builtin-active-badge');\n    if (builtinBadge) builtinBadge.innerText = `已选 ${stats.activeBuiltinCount}/${(appState.builtinStickers || []).length}`;\n}\n\nfunction selectStickerGroupFilter(groupId) {\n    // 再次点击当前已展开的分组时自动收起；点击新分组时切换展开\n    if (expandedStickerGroupId === groupId) {\n        expandedStickerGroupId = '';\n    } else {\n        expandedStickerGroupId = groupId || '';\n    }\n    stickerBatchMode = false;\n    selectedStickerIndices.clear();\n\n    const targetSel = document.getElementById('cfg-stk-target-group');\n    if (targetSel && expandedStickerGroupId && expandedStickerGroupId !== '__all__') {\n        targetSel.value = expandedStickerGroupId;\n    }\n    renderCustomStickersUI();\n}\n\nfunction collapseStickerGroup() {\n    expandedStickerGroupId = '';\n    stickerBatchMode = false;\n    selectedStickerIndices.clear();\n    renderCustomStickersUI();\n}\n\nfunction toggleBuiltinGridCollapse() {\n    isBuiltinGridExpanded = !isBuiltinGridExpanded;\n    const grid = document.getElementById('builtin-sticker-grid');\n    const btn = document.getElementById('btn-toggle-builtin-collapse');\n    if (grid) grid.style.display = isBuiltinGridExpanded ? 'grid' : 'none';\n    if (btn) btn.innerText = isBuiltinGridExpanded ? '收起 ▲' : '展开预览 ▾';\n}\n\nfunction toggleStickerBatchMode(forceVal) {\n    stickerBatchMode = typeof forceVal === 'boolean' ? forceVal : !stickerBatchMode;\n    selectedStickerIndices.clear();\n    renderCustomStickersUI();\n}\n\nfunction toggleStickerBatchSelect(realIdx) {\n    if (selectedStickerIndices.has(realIdx)) {\n        selectedStickerIndices.delete(realIdx);\n    } else {\n        selectedStickerIndices.add(realIdx);\n    }\n    renderCustomStickersUI();\n}\n\nfunction selectAllInCurrentGroup() {\n    const list = appState.assets?.customStickers || [];\n    list.forEach((stk, realIdx) => {\n        if (expandedStickerGroupId === '__all__' || (stk.group || 'default') === expandedStickerGroupId) {\n            selectedStickerIndices.add(realIdx);\n        }\n    });\n    renderCustomStickersUI();\n}\n\nfunction executeBatchMoveStickers() {\n    if (selectedStickerIndices.size === 0) {\n        alert('请先点击勾选要移动的表情包卡片。');\n        return;\n    }\n    const targetSel = document.getElementById('cfg-batch-move-target');\n    const targetGroupId = targetSel ? targetSel.value : 'default';\n    const targetGrp = (appState.assets.stickerGroups || []).find(g => g.id === targetGroupId);\n    if (!targetGrp) return;\n\n    const movedCount = selectedStickerIndices.size;\n    selectedStickerIndices.forEach(idx => {\n        if (appState.assets.customStickers[idx]) {\n            appState.assets.customStickers[idx].group = targetGroupId;\n        }\n    });\n    selectedStickerIndices.clear();\n    stickerBatchMode = false;\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    alert(`已将 ${movedCount} 个表情包移动到「${targetGrp.name}」！`);\n}\n\nfunction promptSingleStickerMove(realIdx) {\n    ensureStickerGroupsInitialized();\n    const stk = appState.assets.customStickers?.[realIdx];\n    if (!stk) return;\n    const groups = appState.assets.stickerGroups;\n    if (groups.length <= 1) {\n        alert('当前只有「默认分组」，请先点击「+ 新建分组」创建一个新分组。');\n        return;\n    }\n    const menuText = groups.map((g, i) => `${i + 1}. ${g.name}${g.id === (stk.group || 'default') ? '（当前）' : ''}`).join('\\n');\n    const ans = prompt(`将「${stk.name}」移动到哪个分组？请输入序号：\\n${menuText}`);\n    if (!ans) return;\n    const pick = parseInt(ans.trim(), 10) - 1;\n    if (isNaN(pick) || pick < 0 || pick >= groups.length) {\n        alert('输入的序号无效。');\n        return;\n    }\n    stk.group = groups[pick].id;\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nfunction createStickerGroup() {\n    ensureStickerGroupsInitialized();\n    const name = prompt('请输入新表情包分组名称（例如：撒娇猫猫 / 高冷男团 / 抽象发疯）：');\n    if (!name || !name.trim()) return;\n    const cleanName = name.trim().slice(0, 18);\n    const id = 'grp_' + Date.now().toString(36);\n    appState.assets.stickerGroups.push({ id, name: cleanName, enabled: true });\n    expandedStickerGroupId = id;\n    stickerBatchMode = false;\n    selectedStickerIndices.clear();\n    renderCustomStickersUI();\n    const targetSel = document.getElementById('cfg-stk-target-group');\n    if (targetSel) targetSel.value = id;\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nfunction renameCurrentStickerGroup() {\n    ensureStickerGroupsInitialized();\n    if (!expandedStickerGroupId || expandedStickerGroupId === '__all__') return;\n    const grp = appState.assets.stickerGroups.find(g => g.id === expandedStickerGroupId);\n    if (!grp) return;\n    const nextName = prompt('请输入新的分组名称：', grp.name);\n    if (!nextName || !nextName.trim()) return;\n    grp.name = nextName.trim().slice(0, 18);\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nfunction deleteCurrentStickerGroup() {\n    ensureStickerGroupsInitialized();\n    if (!expandedStickerGroupId || expandedStickerGroupId === '__all__' || expandedStickerGroupId === 'default') {\n        alert('「默认分组」不可删除。');\n        return;\n    }\n    const grp = appState.assets.stickerGroups.find(g => g.id === expandedStickerGroupId);\n    if (!grp) return;\n    if (!confirm(`确定删除分组「${grp.name}」吗？（该分组内的表情包会自动保留并移入「默认分组」，不会丢失）`)) return;\n    (appState.assets.customStickers || []).forEach(s => {\n        if (s.group === grp.id) s.group = 'default';\n    });\n    appState.assets.stickerGroups = appState.assets.stickerGroups.filter(g => g.id !== grp.id);\n    expandedStickerGroupId = 'default';\n    stickerBatchMode = false;\n    selectedStickerIndices.clear();\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nfunction toggleCurrentGroupEnabled(enabled) {\n    ensureStickerGroupsInitialized();\n    if (!expandedStickerGroupId || expandedStickerGroupId === '__all__') return;\n    const grp = appState.assets.stickerGroups.find(g => g.id === expandedStickerGroupId);\n    if (!grp) return;\n    grp.enabled = !!enabled;\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nfunction toggleSingleCustomSticker(realIdx) {\n    const stk = appState.assets.customStickers?.[realIdx];\n    if (!stk) return;\n    stk.enabled = stk.enabled === false ? true : false;\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nfunction quickSelectStickerScope(scope) {\n    ensureStickerGroupsInitialized();\n    if (scope === 'all') {\n        appState.settings.enableBuiltinStickers = true;\n        appState.settings.disabledBuiltinIds = [];\n        appState.assets.stickerGroups.forEach(g => g.enabled = true);\n        (appState.assets.customStickers || []).forEach(s => s.enabled = true);\n    } else if (scope === 'custom_only') {\n        appState.settings.enableBuiltinStickers = false;\n        appState.assets.stickerGroups.forEach(g => g.enabled = true);\n        (appState.assets.customStickers || []).forEach(s => s.enabled = true);\n    } else if (scope === 'builtin_only') {\n        appState.settings.enableBuiltinStickers = true;\n        appState.settings.disabledBuiltinIds = [];\n        appState.assets.stickerGroups.forEach(g => g.enabled = false);\n    }\n    renderCustomStickersUI();\n    renderBuiltinStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction renderCustomStickersUI() {\n    ensureStickerGroupsInitialized();\n    const list = appState.assets?.customStickers || [];\n    const groups = appState.assets.stickerGroups;\n    if (expandedStickerGroupId && expandedStickerGroupId !== '__all__' && !groups.some(g => g.id === expandedStickerGroupId)) {\n        expandedStickerGroupId = '';\n    }\n\n    // 1. 渲染分组胶囊栏（点击展开，再点收起）\n    const bar = document.getElementById('stk-group-bar');\n    if (bar) {\n        const grpPills = groups.map(g => {\n            const cnt = list.filter(s => (s.group || 'default') === g.id).length;\n            const icon = g.enabled !== false ? '✅' : '⏸️';\n            const isOpen = expandedStickerGroupId === g.id;\n            return `<div class=\"stk-group-pill ${isOpen ? 'active' : ''} ${g.enabled === false ? 'disabled-grp' : ''}\" onclick=\"selectStickerGroupFilter('${escapeHtml(g.id)}')\">${icon} ${escapeHtml(g.name)} (${cnt}) ${isOpen ? '▾' : '▸'}</div>`;\n        }).join('');\n        const allOpen = expandedStickerGroupId === '__all__';\n        const allPill = `<div class=\"stk-group-pill ${allOpen ? 'active' : ''}\" onclick=\"selectStickerGroupFilter('__all__')\">全部 (${list.length}) ${allOpen ? '▾' : '▸'}</div>`;\n        const addPill = `<div class=\"stk-group-pill add-btn\" onclick=\"createStickerGroup()\">+ 新建分组</div>`;\n        bar.innerHTML = grpPills + allPill + addPill;\n    }\n\n    // 2. 更新添加表情时的目标分组下拉框\n    const targetSel = document.getElementById('cfg-stk-target-group');\n    if (targetSel) {\n        const prevVal = targetSel.value;\n        targetSel.innerHTML = groups.map(g => `<option value=\"${escapeHtml(g.id)}\">${escapeHtml(g.name)}</option>`).join('');\n        if (expandedStickerGroupId && expandedStickerGroupId !== '__all__') {\n            targetSel.value = expandedStickerGroupId;\n        } else if (prevVal && groups.some(g => g.id === prevVal)) {\n            targetSel.value = prevVal;\n        }\n    }\n\n    // 3. 控制展开区与收起提示的显隐\n    const expArea = document.getElementById('stk-expanded-area');\n    const colHint = document.getElementById('stk-collapsed-hint');\n    if (!expandedStickerGroupId) {\n        if (expArea) expArea.style.display = 'none';\n        if (colHint) colHint.style.display = 'block';\n        updateStickerSummaryBadges();\n        return;\n    }\n    if (expArea) expArea.style.display = 'flex';\n    if (colHint) colHint.style.display = 'none';\n\n    const ctrlBox = document.getElementById('stk-group-ctrl-box');\n    const gridTitle = document.getElementById('custom-stk-grid-title');\n    if (ctrlBox) {\n        if (expandedStickerGroupId === '__all__') {\n            ctrlBox.style.display = 'flex';\n            const lbl = document.getElementById('stk-cur-group-label');\n            if (lbl) lbl.parentElement.style.display = 'none';\n            const renBtn = ctrlBox.querySelector('button[onclick=\"renameCurrentStickerGroup()\"]');\n            if (renBtn) renBtn.style.display = 'none';\n            const delBtn = document.getElementById('btn-del-stk-group');\n            if (delBtn) delBtn.style.display = 'none';\n            if (gridTitle) gridTitle.innerText = '全部自定义表情包';\n        } else {\n            const curGrp = groups.find(g => g.id === expandedStickerGroupId);\n            ctrlBox.style.display = 'flex';\n            const lbl = document.getElementById('stk-cur-group-label');\n            if (lbl) {\n                lbl.parentElement.style.display = 'flex';\n                lbl.innerText = `本轮生成启用「${curGrp?.name || ''}」分组`;\n            }\n            const renBtn = ctrlBox.querySelector('button[onclick=\"renameCurrentStickerGroup()\"]');\n            if (renBtn) renBtn.style.display = 'inline-block';\n            const chk = document.getElementById('cfg-cur-group-enabled');\n            if (chk && curGrp) chk.checked = curGrp.enabled !== false;\n            const delBtn = document.getElementById('btn-del-stk-group');\n            if (delBtn) delBtn.style.display = curGrp?.id === 'default' ? 'none' : 'inline-block';\n            if (gridTitle) gridTitle.innerText = `「${curGrp?.name || ''}」内的表情包`;\n        }\n    }\n\n    // 4. 多选移动分组操作栏\n    const batchBar = document.getElementById('stk-batch-bar');\n    const batchBtn = document.getElementById('btn-toggle-batch-move');\n    if (batchBtn) {\n        batchBtn.innerText = stickerBatchMode ? '✕ 退出多选' : '☑️ 多选移动分组';\n    }\n    if (batchBar) {\n        batchBar.style.display = stickerBatchMode ? 'flex' : 'none';\n        if (stickerBatchMode) {\n            const cntLbl = document.getElementById('stk-batch-count-label');\n            if (cntLbl) cntLbl.innerText = `已选中 ${selectedStickerIndices.size} 个（点卡片勾选）`;\n            const moveSel = document.getElementById('cfg-batch-move-target');\n            if (moveSel) {\n                const prevMove = moveSel.value;\n                moveSel.innerHTML = groups.map(g => `<option value=\"${escapeHtml(g.id)}\">移动到：${escapeHtml(g.name)}</option>`).join('');\n                if (prevMove && groups.some(g => g.id === prevMove)) moveSel.value = prevMove;\n            }\n        }\n    }\n\n    // 5. 渲染当前展开分组内的表情包网格\n    const grid = document.getElementById('custom-sticker-grid');\n    if (grid) {\n        const groupMap = new Map(groups.map(g => [g.id, g]));\n        const itemsWithIdx = list.map((stk, realIdx) => ({ stk, realIdx })).filter(({ stk }) => {\n            if (expandedStickerGroupId === '__all__') return true;\n            return (stk.group || 'default') === expandedStickerGroupId;\n        });\n\n        if (!itemsWithIdx.length) {\n            grid.innerHTML = '<div style=\"grid-column:1/-1;text-align:center;color:#999;font-size:11.5px;padding:14px 0;\">当前分组暂无表情包，可在下方添加或上传</div>';\n        } else {\n            grid.innerHTML = itemsWithIdx.map(({ stk, realIdx }) => {\n                const grpObj = groupMap.get(stk.group || 'default') || groups[0];\n                const isEffectiveEnabled = (grpObj?.enabled !== false) && (stk.enabled !== false);\n                const isChecked = stk.enabled !== false;\n                const isBatchPicked = selectedStickerIndices.has(realIdx);\n\n                if (stickerBatchMode) {\n                    return `\n                        <div class=\"sticker-card ${isBatchPicked ? 'batch-selected' : ''}\" onclick=\"toggleStickerBatchSelect(${realIdx})\" style=\"cursor:pointer;\">\n                            <button class=\"sticker-check-btn ${isBatchPicked ? 'checked' : ''}\" type=\"button\">${isBatchPicked ? '✓' : ''}</button>\n                            <img src=\"${escapeHtml(stk.src)}\" alt=\"${escapeHtml(stk.name)}\">\n                            <div class=\"sticker-card-name\" title=\"${escapeHtml(stk.name)}\">${escapeHtml(stk.name)}</div>\n                            <div class=\"sticker-group-tag\">${escapeHtml(grpObj?.name || '默认分组')}</div>\n                        </div>\n                    `;\n                }\n\n                return `\n                    <div class=\"sticker-card ${isEffectiveEnabled ? '' : 'stk-disabled'}\">\n                        <button class=\"sticker-check-btn ${isChecked ? 'checked' : ''}\" onclick=\"toggleSingleCustomSticker(${realIdx})\" title=\"${isChecked ? '点击停用此表情' : '点击启用此表情'}\">${isChecked ? '✓' : ''}</button>\n                        <button class=\"sticker-edit-btn\" onclick=\"editCustomStickerName(${realIdx})\" title=\"修改表情包名称\">✎</button>\n                        <button class=\"sticker-del-btn\" onclick=\"deleteCustomSticker(${realIdx})\" title=\"删除\">✕</button>\n                        <img src=\"${escapeHtml(stk.src)}\" alt=\"${escapeHtml(stk.name)}\">\n                        <div class=\"sticker-card-name editable\" onclick=\"editCustomStickerName(${realIdx})\" title=\"${escapeHtml(stk.name)}（点击可修改名字）\">${escapeHtml(stk.name)}</div>\n                        <div class=\"sticker-group-tag\" onclick=\"promptSingleStickerMove(${realIdx})\" title=\"点击选择要移动到的分组\">📁 ${escapeHtml(grpObj?.name || '默认分组')}</div>\n                    </div>\n                `;\n            }).join('');\n        }\n    }\n\n    updateStickerSummaryBadges();\n}\n\nfunction renderBuiltinStickersUI() {\n    const groupEnabled = appState.settings.enableBuiltinStickers !== false;\n    const chk = document.getElementById('cfg-enable-builtin-stickers');\n    if (chk) chk.checked = groupEnabled;\n    const disabledSet = new Set(appState.settings.disabledBuiltinIds || []);\n    const grid = document.getElementById('builtin-sticker-grid');\n    if (grid) {\n        grid.style.display = isBuiltinGridExpanded ? 'grid' : 'none';\n        const list = appState.builtinStickers || [];\n        grid.innerHTML = list.map((stk, idx) => {\n            const src = 'https://i.postimg.cc/' + stk.id;\n            const isChecked = !disabledSet.has(stk.id);\n            const isEffective = groupEnabled && isChecked;\n            return `\n                <div class=\"sticker-card ${isEffective ? '' : 'stk-disabled'}\">\n                    <button class=\"sticker-check-btn ${isChecked ? 'checked' : ''}\" onclick=\"toggleSingleBuiltinSticker(${idx})\" title=\"${isChecked ? '点击停用此内置表情' : '点击启用此内置表情'}\">${isChecked ? '✓' : ''}</button>\n                    <img src=\"${escapeHtml(src)}\" loading=\"lazy\" alt=\"${escapeHtml(stk.name)}\">\n                    <div class=\"sticker-card-name\" title=\"${escapeHtml(stk.name)}\">${escapeHtml(stk.name)}</div>\n                </div>\n            `;\n        }).join('');\n    }\n    updateStickerSummaryBadges();\n}\n\nfunction toggleBuiltinStickers(enabled) {\n    appState.settings.enableBuiltinStickers = !!enabled;\n    renderBuiltinStickersUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction toggleSingleBuiltinSticker(idx) {\n    const stk = appState.builtinStickers?.[idx];\n    if (!stk) return;\n    if (!Array.isArray(appState.settings.disabledBuiltinIds)) {\n        appState.settings.disabledBuiltinIds = [];\n    }\n    const existIdx = appState.settings.disabledBuiltinIds.indexOf(stk.id);\n    if (existIdx >= 0) {\n        appState.settings.disabledBuiltinIds.splice(existIdx, 1);\n    } else {\n        appState.settings.disabledBuiltinIds.push(stk.id);\n    }\n    renderBuiltinStickersUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction getSelectedTargetGroupId() {\n    ensureStickerGroupsInitialized();\n    const sel = document.getElementById('cfg-stk-target-group');\n    const val = sel ? sel.value : 'default';\n    return appState.assets.stickerGroups.some(g => g.id === val) ? val : 'default';\n}\n\nfunction addCustomStickerByUrl() {\n    const name = document.getElementById('cfg-stk-name').value.trim().replace(/[|:\\[\\]]/g, '');\n    const rawSrc = document.getElementById('cfg-stk-src').value.trim().replace(/\\|/g, '');\n    if (!name || !rawSrc) {\n        alert('请同时填写「表情描述」和「图片ID 或 完整图片网址」');\n        return;\n    }\n    const group = getSelectedTargetGroupId();\n    const id = rawSrc;\n    const src = /^https?:\\/\\//i.test(rawSrc) ? rawSrc : ('https://i.postimg.cc/' + rawSrc);\n    appState.assets.customStickers.push({ id, name, src, isLocal: false, group, enabled: true });\n    expandedStickerGroupId = group;\n    document.getElementById('cfg-stk-name').value = '';\n    document.getElementById('cfg-stk-src').value = '';\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nasync function handleStickerFileUpload(inputEl) {\n    const file = inputEl.files?.[0];\n    if (!file) return;\n    const nameInput = document.getElementById('cfg-stk-name');\n    let name = nameInput.value.trim().replace(/[|:\\[\\]]/g, '');\n    if (!name) {\n        name = file.name.replace(/\\.[^.]+$/, '').replace(/[|:\\[\\]]/g, '').slice(0, 16) || '自制表情';\n    }\n    try {\n        const mime = file.type === 'image/png' ? 'image/png' : 'image/webp';\n        const dataUrl = await compressImageToDataUrl(file, 220, mime, 0.85);\n        const id = 'local_' + Date.now().toString(36);\n        const group = getSelectedTargetGroupId();\n        appState.assets.customStickers.push({ id, name, src: dataUrl, isLocal: true, group, enabled: true });\n        expandedStickerGroupId = group;\n        nameInput.value = '';\n        renderCustomStickersUI();\n        postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n    } catch (e) {\n        alert('表情包上传失败：' + (e?.message || e));\n    } finally {\n        inputEl.value = '';\n    }\n}\n\nfunction batchImportStickers() {\n    const raw = document.getElementById('cfg-stk-batch').value.trim();\n    if (!raw) return;\n    const group = getSelectedTargetGroupId();\n    const lines = raw.split('\\n').map(l => l.trim()).filter(Boolean);\n    let added = 0;\n    for (const line of lines) {\n        const sepIdx = line.indexOf(':');\n        if (sepIdx <= 0) continue;\n        const name = line.slice(0, sepIdx).trim().replace(/[|:\\[\\]]/g, '');\n        const rawSrc = line.slice(sepIdx + 1).trim().replace(/\\|/g, '');\n        if (!name || !rawSrc) continue;\n        const src = /^https?:\\/\\//i.test(rawSrc) ? rawSrc : ('https://i.postimg.cc/' + rawSrc);\n        appState.assets.customStickers.push({ id: rawSrc, name, src, isLocal: false, group, enabled: true });\n        added += 1;\n    }\n    if (added > 0) {\n        expandedStickerGroupId = group;\n        document.getElementById('cfg-stk-batch').value = '';\n        renderCustomStickersUI();\n        postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n        alert(`成功导入 ${added} 个表情包！`);\n    } else {\n        alert('未识别到有效格式，请按「描述:图片ID或网址」每行一条输入。');\n    }\n}\n\nfunction editCustomStickerName(idx) {\n    const stk = appState.assets?.customStickers?.[idx];\n    if (!stk) return;\n    const next = prompt('请输入新的表情包名称/描述（支持中文括号，AI将按此描述选图）：', stk.name || '');\n    if (next === null) return;\n    const clean = next.trim().replace(/[|:\\[\\]]/g, '');\n    if (!clean) {\n        alert('表情包名称不能为空（请勿包含 | : [ ] 符号）。');\n        return;\n    }\n    stk.name = clean;\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nfunction deleteCustomSticker(idx) {\n    appState.assets.customStickers.splice(idx, 1);\n    selectedStickerIndices.clear();\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\nfunction clearCustomStickers() {\n    ensureStickerGroupsInitialized();\n    if (!expandedStickerGroupId || expandedStickerGroupId === '__all__') {\n        if (!confirm('确定清空所有自定义添加的表情包吗？（内置 40 个表情包不受影响）')) return;\n        appState.assets.customStickers = [];\n    } else {\n        const grp = appState.assets.stickerGroups.find(g => g.id === expandedStickerGroupId);\n        if (!confirm(`确定清空分组「${grp?.name || ''}」内的所有表情包吗？`)) return;\n        appState.assets.customStickers = (appState.assets.customStickers || []).filter(s => (s.group || 'default') !== expandedStickerGroupId);\n    }\n    selectedStickerIndices.clear();\n    renderCustomStickersUI();\n    postToHost({ type: 'S26_SAVE_ASSETS', assets: appState.assets });\n}\n\n// API 方案预设管理\nfunction renderApiProfilesUI() {\n    const s = appState.settings;\n    const profiles = Array.isArray(s.apiProfiles) ? s.apiProfiles : [];\n    const badge = document.getElementById('api-profile-count');\n    if (badge) badge.innerText = `${profiles.length} 个已存方案`;\n    const sel = document.getElementById('cfg-api-profile-select');\n    if (!sel) return;\n    sel.innerHTML = `<option value=\"\">-- 当前临时配置 / 选择已存方案 --</option>` +\n        profiles.map(p => `<option value=\"${escapeHtml(p.id)}\" ${p.id === s.activeApiProfileId ? 'selected' : ''}>${escapeHtml(p.name)}${p.model ? ' (' + escapeHtml(p.model) + ')' : ''}</option>`).join('');\n}\n\nfunction onSwitchApiProfile() {\n    const id = document.getElementById('cfg-api-profile-select').value;\n    appState.settings.activeApiProfileId = id;\n    if (!id) {\n        postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n        return;\n    }\n    const found = (appState.settings.apiProfiles || []).find(p => p.id === id);\n    if (!found) return;\n    appState.settings.apiMode = found.apiMode || 'custom';\n    appState.settings.useStProxy = found.useStProxy !== false;\n    appState.settings.enableStream = found.enableStream !== false;\n    appState.settings.baseUrl = found.baseUrl || '';\n    appState.settings.apiKey = found.apiKey || '';\n    appState.settings.model = found.model || '';\n    appState.settings.temperature = found.temperature ?? 0.85;\n    appState.settings.maxTokens = Math.min(Math.max(1024, Number(found.maxTokens) || 16384), 65536);\n    appState.settings.recentFloors = found.recentFloors ?? 2;\n    renderSettingsUI();\n    updateGeneratingUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('api-status-msg').innerText = `✅ 已切换到 API 方案「${found.name}」并自动保存！`;\n}\n\nfunction createApiProfile() {\n    collectSettingsFromInputs();\n    const s = appState.settings;\n    const defaultName = `${s.apiMode === 'st_follow' ? '酒馆' : '独立'} · ${s.model || '新方案'}`;\n    const name = prompt('请输入 API 方案名称（方便日后切换）：', defaultName);\n    if (!name || !name.trim()) return;\n    const id = 'apiprof_' + Date.now();\n    if (!Array.isArray(s.apiProfiles)) s.apiProfiles = [];\n    s.apiProfiles.push({\n        id,\n        name: name.trim(),\n        apiMode: s.apiMode,\n        useStProxy: s.useStProxy !== false,\n        enableStream: s.enableStream !== false,\n        baseUrl: s.baseUrl,\n        apiKey: s.apiKey,\n        model: s.model,\n        temperature: s.temperature,\n        maxTokens: s.maxTokens,\n        recentFloors: s.recentFloors\n    });\n    s.activeApiProfileId = id;\n    renderApiProfilesUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('api-status-msg').innerText = `✅ 已保存为新 API 方案「${name.trim()}」！`;\n}\n\nfunction updateCurrentApiProfile() {\n    collectSettingsFromInputs();\n    const s = appState.settings;\n    const id = s.activeApiProfileId;\n    if (!id) {\n        createApiProfile();\n        return;\n    }\n    const target = (s.apiProfiles || []).find(p => p.id === id);\n    if (!target) {\n        createApiProfile();\n        return;\n    }\n    Object.assign(target, {\n        apiMode: s.apiMode,\n        useStProxy: s.useStProxy !== false,\n        enableStream: s.enableStream !== false,\n        baseUrl: s.baseUrl,\n        apiKey: s.apiKey,\n        model: s.model,\n        temperature: s.temperature,\n        maxTokens: s.maxTokens,\n        recentFloors: s.recentFloors\n    });\n    renderApiProfilesUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('api-status-msg').innerText = `✅ 已更新 API 方案「${target.name}」！`;\n}\n\nfunction renameCurrentApiProfile() {\n    const s = appState.settings, id = s.activeApiProfileId;\n    if (!id) { alert('请先在下拉框中选择一个已保存的 API 方案。'); return; }\n    const target = (s.apiProfiles || []).find(p => p.id === id); if (!target) return;\n    const nextName = prompt('请输入新的 API 方案名称：', target.name || ''); if (nextName === null) return;\n    const clean = nextName.trim().slice(0, 32); if (!clean || clean === target.name) return;\n    target.name = clean; renderApiProfilesUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('api-status-msg').innerText = `✅ API 方案已重命名为「${clean}」！`;\n}\n\nfunction deleteCurrentApiProfile() {\n    const s = appState.settings;\n    const id = s.activeApiProfileId;\n    if (!id) {\n        alert('请先在下拉框中选择一个已保存的 API 方案。');\n        return;\n    }\n    if (!confirm('确定删除当前选中的 API 方案吗？')) return;\n    s.apiProfiles = (s.apiProfiles || []).filter(p => p.id !== id);\n    s.activeApiProfileId = '';\n    renderApiProfilesUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('api-status-msg').innerText = '✅ 已删除该 API 方案。';\n}\n\n// API 模式切换与设置渲染\nfunction onChangeApiMode() {\n    const mode = document.getElementById('cfg-api-mode').value;\n    document.getElementById('api-custom-fields').style.display = mode === 'st_follow' ? 'none' : 'flex';\n    document.getElementById('api-st-follow-note').style.display = mode === 'st_follow' ? 'block' : 'none';\n}\n\nfunction applyDarkModeToDOM() {\n    const isDark = !!appState.settings?.darkMode;\n    document.body.classList.toggle('dark-mode', isDark);\n    const themeBtn = document.getElementById('qc-theme-btn');\n    if (themeBtn) {\n        themeBtn.innerText = isDark ? '☀️' : '🌙';\n        themeBtn.title = isDark ? '切换为日间樱花模式' : '切换为夜间护眼模式';\n    }\n    const chk = document.getElementById('cfg-dark-mode');\n    if (chk) chk.checked = isDark;\n    const badge = document.getElementById('theme-mode-badge');\n    if (badge) badge.innerText = isDark ? '🌙 夜间护眼模式' : '🌸 日间樱花模式';\n    if (typeof applyShellThemeToDOM === 'function') applyShellThemeToDOM();\n    if (typeof applyKtThemeToDOM === 'function') applyKtThemeToDOM();\n}\n\nfunction toggleDarkMode(forceVal) {\n    const cur = !!appState.settings.darkMode;\n    appState.settings.darkMode = typeof forceVal === 'boolean' ? forceVal : !cur;\n    applyDarkModeToDOM();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction renderSettingsUI() {\n    const s = appState.settings;\n    applyDarkModeToDOM();\n    renderApiProfilesUI();\n    document.getElementById('cfg-auto-gen').checked = s.autoGenerate === true;\n    const streamChk = document.getElementById('cfg-enable-stream'); if (streamChk) streamChk.checked = s.enableStream !== false;\n    document.getElementById('cfg-api-mode').value = s.apiMode || 'custom';\n    onChangeApiMode();\n    const proxyChk = document.getElementById('cfg-use-st-proxy'); if (proxyChk) proxyChk.checked = s.useStProxy !== false;\n    document.getElementById('cfg-base-url').value = s.baseUrl || '';\n    document.getElementById('cfg-api-key').value = s.apiKey || '';\n    document.getElementById('cfg-model').value = s.model || '';\n    document.getElementById('cfg-temp').value = s.temperature ?? 0.85;\n    document.getElementById('cfg-max-tokens').value = Math.min(Math.max(1024, Number(s.maxTokens) || 16384), 65536);\n    document.getElementById('cfg-recent-floors').value = s.recentFloors ?? 2;\n\n    // 美化（方案预设、机身配色、日历点缀色、壁纸与字体）\n    renderThemeProfilesUI();\n    renderShellThemeUI();\n    renderCalAccentUI();\n    document.getElementById('cfg-wp-url').value = s.wallpaperUrl || '';\n    applyWallpaperToDOM();\n    document.getElementById('cfg-font-url').value = s.fontUrl || '';\n    document.getElementById('cfg-font-family').value = s.fontFamily || '';\n    document.getElementById('cfg-font-weight').value = s.fontWeight || 'normal';\n    applyPhoneFontToDOM(s.fontUrl || '', s.fontFamily || '', s.fontWeight || 'normal');\n\n    // 表情包库（自定义 + 内置）\n    renderCustomStickersUI();\n    renderBuiltinStickersUI();\n\n    // 规范预设\n    const presetSel = document.getElementById('cfg-preset-select');\n    const allPresets = [{ id: 'default', name: '出厂默认 · 全七项App规范', content: appState.defaultRule }, ...(s.presets || [])];\n    presetSel.innerHTML = allPresets.map(p => `<option value=\"${escapeHtml(p.id)}\" ${p.id === s.activePresetId ? 'selected' : ''}>${escapeHtml(p.name)}</option>`).join('');\n    const currentPreset = allPresets.find(p => p.id === s.activePresetId) || allPresets[0];\n    document.getElementById('cfg-rule-text').value = currentPreset ? currentPreset.content : appState.defaultRule;\n\n    renderModuleToggles();\n\n    // 是否延续上轮记录 & 上一轮手机内容继承与防重全局设置\n    const carryOn = s.carryOverPrevRecords !== false;\n    const carryChk = document.getElementById('cfg-carry-over-records');\n    const qcCarryChk = document.getElementById('qc-carry-over-chk');\n    const qcCarryBadge = document.getElementById('qc-carry-badge');\n    const carryNote = document.getElementById('carry-over-desc-note');\n    const contMasterWrap = document.getElementById('cfg-cont-master-wrap');\n    if (carryChk) carryChk.checked = carryOn;\n    if (qcCarryChk) qcCarryChk.checked = carryOn;\n    if (qcCarryBadge) {\n        qcCarryBadge.textContent = carryOn ? '开启·延续上轮' : '关闭·仅看本轮';\n        qcCarryBadge.classList.toggle('off', !carryOn);\n    }\n    if (carryNote) {\n        carryNote.innerHTML = carryOn\n            ? '✅ <b>已开启延续</b>：生成新一轮时保留上一轮记录（微信/Bubble 累积对话、公开平台新内容置顶并保留上轮动态、未勾选模块不清空）；历史轮次仍可随时前后切换。'\n            : '🧹 <b>已关闭延续</b>：生成本轮时<b>不显示上一轮的任何记录</b>（微博/豆瓣/小红书/抖音/B站/微信/Bubble 均仅展示本轮新生成内容；翻回「‹ 上一轮」仍可看旧轮存档）。';\n    }\n    if (contMasterWrap) contMasterWrap.style.display = carryOn ? 'flex' : 'none';\n\n    const contEn = s.continuityEnabled !== false;\n    const contEnChk = document.getElementById('cfg-cont-enabled');\n    const contArChk = document.getElementById('cfg-cont-antirepeat');\n    const contKktSel = document.getElementById('cfg-cont-kkt-mode');\n    const contTrkInp = document.getElementById('cfg-cont-tracked');\n    const contSubBox = document.getElementById('cfg-cont-sub-options');\n    const contBadge = document.getElementById('cont-mode-badge');\n    if (contEnChk) contEnChk.checked = contEn;\n    if (contArChk) contArChk.checked = s.continuitySendAntiRepeat !== false;\n    if (contKktSel) contKktSel.value = s.continuityKktDefaultMode || 'auto';\n    if (contTrkInp && document.activeElement !== contTrkInp) contTrkInp.value = s.continuityTrackedAccounts || '';\n    if (contSubBox) contSubBox.style.display = contEn ? 'flex' : 'none';\n    if (contBadge) {\n        if (!carryOn) {\n            contBadge.innerText = '仅看本轮（不显示上轮）';\n        } else if (!contEn) {\n            contBadge.innerText = '延续记录 · 不发旧参考';\n        } else {\n            const kMap = { auto: '智能延续', selected_only: '仅续勾选群', none: '群聊全换新' };\n            contBadge.innerText = `已开启 · ${kMap[s.continuityKktDefaultMode || 'auto'] || '智能延续'}`;\n        }\n    }\n\n    const syncOn = s.autoSyncStoryToKt !== false, pruneOn = s.autoPruneDeletedStoryBubbles !== false;\n    if (document.getElementById('cfg-auto-sync-story')) document.getElementById('cfg-auto-sync-story').checked = syncOn;\n    if (document.getElementById('cfg-auto-prune-story')) document.getElementById('cfg-auto-prune-story').checked = pruneOn;\n    if (document.getElementById('story-sync-mode-badge')) document.getElementById('story-sync-mode-badge').innerText = `${syncOn ? '自动同步' : '仅手动同步'} · ${pruneOn ? '删楼自动清理' : '保留旧气泡'}`;\n\n    renderCustomPromptSlotsUI();\n\n    const personaOn = s.injectUserPersona !== false, useCustomP = !!s.useCustomPersona;\n    if (document.getElementById('cfg-inject-persona')) document.getElementById('cfg-inject-persona').checked = personaOn;\n    if (document.getElementById('cfg-use-custom-persona')) document.getElementById('cfg-use-custom-persona').checked = useCustomP;\n    if (document.getElementById('cfg-custom-persona-row')) document.getElementById('cfg-custom-persona-row').style.display = personaOn ? 'flex' : 'none';\n    document.getElementById('persona-editor-box')?.classList.toggle('open', personaOn && useCustomP);\n    const custTxt = document.getElementById('cfg-custom-persona-text');\n    if (custTxt && document.activeElement !== custTxt) custTxt.value = s.customPersonaText || '';\n\n    const charPersonaOn = s.injectCharPersona !== false, charExOn = s.injectCharMesExample !== false, useCustomCP = !!s.useCustomCharPersona;\n    if (document.getElementById('cfg-inject-char-persona')) document.getElementById('cfg-inject-char-persona').checked = charPersonaOn;\n    if (document.getElementById('cfg-inject-char-mes-example')) document.getElementById('cfg-inject-char-mes-example').checked = charExOn;\n    if (document.getElementById('cfg-use-custom-char-persona')) document.getElementById('cfg-use-custom-char-persona').checked = useCustomCP;\n    if (document.getElementById('cfg-char-mes-example-row')) document.getElementById('cfg-char-mes-example-row').style.display = (charPersonaOn && !useCustomCP) ? 'flex' : 'none';\n    if (document.getElementById('cfg-custom-char-persona-row')) document.getElementById('cfg-custom-char-persona-row').style.display = charPersonaOn ? 'flex' : 'none';\n    document.getElementById('char-persona-editor-box')?.classList.toggle('open', charPersonaOn && useCustomCP);\n    const custCTxt = document.getElementById('cfg-custom-char-persona-text');\n    if (custCTxt && document.activeElement !== custCTxt) custCTxt.value = s.customCharPersonaText || '';\n\n    const npcPersonaOn = s.injectNpcPersona !== false, useCustomNP = !!s.useCustomNpcPersona;\n    if (document.getElementById('cfg-inject-npc-persona')) document.getElementById('cfg-inject-npc-persona').checked = npcPersonaOn;\n    if (document.getElementById('cfg-use-custom-npc-persona')) document.getElementById('cfg-use-custom-npc-persona').checked = useCustomNP;\n    if (document.getElementById('cfg-custom-npc-persona-row')) document.getElementById('cfg-custom-npc-persona-row').style.display = npcPersonaOn ? 'flex' : 'none';\n    document.getElementById('npc-persona-editor-box')?.classList.toggle('open', npcPersonaOn && useCustomNP);\n    const custNTxt = document.getElementById('cfg-custom-npc-persona-text');\n    if (custNTxt && document.activeElement !== custNTxt) custNTxt.value = s.customNpcPersonaText || '';\n\n    const mem = appState.memoryInfo || {}, memBox = document.getElementById('memory-status-box');\n    if (memBox) {\n        const effectiveLen = useCustomP ? String(s.customPersonaText || '').trim().length : Number(mem.personaLength || 0);\n        const personaLine = effectiveLen > 0\n            ? `✅ ${escapeHtml(mem.personaName || '当前人设')}（${useCustomP ? '本地编辑版' : '酒馆同步'} · ${effectiveLen} 字${personaOn ? ' · 每轮自动注入' : ' · 已关闭注入'}）`\n            : `⚠️ ${escapeHtml(mem.personaName || '未检测到人设描述')}${useCustomP ? '（本地编辑框为空）' : ''}`;\n        const effCharLen = useCustomCP ? String(s.customCharPersonaText || '').trim().length : Number(mem.charPersonaLength || 0);\n        const charSrcTag = useCustomCP ? '本地编辑版' : (mem.charIsGroupCard ? `群聊卡·${mem.charMemberCount || 0}人` : (mem.charPersonaParts || '角色卡'));\n        const charPersonaLine = effCharLen > 0\n            ? `✅ ${escapeHtml(mem.charName || appState.charName || '当前角色')}（${escapeHtml(charSrcTag)} · ${effCharLen} 字${charPersonaOn ? ' · 每轮自动注入防OOC' : ' · 已关闭注入'}）`\n            : `⚠️ ${escapeHtml(mem.charName || appState.charName || '未检测到角色卡设定')}${useCustomCP ? '（本地编辑框为空）' : ''}`;\n        const onlyCharOn = s.onlyCharRelated !== false;\n        if (document.getElementById('cfg-only-char-related')) document.getElementById('cfg-only-char-related').checked = onlyCharOn;\n        const greenModeSel = document.getElementById('cfg-wi-green-mode');\n        if (greenModeSel) greenModeSel.value = (s.worldInfoGreenMode === 'matched_only') ? 'matched_only' : 'all_books';\n        const skipDisEl = document.getElementById('cfg-skip-disabled-wi');\n        if (skipDisEl) skipDisEl.checked = s.skipDisabledWorldInfo !== false;\n        const incGlobEl = document.getElementById('cfg-include-global-wi');\n        if (incGlobEl) incGlobEl.checked = s.includeGlobalWorldbooks === true;\n        const nbCnt = Number(mem.npcBookCount || 0), neCnt = Number(mem.npcEntryCount || 0), nConst = Number(mem.npcConstantCount || 0), nGreen = Number(mem.npcGreenCount || 0), ncCnt = Number(mem.npcCardCount || 0), nBbCnt = Number(mem.npcBbCount || 0);\n        const failedArr = Array.isArray(mem.npcFailedBooks) ? mem.npcFailedBooks : [];\n        const extraManual = (useCustomNP && String(s.customNpcPersonaText || '').trim()) ? ' + 手动补充' : '';\n        const npcLine = npcPersonaOn\n            ? `${nbCnt > 0 || ncCnt > 0 ? '✅' : '⚠️'} 世界书 ${nbCnt} 本（${neCnt > 0 ? `${neCnt} 条` : '待检测/按需读取'}${(nConst > 0 || nGreen > 0) ? `，蓝灯 ${nConst} + 绿灯 ${nGreen}` : ''}）· 角色卡库 ${ncCnt} 张${nBbCnt > 0 ? ` · 柏宝书NPC ${nBbCnt} 人` : ''}${extraManual}${failedArr.length ? ` <span style=\"color:#d63031;\">[失败:${escapeHtml(failedArr.join(','))}]</span>` : ''}`\n            : '⏸ 已关闭自动读取';\n        const presetWarnHtml = mem.isCustomPreset\n            ? `<div><b>当前规范提醒：</b><span style=\"color:#e67e22;\">⚠️ 正在使用自定义旧预设（建议去「规范」切回默认 v2.5.0 Pro，或点「重置为默认」；不过人设与防 OOC 硬约束仍会强制注入）</span></div>`\n            : `<div><b>当前规范：</b>✅ 出厂默认规范 (v2.5.0 Pro)</div>`;\n        memBox.innerHTML = `\n            <div><b>当前绑定聊天：</b>${escapeHtml(mem.chatLabel || '未打开聊天')}</div>\n            <div><b>当前用户人设：</b>${personaLine}</div>\n            <div><b>当前角色卡人设：</b>${charPersonaLine}</div>\n            <div><b>NPC / 群聊人设库：</b>${npcLine}</div>\n            ${presetWarnHtml}\n            <div><b>柏宝书记忆接口：</b>${mem.baibaiReady ? `✅ 已连接（API v${escapeHtml(String(mem.baibaiApiVersion || 1))} · ${escapeHtml(mem.coverageText || '摘要完整')} · 正文与摘要无缝去重）` : '⚠️ 未检测到柏宝书（自动降级为近期正文模式）'}</div>\n            <div><b>已保存微信联系人 / 群聊数：</b>${(appState.ktStore?.contacts || []).length} 个</div>\n        `;\n    }\n}\n\nfunction toggleKeyVis() {\n    const el = document.getElementById('cfg-api-key');\n    el.type = el.type === 'password' ? 'text' : 'password';\n}\n\nfunction onSelectModel() {\n    const val = document.getElementById('cfg-model-select').value;\n    if (val) document.getElementById('cfg-model').value = val;\n}\n\nfunction toggleAutoGenerate(enabled) { appState.settings.autoGenerate = !!enabled; postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings }); }\n\nfunction collectSettingsFromInputs() {\n    appState.settings.autoGenerate = document.getElementById('cfg-auto-gen').checked;\n    const streamChk = document.getElementById('cfg-enable-stream'); appState.settings.enableStream = streamChk ? !!streamChk.checked : true;\n    appState.settings.apiMode = document.getElementById('cfg-api-mode').value || 'custom';\n    const proxyChk = document.getElementById('cfg-use-st-proxy'); appState.settings.useStProxy = proxyChk ? !!proxyChk.checked : true;\n    appState.settings.baseUrl = document.getElementById('cfg-base-url').value.trim();\n    appState.settings.apiKey = document.getElementById('cfg-api-key').value.trim();\n    appState.settings.model = document.getElementById('cfg-model').value.trim();\n    appState.settings.temperature = parseFloat(document.getElementById('cfg-temp').value) || 0.85;\n    const rawMaxTok = parseInt(document.getElementById('cfg-max-tokens').value, 10) || 16384;\n    appState.settings.maxTokens = Math.min(Math.max(1024, rawMaxTok), 65536);\n    document.getElementById('cfg-max-tokens').value = appState.settings.maxTokens;\n    appState.settings.recentFloors = parseInt(document.getElementById('cfg-recent-floors').value, 10) || 2;\n}\n\nfunction saveSettingsFromUI() {\n    collectSettingsFromInputs();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('api-status-msg').innerText = '✅ API 与参数设置已保存！';\n}\n\nfunction fetchModels() {\n    collectSettingsFromInputs();\n    const btn = document.getElementById('btn-fetch-models');\n    btn.innerText = '拉取中...';\n    btn.disabled = true;\n    postToHost({\n        type: 'S26_FETCH_MODELS',\n        apiMode: appState.settings.apiMode,\n        useStProxy: appState.settings.useStProxy !== false,\n        baseUrl: appState.settings.baseUrl,\n        apiKey: appState.settings.apiKey\n    });\n}\n\nfunction testApi() {\n    collectSettingsFromInputs();\n    document.getElementById('api-test-badge').innerText = '测试中...';\n    document.getElementById('api-status-msg').innerText = '正在发送连接测试请求...';\n    postToHost({ type: 'S26_TEST_API', settings: appState.settings });\n}\n\nfunction onSwitchPreset() {\n    const id = document.getElementById('cfg-preset-select').value;\n    appState.settings.activePresetId = id;\n    renderSettingsUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction createNewPreset() {\n    const name = prompt('请输入新规范预设名称：');\n    if (!name || !name.trim()) return;\n    const id = 'preset_' + Date.now();\n    const content = document.getElementById('cfg-rule-text').value;\n    appState.settings.presets.push({ id, name: name.trim(), content });\n    appState.settings.activePresetId = id;\n    renderSettingsUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('api-status-msg').innerText = `✅ 已新建并切换到规范「${name.trim()}」`;\n}\n\nfunction saveCurrentPreset() {\n    const id = appState.settings.activePresetId;\n    const content = document.getElementById('cfg-rule-text').value;\n    if (id === 'default') {\n        const name = prompt('默认规范受保护，请为修改后的规范输入新名称保存：', '自定义规范 1');\n        if (!name || !name.trim()) return;\n        const newId = 'preset_' + Date.now();\n        appState.settings.presets.push({ id: newId, name: name.trim(), content });\n        appState.settings.activePresetId = newId;\n    } else {\n        const target = appState.settings.presets.find(p => p.id === id);\n        if (target) target.content = content;\n    }\n    renderSettingsUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('api-status-msg').innerText = '✅ 规范修改已保存！';\n}\n\nfunction deleteCurrentPreset() {\n    const id = appState.settings.activePresetId;\n    if (id === 'default') {\n        alert('出厂默认规范不可删除。');\n        return;\n    }\n    if (!confirm('确定删除当前自定义规范预设吗？')) return;\n    appState.settings.presets = appState.settings.presets.filter(p => p.id !== id);\n    appState.settings.activePresetId = 'default';\n    renderSettingsUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction resetToDefaultRule() {\n    if (!confirm('确定将当前编辑器恢复为出厂默认规范吗？（已保存的其他自定义预设不会被删除）')) return;\n    appState.settings.activePresetId = 'default';\n    document.getElementById('cfg-rule-text').value = appState.defaultRule;\n    renderSettingsUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    document.getElementById('api-status-msg').innerText = '✅ 已重置为出厂默认规范。';\n}\n\nfunction toggleCarryOverPrevRecords(enabled) {\n    appState.settings.carryOverPrevRecords = !!enabled;\n    renderSettingsUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction saveContinuitySettings() {\n    const enEl = document.getElementById('cfg-cont-enabled');\n    const arEl = document.getElementById('cfg-cont-antirepeat');\n    const kktEl = document.getElementById('cfg-cont-kkt-mode');\n    const trkEl = document.getElementById('cfg-cont-tracked');\n    if (enEl) appState.settings.continuityEnabled = !!enEl.checked;\n    if (arEl) appState.settings.continuitySendAntiRepeat = !!arEl.checked;\n    if (kktEl) appState.settings.continuityKktDefaultMode = kktEl.value || 'auto';\n    if (trkEl) appState.settings.continuityTrackedAccounts = trkEl.value.trim();\n    renderSettingsUI();\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\n\nfunction saveStorySyncSettings() {\n    if (document.getElementById('cfg-auto-sync-story')) appState.settings.autoSyncStoryToKt = !!document.getElementById('cfg-auto-sync-story').checked;\n    if (document.getElementById('cfg-auto-prune-story')) appState.settings.autoPruneDeletedStoryBubbles = !!document.getElementById('cfg-auto-prune-story').checked;\n    renderSettingsUI(); postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\nfunction requestManualPruneDeletedStoryBubbles() {\n    if (document.getElementById('story-sync-status-note')) document.getElementById('story-sync-status-note').textContent = '正在核对酒馆现存正文楼层并清理已删楼层的残留气泡...';\n    postToHost({ type: 'S26_KT_PRUNE_DELETED_STORY' });\n}\nfunction toggleInjectPersona(enabled) { appState.settings.injectUserPersona = !!enabled; renderSettingsUI(); postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings }); }\nfunction toggleInjectCharPersona(enabled) { appState.settings.injectCharPersona = !!enabled; renderSettingsUI(); postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings }); }\nfunction toggleInjectCharMesExample(enabled) { appState.settings.injectCharMesExample = !!enabled; renderSettingsUI(); postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings }); }\nfunction toggleUseCustomCharPersona(enabled) {\n    appState.settings.useCustomCharPersona = !!enabled;\n    if (enabled && !String(appState.settings.customCharPersonaText || '').trim() && appState.memoryInfo?.stCharPersonaDescription) appState.settings.customCharPersonaText = appState.memoryInfo.stCharPersonaDescription;\n    renderSettingsUI(); postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\nfunction importSTCharPersonaToLocal() {\n    const raw = String(appState.memoryInfo?.stCharPersonaDescription || '').trim(), el = document.getElementById('cfg-custom-char-persona-text'), st = document.getElementById('custom-char-persona-status');\n    if (!raw) { if (st) st.textContent = '⚠️ 未检测到当前角色卡设定，请直接在上方手动填写。'; return; }\n    if (el && el.value.trim() && el.value.trim() !== raw && !confirm('当前本地角色设定框已有内容，确定用当前角色卡内容覆盖导入吗？')) return;\n    appState.settings.customCharPersonaText = raw; if (el) el.value = raw;\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings }); renderSettingsUI();\n    if (st) st.textContent = `✅ 已导入当前角色卡设定（${raw.length} 字），仅作用于小手机，绝不修改原角色卡。`;\n}\nfunction saveLocalCharPersonaText(silent = false) {\n    const el = document.getElementById('cfg-custom-char-persona-text'), st = document.getElementById('custom-char-persona-status');\n    appState.settings.customCharPersonaText = el ? el.value : '';\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    if (st) { const len = String(appState.settings.customCharPersonaText || '').trim().length; st.textContent = silent ? `✅ 已自动保存（${len} 字）` : `✅ 本地角色设定已保存（${len} 字），仅作用于小手机。`; }\n}\nfunction clearLocalCharPersonaText() {\n    if (!confirm('确定清空小手机本地编辑版角色设定吗？（不会影响原角色卡）')) return;\n    appState.settings.customCharPersonaText = '';\n    if (document.getElementById('cfg-custom-char-persona-text')) document.getElementById('cfg-custom-char-persona-text').value = '';\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings }); renderSettingsUI();\n    if (document.getElementById('custom-char-persona-status')) document.getElementById('custom-char-persona-status').textContent = '✅ 已清空本地角色设定。';\n}\nfunction toggleInjectNpcPersona(enabled) { appState.settings.injectNpcPersona = !!enabled; renderSettingsUI(); postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings }); }\nfunction toggleUseCustomNpcPersona(enabled) { appState.settings.useCustomNpcPersona = !!enabled; renderSettingsUI(); postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings }); }\nfunction saveLocalNpcPersonaText(silent = false) {\n    const el = document.getElementById('cfg-custom-npc-persona-text'), st = document.getElementById('custom-npc-persona-status');\n    appState.settings.customNpcPersonaText = el ? el.value : '';\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    if (st) { const len = String(appState.settings.customNpcPersonaText || '').trim().length; st.textContent = silent ? `✅ 已自动保存（${len} 字）` : `✅ 手动补充 NPC 设定已保存（${len} 字），将与世界书/卡片库一起自动匹配注入。`; }\n}\nfunction changeWorldInfoGreenMode(mode) { appState.settings.worldInfoGreenMode = mode || 'all_books'; renderSettingsUI(); postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings }); }\nfunction toggleSkipDisabledWorldInfo(enabled) { appState.settings.skipDisabledWorldInfo = !!enabled; renderSettingsUI(); postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings }); }\nfunction toggleIncludeGlobalWorldbooks(enabled) { appState.settings.includeGlobalWorldbooks = !!enabled; renderSettingsUI(); postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings }); }\nfunction toggleOnlyCharRelated(enabled) { appState.settings.onlyCharRelated = !!enabled; renderSettingsUI(); postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings }); }\nfunction requestInspectContextDebug() {\n    const box = document.getElementById('context-debug-box');\n    if (box) { box.style.display = 'block'; box.textContent = '⏳ 正在实时扫描酒馆角色卡、全局/绑定/内嵌世界书与柏宝书...'; }\n    postToHost({ type: 'S26_INSPECT_CONTEXT' });\n}\nfunction clearLocalNpcPersonaText() {\n    if (!confirm('确定清空手动补充的 NPC 人设吗？（不影响世界书或角色卡）')) return;\n    appState.settings.customNpcPersonaText = '';\n    if (document.getElementById('cfg-custom-npc-persona-text')) document.getElementById('cfg-custom-npc-persona-text').value = '';\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings }); renderSettingsUI();\n    if (document.getElementById('custom-npc-persona-status')) document.getElementById('custom-npc-persona-status').textContent = '✅ 已清空补充设定。';\n}\nfunction toggleUseCustomPersona(enabled) {\n    appState.settings.useCustomPersona = !!enabled;\n    if (enabled && !String(appState.settings.customPersonaText || '').trim() && appState.memoryInfo?.stPersonaDescription) appState.settings.customPersonaText = appState.memoryInfo.stPersonaDescription;\n    renderSettingsUI(); postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n}\nfunction importSTPersonaToLocal() {\n    const raw = String(appState.memoryInfo?.stPersonaDescription || '').trim(), el = document.getElementById('cfg-custom-persona-text'), st = document.getElementById('custom-persona-status');\n    if (!raw) { if (st) st.textContent = '⚠️ 未检测到酒馆当前人设描述，请直接在上方手动填写。'; return; }\n    if (el && el.value.trim() && el.value.trim() !== raw && !confirm('当前本地人设框已有内容，确定用酒馆当前人设覆盖导入吗？')) return;\n    appState.settings.customPersonaText = raw; if (el) el.value = raw;\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings }); renderSettingsUI();\n    if (st) st.textContent = `✅ 已导入酒馆当前人设（${raw.length} 字），仅作用于小手机，绝不修改酒馆本体。`;\n}\nfunction saveLocalPersonaText(silent = false) {\n    const el = document.getElementById('cfg-custom-persona-text'), st = document.getElementById('custom-persona-status');\n    appState.settings.customPersonaText = el ? el.value : '';\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    if (st) { const len = String(appState.settings.customPersonaText || '').trim().length; st.textContent = silent ? `✅ 已自动保存（${len} 字）` : `✅ 本地人设已保存（${len} 字），仅作用于小手机。`; }\n}\nfunction clearLocalPersonaText() {\n    if (!confirm('确定清空小手机本地编辑版人设吗？（不会影响酒馆本体人设）')) return;\n    appState.settings.customPersonaText = '';\n    if (document.getElementById('cfg-custom-persona-text')) document.getElementById('cfg-custom-persona-text').value = '';\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings }); renderSettingsUI();\n    if (document.getElementById('custom-persona-status')) document.getElementById('custom-persona-status').textContent = '✅ 已清空本地人设。';\n}\nfunction getCustomPromptSlots() { if (!Array.isArray(appState.settings.customPromptSlots)) appState.settings.customPromptSlots = []; return appState.settings.customPromptSlots; }\nfunction renderCustomPromptSlotsUI() {\n    const listEl = document.getElementById('custom-prompt-slot-list'), badgeEl = document.getElementById('prompt-slots-badge'), slots = getCustomPromptSlots();\n    const activeCnt = slots.filter(x => x && x.enabled && String(x.content || '').trim()).length;\n    if (badgeEl) badgeEl.textContent = `已启用 ${activeCnt} / ${slots.length} 项`;\n    if (!listEl) return;\n    if (document.activeElement && listEl.contains(document.activeElement) && (document.activeElement.tagName === 'TEXTAREA' || document.activeElement.tagName === 'INPUT')) return;\n    if (!slots.length) { listEl.innerHTML = '<div class=\"set-note\" style=\"text-align:center;padding:10px 0;\">暂无槽位，点击上方按钮添加。</div>'; return; }\n    listEl.innerHTML = slots.map((slot, idx) => `<div class=\"prompt-slot-item\" data-slot-idx=\"${idx}\"><div class=\"prompt-slot-head\"><input type=\"checkbox\" ${slot.enabled ? 'checked' : ''} onchange=\"updateCustomPromptSlotField(${idx}, 'enabled', this.checked)\"><input type=\"text\" class=\"prompt-slot-name\" value=\"${escapeHtml(slot.name || '')}\" placeholder=\"槽位名称\" onchange=\"updateCustomPromptSlotField(${idx}, 'name', this.value)\"><select class=\"prompt-slot-pos\" onchange=\"updateCustomPromptSlotField(${idx}, 'position', this.value)\"><option value=\"head\" ${slot.position !== 'tail' ? 'selected' : ''}>最前面(前置)</option><option value=\"tail\" ${slot.position === 'tail' ? 'selected' : ''}>最后面(后置)</option></select></div><textarea class=\"prompt-slot-textarea\" placeholder=\"在此粘贴或填写要注入的提示词内容（留空则不注入）...\" onchange=\"updateCustomPromptSlotField(${idx}, 'content', this.value)\">${escapeHtml(slot.content || '')}</textarea><div class=\"prompt-slot-tools\"><span style=\"font-size:10.5px;color:#8890a4;\">${slot.enabled ? (String(slot.content || '').trim() ? '✅ 已启用注入' : '⚠️ 已勾选但内容为空') : '⏸ 未启用'} · ${String(slot.content || '').trim().length} 字</span><div style=\"display:flex;gap:4px;\"><button type=\"button\" class=\"prompt-slot-mini-btn\" onclick=\"moveCustomPromptSlot(${idx}, -1)\" ${idx === 0 ? 'disabled style=\"opacity:0.4;\"' : ''}>↑</button><button type=\"button\" class=\"prompt-slot-mini-btn\" onclick=\"moveCustomPromptSlot(${idx}, 1)\" ${idx === slots.length - 1 ? 'disabled style=\"opacity:0.4;\"' : ''}>↓</button><button type=\"button\" class=\"prompt-slot-mini-btn danger\" onclick=\"deleteCustomPromptSlot(${idx})\">删除</button></div></div></div>`).join('');\n}\nfunction syncSlotsFromDOM() {\n    const listEl = document.getElementById('custom-prompt-slot-list'), slots = getCustomPromptSlots();\n    if (!listEl) return slots;\n    listEl.querySelectorAll('.prompt-slot-item').forEach((row) => {\n        const idx = Number(row.getAttribute('data-slot-idx')); if (!Number.isInteger(idx) || !slots[idx]) return;\n        const chk = row.querySelector('input[type=\"checkbox\"]'), nameInp = row.querySelector('.prompt-slot-name'), posSel = row.querySelector('.prompt-slot-pos'), txt = row.querySelector('.prompt-slot-textarea');\n        if (chk) slots[idx].enabled = !!chk.checked;\n        if (nameInp) slots[idx].name = nameInp.value.trim() || `槽位 ${idx + 1}`;\n        if (posSel) slots[idx].position = posSel.value === 'tail' ? 'tail' : 'head';\n        if (txt) slots[idx].content = txt.value;\n    });\n    return slots;\n}\nfunction updateCustomPromptSlotField(idx, field, value) {\n    const slots = getCustomPromptSlots(); if (!slots[idx]) return;\n    slots[idx][field] = field === 'enabled' ? !!value : (field === 'position' ? (value === 'tail' ? 'tail' : 'head') : String(value ?? ''));\n    saveCustomPromptSlots(true);\n    if (field === 'enabled' || field === 'position') { if (document.activeElement?.blur) document.activeElement.blur(); renderCustomPromptSlotsUI(); }\n    else { const activeCnt = slots.filter(x => x && x.enabled && String(x.content || '').trim()).length; if (document.getElementById('prompt-slots-badge')) document.getElementById('prompt-slots-badge').textContent = `已启用 ${activeCnt} / ${slots.length} 项`; }\n}\nfunction saveCustomPromptSlots(silent = false) {\n    syncSlotsFromDOM(); postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings });\n    const st = document.getElementById('prompt-slots-status'), activeCnt = getCustomPromptSlots().filter(x => x && x.enabled && String(x.content || '').trim()).length;\n    if (st) st.textContent = silent ? `✅ 已自动保存（当前已启用 ${activeCnt} 项注入）` : `✅ 全部自定义提示词槽位已保存（当前已启用 ${activeCnt} 项）！`;\n}\nfunction addCustomPromptSlot(position = 'head') {\n    syncSlotsFromDOM(); const slots = getCustomPromptSlots(), isTail = position === 'tail', sameCount = slots.filter(s => (s.position === 'tail') === isTail).length + 1;\n    const newSlot = { id: 'slot_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5), name: isTail ? `后置槽位 ${sameCount}` : `前置槽位 ${sameCount}`, position: isTail ? 'tail' : 'head', enabled: false, content: '' };\n    if (!isTail) { const firstTailIdx = slots.findIndex(s => s.position === 'tail'); if (firstTailIdx >= 0) slots.splice(firstTailIdx, 0, newSlot); else slots.push(newSlot); }\n    else slots.push(newSlot);\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings }); renderCustomPromptSlotsUI();\n}\nfunction moveCustomPromptSlot(idx, delta) {\n    syncSlotsFromDOM(); const slots = getCustomPromptSlots(), target = idx + delta;\n    if (idx < 0 || target < 0 || idx >= slots.length || target >= slots.length) return;\n    [slots[idx], slots[target]] = [slots[target], slots[idx]];\n    postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings }); renderCustomPromptSlotsUI();\n}\nfunction deleteCustomPromptSlot(idx) {\n    syncSlotsFromDOM(); const slots = getCustomPromptSlots();\n    if (!slots[idx] || !confirm(`确定删除槽位「${slots[idx].name || '未命名'}」吗？`)) return;\n    slots.splice(idx, 1); postToHost({ type: 'S26_SAVE_SETTINGS', settings: appState.settings }); renderCustomPromptSlotsUI();\n}\nfunction requestRecoverKtFromRounds() { const note = document.getElementById('backup-status-note'); if (note) { note.style.display = 'block'; note.textContent = '正在从历史轮次存档中扫描并补回缺失的 KKT 自动生成消息...'; } postToHost({ type: 'S26_KT_RECOVER_FROM_ROUNDS' }); }\nfunction requestExportChatBackup() { const note = document.getElementById('backup-status-note'); if (note) { note.style.display = 'block'; note.textContent = '正在打包当前聊天的完整小手机存档...'; } postToHost({ type: 'S26_EXPORT_CHAT_BACKUP' }); }\nfunction handleImportChatBackupFile(inputEl) {\n    const file = inputEl?.files?.[0]; if (!file) return;\n    const reader = new FileReader();\n    reader.onload = () => {\n        try {\n            const parsed = JSON.parse(String(reader.result || ''));\n            if (!parsed || typeof parsed !== 'object' || (!parsed.ktStore && !parsed.phoneData && !Array.isArray(parsed.rounds))) { alert('文件格式无效，请选择由小手机导出的 JSON 存档文件。'); return; }\n            if (!confirm(`确认导入该备份并覆盖当前聊天的小手机存档吗？\\n（包含 ${Array.isArray(parsed.rounds) ? parsed.rounds.length : 0} 轮历史存档、${Array.isArray(parsed.ktStore?.contacts) ? parsed.ktStore.contacts.length : 0} 个 KKT 联系人/群聊）`)) return;\n            const note = document.getElementById('backup-status-note'); if (note) { note.style.display = 'block'; note.textContent = '正在恢复备份数据...'; }\n            postToHost({ type: 'S26_IMPORT_CHAT_BACKUP', backup: parsed });\n        } catch (e) { alert('解析 JSON 备份文件失败：' + (e?.message || e)); }\n    };\n    reader.readAsText(file, 'utf-8'); inputEl.value = '';\n}\n\nfunction clearCurrentChatData() {\n    if (!confirm('确定清空当前角色卡/聊天的小手机历史数据吗？')) return;\n    postToHost({ type: 'S26_CLEAR_CHAT_DATA' });\n}\n\nfunction openFactoryResetConfirm() {\n    const box = document.getElementById('factory-reset-confirm-box');\n    const ack = document.getElementById('chk-factory-reset-ack');\n    const inp = document.getElementById('inp-factory-reset-word');\n    const status = document.getElementById('factory-reset-status');\n    if (status) { status.style.display = 'none'; status.innerText = ''; }\n    if (ack) ack.checked = false;\n    if (inp) inp.value = '';\n    if (box) {\n        box.classList.add('open');\n        setTimeout(() => box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 60);\n    }\n    updateFactoryResetConfirmState();\n}\n\nfunction cancelFactoryReset() {\n    const box = document.getElementById('factory-reset-confirm-box');\n    const ack = document.getElementById('chk-factory-reset-ack');\n    const inp = document.getElementById('inp-factory-reset-word');\n    if (ack) ack.checked = false;\n    if (inp) inp.value = '';\n    if (box) box.classList.remove('open');\n    updateFactoryResetConfirmState();\n}\n\nfunction updateFactoryResetConfirmState() {\n    const ack = !!document.getElementById('chk-factory-reset-ack')?.checked;\n    const word = String(document.getElementById('inp-factory-reset-word')?.value || '').trim().toUpperCase();\n    const btn = document.getElementById('btn-exec-factory-reset');\n    if (btn) btn.disabled = !(ack && (word === '恢复出厂' || word === 'RESET'));\n}\n\nfunction executeFactoryReset() {\n    const ack = !!document.getElementById('chk-factory-reset-ack')?.checked;\n    const word = String(document.getElementById('inp-factory-reset-word')?.value || '').trim().toUpperCase();\n    if (!(ack && (word === '恢复出厂' || word === 'RESET'))) return;\n    const btn = document.getElementById('btn-exec-factory-reset');\n    if (btn) {\n        btn.disabled = true;\n        btn.innerText = '正在彻底清空...';\n    }\n    postToHost({ type: 'S26_FACTORY_RESET' });\n}\n\nlet pendingGenRequest = { mode: 'all', moduleKey: null };\n\nconst MODULE_DIR_HINTS = {\n    calendar: '例如：加上五大刊金九拍摄、高奢活动、音综录制或线下签售日程...',\n    tq: '例如：多一点豆瓣吃瓜组商务头衔鄙视链、造型审判、匿名区拉踩或恋爱瓜...',\n    kt: '例如：想看同团/剧组虚构好友私下小群吐槽，或者同担拼车反黑群吃瓜发疯...',\n    pn: '例如：想看 TA 深夜发泡泡碎碎念、晒收工自拍、发撒娇语音或疑似翻牌粉丝...',\n    ins: '例如：想看线下地广打卡、扒同款嫂子雷达、签售repo或小卡拼车对光避雷...',\n    tw: '例如：多一点超话控评大字报、营销号爆料、黑厕/私厕/嫂厕/毒唯厕/反产品厕投稿撕逼...',\n    tk: '例如：想看舞台出圈直拍、产出粉二创剪辑、吃瓜切片和热评区路人辣评...',\n    yt: '例如：想看百万播放舞台直拍、五大刊时尚实绩盘点、考古扒皮或综艺纯享...'\n};\n\nfunction populateDirectionFloorSelector(defaultFloor) {\n    const wrap = document.getElementById('dir-floor-wrap');\n    const sel = document.getElementById('dir-floor-select');\n    const hMeta = appState.historyMeta || {};\n    const aiFloors = Array.isArray(hMeta.aiFloors) ? hMeta.aiFloors : [];\n    if (!wrap || !sel) return;\n    if (!aiFloors.length) {\n        wrap.style.display = 'none';\n        sel.innerHTML = '';\n        return;\n    }\n    wrap.style.display = 'flex';\n    const newest = aiFloors[aiFloors.length - 1]?.floor;\n    // 最新楼层排在最上面，方便一眼核对和选择\n    const descList = [...aiFloors].reverse();\n    sel.innerHTML = descList.map(item => {\n        const isNewest = item.floor === newest;\n        const preview = item.preview ? ` · ${item.preview}` : '';\n        return `<option value=\"${item.floor}\">#${item.floor}楼${isNewest ? '（最新）' : ''}${escapeHtml(preview)}</option>`;\n    }).join('');\n    if (typeof defaultFloor === 'number' && aiFloors.some(x => x.floor === defaultFloor)) {\n        sel.value = String(defaultFloor);\n    } else if (typeof newest === 'number') {\n        sel.value = String(newest);\n    }\n}\n\nfunction getSelectedDirectionFloor() {\n    const wrap = document.getElementById('dir-floor-wrap');\n    const sel = document.getElementById('dir-floor-select');\n    if (!wrap || wrap.style.display === 'none' || !sel || sel.value === '') return null;\n    const n = parseInt(sel.value, 10);\n    return Number.isInteger(n) && n >= 0 ? n : null;\n}\n\nfunction openDirectionModal(mode, moduleKey = null) {\n    pendingGenRequest = { mode, moduleKey };\n    const modal = document.getElementById('s26-dir-modal');\n    const titleEl = document.getElementById('dir-modal-title');\n    const subEl = document.getElementById('dir-modal-sub');\n    const singleWrap = document.getElementById('dir-single-wrap');\n    const allWrap = document.getElementById('dir-all-wrap');\n    const overallLbl = document.getElementById('dir-overall-label');\n    const perAppSum = document.getElementById('dir-perapp-summary');\n    const confirmBtn = document.getElementById('dir-confirm-btn');\n    const hMeta = appState.historyMeta || { total: 0, cursor: -1, currentFloor: null, latestAiFloor: null, isOldRound: false, aiFloors: [] };\n\n    const isOld = !!hMeta.isOldRound;\n    const isLatest = !isOld;\n    const displayIdx = (hMeta.cursor < 0 || hMeta.cursor >= hMeta.total - 1) ? hMeta.total : (hMeta.cursor + 1);\n    const targetFloorDefault = isOld\n        ? (typeof hMeta.currentFloor === 'number' ? hMeta.currentFloor : hMeta.latestAiFloor)\n        : hMeta.latestAiFloor;\n\n    if (mode === 'single' && moduleKey) {\n        const meta = MODULES.find(m => m.key === moduleKey);\n        populateDirectionFloorSelector(targetFloorDefault);\n        const floorTag = typeof targetFloorDefault === 'number' ? `#${targetFloorDefault}楼` : '';\n        titleEl.innerText = isOld\n            ? `🔄 重生成旧轮 ${meta ? meta.label : moduleKey}（${floorTag}）`\n            : `🔄 重生成最新 ${meta ? meta.label : moduleKey}（${floorTag || '最新'}）`;\n        if (subEl) {\n            subEl.innerHTML = isOld\n                ? `当前在<b>历史第 ${displayIdx} 轮</b>，将严格读取 <b>${floorTag}及之前</b>的正文与柏宝书记忆（不会混入更新楼层）；可在下方指定楼层或想看的侧重点。`\n                : `当前在<b>最新轮</b>，将基于酒馆<b>最新楼层（${floorTag || '最新'}）</b>刷新此 App；可填写想看的侧重点，留空则默认刷新。`;\n        }\n        singleWrap.style.display = 'flex';\n        allWrap.style.display = 'none';\n        const inp = document.getElementById('dir-single-input');\n        inp.value = '';\n        inp.placeholder = MODULE_DIR_HINTS[moduleKey] || '输入你想看的内容方向（留空则直接生成）...';\n        if (confirmBtn) confirmBtn.innerText = '🔄 立即重生成';\n    } else {\n        if (mode === 'reroll') {\n            populateDirectionFloorSelector(targetFloorDefault);\n            const floorTag = typeof targetFloorDefault === 'number' ? `#${targetFloorDefault}楼` : '最新';\n            titleEl.innerText = isOld\n                ? `🔁 删掉第 ${displayIdx} 轮并重roll（旧楼 ${floorTag}）`\n                : `🔁 删掉最新第 ${displayIdx} 轮并重roll（${floorTag}）`;\n            if (subEl) {\n                subEl.innerHTML = isOld\n                    ? `将<b>原位替换历史第 ${displayIdx} 轮</b>，严格仅注入 <b>${floorTag}及之前</b>的正文与柏宝书记忆（绝不注入后续楼层）。下方可填写重roll侧重点，点取消或失败不会丢原存档。`\n                    : `将<b>替换最新第 ${displayIdx} 轮存档</b>并基于酒馆<b>最新正文（${floorTag}）</b>重新生成。下方可填写本次重roll想看的侧重点，留空则默认重roll。`;\n            }\n            if (overallLbl) overallLbl.innerText = '本次重roll整体想侧重看哪方面（可选）：';\n            if (perAppSum) perAppSum.innerText = '▾ 按单个 App 分别指定重roll侧重（可选）';\n            if (confirmBtn) confirmBtn.innerText = '🔁 确认删旧并重roll';\n        } else {\n            // 桌面「✨ 生成本轮」：在旧轮时默认也是基于该旧轮楼层还是最新？\n            // 规则：若用户在旧轮次界面，允许自由选楼层（默认定位到当前旧轮楼层并可改最新，或者在最新轮直接定位最新楼层）\n            const genDefaultFloor = isOld ? targetFloorDefault : hMeta.latestAiFloor;\n            populateDirectionFloorSelector(genDefaultFloor);\n            const floorTag = typeof genDefaultFloor === 'number' ? `#${genDefaultFloor}楼` : '最新';\n            titleEl.innerText = isOld\n                ? `✨ 保留旧档并新增生成（${floorTag}）`\n                : `✨ 生成新一轮（${floorTag}）`;\n            if (subEl) {\n                subEl.innerHTML = isOld\n                    ? `不删除原第 ${displayIdx} 轮，额外基于 <b>${floorTag}及之前</b>生成一版新存档，并按楼层顺序放在同楼层旁（<b>绝不会顶到后面的最新轮前面</b>）。`\n                    : `将基于所选楼层 <b>${floorTag}</b> 生成新一轮存档（若选了更早的楼层，会自动按楼层归位，不会顶掉最新进度）；留空直接点确认即可。`;\n            }\n            if (overallLbl) overallLbl.innerText = '本轮整体想侧重看哪方面（可选）：';\n            if (perAppSum) perAppSum.innerText = '▾ 按单个 App 分别指定侧重（可选）';\n            if (confirmBtn) confirmBtn.innerText = '🚀 立即生成';\n        }\n        singleWrap.style.display = 'none';\n        allWrap.style.display = 'flex';\n        document.getElementById('dir-overall-input').value = '';\n        const enabled = appState.settings.enabledModules || {};\n        const enabledMods = MODULES.filter(m => enabled[m.key]);\n        const listEl = document.getElementById('dir-perapp-list');\n        listEl.innerHTML = enabledMods.map(m => `\n            <div class=\"s26-dir-perapp-row\">\n                <span class=\"s26-dir-perapp-tag\">${escapeHtml(m.short)}</span>\n                <input type=\"text\" class=\"set-input\" style=\"padding:5px 8px;font-size:11.5px;\" data-mod-dir=\"${m.key}\" placeholder=\"${escapeHtml(MODULE_DIR_HINTS[m.key] || '可选侧重...')}\">\n            </div>\n        `).join('');\n    }\n    populateDirectionContinuityPicker(mode, moduleKey);\n    modal.classList.add('open');\n}\n\nfunction getCurrentRoundIndexInIframe() {\n    const hMeta = appState.historyMeta || { total: 0, cursor: -1 };\n    const total = Array.isArray(appState.continuityRounds) ? appState.continuityRounds.length : (hMeta.total || 0);\n    if (total <= 0) return -1;\n    return (hMeta.cursor < 0 || hMeta.cursor >= total) ? (total - 1) : hMeta.cursor;\n}\n\nfunction resolveDefaultContinuitySourceIdx(rounds, mode, curIdx, targetFloor) {\n    if (!Array.isArray(rounds) || rounds.length === 0) return -1;\n    const hasFloor = typeof targetFloor === 'number' && Number.isInteger(targetFloor) && targetFloor >= 0;\n\n    if (mode === 'reroll' || mode === 'single') {\n        // 重生成/重roll当前轮时，绝不从正在被替换的 curIdx 本身继承，严格向前找上一轮\n        const upper = curIdx >= 0 ? curIdx - 1 : rounds.length - 2;\n        if (upper < 0) return -1;\n        if (hasFloor) {\n            for (let i = upper; i >= 0; i--) {\n                const sf = rounds[i]?.sourceFloor;\n                if (typeof sf === 'number' && sf < targetFloor) return i;\n            }\n        }\n        return upper;\n    }\n\n    // mode === 'all'（新增一轮）：默认找楼层严格早于 targetFloor 的最近一轮（即真正的上一轮），绝不默认选同楼层已生成的那一轮\n    if (hasFloor) {\n        for (let i = rounds.length - 1; i >= 0; i--) {\n            const sf = rounds[i]?.sourceFloor;\n            if (typeof sf === 'number' && sf < targetFloor) return i;\n        }\n        return -1;\n    }\n    return rounds.length - 1;\n}\n\nfunction getEligibleContinuitySourceRounds(rounds, mode, curIdx, targetFloor) {\n    if (!Array.isArray(rounds) || rounds.length === 0) return [];\n    const hasFloor = typeof targetFloor === 'number' && Number.isInteger(targetFloor) && targetFloor >= 0;\n    if (mode === 'reroll' || mode === 'single') {\n        const upper = curIdx >= 0 ? curIdx - 1 : rounds.length - 2;\n        return upper >= 0 ? rounds.slice(0, upper + 1) : [];\n    }\n    // mode === 'all'：允许选择所有楼层 <= targetFloor 的历史轮（默认自动锁定严格 < targetFloor 的上一轮）\n    if (hasFloor) {\n        return rounds.filter(r => typeof r?.sourceFloor !== 'number' || r.sourceFloor <= targetFloor);\n    }\n    return rounds;\n}\n\nfunction renderDirContinuityItemsForSource(srcRoundIdx, mode, moduleKey) {\n    const s = appState.settings || {};\n    const rounds = Array.isArray(appState.continuityRounds) ? appState.continuityRounds : [];\n    const candPool = (srcRoundIdx >= 0 && rounds[srcRoundIdx]) ? rounds[srcRoundIdx] : { kt: [], social: [] };\n    const enabledMods = s.enabledModules || {};\n\n    const showKkt = (mode === 'single' ? moduleKey === 'kt' : !!enabledMods.kt);\n    const kktSec = document.getElementById('dir-cont-kkt-sec');\n    const kktList = document.getElementById('dir-cont-kkt-list');\n    if (kktSec) kktSec.style.display = showKkt ? 'flex' : 'none';\n    if (kktList) {\n        const ktItems = Array.isArray(candPool.kt) ? candPool.kt : [];\n        if (!ktItems.length) {\n            kktList.innerHTML = `<div class=\"s26-cont-empty\">${srcRoundIdx < 0 ? '当前没有更早的上一轮 KKT 聊天记录' : '所选来源轮次暂无 KKT 聊天记录'}</div>`;\n        } else {\n            kktList.innerHTML = ktItems.map(item => `\n                <label class=\"s26-cont-item\">\n                    <input type=\"checkbox\" class=\"dir-cont-kkt-chk\" value=\"${item.idx}\" onchange=\"onDirKktItemToggle()\">\n                    <div class=\"s26-cont-item-body\">\n                        <div class=\"s26-cont-item-title\">${escapeHtml(item.name || '聊天')}${item.count ? ` (${escapeHtml(item.count)})` : ''}</div>\n                        <div class=\"s26-cont-item-sub\">${escapeHtml(item.preview || item.sub || '无消息预览')}</div>\n                    </div>\n                </label>\n            `).join('');\n        }\n    }\n\n    const socialSec = document.getElementById('dir-cont-social-sec');\n    const socialList = document.getElementById('dir-cont-social-list');\n    const showSocial = (mode === 'single' ? (moduleKey === 'ins' || moduleKey === 'tw') : (!!enabledMods.ins || !!enabledMods.tw));\n    if (socialSec) socialSec.style.display = showSocial ? 'flex' : 'none';\n    if (socialList) {\n        let socItems = Array.isArray(candPool.social)\n            ? candPool.social.filter(item => item.key === 'ins' || item.key === 'tw')\n            : [];\n        if (mode === 'single' && moduleKey) {\n            socItems.sort((a, b) => (b.key === moduleKey ? 1 : 0) - (a.key === moduleKey ? 1 : 0));\n        }\n        if (!socItems.length) {\n            socialList.innerHTML = `<div class=\"s26-cont-empty\">${srcRoundIdx < 0 ? '当前没有更早的上一轮 Ins / X 动态' : '所选来源轮次暂无 Ins / X 动态'}</div>`;\n        } else {\n            socialList.innerHTML = socItems.map(item => `\n                <label class=\"s26-cont-item\">\n                    <input type=\"checkbox\" class=\"dir-cont-soc-chk\" data-key=\"${escapeHtml(item.key)}\" value=\"${item.idx}\" ${item.tracked ? 'checked' : ''} onchange=\"onDirContinuityControlChange()\">\n                    <div class=\"s26-cont-item-body\">\n                        <div class=\"s26-cont-item-title\"><span class=\"s26-cont-plat-tag\">${escapeHtml(item.badge)}</span>${escapeHtml(item.account || item.preview || '动态')}${item.tracked ? '<span class=\"s26-cont-star\">⭐常驻</span>' : ''}</div>\n                        ${item.account ? `<div class=\"s26-cont-item-sub\">${escapeHtml(item.preview || '')}</div>` : ''}\n                    </div>\n                </label>\n            `).join('');\n        }\n    }\n\n    onDirContinuityControlChange();\n}\n\nfunction populateDirectionContinuityPicker(mode, moduleKey, preserveOpen = false) {\n    const s = appState.settings || {};\n    const det = document.getElementById('dir-cont-details');\n    if (det && !preserveOpen) det.open = false;\n\n    if (!preserveOpen) {\n        const carryEl = document.getElementById('dir-carry-over-records');\n        const enEl = document.getElementById('dir-cont-enabled');\n        const arEl = document.getElementById('dir-cont-antirepeat');\n        const kktModeEl = document.getElementById('dir-cont-kkt-mode');\n        if (carryEl) carryEl.checked = s.carryOverPrevRecords !== false;\n        if (enEl) enEl.checked = s.continuityEnabled !== false;\n        if (arEl) arEl.checked = s.continuitySendAntiRepeat !== false;\n        if (kktModeEl) kktModeEl.value = s.continuityKktDefaultMode || 'auto';\n    }\n\n    const rounds = Array.isArray(appState.continuityRounds) ? appState.continuityRounds : [];\n    const curIdx = getCurrentRoundIndexInIframe();\n    const targetFloor = getSelectedDirectionFloor();\n    const defaultSrcIdx = resolveDefaultContinuitySourceIdx(rounds, mode, curIdx, targetFloor);\n    const eligible = getEligibleContinuitySourceRounds(rounds, mode, curIdx, targetFloor);\n\n    const srcSel = document.getElementById('dir-cont-source-select');\n    if (srcSel) {\n        const opts = [`<option value=\"-1\">不延续旧轮（无上一轮参考）</option>`];\n        // 最靠近当前轮的排在上面，方便一眼核对\n        [...eligible].reverse().forEach(r => {\n            const fTag = typeof r.sourceFloor === 'number' ? ` · #${r.sourceFloor}楼` : '';\n            const roleTag = r.roundIndex === defaultSrcIdx\n                ? '（上一轮）'\n                : (typeof targetFloor === 'number' && r.sourceFloor === targetFloor ? '（同楼层已有档）' : '');\n            opts.push(`<option value=\"${r.roundIndex}\">第 ${r.roundNumber} 轮${fTag}${roleTag}</option>`);\n        });\n        srcSel.innerHTML = opts.join('');\n        srcSel.value = String(defaultSrcIdx >= 0 && eligible.some(r => r.roundIndex === defaultSrcIdx) ? defaultSrcIdx : -1);\n    }\n\n    const activeSrcIdx = srcSel ? parseInt(srcSel.value, 10) : defaultSrcIdx;\n    renderDirContinuityItemsForSource(Number.isNaN(activeSrcIdx) ? -1 : activeSrcIdx, mode, moduleKey);\n}\n\nfunction onDirFloorSelectChange() {\n    const { mode, moduleKey } = pendingGenRequest || { mode: 'all', moduleKey: null };\n    populateDirectionContinuityPicker(mode, moduleKey, true);\n}\n\nfunction onDirContinuitySourceChange() {\n    const { mode, moduleKey } = pendingGenRequest || { mode: 'all', moduleKey: null };\n    const srcSel = document.getElementById('dir-cont-source-select');\n    const idx = srcSel ? parseInt(srcSel.value, 10) : -1;\n    renderDirContinuityItemsForSource(Number.isNaN(idx) ? -1 : idx, mode, moduleKey);\n}\n\nfunction onDirKktItemToggle() {\n    const checkedKkt = document.querySelectorAll('#dir-cont-kkt-list .dir-cont-kkt-chk:checked').length;\n    const modeSel = document.getElementById('dir-cont-kkt-mode');\n    if (checkedKkt > 0 && modeSel && modeSel.value === 'none') {\n        modeSel.value = 'selected_only';\n    }\n    onDirContinuityControlChange();\n}\n\nfunction batchCheckDirContinuity(kind, checked) {\n    const sel = kind === 'kkt' ? '#dir-cont-kkt-list .dir-cont-kkt-chk' : '#dir-cont-social-list .dir-cont-soc-chk';\n    document.querySelectorAll(sel).forEach(el => { el.checked = !!checked; });\n    if (kind === 'kkt') {\n        const modeSel = document.getElementById('dir-cont-kkt-mode');\n        if (modeSel) {\n            if (checked) {\n                modeSel.value = 'selected_only';\n            } else if (modeSel.value === 'auto') {\n                modeSel.value = 'selected_only';\n            }\n        }\n    }\n    onDirContinuityControlChange();\n}\n\nfunction onDirContinuityControlChange() {\n    const carryEl = document.getElementById('dir-carry-over-records');\n    const carryOver = carryEl ? !!carryEl.checked : (appState.settings.carryOverPrevRecords !== false);\n    const carryBanner = document.getElementById('dir-carry-banner');\n    const carryDesc = document.getElementById('dir-carry-desc');\n    const detEl = document.getElementById('dir-cont-details');\n    if (carryBanner) carryBanner.classList.toggle('off', !carryOver);\n    if (carryDesc) {\n        carryDesc.textContent = carryOver\n            ? '已开启：保留并延续上一轮各 App 记录内容（新动态置顶，微信/Bubble 继续累积）'\n            : '已关闭：生成本轮不显示上一轮的任何记录（仅展示本轮新生成内容，旧轮存档不受影响）';\n    }\n    if (detEl) {\n        detEl.style.display = carryOver ? 'block' : 'none';\n        if (!carryOver) detEl.open = false;\n    }\n\n    const en = carryOver && !!document.getElementById('dir-cont-enabled')?.checked;\n    const ar = !!document.getElementById('dir-cont-antirepeat')?.checked;\n    const kktMode = document.getElementById('dir-cont-kkt-mode')?.value || 'auto';\n    const srcSel = document.getElementById('dir-cont-source-select');\n    const srcIdx = srcSel ? parseInt(srcSel.value, 10) : -1;\n    const rounds = Array.isArray(appState.continuityRounds) ? appState.continuityRounds : [];\n    const srcRound = (srcIdx >= 0 && rounds[srcIdx]) ? rounds[srcIdx] : null;\n\n    const bodyEl = document.getElementById('dir-cont-body');\n    const arWrap = document.getElementById('dir-cont-ar-wrap');\n    const kktList = document.getElementById('dir-cont-kkt-list');\n    if (bodyEl) bodyEl.style.display = en ? 'flex' : 'none';\n    if (arWrap) arWrap.style.opacity = en ? '1' : '0.4';\n    if (kktList) kktList.style.opacity = kktMode === 'none' ? '0.45' : '1';\n\n    const sumEl = document.getElementById('dir-cont-summary');\n    if (sumEl) {\n        if (!en) {\n            sumEl.innerText = '▾ 🔗 上一轮继承与防重（已关闭 · 本轮不发旧手机内容）';\n        } else {\n            const kCnt = document.querySelectorAll('#dir-cont-kkt-list .dir-cont-kkt-chk:checked').length;\n            const sCnt = document.querySelectorAll('#dir-cont-social-list .dir-cont-soc-chk:checked').length;\n            const srcTxt = srcRound ? `源:第${srcRound.roundNumber}轮` : '无上一轮';\n            const kTxt = !srcRound\n                ? ''\n                : (kktMode === 'none'\n                    ? ' · 群全换新'\n                    : (kCnt > 0 ? ` · 续${kCnt}群` : (kktMode === 'selected_only' ? ' · 群全换新' : ' · 群智能')));\n            const sTxt = (srcRound && sCnt > 0) ? ` · 续${sCnt}个Ins/X` : '';\n            const arTxt = ar ? ' · 防重开' : ' · 无防重';\n            sumEl.innerText = `▾ 🔗 上一轮继承与防重（${srcTxt}${kTxt}${sTxt}${arTxt}）`;\n        }\n    }\n}\n\nfunction collectDirectionContinuityChoice() {\n    const carryEl = document.getElementById('dir-carry-over-records');\n    const carryOver = carryEl ? !!carryEl.checked : (appState.settings.carryOverPrevRecords !== false);\n    const enabled = carryOver && !!document.getElementById('dir-cont-enabled')?.checked;\n    const antiRepeat = !!document.getElementById('dir-cont-antirepeat')?.checked;\n    const kktMode = document.getElementById('dir-cont-kkt-mode')?.value || 'auto';\n    const srcSel = document.getElementById('dir-cont-source-select');\n    const parsedSrc = srcSel ? parseInt(srcSel.value, 10) : -1;\n    const sourceRoundIndex = Number.isInteger(parsedSrc) ? parsedSrc : -1;\n    const selectedKktIndices = [];\n    document.querySelectorAll('#dir-cont-kkt-list .dir-cont-kkt-chk:checked').forEach(el => {\n        const n = parseInt(el.value, 10);\n        if (!Number.isNaN(n)) selectedKktIndices.push(n);\n    });\n    const selectedSocialItems = [];\n    document.querySelectorAll('#dir-cont-social-list .dir-cont-soc-chk:checked').forEach(el => {\n        const key = el.getAttribute('data-key');\n        const idx = parseInt(el.value, 10);\n        if (key && !Number.isNaN(idx)) selectedSocialItems.push({ key, idx });\n    });\n    return { carryOver, enabled, antiRepeat, kktMode, sourceRoundIndex, selectedKktIndices, selectedSocialItems };\n}\n\nfunction closeDirectionModal() {\n    const modal = document.getElementById('s26-dir-modal');\n    if (modal) modal.classList.remove('open');\n}\n\nfunction confirmDirectionGenerate() {\n    const { mode, moduleKey } = pendingGenRequest;\n    const pickedFloor = getSelectedDirectionFloor();\n    const continuityChoice = collectDirectionContinuityChoice();\n    if (mode === 'single' && moduleKey) {\n        const singleText = document.getElementById('dir-single-input').value.trim();\n        closeDirectionModal();\n        postToHost({\n            type: 'S26_REGEN_SINGLE',\n            moduleKey,\n            targetFloor: pickedFloor,\n            continuityChoice,\n            direction: singleText ? { singleText } : null\n        });\n    } else if (mode === 'reroll') {\n        const overall = document.getElementById('dir-overall-input').value.trim();\n        const perModule = {};\n        document.querySelectorAll('#dir-perapp-list input[data-mod-dir]').forEach(inp => {\n            const k = inp.getAttribute('data-mod-dir');\n            const v = inp.value.trim();\n            if (k && v) perModule[k] = v;\n        });\n        closeDirectionModal();\n        const hasDir = overall || Object.keys(perModule).length > 0;\n        postToHost({\n            type: 'S26_REROLL_ROUND',\n            targetFloor: pickedFloor,\n            continuityChoice,\n            direction: hasDir ? { overall, perModule } : null\n        });\n    } else {\n        const overall = document.getElementById('dir-overall-input').value.trim();\n        const perModule = {};\n        document.querySelectorAll('#dir-perapp-list input[data-mod-dir]').forEach(inp => {\n            const k = inp.getAttribute('data-mod-dir');\n            const v = inp.value.trim();\n            if (k && v) perModule[k] = v;\n        });\n        closeDirectionModal();\n        const hasDir = overall || Object.keys(perModule).length > 0;\n        postToHost({\n            type: 'S26_GENERATE_ALL',\n            targetFloor: pickedFloor,\n            continuityChoice,\n            direction: hasDir ? { overall, perModule } : null\n        });\n    }\n}\n\nfunction requestGenerateAll() {\n    openDirectionModal('all');\n}\n\nfunction requestRegen(moduleKey) {\n    openDirectionModal('single', moduleKey);\n}\n\nfunction isApiConfigured(s) {\n    if (!s.model) return false;\n    if (s.apiMode === 'st_follow') return true;\n    return !!(s.baseUrl && s.apiKey);\n}\n\nfunction updateGeneratingUI() {\n    const genBtn = document.getElementById('qc-gen-btn');\n    const statusText = document.getElementById('qc-status-text');\n    const s = appState.settings;\n    const configured = isApiConfigured(s);\n\n    const pillInfo = document.getElementById('qc-dock-pill-info');\n    if (genBtn) {\n        genBtn.disabled = appState.isGenerating;\n        genBtn.innerText = appState.isGenerating ? '⏳ 生成中...' : '✨ 生成本轮';\n    }\n    if (pillInfo) {\n        if (appState.isGenerating) {\n            pillInfo.innerText = '生成中';\n        } else if (!configured) {\n            pillInfo.innerText = '未配API';\n        } else {\n            const meta = appState.historyMeta || { total: 0, cursor: -1 };\n            if (meta.total > 0) {\n                const isLatest = meta.cursor < 0 || meta.cursor >= meta.total - 1;\n                const displayIdx = isLatest ? meta.total : (meta.cursor + 1);\n                pillInfo.innerText = isLatest ? `第 ${displayIdx}/${meta.total} 轮` : `历史 ${displayIdx}/${meta.total}`;\n            } else {\n                pillInfo.innerText = '已就绪';\n            }\n        }\n    }\n    if (statusText) {\n        if (appState.isGenerating) {\n            statusText.innerText = appState.regenTarget ? `正在单独刷新 ${appState.regenTarget}...` : '正在生成本轮手机动态...';\n        } else if (!configured) {\n            statusText.innerText = '⚠️ 请先点“⚙️ 设置”配置API';\n        } else {\n            const modeTag = s.apiMode === 'st_follow' ? '跟随酒馆' : '独立API';\n            const bb = appState.memoryInfo?.baibaiReady ? '柏宝书' : '正文';\n            statusText.innerText = `✅ ${s.model} (${modeTag}·${bb})`;\n        }\n    }\n    document.querySelectorAll('.nav-regen, .cal-regen-btn, .kt-mini-hdr-btn, .kt-detail-icon-btn, .qc-ping-btn, .wb-msg-ping-btn').forEach(btn => btn.classList.remove('spinning'));\n    const isWbDmGen = !!(appState.isGenerating && appState.regenTarget === 'wb_dm');\n    document.getElementById('btn-wb-dm-receive')?.classList.toggle('spinning', isWbDmGen);\n    document.getElementById('btn-wb-dm-room-ping')?.classList.toggle('spinning', isWbDmGen);\n    document.getElementById('wb-dm-loading-card')?.classList.toggle('show', isWbDmGen);\n    document.getElementById('wb-dm-typing')?.classList.toggle('open', isWbDmGen);\n    const wbSendBtn = document.getElementById('btn-wb-dm-send');\n    if (wbSendBtn) wbSendBtn.disabled = !!appState.isGenerating;\n    const isKtReplying = !!(appState.isGenerating && (appState.regenTarget === 'kt_reply' || appState.regenTarget === 'char_ping'));\n    const isCharPinging = !!(appState.isGenerating && appState.regenTarget === 'char_ping');\n    const isBbReplying = !!(appState.isGenerating && appState.regenTarget === 'bb_reply');\n    const deskPingBtn = document.getElementById('qc-char-ping-btn');\n    if (deskPingBtn) {\n        deskPingBtn.disabled = !!appState.isGenerating;\n        deskPingBtn.classList.toggle('spinning', isCharPinging);\n    }\n    if (statusText && isCharPinging) {\n        statusText.innerText = '💌 正在等 TA 主动发消息过来...';\n    }\n    document.getElementById('bb-send-btn')?.classList.toggle('replying', isBbReplying);\n    document.getElementById('bb-typing-bar')?.classList.toggle('open', isBbReplying);\n    document.getElementById('btn-bb-drop-wave')?.classList.toggle('spinning', isBbReplying);\n    document.getElementById('kt-send-btn')?.classList.toggle('replying', isKtReplying);\n    document.getElementById('kt-typing-bar')?.classList.toggle('open', isKtReplying);\n    if (appState.isGenerating && appState.regenTarget) {\n        if (appState.regenTarget === 'kt_single') document.getElementById('btn-kt-single-gen')?.classList.add('spinning');\n        else if (appState.regenTarget === 'char_ping') {\n            document.getElementById('btn-kt-char-ping')?.classList.add('spinning');\n            document.getElementById('btn-kt-active-ping')?.classList.add('spinning');\n        }\n        else if (appState.regenTarget !== 'kt_reply') document.getElementById(`regen-btn-${appState.regenTarget}`)?.classList.add('spinning');\n    }\n}\n\n// 接收宿主消息\nwindow.addEventListener('message', (event) => {\n    const msg = event.data;\n    if (!msg || msg.source !== 's26cnp-host') return;\n\n    if (msg.type === 'RESET_TO_DESKTOP') {\n        openApp('desktop-page');\n        return;\n    }\n    if (msg.type === 'LOCK_SHELL_HEIGHT' && typeof msg.height === 'number' && msg.height > 300) {\n        const px = msg.height + 'px';\n        document.documentElement.style.height = px;\n        document.body.style.height = px;\n        const shell = document.querySelector('.s26-ultra');\n        if (shell) {\n            shell.style.height = px;\n            shell.style.minHeight = px;\n        }\n        return;\n    }\n    if (msg.type === 'SYNC_STATE') {\n        if (msg.settings) appState.settings = { ...appState.settings, ...msg.settings };\n        if (msg.assets) appState.assets = { ...appState.assets, ...msg.assets };\n        if (Array.isArray(msg.builtinStickers)) appState.builtinStickers = msg.builtinStickers;\n        if (msg.defaultRule) appState.defaultRule = msg.defaultRule;\n        if (msg.phoneData) appState.phoneData = msg.phoneData;\n        if (msg.ktStore) {\n            appState.ktStore = msg.ktStore;\n            if (activeKakaoContactId && !(appState.ktStore.contacts || []).some(c => c && c.id === activeKakaoContactId)) {\n                closeKakaoChat();\n            }\n        }\n        if (msg.bubbleStore) {\n            appState.bubbleStore = msg.bubbleStore;\n            if (typeof activeBubbleChannelId !== 'undefined' && activeBubbleChannelId && !(appState.bubbleStore.channels || []).some(c => c && c.id === activeBubbleChannelId)) {\n                closeBubbleChannel();\n            }\n        }\n        if (msg.weiboDmStore) {\n            appState.weiboDmStore = msg.weiboDmStore;\n        }\n        if (msg.seenApps && typeof msg.seenApps === 'object') appState.seenApps = { tq: false, kt: false, pn: false, ins: false, tw: false, tk: false, yt: false, ...msg.seenApps };\n        if (msg.modalOpen) {\n            const activePage = document.querySelector('.app-page.active');\n            if (activePage?.id && activePage.id !== 'desktop-page' && activePage.id !== 'settings-page') {\n                const activePrefix = activePage.id.split('-')[0];\n                if (['tq', 'kt', 'pn', 'ins', 'tw', 'tk', 'yt'].includes(activePrefix) && !appState.seenApps[activePrefix]) markAppSeenLocalAndHost(activePrefix);\n            }\n        }\n        if (msg.userName) appState.userName = msg.userName;\n        if (typeof msg.charName === 'string') appState.charName = msg.charName;\n        if (msg.memoryInfo) appState.memoryInfo = msg.memoryInfo;\n        if (msg.historyMeta) appState.historyMeta = msg.historyMeta;\n        if (Array.isArray(msg.continuityRounds)) appState.continuityRounds = msg.continuityRounds;\n        if (typeof msg.isGenerating === 'boolean') appState.isGenerating = msg.isGenerating;\n        appState.regenTarget = msg.regenTarget || null;\n        applyDarkModeToDOM();\n        applyShellThemeToDOM();\n        applyCalAccentToDOM();\n        renderAllPhoneData();\n        renderHistoryBar();\n        renderSettingsUI();\n        updateGeneratingUI();\n    } else if (msg.type === 'STREAM_PROGRESS') {\n        if (appState.isGenerating) {\n            if (msg.text && document.getElementById('qc-status-text')) document.getElementById('qc-status-text').innerText = msg.text;\n            if (msg.pillText && document.getElementById('qc-dock-pill-info')) document.getElementById('qc-dock-pill-info').innerText = msg.pillText;\n        }\n    } else if (msg.type === 'SWITCH_ACTIVE_KT_CONTACT') {\n        if (msg.contactId) { activeKakaoContactId = msg.contactId; if (document.getElementById('kt-detail')?.classList.contains('active')) openKakaoChat(msg.contactId, false); }\n    } else if (msg.type === 'KT_STORY_FLOORS_LIST') {\n        ktSyncFloorCache = Array.isArray(msg.floors) ? msg.floors : [];\n        selectedSyncFloorSet.clear();\n        const firstWithBubbles = ktSyncFloorCache.find(f => Number(f.bubbleCount || 0) > 0);\n        if (firstWithBubbles) selectedSyncFloorSet.add(firstWithBubbles.floor);\n        renderKtSyncFloorList();\n    } else if (msg.type === 'BACKUP_RESULT') {\n        const note = document.getElementById('backup-status-note');\n        if (note && msg.text) { note.style.display = 'block'; note.textContent = msg.text; }\n        if (msg.downloadJson && msg.filename) {\n            try {\n                const blob = new Blob([msg.downloadJson], { type: 'application/json;charset=utf-8' });\n                const url = URL.createObjectURL(blob), a = document.createElement('a');\n                a.href = url; a.download = msg.filename; document.body.appendChild(a); a.click();\n                setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 400);\n            } catch (e) { if (note) note.textContent = '❌ 浏览器阻止了下载：' + (e?.message || e); }\n        }\n    } else if (msg.type === 'KT_PRUNE_RESULT') {\n        if (msg.text && document.getElementById('story-sync-status-note')) document.getElementById('story-sync-status-note').textContent = msg.text;\n        if (msg.text && document.getElementById('qc-status-text')) document.getElementById('qc-status-text').innerText = msg.text;\n    } else if (msg.type === 'S26_PUSH_NOTIFY') {\n        showPushBanner(msg);\n    } else if (msg.type === 'KT_TOAST') {\n        if (msg.text && document.getElementById('qc-status-text')) document.getElementById('qc-status-text').innerText = msg.text;\n        const btn = document.getElementById('btn-kt-sync-story');\n        if (btn && msg.btnText) { btn.textContent = msg.btnText; setTimeout(() => { btn.textContent = '📥 同步'; }, 1800); }\n        if (msg.askForceResync && msg.skippedDeleted > 0) {\n            setTimeout(() => { if (confirm(`检测到近期正文中有 ${msg.skippedDeleted} 条此前删除过的消息未重新同步。\\n是否忽略删除记录，将它们重新同步回来？`)) postToHost({ type: 'S26_KT_SYNC_STORY', forceResync: true }); }, 60);\n        }\n    } else if (msg.type === 'S26_CONTEXT_DEBUG_RESULT') {\n        const box = document.getElementById('context-debug-box');\n        if (box) {\n            box.style.display = 'block';\n            if (msg.error || !msg.debug) {\n                box.textContent = '❌ 检测失败：' + (msg.error || '未知错误');\n            } else {\n                const d = msg.debug;\n                const modeMap = { all_books: '当前角色全部世界书蓝+绿全读', bound_all: '当前角色世界书全读', matched_only: '仅关键词/递归命中读绿灯' };\n                const lines = [];\n                lines.push(`📜 当前规范：${d.isCustomPreset ? '⚠️ ' : '✅ '}${d.activePresetName}`);\n                lines.push(`🎯 严格聚焦已有角色：${d.onlyCharRelated ? '已开启' : '已关闭'} | 🟢 绿灯策略：${modeMap[d.worldInfoGreenMode] || d.worldInfoGreenMode}`);\n                lines.push(`👤 用户人设(${d.userName})：${d.userPersonaLen} 字`);\n                lines.push(`🎭 角色卡(${d.charName})：${d.charLen > 0 ? `✅ ${d.charLen} 字 [${d.charParts}]` : '⚠️ 未读取到内容！'}${d.injectCharPersona ? '' : '（开关已关！）'}`);\n                if (d.charSnippet) lines.push(`   预览：${d.charSnippet.replace(/\\n+/g, ' ')}...`);\n                const bList = (d.bookNames || []).map(bn => `${bn}[${(d.bookSources?.[bn] || []).join('/') || '未知'}]`);\n                lines.push(`📚 发现世界书 (${bList.length} 本)：${bList.length ? bList.join('、') : '⚠️ 未发现任何世界书！'}`);\n                if ((d.failedBooks || []).length) lines.push(`   ❌ 读取失败：${d.failedBooks.join('、')}`);\n                lines.push(`🧩 启用词条统计：共 ${d.totalWiFound} 条（🔵 蓝灯 ${d.totalBlueFound ?? 0} 条 · 🟢 绿灯 ${d.totalGreenFound ?? 0} 条 · 过滤规则 ${(d.skippedMetaEntries || []).length} 条）`);\n                lines.push(`🚫 不读取已关闭条目：${d.skipDisabledWorldInfo !== false ? `已开启（已跳过 ${d.skippedDisabledCount || 0} 条关闭条目）` : '已关闭（当前允许读入关闭条目）'}`);\n                if ((d.skippedDisabledEntries || []).length) lines.push(`   已跳过条目：${d.skippedDisabledEntries.slice(0, 8).map(x => x.name).join('、')}${d.skippedDisabledEntries.length > 8 ? ' 等' : ''}`);\n                lines.push(`✅ 本轮实际注入 ${d.matchedEntries.length} 条（合计 ${d.totalInjectedWiChars || 0} 字）：`);\n                if (d.matchedEntries.length) {\n                    d.matchedEntries.slice(0, 24).forEach(e => {\n                        const dot = e.isConstant ? '🔵' : '🟢';\n                        lines.push(`   ${dot} [${e.reason}] ${e.name} (${e.source}, ${e.len}字)`);\n                    });\n                    if (d.matchedEntries.length > 24) lines.push(`   • ...其余 ${d.matchedEntries.length - 24} 条`);\n                } else {\n                    lines.push('   （暂未匹配到非规则词条：请确认世界书已开启且词条未关闭）');\n                }\n                if ((d.droppedByBudget || []).length) {\n                    lines.push(`⚠️ 因预算未装下的词条 (${d.droppedByBudget.length} 条)：${d.droppedByBudget.map(x => `${x.name}(${x.reason})`).join('、')}`);\n                }\n                if ((d.skippedMetaEntries || []).length) {\n                    lines.push(`🧹 自动跳过的格式/文风规则词条：${d.skippedMetaEntries.map(x => x.name).join('、')}`);\n                }\n                if ((d.bbNpcNames || []).length) lines.push(`📖 柏宝书NPC：${d.bbNpcNames.join('、')}`);\n                if (d.hasManualNpc) lines.push('✍️ 已附带手动补充 NPC 设定');\n                box.textContent = lines.join('\\n');\n            }\n        }\n        return;\n    }\n    if (msg.type === 'GENERATION_STATUS') {\n        appState.isGenerating = !!msg.isGenerating;\n        appState.regenTarget = msg.regenTarget || null;\n        updateGeneratingUI();\n        if (msg.error) {\n            const box = document.getElementById('api-status-msg');\n            if (box) box.innerText = '❌ ' + msg.error;\n            const st = document.getElementById('qc-status-text');\n            if (st) st.innerText = '❌ ' + String(msg.error || '生成失败').slice(0, 60);\n        }\n    } else if (msg.type === 'MODELS_RESULT') {\n        const btn = document.getElementById('btn-fetch-models');\n        btn.innerText = '拉取模型';\n        btn.disabled = false;\n        const sel = document.getElementById('cfg-model-select');\n        if (msg.error) {\n            document.getElementById('api-status-msg').innerText = '❌ 拉取模型失败：' + msg.error;\n        } else {\n            const list = msg.models || [];\n            sel.innerHTML = `<option value=\"\">-- 共拉取 ${list.length} 个模型，点击选择 --</option>` +\n                list.map(m => `<option value=\"${escapeHtml(m)}\">${escapeHtml(m)}</option>`).join('');\n            document.getElementById('api-status-msg').innerText = `✅ 成功拉取 ${list.length} 个可用模型！`;\n        }\n    } else if (msg.type === 'TEST_RESULT') {\n        const badge = document.getElementById('api-test-badge');\n        const box = document.getElementById('api-status-msg');\n        if (msg.ok) {\n            badge.innerText = `✅ ${msg.ms}ms`;\n            box.innerText = `✅ 连接成功！响应：${msg.reply}`;\n        } else {\n            badge.innerText = '❌ 失败';\n            box.innerText = `❌ 连接失败：${msg.error}`;\n        }\n    } else if (msg.type === 'FACTORY_RESET_DONE') {\n        expandedStickerGroupId = '';\n        stickerBatchMode = false;\n        selectedStickerIndices.clear();\n        isBuiltinGridExpanded = false;\n        activeKakaoContactId = '';\n        ktManageMode = false;\n        ktHomeBatchMode = false;\n        selectedKtContactIds.clear();\n        updateKtHomeBatchUI();\n        activeBubbleChannelId = '';\n        document.getElementById('kt-detail')?.classList.remove('active');\n        document.getElementById('bb-detail')?.classList.remove('active');\n        closeDirectionModal();\n        cancelFactoryReset();\n        const btn = document.getElementById('btn-exec-factory-reset');\n        if (btn) btn.innerText = '确认彻底恢复出厂';\n        const modSel = document.getElementById('cfg-model-select');\n        if (modSel) modSel.innerHTML = '<option value=\"\">-- 点击上方拉取模型 --</option>';\n        const badge = document.getElementById('api-test-badge');\n        if (badge) badge.innerText = '未测试';\n        const apiMsg = document.getElementById('api-status-msg');\n        if (apiMsg) apiMsg.innerText = '✅ 已恢复出厂设置，请重新填写 API 连接与模型。';\n        const status = document.getElementById('factory-reset-status');\n        if (status) {\n            status.style.display = 'block';\n            status.innerText = '✅ 已彻底清空所有设置、美化、表情包与全部聊天存档并恢复出厂！请前往「🔌 API连接」重新配置接口。';\n        }\n    }\n});\n\n// 移动端输入框聚焦防遮挡\ndocument.addEventListener('focusin', (e) => {\n    const tag = e.target?.tagName;\n    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {\n        postToHost({ type: 'S26_INPUT_FOCUS', focused: true });\n        const setPage = document.getElementById('settings-page');\n        const setBody = document.querySelector('.set-body');\n        if (setBody) setBody.style.paddingBottom = '460px';\n        setTimeout(() => {\n            try {\n                if (setPage && setPage.classList.contains('active') && setBody && setBody.contains(e.target)) {\n                    const rect = e.target.getBoundingClientRect();\n                    setBody.scrollBy({ top: rect.top - 180, behavior: 'smooth' });\n                } else {\n                    e.target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });\n                }\n            } catch {}\n        }, 240);\n    }\n});\n\ndocument.addEventListener('focusout', (e) => {\n    const tag = e.target?.tagName;\n    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {\n        setTimeout(() => {\n            const activeTag = document.activeElement?.tagName;\n            if (activeTag !== 'INPUT' && activeTag !== 'TEXTAREA' && activeTag !== 'SELECT') {\n                postToHost({ type: 'S26_INPUT_FOCUS', focused: false });\n                const setBody = document.querySelector('.set-body');\n                if (setBody) setBody.style.paddingBottom = '36px';\n            }\n        }, 150);\n    }\n});\n\nopenApp('desktop-page');\npostToHost({ type: 'S26_IFRAME_READY' });\n</script>\n</body>\n</html>";
}

const EXT_NAME = 'S26-CN-Ent-Phone-Pro';
const LS_SETTINGS_KEY = 's26cnp_phone_sidecar_settings_v1';
const LS_ORB_POS_KEY = 's26cnp_phone_sidecar_orb_pos_v1';
const IDB_NAME = 'S26CnEntPhoneProDB_v1';
const IDB_STORE = 'chatStates';
const IDB_ASSETS_STORE = 'globalAssets';

const DEFAULT_KT_THEME_HOST = {
    presetId: 'kkt_sky', color1: '#EDEDED', color2: '#E7E9ED', bgUrl: '', veilOpacity: 6, bgBlur: 0, fontSize: 13.5, activeProfileId: '',
    bubbleShape: 'classic', bubbleCustomEnabled: false, bubblePresetId: 'classic_kkt',
    meBubbleColor: '#95EC69', meTextColor: '#191919', charBubbleColor: '#FFFFFF', charTextColor: '#191919',
    otherBubbleColor: '#FFFFFF', otherTextColor: '#191919', bubbleAutoText: true, bubbleOpacity: 98
};

const DEFAULT_SETTINGS = {
    autoGenerate: false,
    showOrb: true,
    apiMode: 'custom',
    useStProxy: true,
    enableStream: true,
    baseUrl: 'https://api.openai.com/v1',
    apiKey: '',
    model: '',
    temperature: 0.85,
    maxTokens: 16384,
    recentFloors: 2,
    autoSyncStoryToKt: true,
    autoPruneDeletedStoryBubbles: true,
    injectUserPersona: true,
    useCustomPersona: false,
    customPersonaText: '',
    injectCharPersona: true,
    injectCharMesExample: true,
    useCustomCharPersona: false,
    customCharPersonaText: '',
    injectNpcPersona: true,
    useCustomNpcPersona: false,
    customNpcPersonaText: '',
    onlyCharRelated: true,
    worldInfoGreenMode: 'all_books',
    includeGlobalWorldbooks: false,
    skipDisabledWorldInfo: true,
    customPromptSlots: [
        { id: 'slot_head_1', name: '前置槽位 1', position: 'head', enabled: false, content: '' },
        { id: 'slot_head_2', name: '前置槽位 2', position: 'head', enabled: false, content: '' },
        { id: 'slot_head_3', name: '前置槽位 3', position: 'head', enabled: false, content: '' },
        { id: 'slot_tail_1', name: '后置槽位 1', position: 'tail', enabled: false, content: '' },
        { id: 'slot_tail_2', name: '后置槽位 2', position: 'tail', enabled: false, content: '' }
    ],
    carryOverPrevRecords: true,
    continuityEnabled: true,
    continuitySendAntiRepeat: true,
    continuityKktDefaultMode: 'auto',
    continuityTrackedAccounts: '',
    darkMode: false,
    enableBuiltinStickers: true,
    disabledBuiltinIds: [],
    enabledModules: {
        calendar: true,
        tq: true,
        kt: true,
        pn: true,
        ins: true,
        tw: true,
        tk: true,
        yt: true
    },
    activePresetId: 'default',
    presets: [],
    activeApiProfileId: '',
    apiProfiles: [],
    fontUrl: '',
    fontFamily: '',
    fontWeight: 'normal',
    wallpaperUrl: '',
    shellCustomEnabled: false,
    shellPresetId: 'default',
    shellFillType: 'gradient',
    shellStatusColor1: '#ffb7c5',
    shellStatusColor2: '#a2c2ff',
    shellBorderColor: '#f2e1e4',
    shellFgMode: 'auto',
    shellStatusOpacity: 92,
    shellDividerMode: 'default',
    shellDividerColor: '#ffffff',
    calAccentEnabled: false,
    calAccentColor: '#ff3b30',
    activeThemeProfileId: '',
    ktTheme: { ...DEFAULT_KT_THEME_HOST }
};

function emptyPhoneData() {
    return { calendar: {}, tq: [], kt_chats: [], pn: [], bubble_drops: [], ins: [], tw: [], tk: [], yt: [] };
}

function hasAnyPhoneData(d) {
    if (!d || typeof d !== 'object') return false;
    if (d.calendar && d.calendar.date) return true;
    return ['tq', 'kt_chats', 'pn', 'ins', 'tw', 'tk', 'yt'].some(k => Array.isArray(d[k]) && d[k].length > 0);
}

function emptyKtStore() { return { contacts: [], threads: {}, deletedMsgSigs: [], deletedStoryKeys: [], storyRedirects: {} }; }
function emptyBubbleStore() { return { channels: [], threads: {} }; }
function emptyWeiboDmStore() { return { unread: 0, charName: '', messages: [] }; }
function normalizeWeiboDmStore(raw) {
    if (!raw || typeof raw !== 'object') return emptyWeiboDmStore();
    return {
        unread: Math.max(0, Number(raw.unread) || 0),
        charName: String(raw.charName || '').trim(),
        messages: Array.isArray(raw.messages) ? raw.messages.filter(Boolean) : []
    };
}
function cloneWeiboDmStore(store) { return JSON.parse(JSON.stringify(normalizeWeiboDmStore(store))); }
function cloneKtStore(store) {
    const src = (store && typeof store === 'object') ? store : emptyKtStore();
    return JSON.parse(JSON.stringify({
        contacts: Array.isArray(src.contacts) ? src.contacts : [],
        threads: (src.threads && typeof src.threads === 'object') ? src.threads : {},
        deletedMsgSigs: Array.isArray(src.deletedMsgSigs) ? src.deletedMsgSigs : [],
        deletedStoryKeys: Array.isArray(src.deletedStoryKeys) ? src.deletedStoryKeys : [],
        storyRedirects: (src.storyRedirects && typeof src.storyRedirects === 'object') ? src.storyRedirects : {},
        migratedLegacy: !!src.migratedLegacy
    }));
}
function cloneBubbleStore(store) {
    const src = (store && typeof store === 'object') ? store : emptyBubbleStore();
    return JSON.parse(JSON.stringify({
        channels: Array.isArray(src.channels) ? src.channels : [],
        threads: (src.threads && typeof src.threads === 'object') ? src.threads : {}
    }));
}
function freshKtStoreKeepingMeta(store) {
    const src = (store && typeof store === 'object') ? store : emptyKtStore();
    return {
        contacts: [],
        threads: {},
        deletedMsgSigs: Array.isArray(src.deletedMsgSigs) ? [...src.deletedMsgSigs] : [],
        deletedStoryKeys: Array.isArray(src.deletedStoryKeys) ? [...src.deletedStoryKeys] : [],
        storyRedirects: (src.storyRedirects && typeof src.storyRedirects === 'object') ? JSON.parse(JSON.stringify(src.storyRedirects)) : {},
        migratedLegacy: true
    };
}
function getSocialItemDedupSig(key, item) {
    if (!item || typeof item !== 'object') return '';
    const norm = (v) => String(v || '').replace(/\s+/g, '').toLowerCase();
    if (key === 'tw') return `${norm(item.u)}|${norm(item.b).slice(0, 48)}`;
    if (key === 'tq') return `${norm(item.t)}|${norm(item.b).slice(0, 32)}`;
    if (key === 'ins') return `${norm(item.u)}|${norm(item.caption).slice(0, 48)}`;
    if (key === 'tk') return `${norm(item.u)}|${norm(item.caption || item.desc).slice(0, 48)}`;
    if (key === 'yt') return `${norm(item.channel)}|${norm(item.title)}`;
    return JSON.stringify(item).slice(0, 80);
}
function mergeSocialModuleItems(newItems, oldItems, key, maxCount = 24) {
    const out = [];
    const seen = new Set();
    const pushArr = (arr) => {
        if (!Array.isArray(arr)) return;
        for (const it of arr) {
            if (!it || typeof it !== 'object') continue;
            const sig = getSocialItemDedupSig(key, it);
            if (sig && seen.has(sig)) continue;
            if (sig) seen.add(sig);
            out.push(it);
            if (out.length >= maxCount) return;
        }
    };
    pushArr(newItems);
    if (out.length < maxCount) pushArr(oldItems);
    return out;
}
function syncActiveRoundStores(rounds = currentRounds, ktStore = currentKtStore, bubbleStore = currentBubbleStore) {
    if (!Array.isArray(rounds) || rounds.length === 0) return;
    const idx = roundCursor >= 0 ? Math.min(roundCursor, rounds.length - 1) : (rounds.length - 1);
    if (rounds[idx]) {
        rounds[idx].ktStore = cloneKtStore(ktStore);
        rounds[idx].bubbleStore = cloneBubbleStore(bubbleStore);
    }
}
function emptySeenApps() { return { tq: false, kt: false, pn: false, ins: false, tw: false, tk: false, yt: false }; }
function allSeenApps() { return { tq: true, kt: true, pn: true, ins: true, tw: true, tk: true, yt: true }; }
function emptyAssets() {
    return { wallpaperDataUrl: '', ktBgDataUrl: '', ktThemeProfiles: [], customAvatars: {}, customStickers: [], stickerGroups: [{ id: 'default', name: '默认分组', enabled: true }], themeProfiles: [] };
}

let settings = loadSettings();
let globalAssets = emptyAssets();
let currentChatKey = '';
let loadedChatKey = '';
let ensureSyncInFlight = null;
let currentPhoneData = emptyPhoneData();
let currentHistoryIndex = { recentTopics: [] };
let currentRounds = [];
let currentKtStore = emptyKtStore();
let currentBubbleStore = emptyBubbleStore(); currentWeiboDmStore = emptyWeiboDmStore();
let currentWeiboDmStore = emptyWeiboDmStore();
let currentSeenApps = emptySeenApps();
let roundCursor = -1; // -1 表示最新轮
let isGenerating = false;
let regenTarget = null;
let lastTriggeredSignature = '';
let iframeReady = false;
let unreadCount = 0;

// --- 本地设置存储 ---
function loadSettings() {
    try {
        const raw = localStorage.getItem(LS_SETTINGS_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            const merged = {
                ...DEFAULT_SETTINGS,
                ...parsed,
                enabledModules: { ...DEFAULT_SETTINGS.enabledModules, ...(parsed.enabledModules || {}) },
                presets: Array.isArray(parsed.presets) ? parsed.presets : [],
                ktTheme: { ...DEFAULT_KT_THEME_HOST, ...(parsed.ktTheme || {}) },
                customPromptSlots: Array.isArray(parsed.customPromptSlots) ? parsed.customPromptSlots : DEFAULT_SETTINGS.customPromptSlots.map(s => ({ ...s }))
            };
            merged.maxTokens = Math.min(Math.max(1024, Number(merged.maxTokens) || 16384), 65536);
            return merged;
        }
    } catch (e) {
        console.warn('[S26-CN-Phone-Pro] 读取本地设置失败:', e);
    }
    return JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
}

function saveSettings() {
    try {
        localStorage.setItem(LS_SETTINGS_KEY, JSON.stringify(settings));
    } catch (e) {
        console.warn('[S26-CN-Phone-Pro] 保存本地设置失败:', e);
    }
}

function isApiReady() {
    if (!settings.model) return false;
    if (settings.apiMode === 'st_follow') return true;
    return !!settings.baseUrl;
}

// --- IndexedDB 分卡/分聊天独立存储 + 全局美化资源存储 ---
function openIDB() {
    return new Promise((resolve, reject) => {
        if (!window.indexedDB) {
            reject(new Error('IndexedDB unavailable'));
            return;
        }
        const req = indexedDB.open(IDB_NAME, 2);
        req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains(IDB_STORE)) {
                db.createObjectStore(IDB_STORE, { keyPath: 'chatKey' });
            }
            if (!db.objectStoreNames.contains(IDB_ASSETS_STORE)) {
                db.createObjectStore(IDB_ASSETS_STORE, { keyPath: 'id' });
            }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}

async function readGlobalAssets() {
    try {
        const db = await openIDB();
        return await new Promise((resolve) => {
            const tx = db.transaction(IDB_ASSETS_STORE, 'readonly');
            const req = tx.objectStore(IDB_ASSETS_STORE).get('main');
            req.onsuccess = () => {
                const res = req.result;
                if (res) {
                    resolve({
                        wallpaperDataUrl: res.wallpaperDataUrl || '',
                        ktBgDataUrl: res.ktBgDataUrl || '',
                        ktThemeProfiles: Array.isArray(res.ktThemeProfiles) ? res.ktThemeProfiles : [],
                        customAvatars: (res.customAvatars && typeof res.customAvatars === 'object') ? res.customAvatars : {},
                        customStickers: Array.isArray(res.customStickers) ? res.customStickers : [],
                        stickerGroups: Array.isArray(res.stickerGroups) && res.stickerGroups.length
                            ? res.stickerGroups
                            : [{ id: 'default', name: '默认分组', enabled: true }],
                        themeProfiles: Array.isArray(res.themeProfiles) ? res.themeProfiles : []
                    });
                } else {
                    resolve(emptyAssets());
                }
            };
            req.onerror = () => resolve(emptyAssets());
        });
    } catch {
        return emptyAssets();
    }
}

async function writeGlobalAssets(assets) {
    globalAssets = {
        wallpaperDataUrl: assets?.wallpaperDataUrl || '',
        ktBgDataUrl: assets?.ktBgDataUrl || '',
        ktThemeProfiles: Array.isArray(assets?.ktThemeProfiles) ? assets.ktThemeProfiles : [],
        customAvatars: (assets?.customAvatars && typeof assets.customAvatars === 'object') ? assets.customAvatars : {},
        customStickers: Array.isArray(assets?.customStickers) ? assets.customStickers : [],
        stickerGroups: Array.isArray(assets?.stickerGroups) && assets.stickerGroups.length
            ? assets.stickerGroups
            : [{ id: 'default', name: '默认分组', enabled: true }],
        themeProfiles: Array.isArray(assets?.themeProfiles) ? assets.themeProfiles : []
    };
    try {
        const db = await openIDB();
        await new Promise((resolve, reject) => {
            const tx = db.transaction(IDB_ASSETS_STORE, 'readwrite');
            tx.objectStore(IDB_ASSETS_STORE).put({ id: 'main', ...globalAssets, updatedAt: Date.now() });
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    } catch (e) {
        console.warn('[S26-CN-Phone-Pro] 保存壁纸/表情包资源失败:', e);
    }
}

async function readChatRecord(chatKey) {
    const empty = { phoneData: emptyPhoneData(), historyIndex: { recentTopics: [] }, rounds: [], ktStore: emptyKtStore(), bubbleStore: emptyBubbleStore(), weiboDmStore: emptyWeiboDmStore(), seenApps: emptySeenApps() };
    if (!chatKey) return empty;
    try {
        const db = await openIDB();
        return await new Promise((resolve) => {
            const tx = db.transaction(IDB_STORE, 'readonly');
            const req = tx.objectStore(IDB_STORE).get(chatKey);
            req.onsuccess = () => {
                const res = req.result;
                if (res && res.phoneData) {
                    const rounds = Array.isArray(res.rounds) ? res.rounds : [];
                    const latestRoundSeen = rounds.length > 0 ? rounds[rounds.length - 1]?.seenApps : null;
                    resolve({
                        phoneData: { ...emptyPhoneData(), ...res.phoneData },
                        historyIndex: res.historyIndex || { recentTopics: [] },
                        rounds,
                        ktStore: {
                            contacts: Array.isArray(res.ktStore?.contacts) ? res.ktStore.contacts : [],
                            threads: (res.ktStore?.threads && typeof res.ktStore.threads === 'object') ? res.ktStore.threads : {},
                            deletedMsgSigs: Array.isArray(res.ktStore?.deletedMsgSigs) ? res.ktStore.deletedMsgSigs : [],
                            deletedStoryKeys: Array.isArray(res.ktStore?.deletedStoryKeys) ? res.ktStore.deletedStoryKeys : [],
                            storyRedirects: (res.ktStore?.storyRedirects && typeof res.ktStore.storyRedirects === 'object') ? res.ktStore.storyRedirects : {}
                        },
                        bubbleStore: { channels: Array.isArray(res.bubbleStore?.channels) ? res.bubbleStore.channels : [], threads: (res.bubbleStore?.threads && typeof res.bubbleStore.threads === 'object') ? res.bubbleStore.threads : {} },
                        weiboDmStore: normalizeWeiboDmStore(res.weiboDmStore),
                        seenApps: { ...emptySeenApps(), ...(res.seenApps || latestRoundSeen || {}) }
                    });
                } else resolve(empty);
            };
            req.onerror = () => resolve(empty);
        });
    } catch {
        try {
            const raw = localStorage.getItem('s26cnp_chat_' + chatKey);
            if (raw) {
                const parsed = JSON.parse(raw);
                const rounds = Array.isArray(parsed.rounds) ? parsed.rounds : [];
                const latestRoundSeen = rounds.length > 0 ? rounds[rounds.length - 1]?.seenApps : null;
                return {
                    phoneData: { ...emptyPhoneData(), ...(parsed.phoneData || {}) },
                    historyIndex: parsed.historyIndex || { recentTopics: [] },
                    rounds,
                    ktStore: { ...emptyKtStore(), ...(parsed.ktStore || {}), deletedStoryKeys: Array.isArray(parsed.ktStore?.deletedStoryKeys) ? parsed.ktStore.deletedStoryKeys : [], storyRedirects: (parsed.ktStore?.storyRedirects && typeof parsed.ktStore.storyRedirects === 'object') ? parsed.ktStore.storyRedirects : {} },
                    bubbleStore: { channels: Array.isArray(parsed.bubbleStore?.channels) ? parsed.bubbleStore.channels : [], threads: (parsed.bubbleStore?.threads && typeof parsed.bubbleStore.threads === 'object') ? parsed.bubbleStore.threads : {} },
                    weiboDmStore: normalizeWeiboDmStore(parsed.weiboDmStore),
                    seenApps: { ...emptySeenApps(), ...(parsed.seenApps || latestRoundSeen || {}) }
                };
            }
        } catch {}
        return empty;
    }
}

async function writeChatRecord(chatKey, phoneData, historyIndex, rounds = currentRounds, ktStore = currentKtStore, seenApps = currentSeenApps, { allowUnloaded = false, bubbleStore = currentBubbleStore, weiboDmStore = currentWeiboDmStore } = {}) {
    if (!chatKey) return;
    if (!allowUnloaded && loadedChatKey !== chatKey) {
        console.warn('[S26-CN-Phone-Pro] 拦截未加载完成的写入请求，保护存档不被覆盖:', chatKey, 'loaded:', loadedChatKey);
        return;
    }
    if (rounds === currentRounds && ktStore === currentKtStore && bubbleStore === currentBubbleStore && Array.isArray(rounds) && rounds.length > 0) {
        syncActiveRoundStores(rounds, ktStore, bubbleStore);
    }
    const payload = { chatKey, phoneData, historyIndex, rounds, ktStore, bubbleStore, weiboDmStore, seenApps, updatedAt: Date.now() };
    try {
        const db = await openIDB();
        await new Promise((resolve, reject) => {
            const tx = db.transaction(IDB_STORE, 'readwrite');
            tx.objectStore(IDB_STORE).put(payload);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    } catch {
        try {
            localStorage.setItem('s26cnp_chat_' + chatKey, JSON.stringify(payload));
        } catch {}
    }
}

// --- 获取 SillyTavern 上下文与当前聊天标识 ---
function getSTContext() {
    try {
        if (window.SillyTavern && typeof window.SillyTavern.getContext === 'function') {
            return window.SillyTavern.getContext();
        }
    } catch {}
    return null;
}

// --- 读取当前酒馆用户人设（Persona） ---
function collectUserPersonaContext() {
    const ctx = getSTContext();
    const userName = String(ctx?.name1 || '').trim() || '用户';
    const charName = String(ctx?.name2 || '').trim() || '主角';
    let rawDesc = '';

    try {
        const pus = ctx?.powerUserSettings;
        if (pus && typeof pus.persona_description === 'string' && pus.persona_description.trim()) {
            rawDesc = pus.persona_description.trim();
        }
        if (!rawDesc && pus?.persona_descriptions) {
            const avatarKey = ctx?.chatMetadata?.persona || pus.default_persona || '';
            const entry = avatarKey ? pus.persona_descriptions[avatarKey] : null;
            if (entry && typeof entry.description === 'string' && entry.description.trim()) {
                rawDesc = entry.description.trim();
            }
        }
    } catch {}

    if (!rawDesc) {
        try {
            const domEl = document.getElementById('persona_description');
            if (domEl && typeof domEl.value === 'string' && domEl.value.trim()) {
                rawDesc = domEl.value.trim();
            }
        } catch {}
    }

    if (!rawDesc) {
        return { name: userName, description: '', charCount: 0 };
    }

    let cleanDesc = rawDesc;
    try {
        if (typeof ctx?.substituteParams === 'function') {
            cleanDesc = ctx.substituteParams(cleanDesc);
        }
    } catch {}
    cleanDesc = cleanDesc
        .replace(/\{\{user\}\}/gi, userName)
        .replace(/\{\{char\}\}/gi, charName)
        .trim();

    return { name: userName, description: cleanDesc, charCount: cleanDesc.length };
}

function getEffectiveUserPersonaContext() {
    const base = collectUserPersonaContext();
    if (settings.useCustomPersona) {
        const localDesc = String(settings.customPersonaText || '').trim();
        return { ...base, description: localDesc, charCount: localDesc.length, isCustom: true };
    }
    return { ...base, isCustom: false };
}

// --- 读取当前酒馆角色卡（{{char}} / 群聊成员）人设，防 OOC ---
function normalizeCardMatchName(s) {
    return String(s || '').trim().replace(/[（(][^()（）]*[）)]/g, '').replace(/\s+/g, '').toLowerCase();
}

function cleanCardMacroText(rawText, userName = '用户', charName = '主角', ctx = null, allowStSubstitute = false) {
    let text = String(rawText || '').trim();
    if (!text) return '';
    if (allowStSubstitute && typeof ctx?.substituteParams === 'function') {
        try {
            text = ctx.substituteParams(text);
        } catch {}
    }
    return text
        .replace(/\{\{user\}\}/gi, userName)
        .replace(/\{\{char\}\}/gi, charName)
        .replace(/\{\{random::([\s\S]*?)\}\}/gi, (_, inner) => {
            const choices = String(inner || '').split('::').filter(Boolean);
            return choices.length ? choices[0] : '';
        })
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}

function truncateCardSection(text, maxLen) {
    const s = String(text || '').trim();
    if (!maxLen || s.length <= maxLen) return s;
    return s.slice(0, maxLen).trim() + '…（过长已截断）';
}

function extractSingleCardFields(card, { userName = '用户', ctx = null, isGroupMember = false, includeMesExample = true, descLimit = 5000, exLimit = 1200 } = {}) {
    if (!card || typeof card !== 'object') return null;
    const dataObj = (card.data && typeof card.data === 'object') ? card.data : {};
    const name = String(card.name || dataObj.name || ctx?.name2 || '主角').trim() || '主角';
    const rawDesc = String(card.description || dataObj.description || '').trim();
    const rawPers = String(card.personality || dataObj.personality || '').trim();
    const rawScen = String(card.scenario || dataObj.scenario || '').trim();
    const rawEx = String(card.mes_example || dataObj.mes_example || '').trim();
    const rawDepthPrompt = String(dataObj?.extensions?.depth_prompt?.prompt || card?.extensions?.depth_prompt?.prompt || '').trim();

    const cleanDesc = cleanCardMacroText(rawDesc, userName, name, ctx, !isGroupMember);
    const cleanDepth = (rawDepthPrompt && !META_RULE_ENTRY_RE.test(rawDepthPrompt.slice(0, 80)))
        ? cleanCardMacroText(rawDepthPrompt, userName, name, ctx, !isGroupMember)
        : '';
    const cleanPers = cleanCardMacroText(rawPers, userName, name, ctx, !isGroupMember);
    const cleanScen = cleanCardMacroText(rawScen, userName, name, ctx, !isGroupMember);
    const cleanEx = includeMesExample ? cleanCardMacroText(rawEx, userName, name, ctx, !isGroupMember) : '';

    const parts = [];
    const sections = [];
    const fullSections = [];

    if (cleanDesc) {
        parts.push('描述');
        fullSections.push(`【核心设定】\n${cleanDesc}`);
    }
    if (cleanPers) {
        parts.push('性格');
        fullSections.push(`【性格特征】\n${cleanPers}`);
    }
    if (cleanScen) {
        parts.push('场景');
        fullSections.push(`【当前背景/场景】\n${cleanScen}`);
    }
    if (cleanDepth) {
        parts.push('附注');
        fullSections.push(`【角色卡深层人设/防OOC附注】\n${truncateCardSection(cleanDepth, 1500)}`);
    }

    let coreText = fullSections.join('\n\n');
    const rawCoreLen = coreText.length;
    if (descLimit > 0 && coreText.length > descLimit) {
        coreText = truncateCardSection(coreText, descLimit);
    }
    if (coreText) sections.push(coreText);

    if (cleanEx) {
        parts.push('示例');
        sections.push(`【说话方式与对话示例（把握口癖语气）】\n${truncateCardSection(cleanEx, exLimit)}`);
    }

    const finalText = sections.join('\n\n');
    const rawForEdit = [...fullSections, ...(cleanEx ? [`【说话方式与对话示例】\n${truncateCardSection(cleanEx, 2000)}`] : [])].join('\n\n');
    if (!finalText) return null;

    return {
        name,
        text: finalText,
        rawForEdit,
        parts,
        charCount: rawCoreLen + (cleanEx ? cleanEx.length : 0)
    };
}

function collectCharPersonaContext({ targetNames = null, includeMesExample = (settings.injectCharMesExample !== false), descLimit = 5000, exLimit = 1200 } = {}) {
    const ctx = getSTContext();
    const userName = String(ctx?.name1 || '').trim() || '用户';
    const fallbackName = String(ctx?.name2 || '').trim() || '主角';
    const chars = Array.isArray(ctx?.characters) ? ctx.characters : [];

    // 1) 群聊模式：按成员匹配或读取前 4 位成员卡片
    const isGroup = !!(ctx?.groupId && Array.isArray(ctx?.groups));
    if (isGroup) {
        const group = ctx.groups.find(g => g && g.id === ctx.groupId);
        const memberAvatars = Array.isArray(group?.members) ? group.members : [];
        const groupCards = [];
        for (const av of memberAvatars) {
            const hit = chars.find(c => c && (c.avatar === av || c.name === av));
            if (hit && !groupCards.includes(hit)) groupCards.push(hit);
        }

        let picked = groupCards;
        let matchedTarget = false;
        if (Array.isArray(targetNames) && targetNames.length > 0 && groupCards.length > 0) {
            const normTargets = targetNames.map(normalizeCardMatchName).filter(t => t.length >= 1);
            const matched = groupCards.filter(c => {
                const cn = normalizeCardMatchName(c.name || c.data?.name);
                if (!cn) return false;
                return normTargets.some(tn => cn === tn || (tn.length >= 2 && (cn.includes(tn) || tn.includes(cn))));
            });
            if (matched.length > 0) {
                picked = matched;
                matchedTarget = true;
            }
        }
        picked = picked.slice(0, (Array.isArray(targetNames) && targetNames.length > 0) ? 8 : 6);

        const perDescCap = picked.length > 1 ? Math.max(900, Math.floor(descLimit / Math.min(picked.length, 4))) : descLimit;
        const perExCap = picked.length > 1 ? Math.max(400, Math.floor(exLimit / Math.min(picked.length, 2))) : exLimit;
        const extracted = picked.map(c => extractSingleCardFields(c, { userName, ctx, isGroupMember: true, includeMesExample, descLimit: perDescCap, exLimit: perExCap })).filter(Boolean);

        if (extracted.length > 0) {
            const mergedParts = [...new Set(extracted.flatMap(e => e.parts))];
            const mergedText = extracted.map(e => `### 角色：${e.name}\n${e.text}`).join('\n\n---\n\n');
            const rawForEdit = extracted.map(e => `### 角色：${e.name}\n${e.rawForEdit}`).join('\n\n---\n\n');
            return {
                name: extracted.map(e => e.name).join('、'),
                description: mergedText,
                rawForEdit,
                charCount: extracted.reduce((sum, e) => sum + e.charCount, 0),
                partsLabel: mergedParts.join('+'),
                isGroupCard: true,
                memberCount: groupCards.length,
                cardCount: extracted.length,
                matchedTarget
            };
        }
        return { name: group?.name || fallbackName, description: '', rawForEdit: '', charCount: 0, partsLabel: '', isGroupCard: true, memberCount: groupCards.length, cardCount: 0, matchedTarget: false };
    }

    // 2) 单人角色卡模式（注意 characterId 可能是 0，不能用 falsy 判断）
    let card = null;
    if (ctx?.characterId !== undefined && ctx?.characterId !== null && ctx?.characterId !== '') {
        const idx = Number(ctx.characterId);
        if (Number.isInteger(idx) && idx >= 0 && chars[idx]) card = chars[idx];
    }
    if (!card && fallbackName) {
        const normFb = normalizeCardMatchName(fallbackName);
        card = chars.find(c => c && normalizeCardMatchName(c.name || c.data?.name) === normFb) || null;
    }

    const extracted = extractSingleCardFields(card, { userName, ctx, isGroupMember: false, includeMesExample, descLimit, exLimit });
    if (extracted) {
        let matchedTarget = true;
        if (Array.isArray(targetNames) && targetNames.length > 0) {
            const cn = normalizeCardMatchName(extracted.name);
            const normTargets = targetNames.map(normalizeCardMatchName).filter(Boolean);
            matchedTarget = normTargets.some(tn => cn === tn || (tn.length >= 2 && (cn.includes(tn) || tn.includes(cn))));
        }
        return {
            name: extracted.name,
            description: extracted.text,
            rawForEdit: extracted.rawForEdit,
            charCount: extracted.charCount,
            partsLabel: extracted.parts.join('+'),
            isGroupCard: false,
            memberCount: 1,
            cardCount: 1,
            matchedTarget
        };
    }
    return { name: fallbackName, description: '', rawForEdit: '', charCount: 0, partsLabel: '', isGroupCard: false, memberCount: 0, cardCount: 0, matchedTarget: false };
}

function getEffectiveCharPersonaContext(opts = {}) {
    const base = collectCharPersonaContext(opts);
    if (settings.useCustomCharPersona) {
        const localDesc = String(settings.customCharPersonaText || '').trim();
        return {
            ...base,
            description: localDesc,
            charCount: localDesc.length,
            partsLabel: localDesc ? '本地编辑版' : '',
            isCustom: true,
            matchedTarget: true
        };
    }
    return { ...base, isCustom: false };
}

// --- 当前角色全部世界书读取 + 蓝绿灯共读防 OOC 引擎 (v2.1.1 Pro) ---
const s26WorldInfoCache = new Map(); // bookName -> { ts, entries: [...], failed: boolean }
const s26WorldInfoActivatedCache = new Map(); // entryKey -> entryObj
let s26StWiSettingsCache = { ts: 0, globalSelect: [], charLore: [] };
let s26WorldInfoLastStats = { bookCount: 0, entryCount: 0, constantCount: 0, greenCount: 0, skippedDisabledCount: 0, skippedDisabledEntries: [], bookNames: [], sources: {}, failedBooks: [], ts: 0 };
let s26WorldInfoPreloadInFlight = false;

const NPC_GENERIC_STOPWORDS = new Set([
    '我', '你', '他', '她', '它', '我们', '你们', '他们', '用户', '主角', '系统', '群主', '管理员',
    '客服', '粉丝', '路人', '网友', '吃瓜', '营销号', '站姐', '大粉', '博主', '主播', '作者',
    'up主', '群友', '游客', '匿名', '未知', '未知角色', '陌生人', '工作人员', '助理', '经纪人',
    '司机', '保镖', '记者', '狗仔', '导演', '编剧', '摄影', '化妆师', '造型师', '老师', '老板',
    '爸爸', '妈妈', '父亲', '母亲', '哥哥', '姐姐', '弟弟', '妹妹', '朋友', '同学', '室友',
    'user', 'char', 'me', 'ai', 'assistant', 'system', 'admin', 'momo', 'npc', 'bot',
    '世界观', '世界设定', '背景', '背景设定', '总纲', '规则', '格式', '输出格式', '文风',
    '禁词', '状态栏', '正则', '思维链', '指令', '设定', '简介', '剧情', '大纲', '时间线', '人设', '人物'
]);

const META_RULE_COMMENT_RE = /(输出格式|格式铁律|格式规范|状态栏|思维链|\bcot\b|正则|写作要求|写作规范|文风规范|文风要求|文风指导|文风|禁词|违禁词|防抢话|破甲|破限|越狱|jailbreak|系统指令|prompt|preset|字数要求|净化规则|去重规则|前端渲染|渲染模板|防偷懒|抗遗忘|去ai味|去油|文笔规范|叙事视角|正文要求|剧情推进|分段要求|描写要求|回复格式)/i;
const META_RULE_BODY_RE = /(^\s*<(?:style|script|details)\b|```\s*(?:html|css|javascript)|输出格式要求|状态栏格式|思维链要求|严格遵守以下输出格式|\[TIME\].*\[LOC\]|<s26_ultra>)/i;
const CHARACTER_HINT_COMMENT_RE = /(人设|角色|人物|npc|配角|成员|队友|团员|档案|简介|关系|朋友|室友|经纪|助理|前辈|后辈|家人|同学)/i;
const LORE_ROSTER_HINT_RE = /(成员|团员|队友|乐队|组合|关系|人设|档案|设定|世界观|背景|公司|团体|npc|配角|人物|经纪|团名|简介|乐手|贝斯|吉他|主唱|鼓手|键盘|室友|好友)/i;

function isGenericNpcStopword(name) {
    const raw = String(name || '').trim();
    const norm = normalizeCardMatchName(raw);
    if (!norm || norm.length < 2) return true;
    if (NPC_GENERIC_STOPWORDS.has(raw.toLowerCase()) || NPC_GENERIC_STOPWORDS.has(norm)) return true;
    if (/^(用户|路人|粉丝|网友|群友|匿名|豆友|薯友|男|女)?\d+$/.test(norm)) return true;
    if (/^(路人|粉丝|网友|群友|观众|黑粉|毒唯|cp粉)[a-z0-9甲乙丙丁一二三四五六七八九十]*$/i.test(norm)) return true;
    return false;
}

function getNpcNameVariants(rawName) {
    const out = new Set();
    const s = String(rawName || '').trim();
    if (!s) return [];
    const add = (v) => {
        const clean = String(v || '').trim().replace(/[（(][^()（）]*[）)]/g, '').replace(/\s+/g, '').toLowerCase();
        if (clean && clean.length >= 2 && !isGenericNpcStopword(clean)) out.add(clean);
    };
    add(s);
    const parenMatches = s.match(/[（(]([^()（）]+)[）)]/g) || [];
    for (const pm of parenMatches) {
        const inner = pm.slice(1, -1).trim();
        for (const piece of inner.split(/[/|、,，;；]+/)) add(piece);
    }
    const strippedRole = s.replace(/^(经纪人|助理|队长|队友|成员|前辈|后辈|导演|编剧|造型师|化妆师|室友|好友|学长|学姐|哥哥|姐姐|老板|师哥|师姐)[·\s：:-]*/, '');
    if (strippedRole && strippedRole !== s) add(strippedRole);
    return Array.from(out);
}

// 解析酒馆绿灯关键词：支持普通关键词 + 正则触发词（如 /林屿|屿哥|Linyu/i）
function expandWorldInfoKeys(rawKeys) {
    const normSet = new Set();
    const regexList = [];
    for (const raw of rawKeys) {
        const s = String(raw || '').trim();
        if (!s) continue;
        const rm = s.match(/^\/(.+)\/([gimsuy]*)$/);
        if (rm) {
            const pattern = rm[1];
            const flags = (rm[2] || 'i').replace(/[gy]/g, '') || 'i';
            try {
                regexList.push(new RegExp(pattern, flags));
            } catch {}
            for (const branch of pattern.split('|')) {
                const stripped = branch.replace(/\\[bBsSdDwW]|\^|\$|\(\?:|\(|\)/g, '').trim();
                if (!stripped || /[.*+?{}\[\]\\]/.test(stripped)) continue;
                const norm = normalizeCardMatchName(stripped);
                if (norm.length >= 2 && !isGenericNpcStopword(norm)) normSet.add(norm);
            }
        } else {
            const norm = normalizeCardMatchName(s);
            if (norm.length >= 2 && !isGenericNpcStopword(norm)) normSet.add(norm);
        }
    }
    return { normKeys: Array.from(normSet), regexKeys: regexList };
}

function isWorldInfoEntryDisabled(e) {
    if (!e || typeof e !== 'object') return true;
    if (e.disable === true || e.disable === 1 || String(e.disable).trim().toLowerCase() === 'true') return true;
    if (e.disabled === true || e.disabled === 1 || String(e.disabled).trim().toLowerCase() === 'true') return true;
    if (e.enabled === false || e.enabled === 0 || String(e.enabled).trim().toLowerCase() === 'false') return true;
    if (e.extensions && typeof e.extensions === 'object') {
        const ext = e.extensions;
        if (ext.disable === true || ext.disable === 1 || String(ext.disable).trim().toLowerCase() === 'true') return true;
        if (ext.disabled === true || ext.disabled === 1 || String(ext.disabled).trim().toLowerCase() === 'true') return true;
        if (ext.enabled === false || ext.enabled === 0 || String(ext.enabled).trim().toLowerCase() === 'false') return true;
    }
    return false;
}

function invalidateWorldInfoCache({ clearActivated = true } = {}) {
    s26WorldInfoCache.clear();
    if (clearActivated) s26WorldInfoActivatedCache.clear();
    s26StWiSettingsCache.ts = 0;
    s26WorldInfoLastStats.ts = 0;
}

function normalizeWorldInfoEntriesList(rawBook, sourceName = '世界书', { isBoundBook = false, fromActivated = false, includeDisabled = false } = {}) {
    if (!rawBook || typeof rawBook !== 'object') return [];
    const rawEntries = rawBook.entries;
    if (!rawEntries) return [];
    const arr = Array.isArray(rawEntries) ? rawEntries : Object.values(rawEntries);
    const result = [];
    for (const e of arr) {
        if (!e || typeof e !== 'object') continue;
        const isDisabled = isWorldInfoEntryDisabled(e);
        if (isDisabled && !includeDisabled) continue;
        const content = String(e.content || '').trim();
        if (!content || content.length < 4) continue;
        const keysRaw = [];
        if (Array.isArray(e.key)) keysRaw.push(...e.key);
        else if (typeof e.key === 'string') keysRaw.push(...e.key.split(/[,，]+/));
        if (Array.isArray(e.keys)) keysRaw.push(...e.keys);
        else if (typeof e.keys === 'string') keysRaw.push(...e.keys.split(/[,，]+/));
        if (Array.isArray(e.keysecondary)) keysRaw.push(...e.keysecondary);
        else if (typeof e.keysecondary === 'string') keysRaw.push(...e.keysecondary.split(/[,，]+/));
        if (Array.isArray(e.secondary_keys)) keysRaw.push(...e.secondary_keys);
        else if (typeof e.secondary_keys === 'string') keysRaw.push(...e.secondary_keys.split(/[,，]+/));
        const comment = String(e.comment || e.name || '').trim();
        const cleanKeys = [...new Set(keysRaw.map(k => String(k || '').trim()).filter(Boolean))];
        const { normKeys, regexKeys } = expandWorldInfoKeys(cleanKeys);
        const commentTokens = comment
            ? comment.split(/[/|、,，;；:：—\-（）()\s\[\]【】]+/).map(x => x.trim()).filter(x => x.length >= 2)
            : [];
        const normCommentTokens = [...new Set(commentTokens.map(normalizeCardMatchName).filter(k => k.length >= 2 && !isGenericNpcStopword(k)))];
        const rawUid = String(e.uid ?? e.id ?? result.length);
        const entryKey = `${sourceName}::${rawUid}`;
        const order = Number(e.order ?? e.insertion_order ?? 100) || 100;
        const isCharLike = CHARACTER_HINT_COMMENT_RE.test(comment);
        const commentLooksRule = META_RULE_COMMENT_RE.test(comment);
        const bodyLooksRule = META_RULE_BODY_RE.test(content.slice(0, 180));
        const isMetaRule = commentLooksRule || (!isCharLike && bodyLooksRule);
        const isConstant = !!(e.constant === true || e.alwaysActive === true);
        const originWorld = String(e.world || e.book || sourceName || '').trim();
        result.push({
            uid: rawUid,
            entryKey,
            sourceName,
            originWorld,
            isBoundBook: !!isBoundBook,
            fromActivated: !!fromActivated,
            isDisabled,
            comment,
            keys: cleanKeys,
            normKeys,
            regexKeys,
            normCommentTokens,
            content,
            order,
            constant: isConstant,
            isMetaRule,
            isLoreHint: LORE_ROSTER_HINT_RE.test(comment) || cleanKeys.some(k => LORE_ROSTER_HINT_RE.test(k))
        });
    }
    return result;
}

// 仅应用当前群聊/双人私聊里用户手动改名记录的别名映射（不再自动将群聊成员强制替换为世界书角色名）
function applyContactMemberAlias(rawName, contact = null, userName = '') {
    const raw = String(rawName || '').trim();
    if (!raw || !contact || !contact.memberAliases || typeof contact.memberAliases !== 'object') return raw;
    if (userName && isUserSenderHost(raw, userName)) return raw;
    const normRaw = normalizeCardMatchName(raw);
    const normNoParen = normalizeCardMatchName(raw.replace(/[（(][^()（）]*[）)]/g, '').trim());
    if (contact.memberAliases[raw]) return contact.memberAliases[raw];
    if (normRaw && contact.memberAliases[normRaw]) return contact.memberAliases[normRaw];
    if (normNoParen && contact.memberAliases[normNoParen]) return contact.memberAliases[normNoParen];
    return raw;
}

function getActiveMainCardObject(ctx) {
    if (!ctx) return null;
    const chars = Array.isArray(ctx.characters) ? ctx.characters : [];
    const fallbackName = String(ctx.name2 || '').trim();
    if (ctx.characterId !== undefined && ctx.characterId !== null && ctx.characterId !== '') {
        const idx = Number(ctx.characterId);
        if (Number.isInteger(idx) && idx >= 0 && chars[idx]) return chars[idx];
    }
    if (fallbackName) {
        const normFb = normalizeCardMatchName(fallbackName);
        return chars.find(c => c && normalizeCardMatchName(c.name || c.data?.name) === normFb) || null;
    }
    return null;
}

function getActiveGroupCards(ctx) {
    if (!ctx?.groupId || !Array.isArray(ctx?.groups) || !Array.isArray(ctx?.characters)) return [];
    const group = ctx.groups.find(g => g && g.id === ctx.groupId);
    const memberAvatars = Array.isArray(group?.members) ? group.members : [];
    const cards = [];
    for (const av of memberAvatars) {
        const hit = ctx.characters.find(c => c && (c.avatar === av || c.name === av));
        if (hit && !cards.includes(hit)) cards.push(hit);
    }
    return cards;
}

async function fetchStWorldInfoSettingsCached(ctx, forceRefresh = false) {
    const now = Date.now();
    if (!forceRefresh && s26StWiSettingsCache.ts > 0 && (now - s26StWiSettingsCache.ts) < 60000) {
        return s26StWiSettingsCache;
    }
    let globalSelect = [];
    let charLore = [];
    try {
        const headers = (ctx && typeof ctx.getRequestHeaders === 'function')
            ? ctx.getRequestHeaders()
            : { 'Content-Type': 'application/json' };
        const resp = await fetch('/api/settings/get', {
            method: 'POST',
            headers,
            body: JSON.stringify({})
        });
        if (resp.ok) {
            const payload = await resp.json();
            const parsedSettings = typeof payload?.settings === 'string'
                ? JSON.parse(payload.settings)
                : (payload?.settings || payload || {});
            const wi = parsedSettings?.world_info;
            if (wi && typeof wi === 'object') {
                if (Array.isArray(wi.globalSelect)) {
                    globalSelect = wi.globalSelect.map(x => String(x || '').trim()).filter(Boolean);
                }
                if (Array.isArray(wi.charLore)) {
                    charLore = wi.charLore;
                }
            }
        }
    } catch (e) {
        console.warn('[S26-CN-Phone-Pro] 读取 ST 世界书配置(/api/settings/get)失败:', e);
    }
    s26StWiSettingsCache = { ts: now, globalSelect, charLore };
    return s26StWiSettingsCache;
}

// 仅收集当前角色及当前聊天的全部世界书（不再扫描酒馆其他角色卡；全局世界书默认关闭）
function collectCandidateWorldbookInfoSync(ctx, stWiSettings = null) {
    const bookSourceMap = new Map(); // bookName -> { tags: Set<string>, isBound: boolean }
    const pushName = (v, sourceTag, isBound = true) => {
        const s = String(v || '').trim();
        if (!s || s === 'null' || s === 'undefined') return;
        if (!bookSourceMap.has(s)) bookSourceMap.set(s, { tags: new Set(), isBound: false });
        const rec = bookSourceMap.get(s);
        rec.tags.add(sourceTag);
        if (isBound) rec.isBound = true;
    };
    if (!ctx) return bookSourceMap;

    // 1) 当前聊天绑定世界书
    pushName(ctx.chatMetadata?.world_info, '聊天绑定', true);
    pushName(ctx.chat_metadata?.world_info, '聊天绑定', true);

    // 2) 仅当前主角色卡（若是 ST 原生群聊则含本群成员卡），绝不扫描酒馆全库其他角色卡！
    const mainCard = getActiveMainCardObject(ctx);
    const cardsToScan = [mainCard, ...getActiveGroupCards(ctx)].filter(Boolean);
    const cardAvatarSet = new Set();
    const cardNameSet = new Set();
    for (const card of cardsToScan) {
        const cLabel = card === mainCard ? '当前角色主绑' : '当前群卡主绑';
        if (card?.avatar) cardAvatarSet.add(String(card.avatar).trim());
        const cNm = String(card?.name || card?.data?.name || '').trim();
        if (cNm) cardNameSet.add(cNm);
        pushName(card?.data?.extensions?.world, cLabel, true);
        pushName(card?.extensions?.world, cLabel, true);
        if (Array.isArray(card?.data?.extensions?.extra_worlds)) {
            card.data.extensions.extra_worlds.forEach(w => pushName(w, '当前角色额外书', true));
        }
        if (Array.isArray(card?.data?.extensions?.extraWorlds)) {
            card.data.extensions.extraWorlds.forEach(w => pushName(w, '当前角色额外书', true));
        }
    }

    // 3) ST /api/settings/get 里的 charLore（当前角色绑定的全部额外世界书）
    const wiSet = stWiSettings || s26StWiSettingsCache;
    if (wiSet && typeof wiSet === 'object') {
        if (Array.isArray(wiSet.charLore)) {
            for (const entry of wiSet.charLore) {
                if (!entry || typeof entry !== 'object') continue;
                const keyName = String(entry.name || '').trim();
                const hitChar = keyName && (cardAvatarSet.has(keyName) || cardNameSet.has(keyName) || cardAvatarSet.has(keyName + '.png') || cardNameSet.has(keyName.replace(/\.png$/i, '')));
                if (hitChar && Array.isArray(entry.extraBooks)) {
                    entry.extraBooks.forEach(w => pushName(w, '当前角色额外书(charLore)', true));
                }
            }
        }
        // 全局世界书仅在用户手动开启时才附带（默认严格关闭，只读当前角色的全部世界书）
        if (settings.includeGlobalWorldbooks === true && Array.isArray(wiSet.globalSelect)) {
            wiSet.globalSelect.forEach(w => pushName(w, '全局启用', false));
        }
    }

    if (settings.includeGlobalWorldbooks === true) {
        try {
            const checkedOpts = document.querySelectorAll('#world_info option:checked');
            if (checkedOpts && checkedOpts.length) {
                for (const opt of Array.from(checkedOpts)) {
                    pushName(opt.value || opt.textContent, '界面勾选(#world_info)', false);
                }
            }
        } catch {}
    }
    return bookSourceMap;
}

async function fetchSingleWorldbookEntries(bookName, ctx, forceRefresh = false, isBoundBook = true) {
    const cleanName = String(bookName || '').trim();
    if (!cleanName) return { entries: [], failed: false };
    const now = Date.now();
    const cached = s26WorldInfoCache.get(cleanName);
    if (!forceRefresh && cached && (now - cached.ts) < 20000) {
        const entries = cached.entries.map(e => isBoundBook && !e.isBoundBook ? { ...e, isBoundBook: true } : e);
        return { entries, failed: !!cached.failed };
    }
    let rawData = null;
    let failed = false;
    try {
        if (typeof ctx?.loadWorldInfo === 'function') {
            rawData = await ctx.loadWorldInfo(cleanName);
        }
    } catch (e) {
        console.warn('[S26-CN-Phone-Pro] ctx.loadWorldInfo 读取世界书失败:', cleanName, e);
    }
    if (!rawData) {
        try {
            const headers = (ctx && typeof ctx.getRequestHeaders === 'function')
                ? ctx.getRequestHeaders()
                : { 'Content-Type': 'application/json' };
            const resp = await fetch('/api/worldinfo/get', {
                method: 'POST',
                headers,
                body: JSON.stringify({ name: cleanName })
            });
            if (resp.ok) rawData = await resp.json();
            else failed = true;
        } catch (e) {
            failed = true;
            console.warn('[S26-CN-Phone-Pro] /api/worldinfo/get 读取世界书失败:', cleanName, e);
        }
    }
    const entries = rawData ? normalizeWorldInfoEntriesList(rawData, cleanName, { isBoundBook, includeDisabled: true }) : [];
    s26WorldInfoCache.set(cleanName, { ts: now, entries, failed: failed && entries.length === 0 });
    return { entries, failed: failed && entries.length === 0 };
}

async function collectAllWorldInfoEntriesAsync(ctx, { forceRefresh = false } = {}) {
    const skipDisabled = settings.skipDisabledWorldInfo !== false;
    const allEntries = [];
    const seenSig = new Set();
    const disabledSigSet = new Set();
    const skippedDisabledEntries = [];
    const bookNames = new Set();
    const bookSources = {};
    const failedBooks = [];

    const pushEntry = (e) => {
        if (!e) return;
        const sig = `${e.comment}::${e.content.slice(0, 90)}`;
        if (skipDisabled && e.isDisabled) {
            if (!disabledSigSet.has(sig)) {
                disabledSigSet.add(sig);
                skippedDisabledEntries.push({ name: e.comment || e.keys?.[0] || '未命名条目', source: e.sourceName });
            }
            return;
        }
        if (seenSig.has(sig)) return;
        seenSig.add(sig);
        allEntries.push(e);
    };

    // 1) 当前角色卡内嵌 character_book（零网络开销）
    const mainCard = getActiveMainCardObject(ctx);
    const embeddedCards = [mainCard, ...getActiveGroupCards(ctx)].filter(Boolean);
    for (const card of embeddedCards) {
        const cBook = card?.data?.character_book || card?.character_book;
        if (cBook) {
            const bLabel = `${card.name || card.data?.name || '当前角色'}·内嵌世界书`;
            const list = normalizeWorldInfoEntriesList(cBook, bLabel, { isBoundBook: true, includeDisabled: true });
            if (list.length > 0) {
                bookNames.add(bLabel);
                bookSources[bLabel] = ['当前角色内嵌'];
            }
            list.forEach(pushEntry);
        }
    }

    // 2) 拉取 ST /api/settings/get 里的 charLore，汇总当前角色与当前聊天的全部世界书
    const stWiSettings = await fetchStWorldInfoSettingsCached(ctx, forceRefresh);
    const bookSourceMap = collectCandidateWorldbookInfoSync(ctx, stWiSettings);
    for (const [bName, info] of bookSourceMap.entries()) {
        bookNames.add(bName);
        bookSources[bName] = Array.from(info.tags);
        const { entries: list, failed } = await fetchSingleWorldbookEntries(bName, ctx, forceRefresh, info.isBound);
        if (failed) failedBooks.push(bName);
        list.forEach(pushEntry);
    }

    // 3) WORLD_INFO_ACTIVATED 被动缓存仅并入属于当前角色世界书（或开启全局世界书时）的启用词条；
    //    若某条目在最新世界书里已关闭，严格拦截绝不复活！
    for (const e of s26WorldInfoActivatedCache.values()) {
        const fromOwnedBook = !e.originWorld || e.originWorld === '已激活世界书' || bookNames.has(e.originWorld);
        if (!fromOwnedBook && settings.includeGlobalWorldbooks !== true) continue;
        const sig = `${e.comment}::${e.content.slice(0, 90)}`;
        if (skipDisabled && (e.isDisabled || disabledSigSet.has(sig))) continue;
        pushEntry({ ...e, fromActivated: true, isBoundBook: fromOwnedBook });
    }

    const nonRule = allEntries.filter(e => !e.isMetaRule);
    const constantCount = nonRule.filter(e => e.constant).length;
    const greenCount = nonRule.filter(e => !e.constant).length;
    s26WorldInfoLastStats = {
        bookCount: bookNames.size,
        entryCount: allEntries.length,
        constantCount,
        greenCount,
        skippedDisabledCount: skippedDisabledEntries.length,
        skippedDisabledEntries,
        bookNames: Array.from(bookNames),
        sources: bookSources,
        failedBooks,
        ts: Date.now()
    };
    return allEntries;
}

function getNpcPersonaStatusSummary() {
    const ctx = getSTContext();
    const mainCard = getActiveMainCardObject(ctx);
    let embeddedEntries = 0;
    const bookSet = new Set();
    const embeddedCards = [mainCard, ...getActiveGroupCards(ctx)].filter(Boolean);
    const skipDis = settings.skipDisabledWorldInfo !== false;
    for (const card of embeddedCards) {
        const cBook = card?.data?.character_book || card?.character_book;
        if (cBook) {
            const list = normalizeWorldInfoEntriesList(cBook, card.name || '当前角色', { isBoundBook: true, includeDisabled: !skipDis });
            if (list.length > 0) {
                embeddedEntries += list.length;
                bookSet.add(`${card.name || '当前角色'}·内嵌`);
            }
        }
    }
    const bookSourceMap = collectCandidateWorldbookInfoSync(ctx);
    for (const n of bookSourceMap.keys()) bookSet.add(n);
    let cachedNamedEntries = 0;
    for (const bName of bookSourceMap.keys()) {
        const c = s26WorldInfoCache.get(bName);
        if (c) cachedNamedEntries += (c.entries || []).filter(e => !skipDis || !e.isDisabled).length;
    }
    if (!s26WorldInfoPreloadInFlight && (Date.now() - s26WorldInfoLastStats.ts > 25000)) {
        s26WorldInfoPreloadInFlight = true;
        collectAllWorldInfoEntriesAsync(ctx).catch(() => {}).finally(() => { s26WorldInfoPreloadInFlight = false; });
    }
    let bbNpcCount = 0;
    try {
        const bb = globalThis.STBaiBaiBook;
        if (bb && typeof bb.getSnapshot === 'function') {
            const snap = bb.getSnapshot();
            if (Array.isArray(snap?.npcs)) bbNpcCount = snap.npcs.length;
        }
    } catch {}
    return {
        bookCount: Math.max(bookSet.size, s26WorldInfoLastStats.bookCount || 0),
        entryCount: embeddedEntries + cachedNamedEntries,
        constantCount: s26WorldInfoLastStats.constantCount || 0,
        greenCount: s26WorldInfoLastStats.greenCount || 0,
        cardCount: embeddedCards.length || (mainCard ? 1 : 0),
        bbNpcCount,
        bookNames: Array.from(bookSet).slice(0, 6),
        failedBooks: s26WorldInfoLastStats.failedBooks || []
    };
}

function extractBaiBaiBookNpcProfiles(targetNames = null, maxCount = 14) {
    const bb = globalThis.STBaiBaiBook;
    if (!bb || typeof bb.getSnapshot !== 'function') return [];
    try {
        const snap = bb.getSnapshot();
        if (!Array.isArray(snap?.npcs) || snap.npcs.length === 0) return [];
        const hasTargets = Array.isArray(targetNames) && targetNames.length > 0;
        const targetVariants = hasTargets ? targetNames.flatMap(getNpcNameVariants) : [];
        const out = [];
        for (const n of snap.npcs) {
            if (!n || typeof n !== 'object') continue;
            const name = String(n.name || n.id || '').trim();
            if (!name || isGenericNpcStopword(name)) continue;
            if (hasTargets) {
                const nVars = getNpcNameVariants(name);
                const hit = nVars.some(nv => targetVariants.some(tv => tv === nv || (tv.length >= 2 && nv.length >= 2 && (tv.includes(nv) || nv.includes(tv)))));
                if (!hit) continue;
            }
            const infoParts = [];
            const pushField = (label, val) => {
                const s = Array.isArray(val) ? val.filter(Boolean).join('、') : String(val ?? '').trim();
                if (s && s !== 'null' && s !== 'undefined') infoParts.push(`${label}:${s.slice(0, 320)}`);
            };
            pushField('身份', n.role || n.identity || n.job || n.occupation);
            pushField('关系', n.relation || n.relationship);
            pushField('人设', n.persona || n.personality || n.description || n.desc || n.profile || n.summary);
            pushField('外貌/气质', n.appearance || n.traits);
            pushField('语气', n.speech || n.tone);
            pushField('背景', n.background);
            pushField('标签', n.tags);
            if (n.affinityInner != null) infoParts.push(`内心好感:${n.affinityInner}`);
            if (n.affinityOuter != null) infoParts.push(`外在态度:${n.affinityOuter}`);
            pushField('说明', n.affinityNote || n.note || n.notes);
            if (infoParts.length > 0) {
                out.push({ name, text: infoParts.join(' | ') });
            }
            if (out.length >= maxCount) break;
        }
        return out;
    } catch {
        return [];
    }
}

function buildWideWorldInfoScanText(extraScanText = '') {
    const ctx = getSTContext();
    const parts = [String(extraScanText || '')];
    const mainCard = getActiveMainCardObject(ctx);
    if (mainCard) {
        const d = mainCard.data || {};
        parts.push(
            String(mainCard.description || d.description || ''),
            String(mainCard.personality || d.personality || ''),
            String(mainCard.scenario || d.scenario || ''),
            String(mainCard.first_mes || d.first_mes || '').slice(0, 1800)
        );
    }
    const chat = Array.isArray(ctx?.chat) ? ctx.chat : [];
    for (let i = Math.max(0, chat.length - 10); i < chat.length; i++) {
        const m = chat[i];
        if (!m || m.is_system) continue;
        parts.push(String(m.mes || '').slice(-1500));
    }
    for (const c of (currentKtStore?.contacts || [])) {
        if (!c) continue;
        parts.push(c.name || '', (c.members || []).join(' '));
    }
    for (const ch of (currentBubbleStore?.channels || [])) {
        if (ch?.name) parts.push(ch.name);
    }
    return parts.filter(Boolean).join('\n');
}

function testEntryHitText(e, rawText, lowerText) {
    if (!e || (!rawText && !lowerText)) return '';
    for (const rx of (e.regexKeys || [])) {
        try {
            if (rx.test(rawText)) return e.comment || e.keys[0] || '正则命中';
        } catch {}
    }
    const scanCandidates = [...new Set([...e.normKeys, ...e.normCommentTokens])].filter(k => k.length >= 2 && !isGenericNpcStopword(k));
    for (const ck of scanCandidates) {
        if (lowerText.includes(ck)) return ck;
    }
    return '';
}

async function collectNpcPersonaContextAsync({ targetNames = null, scanText = '', primaryCharName = '', userName = '', descLimit = 22000, forceRefresh = false } = {}) {
    const ctx = getSTContext();
    const mainCard = getActiveMainCardObject(ctx);
    const mainCardNorms = new Set([
        ...getNpcNameVariants(primaryCharName || ctx?.name2 || ''),
        ...(mainCard ? getNpcNameVariants(mainCard.name || mainCard.data?.name || '') : [])
    ]);

    const cleanTargets = [];
    const seenTargetNorm = new Set();
    if (Array.isArray(targetNames)) {
        for (const t of targetNames) {
            const raw = String(t || '').trim();
            if (!raw || isUserSenderHost(raw, userName || ctx?.name1 || '')) continue;
            const norm = normalizeCardMatchName(raw);
            if (!norm || norm.length < 2 || isGenericNpcStopword(raw) || seenTargetNorm.has(norm)) continue;
            seenTargetNorm.add(norm);
            cleanTargets.push(raw);
        }
    }

    const haystackRaw = buildWideWorldInfoScanText(scanText);
    const haystackLower = haystackRaw.toLowerCase();
    const charCardDescSnippet = mainCard ? String(mainCard.description || mainCard.data?.description || '') : '';

    // 严格只读取当前角色及当前聊天的全部世界书（不再扫描酒馆其他角色卡！）
    const wiEntries = await collectAllWorldInfoEntriesAsync(ctx, { forceRefresh });
    const greenMode = settings.worldInfoGreenMode || 'all_books'; // 'all_books' | 'bound_all' | 'matched_only'
    const skippedMetaEntries = [];
    const activeNonRuleEntries = [];

    for (const e of wiEntries) {
        const probe = e.content.slice(0, 70).trim();
        if (probe.length >= 30 && charCardDescSnippet && charCardDescSnippet.includes(probe)) continue;
        if (e.isMetaRule) {
            skippedMetaEntries.push({ name: e.comment || e.keys[0] || '未命名', source: e.sourceName });
            continue;
        }
        activeNonRuleEntries.push(e);
    }

    const blueTextRaw = activeNonRuleEntries.filter(e => e.constant).map(e => e.content).join('\n');
    const blueTextLower = blueTextRaw.toLowerCase();

    const entryScores = [];
    for (const e of activeNonRuleEntries) {
        let bestScore = 0;
        let matchedWho = '';
        let matchReason = '';

        // 优先级 A（130~116）：显式目标 NPC（当前群聊/单聊/Bubble 点名角色）
        for (const tName of cleanTargets) {
            const tVars = getNpcNameVariants(tName);
            const isMainCharTarget = tVars.some(v => mainCardNorms.has(v));
            const regexHit = (e.regexKeys || []).some(rx => { try { return rx.test(tName); } catch { return false; } });
            if (regexHit) {
                const sc = isMainCharTarget ? 118 : 130;
                if (sc > bestScore) { bestScore = sc; matchedWho = tName; matchReason = e.constant ? '蓝灯·目标命中' : '绿灯·目标正则'; }
            }
            for (const tv of tVars) {
                if (e.normKeys.includes(tv)) {
                    const sc = isMainCharTarget ? 118 : 130;
                    if (sc > bestScore) { bestScore = sc; matchedWho = tName; matchReason = e.constant ? '蓝灯·目标命中' : '绿灯·目标命中'; }
                } else if (e.normCommentTokens.includes(tv)) {
                    const sc = isMainCharTarget ? 116 : 126;
                    if (sc > bestScore) { bestScore = sc; matchedWho = tName; matchReason = e.constant ? '蓝灯·标题命中' : '绿灯·标题命中'; }
                } else if (tv.length >= 2) {
                    const inKeyOrComment = e.normKeys.some(k => k.includes(tv) || tv.includes(k)) || normalizeCardMatchName(e.comment).includes(tv);
                    if (inKeyOrComment) {
                        const sc = isMainCharTarget ? 112 : 120;
                        if (sc > bestScore) { bestScore = sc; matchedWho = tName; matchReason = e.constant ? '蓝灯·模糊命中' : '绿灯·模糊命中'; }
                    }
                }
            }
        }

        // 优先级 B（110）：蓝灯常驻世界书词条
        if (e.constant && bestScore < 110) {
            bestScore = 110;
            matchedWho = e.comment || e.keys[0] || '常驻世界观';
            matchReason = '蓝灯常驻';
        }

        // 优先级 C（102~92）：绿灯词条命中正文/角色卡/蓝灯递归/已激活
        if (!e.constant && bestScore === 0) {
            const hitDirect = testEntryHitText(e, haystackRaw, haystackLower);
            if (hitDirect) {
                bestScore = 102;
                matchedWho = hitDirect;
                matchReason = '绿灯·剧情/卡片命中';
            } else if (blueTextRaw) {
                const hitRecursive = testEntryHitText(e, blueTextRaw, blueTextLower);
                if (hitRecursive) {
                    bestScore = 96;
                    matchedWho = hitRecursive;
                    matchReason = '绿灯·蓝灯递归命中';
                }
            }
            if (bestScore === 0 && e.fromActivated) {
                bestScore = 92;
                matchedWho = e.comment || e.keys[0] || '主聊天已激活';
                matchReason = '绿灯·酒馆已激活';
            }
        }

        // 优先级 D（76~66）：当前角色世界书绿灯全量共读（默认开启）
        if (!e.constant && bestScore === 0) {
            if (greenMode === 'all_books') {
                bestScore = e.isBoundBook ? 76 : 66;
                matchedWho = e.comment || e.keys[0] || '绿灯设定';
                matchReason = e.isBoundBook ? '绿灯·角色书全读' : '绿灯·全局书全读';
            } else if (greenMode === 'bound_all' && e.isBoundBook) {
                bestScore = 76;
                matchedWho = e.comment || e.keys[0] || '绿灯设定';
                matchReason = '绿灯·角色书全读';
            } else if (e.isLoreHint) {
                bestScore = 40;
                matchedWho = e.comment || '全员/世界观';
                matchReason = '绿灯·世界观/花名册';
            }
        }

        if (bestScore >= 40) {
            entryScores.push({ entry: e, score: bestScore, matchedWho, matchReason });
        }
    }

    entryScores.sort((a, b) => (b.score - a.score) || ((a.entry.order || 100) - (b.entry.order || 100)));
    const wiBlocks = [];
    const droppedByBudget = [];
    const usedEntryKeys = new Set();
    const totalWiBudget = Math.max(6000, descLimit);
    const hasGreenCandidates = entryScores.some(x => !x.entry.constant);
    const maxBlueBudget = hasGreenCandidates ? Math.floor(totalWiBudget * 0.55) : totalWiBudget;
    let remainingBudget = totalWiBudget;
    let blueUsed = 0;

    for (const item of entryScores) {
        const { entry, score, matchedWho, matchReason } = item;
        if (usedEntryKeys.has(entry.entryKey)) continue;
        const title = entry.comment ? `${entry.comment}` : (entry.keys[0] || matchedWho || '世界书词条');
        const isPureBlue = entry.constant && score < 115;
        if (isPureBlue && blueUsed >= maxBlueBudget) {
            droppedByBudget.push({ name: title, source: entry.sourceName, reason: '蓝灯预算已满(为绿灯NPC保留额度)' });
            continue;
        }
        if (remainingBudget <= 120 || wiBlocks.length >= 48) {
            droppedByBudget.push({ name: title, source: entry.sourceName, reason: wiBlocks.length >= 48 ? '超过48条上限' : '字数预算已满' });
            continue;
        }
        const capForThis = isPureBlue
            ? Math.min(3200, remainingBudget, Math.max(400, maxBlueBudget - blueUsed))
            : Math.min(3200, remainingBudget);
        const cleanBody = cleanCardMacroText(entry.content, userName || ctx?.name1 || '用户', primaryCharName || ctx?.name2 || '主角', ctx, false);
        const finalBody = truncateCardSection(cleanBody, capForThis);
        if (!finalBody) continue;
        usedEntryKeys.add(entry.entryKey);
        remainingBudget -= finalBody.length;
        if (isPureBlue) blueUsed += finalBody.length;
        wiBlocks.push({
            name: title,
            source: entry.sourceName,
            reason: matchReason,
            isConstant: !!entry.constant,
            charCount: finalBody.length,
            text: finalBody
        });
    }

    // 柏宝书 NPC 描述信息（如当前聊天启用了柏宝书）
    const bbNpcs = extractBaiBaiBookNpcProfiles(null, 14);

    // 手动补充的 NPC 备注（追加，不覆盖自动读取）
    const manualText = (settings.useCustomNpcPersona && String(settings.customNpcPersonaText || '').trim())
        ? truncateCardSection(String(settings.customNpcPersonaText || '').trim(), 2800)
        : '';

    return {
        cardBlocks: [],
        wiBlocks,
        bbNpcs,
        manualText,
        greenMode,
        includeGlobalWorldbooks: settings.includeGlobalWorldbooks === true,
        skipDisabledWorldInfo: settings.skipDisabledWorldInfo !== false,
        skippedDisabledCount: s26WorldInfoLastStats.skippedDisabledCount || 0,
        skippedDisabledEntries: s26WorldInfoLastStats.skippedDisabledEntries || [],
        totalWiFound: wiEntries.length,
        totalBlueFound: activeNonRuleEntries.filter(e => e.constant).length,
        totalGreenFound: activeNonRuleEntries.filter(e => !e.constant).length,
        skippedMetaEntries,
        droppedByBudget,
        totalInjectedWiChars: wiBlocks.reduce((s, b) => s + b.charCount, 0),
        bookNames: s26WorldInfoLastStats.bookNames || [],
        bookSources: s26WorldInfoLastStats.sources || {},
        failedBooks: s26WorldInfoLastStats.failedBooks || []
    };
}

async function buildNpcPersonaPromptBlockAsync(opts = {}, { compact = false } = {}) {
    if (settings.injectNpcPersona === false) return '';
    const ctx = await collectNpcPersonaContextAsync(opts);
    const sections = [];

    if (ctx.wiBlocks.length > 0) {
        sections.push(...ctx.wiBlocks.map(b => `### ${b.name}（世界书：${b.source} · ${b.reason}）\n${b.text}`));
    }
    if (ctx.bbNpcs.length > 0) {
        const lines = ctx.bbNpcs.map(n => `- **${n.name}**：${n.text}`);
        sections.push(`### 柏宝书 NPC 档案\n${lines.join('\n')}`);
    }
    if (ctx.manualText) {
        sections.push(`### 手动补充 NPC 设定\n${ctx.manualText}`);
    }

    if (sections.length === 0) return '';
    const header = compact
        ? '【当前角色全部世界书（蓝灯+绿灯）& NPC 人设档案（最高优先级防 OOC 依据！）】\n- 每位出场 NPC 开口前必须先核对下方对应词条里的性格底色、说话口癖、称呼习惯、身份立场与态度边界，严禁千人一面、严禁凭空改写性格！'
        : '【当前角色全部世界书（蓝灯+绿灯）与 NPC 人设档案（最高优先级防 OOC 核心依据！）】\n- 以下词条仅读取自当前角色卡关联的全部世界书（含内嵌、主绑、额外绑与聊天绑定的蓝灯+绿灯词条）与柏宝书。\n- **NPC 防 OOC 铁律**：所有出场的 `{{char}}` 及每一位配角/NPC 必须严格遵守下方对应词条的性格、语气、称呼、年龄身份、立场与关系边界，**绝对高于一切平台通用模板**！冷淡/寡言/克制的 NPC 绝不能被写成话多八卦爱起哄；每个角色必须一开口就听得出是谁。\n- 非全知红线：公开平台普通网友仍只能知道公开信息，不可把私密设定直接当成路人皆知的实锤。';
    return `${header}\n\n${sections.join('\n\n---\n\n')}`;
}

function buildHardAntiOocAndFocusBlock(charName = '主角', { isBubble = false, isChat = false } = {}) {
    const strictOnly = settings.onlyCharRelated !== false;
    const lines = [
        '【系统最高优先级硬约束（绝对高于任何模板示例、旧规范或旧存档！）】',
        `1. **主角与 NPC 双重防 OOC 铁律**：上方注入的当前角色卡设定、当前角色全部世界书（蓝灯+绿灯）词条与柏宝书档案是唯一权威人设依据。无论 ${charName} 还是任何配角/NPC，一旦通用平台玩法（例如“温柔营业爱豆”“高甜泡糖”“顶奢金九”“话多八卦群友”）与其实际性格、身份、职业或说话习惯冲突，**一律以角色卡/世界书为准**！`,
        `2. **严禁 NPC 脸谱化与千人一面**：每个出场 NPC 发言前必须对照其世界书词条，严格保持各自的句长、口癖、标点习惯、对 ${charName}/他人的真实称呼与亲疏距离；冷淡/毒舌/寡言角色保持克制简短，绝不强行热络、撒娇或乱发表情包。`
    ];
    if (strictOnly && !isBubble) {
        lines.push(`3. **严格聚焦已有角色（禁止编造无关虚构艺人！）**：除公开平台评论区/吃瓜号/厕所号/同担群友使用活人感网名作为“围观群众”外，全文所有**实名角色**（艺人、队友、朋友、工作人员、对手、提及对象、微信实名对话）**必须仅来自 ${charName}、当前用户、当前角色世界书、柏宝书、正文或当前已有联系人**。**绝对禁止**为了凑数凭空编造与 ${charName} 无关的新虚构艺人、虚构团体、虚构剧组、虚构CP或无关他团瓜！`);
    } else if (strictOnly && isBubble) {
        lines.push(`3. **Bubble 对象红线**：仅以「${charName}」本人身份与性格口吻发言，严禁编造无关虚构队友/艺人，严禁硬套“温柔营业/撒娇/刚练完舞”模板。`);
    }
    if (isChat) {
        lines.push('4. **群聊防串戏**：只有当前对话允许的角色才能发言，每位 NPC 必须严格按各自世界书/卡片设定说话，严禁串用他人语气或已知信息。');
    }
    return lines.join('\n');
}

function collectKnownNpcTargetNamesFromStore() {
    const names = [];
    const push = (n) => {
        const s = String(n || '').trim();
        if (s && !isGenericNpcStopword(s)) names.push(s);
    };
    for (const c of (currentKtStore?.contacts || [])) {
        if (!c) continue;
        if (c.isGroup || c.isDuo) {
            if (Array.isArray(c.members)) c.members.forEach(push);
        } else {
            push(c.name);
        }
    }
    for (const ch of (currentBubbleStore?.channels || [])) {
        if (ch?.name) push(ch.name);
    }
    return [...new Set(names)].slice(0, 24);
}

async function inspectCurrentContextDebug() {
    const ctx = getSTContext();
    const persona = getEffectiveUserPersonaContext();
    const charPersona = getEffectiveCharPersonaContext({ descLimit: 8000, exLimit: 2200 });
    const mainNpcTargets = collectKnownNpcTargetNamesFromStore();
    const npcCtx = await collectNpcPersonaContextAsync({
        targetNames: mainNpcTargets,
        scanText: '',
        primaryCharName: ctx?.name2 || '',
        userName: persona.name || ctx?.name1 || '用户',
        descLimit: 22000,
        forceRefresh: true
    });
    const isCustomPreset = !!(settings.activePresetId && settings.activePresetId !== 'default');
    const activePresetName = isCustomPreset
        ? ((settings.presets || []).find(p => p.id === settings.activePresetId)?.name || settings.activePresetId)
        : '出厂默认规范 (v2.5.0 Pro)';
    return {
        isCustomPreset,
        activePresetName,
        onlyCharRelated: settings.onlyCharRelated !== false,
        worldInfoGreenMode: npcCtx.greenMode || 'all_books',
        includeGlobalWorldbooks: !!npcCtx.includeGlobalWorldbooks,
        skipDisabledWorldInfo: npcCtx.skipDisabledWorldInfo !== false,
        skippedDisabledCount: npcCtx.skippedDisabledCount || 0,
        skippedDisabledEntries: (npcCtx.skippedDisabledEntries || []).slice(0, 12),
        injectCharPersona: settings.injectCharPersona !== false,
        injectNpcPersona: settings.injectNpcPersona !== false,
        userName: persona.name || ctx?.name1 || '用户',
        userPersonaLen: (persona.description || '').length,
        charName: charPersona.name || ctx?.name2 || '未知',
        charParts: charPersona.partsLabel || '未读到字段',
        charLen: charPersona.charCount || 0,
        charSnippet: (charPersona.description || '').slice(0, 180),
        bookNames: npcCtx.bookNames,
        bookSources: npcCtx.bookSources,
        failedBooks: npcCtx.failedBooks,
        totalWiFound: npcCtx.totalWiFound,
        totalBlueFound: npcCtx.totalBlueFound,
        totalGreenFound: npcCtx.totalGreenFound,
        totalInjectedWiChars: npcCtx.totalInjectedWiChars,
        skippedMetaEntries: npcCtx.skippedMetaEntries.slice(0, 10),
        droppedByBudget: npcCtx.droppedByBudget.slice(0, 10),
        matchedEntries: npcCtx.wiBlocks.map(b => ({ name: b.name, source: b.source, reason: b.reason, isConstant: b.isConstant, len: b.charCount })),
        bbNpcNames: npcCtx.bbNpcs.map(n => n.name),
        hasManualNpc: !!npcCtx.manualText
    };
}

function buildCharPersonaPromptBlock(opts = {}, { compact = false, focusName = '' } = {}) {
    if (settings.injectCharPersona === false) return '';
    const cp = getEffectiveCharPersonaContext(opts);
    if (!cp.description) return '';
    const labelName = focusName || cp.name || '主角';
    if (compact) {
        const isBgOnly = opts.targetNames && opts.targetNames.length > 0 && !cp.matchedTarget && !cp.isCustom;
        if (isBgOnly) {
            return `【主角色卡（${cp.name}）人设背景参考（若提及该角色须符合其性格、职业与形象，切勿 OOC；但不要让非该角色本人代为发言）】\n${cp.description}`;
        }
        return `【角色卡（${labelName}）人设设定（防 OOC 核心依据！请严格保持性格底色、说话语气、口癖、喜好与人际边界）】\n${cp.description}`;
    }
    return `【当前角色卡（{{char}}：${cp.name}）人设设定（防 OOC 核心依据！请务必阅读）】\n- 请严格依据以下设定塑造 ${cp.name} 的性格、说话口吻、口癖、喜好、职业身份与人际边界（尤其是 Bubble 泡泡、微信对话及公开营业动态），**严禁脱离人设 OOC**！\n- 公开平台边界红线：微博、豆瓣、小红书、抖音、B站等公开区的大众/粉丝/营销号/厕所仍须严格遵守**非全知边界**，只能知道公开形象与已曝光信息，严禁把卡里的私密过往、隐藏动机或未官宣设定直接当成路人皆知的实锤。\n\n${cp.description}`;
}
function resolvePromptMacros(text, userName = '用户', charName = '主角') {
    let out = String(text || '');
    out = out.replace(/\{\{user\}\}/gi, userName).replace(/\{\{char\}\}/gi, charName);
    out = out.replace(/\{\{random::([\s\S]*?)\}\}/gi, (_, inner) => {
        const choices = String(inner || '').split('::').filter(Boolean);
        return choices.length ? choices[Math.floor(Math.random() * choices.length)] : '';
    });
    return out;
}
function collectActiveCustomPromptBlocks(userName = '用户', charName = '主角') {
    const slots = Array.isArray(settings.customPromptSlots) ? settings.customPromptSlots : [];
    const heads = [], tails = [];
    for (const s of slots) {
        if (!s || !s.enabled) continue;
        const raw = String(s.content || '').trim();
        if (!raw) continue;
        const resolved = resolvePromptMacros(raw, userName, charName).trim();
        if (!resolved) continue;
        if (s.position === 'tail') tails.push(resolved); else heads.push(resolved);
    }
    return { headText: heads.join('\n\n'), tailText: tails.join('\n\n') };
}

async function clearAllIDBStores() {
    try {
        const db = await openIDB();
        await new Promise((resolve) => {
            try {
                const storeNames = [];
                if (db.objectStoreNames.contains(IDB_STORE)) storeNames.push(IDB_STORE);
                if (db.objectStoreNames.contains(IDB_ASSETS_STORE)) storeNames.push(IDB_ASSETS_STORE);
                if (!storeNames.length) {
                    db.close();
                    resolve();
                    return;
                }
                const tx = db.transaction(storeNames, 'readwrite');
                storeNames.forEach(name => tx.objectStore(name).clear());
                tx.oncomplete = () => { try { db.close(); } catch {} resolve(); };
                tx.onerror = () => { try { db.close(); } catch {} resolve(); };
                tx.onabort = () => { try { db.close(); } catch {} resolve(); };
            } catch {
                try { db.close(); } catch {}
                resolve();
            }
        });
    } catch (e) {
        console.warn('[S26-CN-Phone-Pro] 清空 IndexedDB 异常（已继续清理内存与 localStorage）:', e);
    }
}

async function performFactoryReset() {
    try {
        const keysToRemove = [];
        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (k && (k.startsWith('s26cnp_phone_sidecar_') || k.startsWith('s26cnp_chat_'))) {
                keysToRemove.push(k);
            }
        }
        keysToRemove.forEach(k => {
            try { localStorage.removeItem(k); } catch {}
        });
    } catch (e) {
        console.warn('[S26-CN-Phone-Pro] 清空 localStorage 异常:', e);
    }

    await clearAllIDBStores();

    settings = JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
    globalAssets = emptyAssets();
    currentPhoneData = emptyPhoneData();
    currentHistoryIndex = { recentTopics: [] };
    currentRounds = [];
    currentKtStore = emptyKtStore();
    currentBubbleStore = emptyBubbleStore(); currentWeiboDmStore = emptyWeiboDmStore();
    currentSeenApps = emptySeenApps();
    loadedChatKey = currentChatKey;
    roundCursor = -1;
    isGenerating = false;
    regenTarget = null;
    lastTriggeredSignature = '';
    unreadCount = 0;

    const extOrbChk = document.getElementById('s26cnp-ext-show-orb');
    if (extOrbChk) extOrbChk.checked = true;
    resetOrbPosition();
    updateOrbVisualState();
    syncShellFrameBorder();
    syncStateToIframe();
    postToIframe({ type: 'FACTORY_RESET_DONE' });
}

function resolveChatIdentity() {
    const ctx = getSTContext();
    const bb = globalThis.STBaiBaiBook;
    let bbSnap = null;
    try {
        if (bb && typeof bb.getSnapshot === 'function') {
            bbSnap = bb.getSnapshot();
        }
    } catch {}

    const chatId = ctx?.chatId || bbSnap?.chat?.id || '';
    const charName = ctx?.name2 || bbSnap?.chat?.characterName || '';
    const groupId = ctx?.groupId || bbSnap?.chat?.groupId || '';

    if (!chatId && !charName && !groupId) {
        return { chatKey: '', chatLabel: '未打开聊天' };
    }
    const key = `st_${groupId ? 'grp_' + groupId + '_' : ''}${chatId || charName}`;
    const label = `${charName || '群聊'} (${chatId || groupId || '当前会话'})`;
    return { chatKey: key, chatLabel: label };
}

// =========================================================================
// 💬 S26 K-POP KakaoTalk 永久累积库 & 正文规范同步引擎 (v5.0.0)
// =========================================================================
function isUserSenderHost(sender, userName, explicitAvatar = '') {
    if (String(explicitAvatar || '').trim() === '__USER__') return true;
    const s = String(sender || '').trim();
    if (!s) return false;
    const low = s.toLowerCase();
    if (low === 'me' || low === 'user' || low === '__user__' || s === '我' || low === '{{user}}') return true;
    const u = String(userName || '').trim();
    if (u && (s === u || s.includes(u) || (s.length >= 2 && u.includes(s)))) return true;
    return false;
}
function normalizeNameUnicode(raw) {
    let s = String(raw || '').replace(/[\u200B-\u200F\u202A-\u202E\uFEFF]/g, '').replace(/\u00A0/g, ' ');
    try { s = s.normalize('NFC'); } catch {}
    return s.replace(/\s+/g, ' ').trim();
}

function strictIsUserToken(rawToken, userName) {
    const s = normalizeNameUnicode(rawToken);
    if (!s || s.length > 18) return false;
    const low = s.toLowerCase();
    if (low === 'me' || low === 'user' || low === '__user__' || s === '我' || low === '{{user}}') return true;
    const u = normalizeNameUnicode(userName);
    if (!u) return false;
    if (s === u) return true;
    const canon = resolveCanonicalChar(s).canonical;
    return !!(canon && canon === u);
}

function isNonMemberBioToken(raw) {
    const s = normalizeNameUnicode(raw);
    if (!s) return true;
    // 1. 括号不成对（如把双语简介从中间拦腰截断产生的 `...（温流` 或 `泰民）`）
    const openCnt = (s.match(/[（(]/g) || []).length;
    const closeCnt = (s.match(/[）)]/g) || []).length;
    if (openCnt !== closeCnt) return true;
    // 2. 包含明显的句子/简介分隔符或标点
    if (/[—–。！？!?~～]|\s-\s|--|\bvs\b|\d+~\d+/i.test(s)) return true;
    // 3. 长度异常（单个人名不可能超过 30 字，去掉括号译名后也不可能超过 20 字）
    const withoutParen = s.replace(/[（(][^）)]*[）)]/g, '').trim();
    if (s.length > 30 || withoutParen.length > 20) return true;
    // 4. 包含长句/简介高频叙述词（而非人名）
    if (/(?:多亏|昨晚|今晚|今天|明天|刚刚|因为|所以|发挥|大爆发|护嗓|实况|转播|中继|隔壁|同天|回归|打歌|庆祝|讨论|吐槽|吃瓜|关于|室友姐姐|덕분에|어젯밤|오늘|같은\s*날|중계|실시간|룸메이트|컴백|올킬|대박|챙겨준)/.test(s)) {
        return true;
    }
    return false;
}

function resolveCanonicalChar(rawName) {
    const s = normalizeNameUnicode(rawName);
    if (!s) return { canonical: '', display: '', koKey: '', enKey: '', avatar: '' };
    const m = s.match(/^([\s\S]*?)\s*[（(]([^（）()]+)[）)]\s*$/);
    if (m && m[2].trim()) {
        const prefix = m[1].trim();
        const cnRaw = m[2].trim();
        const cn = cnRaw.replace(/\s+/g, '');
        // 提取最后一个韩文词（支持 1 字韩文艺名如 키/뷔/진，以及 2~4 字姓名如 온유/종현/강슬기）
        const koAll = prefix.match(/[가-힣]+/g);
        const koKey = koAll && koAll.length ? koAll[koAll.length - 1] : '';
        const enKey = /^[A-Za-z][A-Za-z0-9._\-\s]{0,16}$/.test(cnRaw) ? cn.toLowerCase() : '';
        return {
            canonical: cn,
            display: prefix ? `${prefix}（${cnRaw}）` : cnRaw,
            koKey,
            enKey,
            avatar: ''
        };
    }
    const clean = s.replace(/\s+/g, '');
    const koAll = s.match(/[가-힣]+/g);
    const koKey = koAll && koAll.length ? koAll[koAll.length - 1] : '';
    const enKey = /^[A-Za-z][A-Za-z0-9._\-\s]{0,16}$/.test(s) ? clean.toLowerCase() : '';
    return { canonical: clean, display: s, koKey, enKey, avatar: '' };
}

function scoreMemberDisplayQuality(displayStr) {
    const s = normalizeNameUnicode(displayStr);
    if (!s) return 0;
    let score = Math.min(s.length, 32);
    if (/[가-힣]/.test(s) && /[（(][一-龥A-Za-z][^（）()]*[）)]/.test(s)) score += 60;
    if (/^[A-Za-z0-9&-]+\s+[가-힣]/.test(s)) score += 25;
    if (/^.+练习生\s+[가-힣]/.test(s)) score += 15;
    return score;
}

function extractDeclaredGroupCount(countHint = '', subStr = '') {
    const ch = String(countHint || '').trim();
    if (ch) { const m1 = ch.match(/(?:^|[^0-9])(\d{1,3})(?:\s*[人명名位])?(?:$|[^0-9])/); if (m1) { const n = parseInt(m1[1], 10); if (n >= 3 && n <= 999) return n; } }
    const sub = String(subStr || '').trim();
    if (sub) {
        const m2 = sub.match(/(?:等共?|共|全员|合计|총|约)\s*(\d{1,3})\s*[人명名位]/); if (m2) { const n = parseInt(m2[1], 10); if (n >= 3 && n <= 999) return n; }
        const m3 = sub.match(/[（(]\s*(?:共|총)?\s*(\d{1,3})\s*[人명名位]\s*[）)]/); if (m3) { const n = parseInt(m3[1], 10); if (n >= 3 && n <= 999) return n; }
    }
    return 0;
}

function isPlaceholderMemberToken(raw) {
    const s = normalizeNameUnicode(raw);
    return !s || /^(?:等|等人|等等|等\s*\d+\s*[人명名位]|等共\s*\d+\s*[人명名位]|共\s*\d+\s*[人명名位]|其他(?:成员|人|工作人员)?|路人.*|외\s*\d+\s*명|등|\.{2,}|…+)$/.test(s);
}

function stripSummaryTailFromMember(raw) {
    return normalizeNameUnicode(raw).replace(/\s*(?:等共?\s*\d+\s*[人명名位]|等人|等\s*$|외\s*\d+\s*명|共\s*\d+\s*[人명名位]).*$/, '').trim();
}

function extractCleanMembersFromSub(subStr, userName = '') {
    const raw = normalizeNameUnicode(subStr);
    if (!raw) return { members: [], subHasUser: false };
    // 若整段是「韩文名单 — 韩文简介（中文名单 — 中文简介）」或「名单 — 简介」，先按双语括号外拆离简介尾巴
    const partsToScan = [];
    const biMatch = raw.match(/^([\s\S]+?)\s*[（(]([^()（）]+)[）)]\s*$/);
    if (biMatch && /[,，、]/.test(biMatch[1]) && /[,，、]/.test(biMatch[2])) {
        // 仅取破折号/冒号前的名单部分（如 `온유, 종현, 키, 민호, 태민 — 오늘 같은 날...` -> `온유, 종현, 키, 민호, 태민`）
        partsToScan.push(biMatch[1].split(/\s*[—–]\s*|\s+--\s+|\s+-\s+|[:：]/)[0]);
        partsToScan.push(biMatch[2].split(/\s*[—–]\s*|\s+--\s+|\s+-\s+|[:：]/)[0]);
    } else if (biMatch && !/[,，、]/.test(biMatch[1])) {
        // 整段是没有逗号的单句双语状态简介（如 402 室友签名），不是成员列表！
        return { members: [], subHasUser: false };
    } else {
        partsToScan.push(raw.split(/\s*[—–]\s*|\s+--\s+|\s+-\s+|[:：]/)[0]);
    }

    const rawTokens = [];
    for (const seg of partsToScan) {
        const cleanedSeg = String(seg || '').replace(/^(?:成员|群成员|멤버|成员列表)\s*[:：]?\s*/i, '').trim();
        if (!cleanedSeg) continue;
        cleanedSeg.split(/[,，、;；·&↔]+/).forEach(t => {
            const tt = normalizeNameUnicode(t);
            if (tt) rawTokens.push(tt);
        });
    }

    let subHasUser = false;
    const validNonUser = [];
    for (const tok of rawTokens) {
        if (isPlaceholderMemberToken(tok) || isNonMemberBioToken(tok)) continue;
        if (strictIsUserToken(tok, userName)) { subHasUser = true; continue; }
        validNonUser.push(tok);
    }
    return { members: dedupeAndNormalizeMembers(validNonUser), subHasUser };
}

function dedupeAndNormalizeMembers(rawList) {
    const entries = [];
    for (const raw of (Array.isArray(rawList) ? rawList : [])) {
        const s = stripSummaryTailFromMember(raw);
        if (!s || isPlaceholderMemberToken(s) || isNonMemberBioToken(s)) continue;
        const info = resolveCanonicalChar(s);
        const disp = info.display || s;
        const candidateKeys = new Set();
        if (info.canonical) candidateKeys.add(info.canonical.toLowerCase());
        if (info.koKey) candidateKeys.add(info.koKey.toLowerCase());
        if (info.enKey) candidateKeys.add(info.enKey.toLowerCase());
        if (candidateKeys.size === 0) candidateKeys.add(s.toLowerCase());

        // 跨语种合并：只要 canonical / koKey / enKey 任意一项命中，就合并为同一人（如 SHINee 온유（温流）与 온유 / 温流）
        let matchedEntry = null;
        for (const ent of entries) {
            for (const k of candidateKeys) {
                if (ent.keys.has(k)) { matchedEntry = ent; break; }
            }
            if (matchedEntry) break;
        }
        if (matchedEntry) {
            candidateKeys.forEach(k => matchedEntry.keys.add(k));
            if (scoreMemberDisplayQuality(disp) > scoreMemberDisplayQuality(matchedEntry.display)) {
                matchedEntry.display = disp;
            }
        } else {
            entries.push({ keys: candidateKeys, display: disp });
        }
    }
    return entries.map(e => e.display);
}

function convertGroupContactToSingleInStore(store, oldContactId, partnerDisplay, preserveSub = '') {
    if (!store || !Array.isArray(store.contacts) || !partnerDisplay) return null;
    const oldContact = store.contacts.find(c => c && c.id === oldContactId);
    if (!oldContact || !oldContact.isGroup) return null;
    const oldMsgs = store.threads?.[oldContactId]?.messages || [];
    const singleContact = ensureSingleContactInStore(store, partnerDisplay, oldContact.avatar || '', preserveSub);
    if (!singleContact) return null;
    if (oldMsgs.length) {
        const migrated = oldMsgs.map(m => ({ ...m, sig: makeMsgSig(singleContact.id, m) }));
        appendMessagesToKtThreadDetailed(store, singleContact.id, migrated, { markUnread: false, skipDeleted: false, forceResync: true });
    }
    store.contacts = store.contacts.filter(c => c.id !== oldContactId);
    if (store.threads && store.threads[oldContactId]) delete store.threads[oldContactId];
    return singleContact;
}

function convertGroupContactToDuoInStore(store, oldContactId) {
    if (!store || !Array.isArray(store.contacts)) return null;
    const oldContact = store.contacts.find(c => c && c.id === oldContactId);
    if (!oldContact || !oldContact.isGroup || oldContact.isDuo) return null;
    const oldMsgs = store.threads?.[oldContactId]?.messages || [], userName = collectUserPersonaContext().name || getSTContext()?.name1 || '用户';
    const members = dedupeAndNormalizeMembers([...(Array.isArray(oldContact.members) ? oldContact.members : []), ...oldMsgs.filter(m => m?.sender && m.kind !== 'date' && m.kind !== 'system' && !isUserSenderHost(m.sender, userName, m.avatar)).map(m => m.sender)].filter(x => !isUserSenderHost(x, userName)));
    if (members.length !== 2) return null;
    const duoContact = ensureDuoContactInStore(store, '', members, '');
    if (!duoContact) return null;
    if (oldMsgs.length) appendMessagesToKtThreadDetailed(store, duoContact.id, oldMsgs.map(m => ({ ...m, sig: makeMsgSig(duoContact.id, m) })), { markUnread: false, skipDeleted: false, forceResync: true });
    store.contacts = store.contacts.filter(c => c.id !== oldContactId);
    if (store.threads && store.threads[oldContactId]) delete store.threads[oldContactId];
    return duoContact;
}

function sanitizeKtStoreContacts(store) {
    if (!store || !Array.isArray(store.contacts)) return false;
    const userName = collectUserPersonaContext().name || getSTContext()?.name1 || '用户';
    let changed = false;
    for (const th of Object.values(store.threads || {})) {
        if (!th || !Array.isArray(th.messages)) continue;
        const beforeLen = th.messages.length;
        th.messages = th.messages.filter(m => m && !(m.source === 'story' && m.kind === 'system' && isAppPushNotificationSystemMsg(m.time, m.text)));
        if (th.messages.length !== beforeLen) { if (Number(th.unread || 0) > th.messages.length) th.unread = th.messages.length; changed = true; }
    }
    const groupsToAutoConvertDuo = [];
    const groupsToAutoConvertSingle = [];
    for (const c of store.contacts) {
        if (!c) continue;
        if (c.isDuo) {
            if (Array.isArray(c.members) && c.members.length) {
                const before = JSON.stringify(c.members), cleaned = dedupeAndNormalizeMembers(c.members).slice(0, 2);
                if (JSON.stringify(cleaned) !== before) { c.members = cleaned; changed = true; }
            }
        } else if (c.isGroup) {
            const before = JSON.stringify(c.members || []), thMsgs = store.threads?.[c.id]?.messages || [];
            const hasUserInThread = thMsgs.some(m => m && m.sender && isUserSenderHost(m.sender, userName, m.avatar));
            const existingMembers = Array.isArray(c.members) ? c.members : [];
            const hadCorruptedTokens = existingMembers.some(x => isNonMemberBioToken(x));
            const bioFragments = existingMembers.filter(x => isNonMemberBioToken(x));

            const rawPool = existingMembers.length ? existingMembers : extractCleanMembersFromSub(c.sub || '', userName).members;
            const senderPool = thMsgs.filter(m => m && m.sender && m.kind !== 'date' && m.kind !== 'system' && !isUserSenderHost(m.sender, userName, m.avatar)).map(m => m.sender);
            const extractedCnt = extractDeclaredGroupCount('', c.sub || '');
            if (extractedCnt >= 3 && !(Number(c.totalCount) >= extractedCnt)) { c.totalCount = extractedCnt; changed = true; }

            const removedArr = Array.isArray(c.removedMembers) ? c.removedMembers : [];
            const removedSet = new Set(removedArr.map(x => resolveCanonicalChar(x).canonical).filter(Boolean));
            const isUserRemoved = removedArr.some(x => isUserSenderHost(x, userName));

            // 若之前曾被简介污染（含长句假成员），且消息记录里并没有用户发言、也不是用户手动点「+加成员」加进去的，自动移除误加的自己！
            const rawHasStrictUser = rawPool.some(x => strictIsUserToken(x, userName));
            const shouldKeepUser = !isUserRemoved && (
                hasUserInThread ||
                !!c.userManuallyAdded ||
                (!hadCorruptedTokens && rawHasStrictUser)
            );

            const normalizedNonUser = dedupeAndNormalizeMembers(
                [...rawPool, ...senderPool].filter(x => !isNonMemberBioToken(x) && !strictIsUserToken(x, userName) && !removedSet.has(resolveCanonicalChar(x).canonical))
            );
            const cleaned = shouldKeepUser ? [userName, ...normalizedNonUser] : normalizedNonUser;
            if (JSON.stringify(cleaned) !== before) { c.members = cleaned; changed = true; }
            if (cleaned.length) {
                const newSub = cleaned.join('、');
                if (c.sub !== newSub) { c.sub = newSub; changed = true; }
            }

            const isRealGroupRoomName = /(?:群聊|聊天群|群$|大群|小群|团聊|工作群|단체방|단톡방|단톡|실시간방|중계방|모임|방$)/.test(c.name || '');
            if (!c.forceGroup && !(Number(c.totalCount || 0) >= 3) && normalizedNonUser.length === 1 && shouldKeepUser && (hadCorruptedTokens || !isRealGroupRoomName)) {
                // 自动将误建为群聊的 1 对 1 私聊（如 SM练习生 강슬기）还原为干净的单人私聊，并把原签名保留到 sub
                const savedBio = (bioFragments[0] && !/[（(][^）)]*$/.test(bioFragments[0])) ? bioFragments[0] : '';
                groupsToAutoConvertSingle.push({ id: c.id, partner: normalizedNonUser[0], bio: savedBio });
            } else if (!c.forceGroup && !(Number(c.totalCount || 0) >= 3) && !isRealGroupRoomName && !shouldKeepUser && normalizedNonUser.length === 2) {
                groupsToAutoConvertDuo.push(c.id);
            }
        }
    }
    for (const item of groupsToAutoConvertSingle) { if (convertGroupContactToSingleInStore(store, item.id, item.partner, item.bio)) changed = true; }
    for (const gid of groupsToAutoConvertDuo) { if (convertGroupContactToDuoInStore(store, gid)) changed = true; }
    return changed;
}
function makeMsgSig(contactId, msg) {
    const body = String(msg.text || msg.note || msg.locTitle || msg.amount || '').replace(/\s+/g, '').slice(0, 42);
    return `${contactId}|${msg.kind || 'text'}|${msg.sender || ''}|${msg.time || ''}|${body}`;
}
function parseKoreanTimeMinutes(timeStr) {
    const m = String(timeStr || '').trim().match(/(오전|오후|AM|PM|上午|下午)?\s*(\d{1,2})\s*[:：]\s*(\d{2})/i);
    if (!m) return null;
    let h = parseInt(m[2], 10); const min = parseInt(m[3], 10), tag = (m[1] || '').toLowerCase();
    if ((tag === '오후' || tag === 'pm' || tag === '下午') && h < 12) h += 12;
    if ((tag === '오전' || tag === 'am' || tag === '上午') && h === 12) h = 0;
    return h * 60 + min;
}
function findLastMentionedCharacter(text, store, userName = '') {
    const s = String(text || ''); if (!s) return null;
    const candidates = [], seenKeys = new Set();
    const addCand = (display, canonical, keys) => {
        if (!canonical) return;
        const expanded = [...keys];
        const strippedRole = String(canonical).replace(/(?:经纪人|经理|室长|理事|代表|PD|作家|导演|前辈|欧巴|欧尼|努娜|老师|记者|制作人|社长|局长|组长|队长|忙内|매니저|실장|대표|PD님)$/i, '').trim();
        if (strippedRole && strippedRole.length >= 2 && strippedRole !== canonical) expanded.push(strippedRole);
        for (const k of expanded) {
            const kw = String(k || '').trim(); if (!kw || kw.length < 2) continue;
            const low = kw.toLowerCase(); if (isUserSenderHost(kw, userName) || seenKeys.has(low)) continue;
            seenKeys.add(low); candidates.push({ key: kw, low, display, canonical, avatar: '' });
        }
    };
    for (const c of (store?.contacts || [])) {
        if (!c) continue;
        if (!c.isGroup && !c.isDuo) { const info = resolveCanonicalChar(c.name); addCand(c.name, info.canonical, [c.name, info.canonical, info.koKey, ...(Array.isArray(c.aliases) ? c.aliases : [])]); }
        else if (Array.isArray(c.members)) { for (const m of c.members) { if (!m || isUserSenderHost(m, userName)) continue; const info = resolveCanonicalChar(m); addCand(info.display || m, info.canonical, [m, info.canonical, info.koKey]); } }
    }
    const sLow = s.toLowerCase(); let best = null;
    for (const cand of candidates) {
        const pos = sLow.lastIndexOf(cand.low); if (pos < 0) continue;
        const endPos = pos + cand.low.length;
        if (!best || endPos > best.endPos || (endPos === best.endPos && cand.low.length > best.len)) best = { endPos, len: cand.low.length, display: cand.display, canonical: cand.canonical, avatar: cand.avatar };
    }
    return best;
}
function findSingleContactInStore(store, rawName) {
    const info = resolveCanonicalChar(rawName);
    const cleanRaw = normalizeNameUnicode(rawName);
    if (!info.canonical && !cleanRaw) return null;
    const expectedId = info.canonical ? `single:${info.canonical}` : '';
    const contacts = Array.isArray(store?.contacts) ? store.contacts : [];
    return contacts.find(x => {
        if (!x || x.isGroup || x.isDuo) return false;
        if (expectedId && x.id === expectedId) return true;
        if (info.canonical && x.canonicalName === info.canonical) return true;
        if (Array.isArray(x.aliases) && x.aliases.some(a => a && ((info.canonical && a === info.canonical) || (cleanRaw && a === cleanRaw)))) return true;
        return false;
    }) || null;
}

function ensureSingleContactInStore(store, rawName, explicitAvatar = '', sub = '') {
    const info = resolveCanonicalChar(rawName); if (!info.canonical) return null;
    let c = findSingleContactInStore(store, rawName);
    const id = c ? c.id : `single:${info.canonical}`;
    if (!c) {
        c = { id, name: info.display || rawName, canonicalName: info.canonical, isGroup: false, avatar: explicitAvatar || '', members: [info.display || rawName], sub: sub || '微信好友', aliases: [], createdAt: Date.now(), updatedAt: Date.now() };
        store.contacts.push(c);
    } else {
        // 用户手动改过名（customNamed）后，绝不被后续正文自动覆盖回去！
        if (!c.customNamed && scoreMemberDisplayQuality(info.display) > scoreMemberDisplayQuality(c.name)) {
            c.name = info.display;
            c.members = [info.display];
        }
        if (sub && (!c.sub || c.sub === '微信好友')) c.sub = sub;
        c.updatedAt = Date.now();
    }
    if (!store.threads[c.id]) store.threads[c.id] = { contactId: c.id, unread: 0, messages: [] };
    return c;
}
function ensureDuoContactInStore(store, rawChatName, members = [], sub = '') {
    const normMembers = dedupeAndNormalizeMembers(members).slice(0, 2); if (normMembers.length < 2) return null;
    const infos = normMembers.map(m => resolveCanonicalChar(m));
    const pairSorted = [...infos].sort((a, b) => a.canonical.localeCompare(b.canonical, 'zh-Hans-CN'));
    const id = `duo:${pairSorted[0].canonical}__${pairSorted[1].canonical}`;
    const koA = infos[0].koKey || infos[0].canonical, koB = infos[1].koKey || infos[1].canonical;
    const autoName = (koA !== infos[0].canonical || koB !== infos[1].canonical) ? `${koA} ↔ ${koB}（${infos[0].canonical} & ${infos[1].canonical}）` : `${infos[0].canonical} ↔ ${infos[1].canonical}`;
    const cleanName = (rawChatName && /↔|&/.test(rawChatName)) ? String(rawChatName).trim() : autoName;
    let c = store.contacts.find(x => x.id === id);
    if (!c) { c = { id, name: cleanName, canonicalName: `${pairSorted[0].canonical}↔${pairSorted[1].canonical}`, isGroup: false, isDuo: true, rightMember: infos[1].canonical, avatar: '', members: normMembers, sub: sub || `窥屏私聊 · ${infos[0].canonical} ↔ ${infos[1].canonical}`, createdAt: Date.now(), updatedAt: Date.now() }; store.contacts.push(c); }
    else { c.isDuo = true; c.isGroup = false; c.members = dedupeAndNormalizeMembers([...(c.members || []), ...normMembers]).slice(0, 2); if (!c.rightMember && c.members.length >= 2) c.rightMember = resolveCanonicalChar(c.members[1]).canonical; c.updatedAt = Date.now(); }
    if (!store.threads[id]) store.threads[id] = { contactId: id, unread: 0, messages: [] };
    return c;
}
function ensureGroupContactInStore(store, groupName, members = [], sub = '', totalCount = 0) {
    const cleanName = String(groupName || '').trim() || 'K-POP 群聊';
    const inferredCount = Math.max(Number(totalCount) || 0, extractDeclaredGroupCount('', sub));
    const normMembers = dedupeAndNormalizeMembers(members);
    const normCanon = new Set(normMembers.map(m => resolveCanonicalChar(m).canonical).filter(Boolean));
    let c = store.contacts.find(x => x.isGroup && !x.isDuo && (x.name === cleanName || x.canonicalName === cleanName.replace(/\s+/g, '')));
    if (!c && normCanon.size >= 3) {
        c = store.contacts.find(x => {
            if (!x.isGroup || x.isDuo || !Array.isArray(x.members)) return false;
            const existCanon = new Set(x.members.map(m => resolveCanonicalChar(m).canonical));
            if (existCanon.size < 3) return false;
            let overlap = 0; normCanon.forEach(k => { if (existCanon.has(k)) overlap++; });
            return overlap >= 3 && overlap >= Math.max(normCanon.size, existCanon.size) - 1;
        });
    }
    if (!c) {
        const id = `group:${cleanName.replace(/\s+/g, '').slice(0, 24)}_${Date.now().toString(36)}`;
        c = { id, name: cleanName, canonicalName: cleanName.replace(/\s+/g, ''), isGroup: true, avatar: '', members: normMembers, totalCount: inferredCount >= 3 ? inferredCount : 0, sub: normMembers.length ? normMembers.join('、') : (sub || 'K-POP 群聊'), createdAt: Date.now(), updatedAt: Date.now() };
        store.contacts.push(c);
    } else {
        if (normMembers.length) {
            const uName = collectUserPersonaContext().name || getSTContext()?.name1 || '用户';
            const removedArr = Array.isArray(c.removedMembers) ? c.removedMembers : [];
            const removedSet = new Set(removedArr.map(x => resolveCanonicalChar(x).canonical).filter(Boolean));
            const isUserRemoved = removedArr.some(x => isUserSenderHost(x, uName));
            const filteredIncoming = normMembers.filter(m => isUserSenderHost(m, uName) ? !isUserRemoved : !removedSet.has(resolveCanonicalChar(m).canonical));
            if (filteredIncoming.length) c.members = dedupeAndNormalizeMembers([...(c.members || []), ...filteredIncoming]);
        }
        if (inferredCount >= 3 && inferredCount > Number(c.totalCount || 0)) c.totalCount = inferredCount;
        if (c.members && c.members.length && (!sub || /[,，、]/.test(sub))) c.sub = c.members.join('、');
        else if (sub) c.sub = sub;
        c.updatedAt = Date.now();
    }
    if (!store.threads[c.id]) store.threads[c.id] = { contactId: c.id, unread: 0, messages: [] };
    return c;
}
function findChronologicalInsertPos(existingMsgs, newMsg) {
    if (!Array.isArray(existingMsgs) || !existingMsgs.length || newMsg.source !== 'story' || typeof newMsg.sourceFloor !== 'number') return existingMsgs.length;
    const newMin = parseKoreanTimeMinutes(newMsg.time);
    for (let i = 0; i < existingMsgs.length; i++) {
        const em = existingMsgs[i];
        if (!em || em.source !== 'story' || typeof em.sourceFloor !== 'number') continue;
        if (em.sourceFloor > newMsg.sourceFloor) return i;
        if (em.sourceFloor === newMsg.sourceFloor) {
            if (typeof em.lineIndex === 'number' && typeof newMsg.lineIndex === 'number') { if (em.lineIndex > newMsg.lineIndex) return i; }
            else { const emMin = parseKoreanTimeMinutes(em.time); if (emMin !== null && newMin !== null && emMin > newMin) return i; }
        }
    }
    return existingMsgs.length;
}
function appendMessagesToKtThreadDetailed(store, contactId, msgs, { markUnread = true, skipDeleted = true, forceResync = false } = {}) {
    if (!contactId || !Array.isArray(msgs) || !msgs.length) return { added: 0, skippedDeleted: 0 };
    if (!store.threads[contactId]) store.threads[contactId] = { contactId, unread: 0, messages: [] };
    const thread = store.threads[contactId], existingSigs = new Set((thread.messages || []).map(m => m.sig || makeMsgSig(contactId, m)));
    if (!Array.isArray(store.deletedMsgSigs)) store.deletedMsgSigs = [];
    const deletedSet = new Set(store.deletedMsgSigs), uName = collectUserPersonaContext().name || getSTContext()?.name1 || '';
    let added = 0, skippedDeleted = 0, maxReplyPos = -1;
    for (const raw of msgs) {
        if (!raw) continue;
        const targetContactObj = (store.contacts || []).find(x => x && x.id === contactId) || null;
        const msg = { ...raw, id: raw.id || ('m_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7)), createdAt: raw.createdAt || Date.now() };
        if (msg.kind !== 'date' && msg.kind !== 'system' && msg.sender && msg.source !== 'user' && !isUserSenderHost(msg.sender, uName, msg.avatar)) {
            const aligned = applyContactMemberAlias(msg.sender, targetContactObj, uName);
            if (aligned && aligned !== msg.sender) {
                if (!msg.origSender) msg.origSender = msg.sender;
                msg.sender = aligned;
            }
        }
        if (msg.quoteSender && !isUserSenderHost(msg.quoteSender, uName)) {
            const alignedQ = applyContactMemberAlias(msg.quoteSender, targetContactObj, uName);
            if (alignedQ) msg.quoteSender = alignedQ;
        }
        msg.sig = raw.sig || (msg.source === 'user' ? `${makeMsgSig(contactId, msg)}|u:${msg.id}` : makeMsgSig(contactId, msg));
        if (msg.source !== 'user' && existingSigs.has(msg.sig)) continue;
        if (deletedSet.has(msg.sig)) {
            if (forceResync) { deletedSet.delete(msg.sig); store.deletedMsgSigs = store.deletedMsgSigs.filter(s => s !== msg.sig); }
            else if (skipDeleted) { skippedDeleted += 1; continue; }
        }
        const insertIdx = findChronologicalInsertPos(thread.messages, msg);
        thread.messages.splice(insertIdx, 0, msg); existingSigs.add(msg.sig); added += 1;
        const isReplyFromOther = msg.kind !== 'date' && msg.kind !== 'system' && msg.source !== 'user' && !isUserSenderHost(msg.sender, uName, msg.avatar);
        if (isReplyFromOther) maxReplyPos = Math.max(maxReplyPos, insertIdx);
        else if (maxReplyPos >= 0 && insertIdx <= maxReplyPos) maxReplyPos += 1;
    }
    if (maxReplyPos >= 0) { for (let k = 0; k <= maxReplyPos && k < thread.messages.length; k++) { if (thread.messages[k] && thread.messages[k].read === false) thread.messages[k].read = true; } }
    if (added > 0) {
        const c = store.contacts.find(x => x.id === contactId); if (c) c.updatedAt = Date.now();
        if (markUnread) { const incoming = msgs.filter(m => m.kind !== 'date' && m.kind !== 'system' && m.source !== 'user').length; thread.unread = Number(thread.unread || 0) + Math.min(added, Math.max(incoming, 0)); }
    }
    return { added, skippedDeleted };
}
function appendMessagesToKtThread(store, contactId, msgs, opts = {}) { return appendMessagesToKtThreadDetailed(store, contactId, msgs, opts).added; }

function isAppPushNotificationSystemMsg(metaTime = '', sysText = '') {
    const mt = String(metaTime || '').trim(), st = String(sysText || '').trim();
    if (mt.includes('|')) return true;
    if (/^(?:KakaoTalk|KKT|카카오톡|Instagram|Ins|Twitter|X|Theqoo|Pann|TikTok|YouTube|WeChat|Line|SMS|Mail|短信|电话|来电|通知|推送|系统通知|应用通知|银行|快递|外卖|日历|备忘录|邮件)(?:\s*[|·\-:：]|$)/i.test(mt)) return true;
    if (/<q>[\s\S]*?<\/q>/i.test(st)) return true;
    if (/메시지\s*\d+\s*개가\s*왔습니다|새\s*메시지가\s*도착|팔로우\s*중인\s*계정이|회원님을\s*언급했습니다|부재중\s*전화|收到来自.{1,36}?的\s*\d+\s*条消息|发来\s*\d+\s*条新?消息|你关注的账号发布了|提到了你|未接来电/i.test(st)) return true;
    return false;
}
function splitLocationInner(inner, trailingCn = '') {
    const segs = []; let buf = '', depth = 0;
    for (let ci = 0; ci < inner.length; ci++) {
        const ch = inner[ci];
        if (ch === '(' || ch === '（') depth += 1;
        else if (ch === ')' || ch === '）') depth = Math.max(0, depth - 1);
        if (ch === '-' && depth === 0) { if (buf.trim()) segs.push(buf.trim()); buf = ''; }
        else buf += ch;
    }
    if (buf.trim()) segs.push(buf.trim());
    let locTitle = segs.length ? segs[segs.length - 1] : inner;
    let locRegion = segs.length > 1 ? segs.slice(0, -1).join('-') : '';
    if (trailingCn && !/[（(][^()（）]*[\u4e00-\u9fff][^()（）]*[）)]\s*$/.test(locTitle)) locTitle = `${locTitle}（${trailingCn}）`;
    return { locRegion, locTitle };
}
function looksLikeAvatarFile(str) { return /\.(png|jpe?g|webp|gif)$/i.test(String(str || '').trim()); }

function stripAiThinkingAndFences(rawText) {
    let text = String(rawText || '');
    text = text
        .replace(/<think\b[^>]*>[\s\S]*?<\/think>/gi, '')
        .replace(/<thinking\b[^>]*>[\s\S]*?<\/thinking>/gi, '')
        .replace(/<thought\b[^>]*>[\s\S]*?<\/thought>/gi, '')
        .replace(/<reasoning\b[^>]*>[\s\S]*?<\/reasoning>/gi, '')
        .replace(/<analysis\b[^>]*>[\s\S]*?<\/analysis>/gi, '');
    // 若模型输出了未配对的思考结束标签（例如前面标签被流式截断），取最后一个结束标签之后的内容
    const strayClose = text.match(/[\s\S]*<\/(?:think|thinking|thought|reasoning|analysis)>\s*/i);
    if (strayClose && text.slice(strayClose[0].length).trim()) {
        text = text.slice(strayClose[0].length);
    }
    // 去掉残留的孤立开头思考标签
    text = text.replace(/<(?:think|thinking|thought|reasoning|analysis)\b[^>]*>/gi, '');
    text = text.replace(/<\/?s26_ultra>/gi, '').replace(/^```[a-zA-Z0-9_-]*\s*\n?/gm, '').replace(/^```\s*$/gm, '').replace(/```\s*$/gm, '');
    return text.trim();
}

function formatRawPreviewForErr(rawText) {
    const raw = String(rawText || '').trim();
    if (!raw) return '模型返回 0 字（空响应）';
    const flat = raw.replace(/\s+/g, ' ');
    return `模型返回 ${raw.length} 字，开头：${flat.slice(0, 140)}${flat.length > 140 ? '…' : ''}`;
}

function resolveChatReplyMaxTokens(minFloor = 8192) {
    const userMax = Number(settings.maxTokens) || 16384;
    return safeMaxTokens(Math.max(minFloor, userMax));
}

function normalizeRichLineCandidate(rawLine) {
    let s = String(rawLine || '').trim();
    if (!s) return '';
    // 去掉行首常见 Markdown 引用/列表/序号/粗体/反引号/HTML外层标签
    s = s.replace(/^(?:>\s*)+/, '').replace(/^[-*•·]\s+/, '').replace(/^\d+[\.、\)]\s*/, '').trim();
    if (/^`+/.test(s) && /`+$/.test(s)) s = s.replace(/^`+/, '').replace(/`+$/, '').trim();
    if (/^\*\*/.test(s) && s.endsWith('**')) s = s.slice(2, -2).trim();
    s = s.replace(/^<\/?(?:p|div|span|content|blockquote|section|article|br)\b[^>]*>/gi, '').replace(/<\/(?:p|div|span|content|blockquote|section|article)>$/gi, '').trim();
    // 兼容全角【Msg｜...】写法
    if (/^【(?:消息|语音|引用|定位|转账|撤回|系统|日期|Msg|BMsg)[｜|\-】]/i.test(s)) {
        s = s.replace(/^【/, '[').replace(/】$/, ']').replace(/｜/g, '|');
    } else if (/^\[(?:消息|语音|引用|定位|转账|撤回|系统|日期|Msg|BMsg)[｜|\-\]]/i.test(s)) {
        s = s.replace(/｜/g, '|');
    }
    if (!s.includes('[')) return '';
    if (!s.startsWith('[')) {
        const tagIdx = s.search(/\[(?:消息|语音|引用|定位|转账|撤回|系统|日期|Msg)(?:[\-|\]])/i);
        if (tagIdx > 0) s = s.slice(tagIdx).trim();
    }
    // 清理 [Msg|...] 尾部误附带的标点或反引号
    if (/^\[Msg\|/i.test(s)) {
        s = s.replace(/\][`"'。，,、;；]+$/, ']');
    }
    return s.startsWith('[') ? s : '';
}

function parseRichKakaoLine(line, userName, source = 'story', sourceFloor = null) {
    const s = normalizeRichLineCandidate(line);
    if (!s) return null;
    let m = s.match(/^\[日期\]\s*[:：]\s*(.+)$/);
    if (m) return { kind: 'date', sender: '', avatar: '', time: '', text: m[1].trim(), source, sourceFloor };
    m = s.match(/^\[系统(?:[-|]([^\]]+))?\]\s*[:：]\s*(.+)$/);
    if (m) {
        const metaTime = (m[1] || '').trim(), sysText = m[2].trim();
        if (source === 'story' && isAppPushNotificationSystemMsg(metaTime, sysText)) return null;
        return { kind: 'system', sender: '', avatar: '', time: metaTime, text: sysText, source, sourceFloor };
    }
    m = s.match(/^\[引用[-|]([^\]]+)\]\s*[:：]\s*(.+)$/);
    if (m) {
        const parts = m[1].split('|').map(x => x.trim()), reply = m[2].trim();
        if (parts.length >= 6 && looksLikeAvatarFile(parts[1])) { const sender = parts[0]; return { kind: 'quote', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', time: parts[2], quoteSender: parts[3], quoteType: parts[4], quoteContent: parts.slice(5).join('|'), text: reply, source, sourceFloor }; }
        if (parts.length >= 5) { const sender = parts[0]; return { kind: 'quote', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', time: parts[1], quoteSender: parts[2], quoteType: parts[3], quoteContent: parts.slice(4).join('|'), text: reply, source, sourceFloor }; }
    }
    m = s.match(/^\[语音[-|]([^\]]+)\]\s*[:：]\s*(.+)$/);
    if (m) {
        const parts = m[1].split('|').map(x => x.trim()), text = m[2].trim();
        if (parts.length >= 4 && looksLikeAvatarFile(parts[1])) { const sender = parts[0]; return { kind: 'voice', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', duration: parts[2], time: parts[3], text, source, sourceFloor }; }
        if (parts.length >= 3) { const sender = parts[0]; return { kind: 'voice', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', duration: parts[1], time: parts[2], text, source, sourceFloor }; }
    }
    m = s.match(/^\[转账[-|]([^\]]+)\](?:\s*[:：]\s*(.*))?$/);
    if (m) {
        const parts = m[1].split('|').map(x => x.trim()), note = (m[2] || '').trim();
        if (parts.length >= 4 && looksLikeAvatarFile(parts[1])) { const sender = parts[0]; return { kind: 'transfer', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', amount: parts[2], time: parts[3], note, text: note, source, sourceFloor }; }
        if (parts.length >= 3) { const sender = parts[0]; return { kind: 'transfer', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', amount: parts[1], time: parts[2], note, text: note, source, sourceFloor }; }
    }
    m = s.match(/^\[定位[-|]([^\]]+)\]\s*[:：]\s*\[([^\]]+)\](?:\s*[（(]([^）)]+)[）)])?$/);
    if (m) {
        const parts = m[1].split('|').map(x => x.trim());
        const { locRegion, locTitle } = splitLocationInner(m[2].trim(), (m[3] || '').trim());
        if (parts.length >= 3 && looksLikeAvatarFile(parts[1])) { const sender = parts[0]; return { kind: 'location', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', time: parts[2], locRegion, locTitle, text: locTitle, source, sourceFloor }; }
        if (parts.length >= 2) { const sender = parts[0]; return { kind: 'location', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', time: parts[1], locRegion, locTitle, text: locTitle, source, sourceFloor }; }
    }
    m = s.match(/^\[撤回[-|]([^\]]+)\](?:\s*[:：]\s*(.*))?$/);
    if (m) {
        const parts = m[1].split('|').map(x => x.trim()), text = (m[2] || '').trim();
        if (parts.length >= 3 && looksLikeAvatarFile(parts[1])) { const sender = parts[0]; return { kind: 'recall', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', time: parts[2], text, source, sourceFloor }; }
        if (parts.length >= 2) { const sender = parts[0]; return { kind: 'recall', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', time: parts[1], text, source, sourceFloor }; }
    }
    m = s.match(/^\[消息[-|]([^\]]+)\]\s*[:：]\s*(.+)$/);
    if (m) {
        const parts = m[1].split('|').map(x => x.trim()), content = m[2].trim();
        if (parts.length >= 3 && looksLikeAvatarFile(parts[1])) {
            const sender = parts[0], time = parts.slice(2).join(' ').trim();
            return { kind: 'text', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', time, text: sanitizeKakaoStickerHost(content), source, sourceFloor };
        }
        if (parts.length >= 2) {
            const sender = parts[0], time = parts.slice(1).join(' ').trim();
            // 注意：绝不把 `sender|time` 拼在一起传给 isAppPushNotificationSystemMsg（那样会把所有含 | 的正常消息当成推送过滤掉！）
            if (source === 'story' && isAppPushNotificationSystemMsg(sender, content)) return null;
            return { kind: 'text', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', time, text: sanitizeKakaoStickerHost(content), source, sourceFloor };
        }
    }
    if (/^\[Msg\|/i.test(s) && s.endsWith(']')) {
        const parts = s.slice(1, -1).split('|');
        if (parts.length >= 4) {
            const sender = parts[1].trim(), content = parts.slice(2, parts.length - 1).join('|').trim(), time = parts[parts.length - 1].trim();
            if (sender && content) return { kind: 'text', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', time, text: sanitizeKakaoStickerHost(content), source, sourceFloor };
        } else if (parts.length === 3) {
            const sender = parts[1].trim(), content = parts[2].trim();
            if (sender && content) return { kind: 'text', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', time: getCnTimeNowStr(), text: sanitizeKakaoStickerHost(content), source, sourceFloor };
        }
    }
    return null;
}

function parseKakaoMessagesWithFallback(rawText, { userName = '', defaultSender = '', fallbackTime = '', allowUserSender = false, maxCount = 5 } = {}) {
    const cleaned = stripAiThinkingAndFences(rawText);
    const timeVal = fallbackTime || getCnTimeNowStr();
    const parsedList = [];
    for (const line of cleaned.split(/\r?\n/)) {
        const parsed = parseRichKakaoLine(line, userName, 'ai', null);
        if (!parsed) continue;
        if (!allowUserSender && parsed.sender && isUserSenderHost(parsed.sender, userName, parsed.avatar)) continue;
        if (!parsed.time && parsed.kind !== 'date') parsed.time = timeVal;
        parsedList.push(parsed);
    }
    if (parsedList.length > 0) {
        return splitCombinedTextAndStickerMsgs(parsedList).slice(0, maxCount);
    }

    // 兜底解析 1：兼容思考/官逆模型偶尔漏写 [Msg|...] 直接输出 `角色名：内容` 或单人纯短句对话
    const fallbackMsgs = [];
    const lines = cleaned.split(/\r?\n/).map(l => String(l || '').trim()).filter(Boolean);
    const isMetaJunk = (line) => /^(?:好的|明白|以下是|这是|注意|提示|说明|回复如下|当然|ok|here\s+is|sure|\{.*"error"|<!doctype|<html|```|\[WeChat\]|\[Chat\|)/i.test(line);
    for (const rawLine of lines) {
        if (fallbackMsgs.length >= maxCount) break;
        let line = rawLine.replace(/^(?:>\s*)+/, '').replace(/^[-*•·]\s+/, '').replace(/^\d+[\.、\)]\s*/, '').trim();
        if (!line || isMetaJunk(line)) continue;
        if (/^\[?(?:WeChat|Chat|Weibo|Douban|Bubble|Xiaohongshu|Douyin|Bilibili)\b/i.test(line)) continue;

        const colonM = line.match(/^([^:：\n\[\]]{1,24})\s*[:：]\s*(.+)$/);
        if (colonM) {
            const candSender = colonM[1].trim().replace(/^\*+|\*+$/g, '');
            let candText = colonM[2].trim().replace(/^[“"「『]|[”"」』]$/g, '').trim();
            if (candText && !/^https?:\/\//i.test(candSender) && !/^(?:时间|备注|说明|系统|提示|回复|消息)$/.test(candSender)) {
                if (!allowUserSender && isUserSenderHost(candSender, userName)) continue;
                fallbackMsgs.push({
                    kind: 'text',
                    sender: defaultSender && isUserSenderHost(candSender, userName) ? defaultSender : candSender,
                    avatar: isUserSenderHost(candSender, userName) ? '__USER__' : '',
                    time: timeVal,
                    text: sanitizeKakaoStickerHost(candText),
                    source: 'ai',
                    sourceFloor: null
                });
                continue;
            }
        }
        // 单人聊天明确知道发送人时，容错把简短口语对话行直接作为 TA 发来的消息
        if (defaultSender && line.length <= 220 && !/^\s*[{\[<]/.test(line)) {
            const cleanUtterance = line.replace(/^[“"「『]|[”"」』]$/g, '').trim();
            if (cleanUtterance) {
                fallbackMsgs.push({
                    kind: 'text',
                    sender: defaultSender,
                    avatar: '',
                    time: timeVal,
                    text: sanitizeKakaoStickerHost(cleanUtterance),
                    source: 'ai',
                    sourceFloor: null
                });
            }
        }
    }
    return splitCombinedTextAndStickerMsgs(fallbackMsgs).slice(0, maxCount);
}

function parseBubbleMessagesWithFallback(rawText, fallbackTime, userName = '') {
    const cleaned = stripAiThinkingAndFences(rawText);
    const newMsgs = [];
    const timeVal = fallbackTime || getCnTimeNowStr();
    for (const rawLine of cleaned.split(/\r?\n/)) {
        let line = String(rawLine || '').trim();
        if (!line) continue;
        line = line.replace(/^(?:>\s*)+/, '').replace(/^[-*•·]\s+/, '').replace(/^\d+[\.、\)]\s*/, '').trim();
        if (/^`+/.test(line) && /`+$/.test(line)) line = line.replace(/^`+/, '').replace(/`+$/, '').trim();
        if (/^【(?:BMsg|Msg|语音)[｜|\-]/i.test(line)) line = line.replace(/^【/, '[').replace(/】$/, ']').replace(/｜/g, '|');
        else if (/^\[(?:BMsg|Msg|语音)[｜|\-]/i.test(line)) line = line.replace(/｜/g, '|');

        if (/^\[BMsg\|/i.test(line) && line.endsWith(']')) {
            const parts = line.slice(1, -1).split('|').map(x => x.trim());
            const bType = parts[1] || '普通';
            if (bType === '语音' && parts.length >= 4) {
                newMsgs.push({ kind: 'voice', duration: parts[2] || "7''", text: parts[3] || '', time: parts[4] || timeVal });
            } else if (parts.length >= 4) {
                newMsgs.push({ kind: 'text', text: parts.slice(2, parts.length - 1).join('|') || '', time: parts[parts.length - 1] || timeVal });
            } else if (parts.length === 3 && parts[2]) {
                newMsgs.push({ kind: 'text', text: parts[2], time: timeVal });
            }
        } else if (/^\[Msg\|/i.test(line) && line.endsWith(']')) {
            const parts = line.slice(1, -1).split('|').map(x => x.trim());
            if (parts.length >= 4 && parts[2]) newMsgs.push({ kind: 'text', text: parts.slice(2, parts.length - 1).join('|'), time: parts[parts.length - 1] || timeVal });
            else if (parts.length === 3 && parts[2]) newMsgs.push({ kind: 'text', text: parts[2], time: timeVal });
        } else if (/^\[语音[\-|]/.test(line)) {
            const parsed = parseRichKakaoLine(line, userName, 'ai', null);
            if (parsed) newMsgs.push({ kind: 'voice', duration: parsed.duration || "7''", text: parsed.text || '', time: parsed.time || timeVal });
        }
    }
    if (newMsgs.length > 0) return newMsgs.slice(0, 7);

    // 兜底：若官逆模型漏写 [BMsg|]，把简短口语行转成普通泡泡
    const fallback = [];
    for (const rawLine of cleaned.split(/\r?\n/)) {
        let line = String(rawLine || '').trim().replace(/^[-*•·]\s+/, '').replace(/^\d+[\.、\)]\s*/, '').trim();
        if (!line || line.length > 200) continue;
        if (/^(?:好的|明白|以下是|这是|注意|提示|说明|\[Artist\||\[Bubble\]|\{.*"error"|<!doctype|<html)/i.test(line)) continue;
        const colonM = line.match(/^[^:：]{1,18}[:：]\s*(.+)$/);
        if (colonM) line = colonM[1].trim();
        line = line.replace(/^[“"「『]|[”"」』]$/g, '').trim();
        if (line) fallback.push({ kind: 'text', text: sanitizeKakaoStickerHost(line), time: timeVal });
        if (fallback.length >= 6) break;
    }
    return fallback;
}

function extractFloorCleanTextForKt(i, msg) {
    let body = String(msg?.mes || '');
    if (!body && !msg?.is_user && globalThis.STBaiBaiBook && typeof globalThis.STBaiBaiBook.getFloor === 'function') {
        try { const f = globalThis.STBaiBaiBook.getFloor(i); if (f?.body) body = f.body; } catch {}
    }
    return body.replace(/<think>[\s\S]*?<\/think>/gi, '').replace(/<thinking>[\s\S]*?<\/thinking>/gi, '').replace(/<s26_ultra>[\s\S]*?<\/s26_ultra>/gi, '').trim();
}
function collectStoryFloorsForKtSync(limit = 4, maxFloor = null) {
    const ctx = getSTContext(), chat = Array.isArray(ctx?.chat) ? ctx.chat : [], results = [];
    const startIdx = (typeof maxFloor === 'number' && Number.isInteger(maxFloor) && maxFloor >= 0) ? Math.min(chat.length - 1, maxFloor) : chat.length - 1;
    const scanCap = Math.max(limit * 2, 6); let aiCount = 0;
    for (let i = startIdx; i >= 0 && aiCount < limit && results.length < scanCap; i--) {
        const msg = chat[i]; if (!msg) continue;
        const body = extractFloorCleanTextForKt(i, msg); if (!body) continue;
        const hasBubbleTag = /\[(消息|语音|引用|定位|转账|撤回|Msg)[\-|]/.test(body);
        if (msg.is_user) {
            if (!hasBubbleTag) continue;
            results.unshift({ floor: i, text: body, isUserFloor: true });
        } else if (msg.is_system) {
            // SillyTavern 隐藏楼层会标记 is_system=true；只要含聊天气泡同样照常同步，但不占未隐藏楼层配额
            if (!hasBubbleTag) continue;
            results.unshift({ floor: i, text: body, isUserFloor: false });
        } else {
            aiCount += 1;
            results.unshift({ floor: i, text: body, isUserFloor: false });
        }
    }
    return results;
}
function collectSpecificStoryFloorsForKtSync(floorIndices) {
    const chat = Array.isArray(getSTContext()?.chat) ? getSTContext().chat : [];
    const sorted = [...new Set((Array.isArray(floorIndices) ? floorIndices : []).map(Number).filter(n => Number.isInteger(n) && n >= 0 && n < chat.length))].sort((a, b) => a - b);
    const results = [];
    for (const idx of sorted) {
        const msg = chat[idx]; if (!msg) continue;
        const body = extractFloorCleanTextForKt(idx, msg);
        if (body) results.push({ floor: idx, text: body, isUserFloor: !!msg.is_user });
    }
    return results;
}
function collectAllChatFloorsForKtPicker() {
    const ctx = getSTContext(), chat = Array.isArray(ctx?.chat) ? ctx.chat : [], userName = collectUserPersonaContext().name || ctx?.name1 || '用户', list = [];
    for (let i = chat.length - 1; i >= 0; i--) {
        const msg = chat[i]; if (!msg) continue;
        const body = extractFloorCleanTextForKt(i, msg); if (!body) continue;
        let bubbleCount = 0, firstPrev = ''; const senderSet = [];
        for (const rawLine of body.split('\n')) {
            const trimmed = rawLine.trim(); if (!trimmed || !trimmed.includes('[')) continue;
            const parsed = parseRichKakaoLine(trimmed, userName, 'story', i); if (!parsed) continue;
            bubbleCount += 1;
            if (parsed.sender && parsed.kind !== 'date' && parsed.kind !== 'system') {
                const disp = isUserSenderHost(parsed.sender, userName, parsed.avatar) ? (userName || '我') : (resolveCanonicalChar(parsed.sender).canonical || parsed.sender);
                if (disp && !senderSet.includes(disp)) senderSet.push(disp);
            }
            if (!firstPrev && parsed.kind !== 'date') {
                const txt = parsed.kind === 'voice' ? `[语音] ${parsed.text}` : parsed.kind === 'transfer' ? `[转账 ${parsed.amount}] ${parsed.note || ''}` : parsed.kind === 'location' ? `[定位] ${parsed.locTitle}` : parsed.kind === 'recall' ? `[撤回] ${parsed.text}` : String(parsed.text || '');
                const cleanedTxt = txt.replace(/╒═════|╘═════/g, '').replace(/\[bqb:([^|\]]+):([^\]]+)\]/g, '[$2]').replace(/\s+/g, ' ').trim();
                if (cleanedTxt) firstPrev = cleanedTxt.slice(0, 48);
            }
        }
        list.push({ floor: i, isUser: !!msg.is_user, isHidden: !!msg.is_system, bubbleCount, senders: senderSet.slice(0, 5), preview: firstPrev || body.replace(/\s+/g, ' ').trim().slice(0, 46) });
    }
    return list;
}
function makeStoryBubbleContentKey(msg, userName = '') {
    if (!msg) return '';
    const rawSender = msg.origSender || msg.sender || '';
    const isUser = isUserSenderHost(rawSender, userName, msg.avatar || '');
    const senderKey = isUser ? '__USER__' : (resolveCanonicalChar(rawSender).canonical || String(rawSender).trim());
    return `${msg.kind || 'text'}|${senderKey}|${String(msg.time || '').trim()}|${String(msg.text || msg.note || msg.locTitle || msg.amount || '').replace(/\s+/g, '').slice(0, 48)}`;
}
function collectLiveStoryBubbleIndex() {
    const ctx = getSTContext(), chat = ctx?.chat; if (!Array.isArray(chat)) return null;
    const userName = collectUserPersonaContext().name || ctx?.name1 || '用户', liveKeys = new Set(), liveFloorsByKey = new Map(), bb = globalThis.STBaiBaiBook;
    for (let i = 0; i < chat.length; i++) {
        const msg = chat[i]; if (!msg) continue;
        const textSources = [];
        const rawMes = String(msg.mes || '').replace(/<think>[\s\S]*?<\/think>/gi, '').replace(/<thinking>[\s\S]*?<\/thinking>/gi, '').replace(/<s26_ultra>[\s\S]*?<\/s26_ultra>/gi, '').trim();
        if (rawMes) textSources.push(rawMes);
        if (!msg.is_user && bb && typeof bb.getFloor === 'function') {
            try { const bbBody = String(bb.getFloor(i)?.body || '').replace(/<think>[\s\S]*?<\/think>/gi, '').replace(/<thinking>[\s\S]*?<\/thinking>/gi, '').replace(/<s26_ultra>[\s\S]*?<\/s26_ultra>/gi, '').trim(); if (bbBody && bbBody !== rawMes) textSources.push(bbBody); } catch {}
        }
        for (const body of textSources) {
            const lines = body.split('\n');
            for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
                const trimmed = lines[lineIdx].trim(); if (!trimmed || !trimmed.includes('[')) continue;
                const parsed = parseRichKakaoLine(trimmed, userName, 'story', i); if (!parsed) continue;
                const key = makeStoryBubbleContentKey(parsed, userName); if (!key) continue;
                liveKeys.add(key); if (!liveFloorsByKey.has(key)) liveFloorsByKey.set(key, []);
                liveFloorsByKey.get(key).push({ floor: i, lineIndex: lineIdx });
            }
        }
    }
    return { liveKeys, liveFloorsByKey, userName, chatLen: chat.length };
}
function pruneDeletedStoryMsgsFromKtStore(store = currentKtStore, { allowEmptyChat = false, force = false } = {}) {
    if (!store || !store.threads || typeof store.threads !== 'object') return { removed: 0, updatedFloor: 0 };
    if (!force && settings.autoPruneDeletedStoryBubbles === false) return { removed: 0, updatedFloor: 0 };
    const { chatKey } = resolveChatIdentity();
    if (!chatKey || (currentChatKey && chatKey !== currentChatKey)) return { removed: 0, updatedFloor: 0 };
    const index = collectLiveStoryBubbleIndex();
    if (!index || (index.chatLen === 0 && !allowEmptyChat)) return { removed: 0, updatedFloor: 0 };
    const { liveKeys, liveFloorsByKey, userName } = index; let removed = 0, updatedFloor = 0;
    for (const thread of Object.values(store.threads)) {
        if (!thread || !Array.isArray(thread.messages) || !thread.messages.length) continue;
        const kept = []; let removedInThread = 0;
        for (const m of thread.messages) {
            if (!m) continue;
            if (m.source !== 'story') { kept.push(m); continue; }
            const key = makeStoryBubbleContentKey(m, userName);
            if (liveKeys.has(key)) {
                const locs = liveFloorsByKey.get(key) || [];
                if (locs.length && typeof m.sourceFloor === 'number' && !locs.some(loc => loc.floor === m.sourceFloor)) { m.sourceFloor = locs[0].floor; m.lineIndex = locs[0].lineIndex; updatedFloor += 1; }
                kept.push(m);
            } else { removed += 1; removedInThread += 1; }
        }
        if (removedInThread > 0) { thread.messages = kept; if (Number(thread.unread || 0) > kept.length) thread.unread = kept.length; if (kept.length === 0) thread.unread = 0; }
    }
    if (removed > 0 && Object.values(store.threads).reduce((acc, th) => acc + Number(th?.unread || 0), 0) === 0) {
        currentSeenApps.kt = true;
        if (currentRounds.length > 0) { const li = currentRounds.length - 1; currentRounds[li].seenApps = { ...emptySeenApps(), ...(currentRounds[li].seenApps || {}), kt: true }; }
    }
    return { removed, updatedFloor };
}
function recordDeletedMessagesInStore(store, msgs, userName = '') {
    if (!store || !Array.isArray(msgs) || !msgs.length) return;
    if (!Array.isArray(store.deletedMsgSigs)) store.deletedMsgSigs = [];
    if (!Array.isArray(store.deletedStoryKeys)) store.deletedStoryKeys = [];
    const uName = userName || collectUserPersonaContext().name || getSTContext()?.name1 || '用户';
    for (const m of msgs) {
        if (!m) continue;
        if (m.sig && !store.deletedMsgSigs.includes(m.sig)) store.deletedMsgSigs.push(m.sig);
        if (m.source === 'story' && m.kind !== 'date') {
            const ckey = makeStoryBubbleContentKey(m, uName);
            if (ckey && !store.deletedStoryKeys.includes(ckey)) store.deletedStoryKeys.push(ckey);
            if (ckey && store.storyRedirects && store.storyRedirects[ckey]) delete store.storyRedirects[ckey];
        }
    }
    if (store.deletedMsgSigs.length > 3000) store.deletedMsgSigs = store.deletedMsgSigs.slice(-3000);
    if (store.deletedStoryKeys.length > 3000) store.deletedStoryKeys = store.deletedStoryKeys.slice(-3000);
}
function findExistingGroupInStoreReadOnly(store, groupName, members = []) {
    const cleanName = String(groupName || '').trim() || 'K-POP 群聊';
    const normCanon = new Set(dedupeAndNormalizeMembers(members).map(m => resolveCanonicalChar(m).canonical).filter(Boolean));
    let c = (store.contacts || []).find(x => x && x.isGroup && !x.isDuo && (x.name === cleanName || x.canonicalName === cleanName.replace(/\s+/g, '')));
    if (!c && normCanon.size >= 3) {
        c = (store.contacts || []).find(x => {
            if (!x || !x.isGroup || x.isDuo || !Array.isArray(x.members)) return false;
            const existCanon = new Set(x.members.map(m => resolveCanonicalChar(m).canonical));
            if (existCanon.size < 3) return false;
            let overlap = 0; normCanon.forEach(k => { if (existCanon.has(k)) overlap++; });
            return overlap >= 3 && overlap >= Math.max(normCanon.size, existCanon.size) - 1;
        });
    }
    return c || null;
}
function syncStoryFloorsToKtStoreDetailed(floorsList, store = currentKtStore, { forceResync = false } = {}) {
    if (!Array.isArray(floorsList) || !floorsList.length) return { added: 0, skippedDeleted: 0 };
    const userName = collectUserPersonaContext().name || getSTContext()?.name1 || '用户';
    let totalAdded = 0, totalSkippedDeleted = 0;
    if (!store.storyRedirects || typeof store.storyRedirects !== 'object') store.storyRedirects = {};
    if (!Array.isArray(store.deletedStoryKeys)) store.deletedStoryKeys = [];
    if (!Array.isArray(store.deletedMsgSigs)) store.deletedMsgSigs = [];

    const allSegments = [];
    for (const fl of floorsList) {
        const rawText = String(fl?.text || ''); if (!rawText) continue;
        const lines = rawText.split('\n'); let curSeg = null, gapNarrativeLines = 0, lastNarrativeSnippet = '';
        for (let i = 0; i < lines.length; i++) {
            const trimmed = lines[i].trim(); if (!trimmed) continue;
            const parsed = parseRichKakaoLine(trimmed, userName, 'story', fl.floor);
            if (parsed) {
                parsed.lineIndex = i;
                if (curSeg && parsed.kind === 'system') {
                    const hasPriorChat = curSeg.items.some(it => it.kind !== 'date' && it.kind !== 'system');
                    const isNewChatSys = /添加.*好友|好友|친구를\s*추가|차단|屏蔽|解除屏蔽|拉黑|创建了群|邀请.*加入/i.test(parsed.text || '');
                    const priorNonUsers = new Set(curSeg.items.filter(it => it.sender && it.kind !== 'date' && it.kind !== 'system' && !isUserSenderHost(it.sender, userName, it.avatar)).map(it => resolveCanonicalChar(it.sender).canonical).filter(Boolean));
                    if (hasPriorChat && (isNewChatSys || priorNonUsers.size <= 1)) curSeg = null;
                }
                if (!curSeg) { curSeg = { floor: fl.floor, items: [], beforeContext: lastNarrativeSnippet, gapAfter: '' }; allSegments.push(curSeg); }
                curSeg.items.push(parsed); gapNarrativeLines = 0;
            } else {
                lastNarrativeSnippet = (lastNarrativeSnippet + ' ' + trimmed).slice(-360);
                if (curSeg) { curSeg.gapAfter = (curSeg.gapAfter + ' ' + trimmed).slice(-240); gapNarrativeLines += 1; if (gapNarrativeLines >= 2 || trimmed.length > 55 || /^[-*_]{3,}$/.test(trimmed)) curSeg = null; }
            }
        }
    }
    for (const seg of allSegments) {
        const nonUserSenders = [], seenCanon = new Set();
        for (const item of seg.items) {
            if (!item.sender || item.kind === 'date' || item.kind === 'system' || isUserSenderHost(item.sender, userName, item.avatar)) continue;
            const info = resolveCanonicalChar(item.sender);
            if (info.canonical && !seenCanon.has(info.canonical)) { seenCanon.add(info.canonical); nonUserSenders.push({ raw: item.sender, avatar: item.avatar, ...info }); }
        }
        seg.nonUserSenders = nonUserSenders;
    }
    const globalLiveStoryMap = new Map();
    for (const [cid, th] of Object.entries(store.threads || {})) {
        if (!th || !Array.isArray(th.messages)) continue;
        for (const em of th.messages) { if (!em || em.kind === 'date') continue; const ck = makeStoryBubbleContentKey(em, userName); if (ck && !globalLiveStoryMap.has(ck)) globalLiveStoryMap.set(ck, cid); }
    }
    const deletedStoryKeySet = new Set(store.deletedStoryKeys), deletedSigSet = new Set(store.deletedMsgSigs);
    let lastSingleContactId = '';
    for (let sIdx = 0; sIdx < allSegments.length; sIdx++) {
        const seg = allSegments[sIdx], nonUserSenders = seg.nonUserSenders || [];
        let fallbackPlan = null;
        if (nonUserSenders.length === 1) {
            const p = nonUserSenders[0];
            const existingSingle = findSingleContactInStore(store, p.raw);
            const predictedId = existingSingle ? existingSingle.id : `single:${p.canonical}`;
            fallbackPlan = { type: 'single', predictedId, existing: existingSingle, raw: p.raw, avatar: p.avatar };
            lastSingleContactId = predictedId;
        } else if (nonUserSenders.length === 2 && !seg.items.some(it => it.sender && isUserSenderHost(it.sender, userName, it.avatar)) && !(/群聊|聊天群|微信群|大群|단체방|단톡방|단톡/.test(seg.beforeContext || '') && !/私聊|个人|单独/.test(seg.beforeContext || ''))) {
            const pairSorted = [...nonUserSenders].sort((a, b) => a.canonical.localeCompare(b.canonical, 'zh-Hans-CN'));
            const predictedId = `duo:${pairSorted[0].canonical}__${pairSorted[1].canonical}`;
            fallbackPlan = { type: 'duo', predictedId, existing: (store.contacts || []).find(x => x && x.id === predictedId) || null, members: nonUserSenders.map(x => x.display) };
        } else if (nonUserSenders.length >= 2) {
            const gName = nonUserSenders.slice(0, 3).map(x => x.canonical).join('·') + (nonUserSenders.length > 3 ? '等' : '') + ' 群聊';
            const members = nonUserSenders.map(x => x.display), existing = findExistingGroupInStoreReadOnly(store, gName, members);
            fallbackPlan = { type: 'group', predictedId: existing ? existing.id : '', existing, gName, members };
        } else {
            let matchedChar = null;
            for (const item of seg.items) { if (item.kind === 'quote' && item.quoteSender && !isUserSenderHost(item.quoteSender, userName)) { const qInfo = resolveCanonicalChar(item.quoteSender); if (qInfo.canonical) { matchedChar = { display: qInfo.display, avatar: '', canonical: qInfo.canonical }; break; } } }
            // 优先看紧随其后的下一段是不是对方回复（防止用户发消息时正文里提到第三者名字如“俞永镇理事”被误归给第三者）
            if (!matchedChar && sIdx + 1 < allSegments.length) {
                const nextSeg = allSegments[sIdx + 1];
                if (nextSeg && nextSeg.nonUserSenders.length === 1 && (nextSeg.floor - seg.floor) <= 2) {
                    const gapMention = findLastMentionedCharacter(seg.gapAfter || '', store, userName), nextPartner = nextSeg.nonUserSenders[0];
                    if (!gapMention || gapMention.canonical === nextPartner.canonical) matchedChar = { display: nextPartner.raw, avatar: nextPartner.avatar, canonical: nextPartner.canonical };
                }
            }
            if (!matchedChar && seg.beforeContext) matchedChar = findLastMentionedCharacter(seg.beforeContext, store, userName);
            if (!matchedChar) matchedChar = findLastMentionedCharacter(seg.items.map(it => [it.text, it.note, it.locTitle].filter(Boolean).join(' ')).join(' '), store, userName);
            if (matchedChar) {
                const existingMatched = findSingleContactInStore(store, matchedChar.display);
                const predictedId = existingMatched ? existingMatched.id : `single:${matchedChar.canonical}`;
                fallbackPlan = { type: 'single', predictedId, existing: existingMatched, raw: matchedChar.display, avatar: matchedChar.avatar };
                lastSingleContactId = predictedId;
            } else if (lastSingleContactId) {
                const existing = (store.contacts || []).find(x => x && x.id === lastSingleContactId) || null;
                if (existing) fallbackPlan = { type: 'existing', predictedId: existing.id, existing };
            }
        }
        const redirectedBuckets = new Map(), fallbackItems = [];
        const fallbackThreadSigs = fallbackPlan?.existing ? new Set((store.threads?.[fallbackPlan.existing.id]?.messages || []).map(m => m.sig || makeMsgSig(fallbackPlan.existing.id, m))) : new Set();
        for (const item of seg.items) {
            if (!item) continue;
            const ckey = item.kind !== 'date' ? makeStoryBubbleContentKey(item, userName) : '';
            if (ckey) {
                const redirectedId = store.storyRedirects[ckey];
                if (redirectedId && (store.contacts || []).some(c => c && c.id === redirectedId)) {
                    if (!globalLiveStoryMap.has(ckey) || globalLiveStoryMap.get(ckey) !== redirectedId) { if (!redirectedBuckets.has(redirectedId)) redirectedBuckets.set(redirectedId, []); redirectedBuckets.get(redirectedId).push(item); }
                    continue;
                }
                if (globalLiveStoryMap.has(ckey)) continue;
                if (deletedStoryKeySet.has(ckey)) {
                    if (forceResync) { deletedStoryKeySet.delete(ckey); store.deletedStoryKeys = store.deletedStoryKeys.filter(k => k !== ckey); }
                    else { totalSkippedDeleted += 1; continue; }
                }
            }
            if (!fallbackPlan) continue;
            if (fallbackPlan.predictedId) {
                const predSig = makeMsgSig(fallbackPlan.predictedId, item);
                if (fallbackThreadSigs.has(predSig)) continue;
                if (!forceResync && deletedSigSet.has(predSig)) { totalSkippedDeleted += 1; continue; }
            }
            fallbackItems.push(item);
        }
        for (const [dstId, itemsForDst] of redirectedBuckets.entries()) {
            const res = appendMessagesToKtThreadDetailed(store, dstId, itemsForDst, { markUnread: true, skipDeleted: !forceResync, forceResync });
            totalAdded += res.added; totalSkippedDeleted += res.skippedDeleted;
            if (res.added > 0) itemsForDst.forEach(it => { if (it.kind !== 'date') { const ck = makeStoryBubbleContentKey(it, userName); if (ck) globalLiveStoryMap.set(ck, dstId); } });
        }
        if (fallbackPlan && fallbackItems.length > 0 && (fallbackItems.some(it => it.kind !== 'date') || fallbackPlan.existing)) {
            let targetContact = fallbackPlan.existing || null;
            if (!targetContact) {
                if (fallbackPlan.type === 'single') targetContact = ensureSingleContactInStore(store, fallbackPlan.raw, fallbackPlan.avatar);
                else if (fallbackPlan.type === 'duo') targetContact = ensureDuoContactInStore(store, '', fallbackPlan.members, '');
                else if (fallbackPlan.type === 'group') targetContact = ensureGroupContactInStore(store, fallbackPlan.gName, fallbackPlan.members);
            }
            if (targetContact) {
                const res = appendMessagesToKtThreadDetailed(store, targetContact.id, fallbackItems, { markUnread: true, skipDeleted: !forceResync, forceResync });
                totalAdded += res.added; totalSkippedDeleted += res.skippedDeleted;
                if (res.added > 0) fallbackItems.forEach(it => { if (it.kind !== 'date') { const ck = makeStoryBubbleContentKey(it, userName); if (ck) globalLiveStoryMap.set(ck, targetContact.id); } });
            }
        }
    }
    return { added: totalAdded, skippedDeleted: totalSkippedDeleted };
}
function syncStoryFloorsToKtStore(floorsList, store = currentKtStore, opts = {}) { return syncStoryFloorsToKtStoreDetailed(floorsList, store, opts).added; }
function normalizeLegacyKtMessageObj(m, userName) {
    if (!m) return null;
    if (m.kind) return m;
    const sender = String(m.sender ?? m.n ?? '').trim();
    return { kind: 'text', sender, avatar: isUserSenderHost(sender, userName) ? '__USER__' : '', time: String(m.time ?? m.t ?? '').trim(), text: sanitizeKakaoStickerHost(String(m.text ?? m.m ?? '').trim()), source: 'ai', sourceFloor: null };
}
function mergeGeneratedKtChatsIntoStore(ktChats, store = currentKtStore) {
    if (!Array.isArray(ktChats) || !ktChats.length) return 0;
    const userName = collectUserPersonaContext().name || getSTContext()?.name1 || '用户';
    let totalAdded = 0;
    for (const chat of ktChats) {
        const msgs = (Array.isArray(chat.messages) ? chat.messages : []).map(m => normalizeLegacyKtMessageObj(m, userName)).filter(Boolean);
        if (!msgs.length) continue;
        let hasUserSender = false; const nonUserSet = new Map();
        msgs.forEach(m => {
            if (!m.sender || m.kind === 'date' || m.kind === 'system') return;
            if (isUserSenderHost(m.sender, userName, m.avatar)) { hasUserSender = true; return; }
            const info = resolveCanonicalChar(m.sender);
            if (info.canonical && !nonUserSet.has(info.canonical)) nonUserSet.set(info.canonical, { raw: m.sender, avatar: m.avatar, ...info });
        });
        const countHint = normalizeNameUnicode(chat.count || ''), chatNameStr = normalizeNameUnicode(chat.name || '');
        const senderDisplays = Array.from(nonUserSet.values()).map(x => x.display);
        const declaredCount = extractDeclaredGroupCount(countHint, chat.sub || '');

        const isExplicitSingleTag = /^(?:单人|1对1|1v1|私聊|个人|2人?)$/i.test(countHint) && !/↔|&/.test(chatNameStr);
        const isRealGroupRoomName = /(?:群聊|聊天群|群$|大群|小群|团聊|工作群|단체방|단톡방|단톡|실시간방|중계방|모임|방$)/.test(chatNameStr);
        const isExplicitDuoTag = /双人|1v1|duo|窥屏|二人|两人/i.test(countHint) || /↔|&/.test(chatNameStr);
        const isExplicitGroupTag = !isExplicitSingleTag && (/群|group/i.test(countHint) || declaredCount >= 3 || isRealGroupRoomName);
        const matchesExistingBigGroup = store.contacts.some(x => x && x.isGroup && !x.isDuo && (Number(x.totalCount || 0) >= 3 || (x.members || []).length >= 3) && (x.name === chatNameStr || x.canonicalName === chatNameStr.replace(/\s+/g, '')));

        // 仅在可能是群聊或双人私聊时才从 chat.sub 提取成员（绝不把单人好友的状态签名拆成群成员！）
        const shouldParseSubMembers = isExplicitGroupTag || isExplicitDuoTag || matchesExistingBigGroup || nonUserSet.size >= 2;
        const parsedSub = shouldParseSubMembers ? extractCleanMembersFromSub(chat.sub || '', userName) : { members: [], subHasUser: false };
        const subMembersClean = parsedSub.members;
        const combinedNonUser = dedupeAndNormalizeMembers([...senderDisplays, ...subMembersClean]);

        const isSingleChat = (isExplicitSingleTag && nonUserSet.size <= 1) || (hasUserSender && nonUserSet.size === 1 && !isExplicitGroupTag && !matchesExistingBigGroup && declaredCount < 3);
        const isDuoChat = !isSingleChat && !hasUserSender && !matchesExistingBigGroup && declaredCount < 3 && !isRealGroupRoomName && (combinedNonUser.length === 2 || (isExplicitDuoTag && nonUserSet.size === 2));
        const isGroupChat = !isSingleChat && !isDuoChat && (isExplicitGroupTag || declaredCount >= 3 || nonUserSet.size >= 3 || (hasUserSender && nonUserSet.size >= 2) || (nonUserSet.size >= 2 && subMembersClean.length >= 3));

        let target = null;
        if (isDuoChat) {
            target = ensureDuoContactInStore(store, chatNameStr, senderDisplays.length === 2 ? senderDisplays : combinedNonUser.slice(0, 2), chat.sub || '');
        } else if (isGroupChat) {
            const baseMembers = dedupeAndNormalizeMembers([...senderDisplays, ...subMembersClean]);
            const includeUser = hasUserSender || parsedSub.subHasUser;
            target = ensureGroupContactInStore(store, chatNameStr, includeUser ? [userName, ...baseMembers] : baseMembers, chat.sub || '', declaredCount);
        } else {
            const firstOther = Array.from(nonUserSet.values())[0];
            target = ensureSingleContactInStore(store, (firstOther && firstOther.raw) || chatNameStr, firstOther?.avatar || '', chat.sub || '');
        }
        if (target) totalAdded += appendMessagesToKtThread(store, target.id, msgs, { markUnread: true, skipDeleted: false });
    }
    return totalAdded;
}
function buildPersistentKtPromptContext(store = currentKtStore) {
    const contacts = Array.isArray(store?.contacts) ? store.contacts : [];
    if (!contacts.length) return '';
    const active = contacts.map(c => ({ c, msgs: store.threads?.[c.id]?.messages || [] })).sort((a, b) => (b.c.updatedAt || 0) - (a.c.updatedAt || 0)).slice(0, 6);
    const uName = collectUserPersonaContext().name || getSTContext()?.name1 || '用户';
    const lines = ['【KakaoTalk 现有持久联系人、群聊与最新记录（系统已自动同步正文气泡；请紧接着最新消息往下续写新对话，严禁复读下面已经发过的原话！）】'];
    active.forEach(({ c, msgs }, idx) => {
        const userInGroup = c.isGroup && (c.members || []).some(m => isUserSenderHost(m, uName));
        const userGroupNote = c.isGroup ? (userInGroup ? `；${uName}（{{user}}）也在本群内，可自然与 TA 互动` : `；注意：${uName}（{{user}}）不在本群成员列表中`) : '';
        const grpCntNote = (c.isGroup && Number(c.totalCount) > (c.members || []).length) ? `全群共 ${c.totalCount} 人，重要活跃成员：` : '群成员：';
        const removedNote = (c.isGroup && Array.isArray(c.removedMembers) && c.removedMembers.length) ? `；严禁在本群发言（已移出）：${c.removedMembers.join('、')}` : '';
        const tag = c.isDuo ? `双人私聊（仅 ${(c.members || []).join(' 与 ')} 两人的私聊，无 {{user}}）` : (c.isGroup ? `群聊（${grpCntNote}${(c.members || []).join('、') || c.sub || ''}，请以这些成员为主自然互动发言${userGroupNote}${removedNote}）` : '单人');
        const recent = msgs.slice(-5).map(m => {
            const body = m.kind === 'voice' ? `[语音 ${m.duration}] ${m.text}` : m.kind === 'transfer' ? `[转账 ${m.amount}] ${m.note}` : m.kind === 'location' ? `[定位] ${m.locTitle}` : m.kind === 'recall' ? `[撤回] ${m.text}` : String(m.text || '').replace(/\[bqb:[^\]]+\]/g, '[表情包]');
            return `  ${m.sender || m.kind}: ${body.slice(0, 65)}`;
        }).join('\n');
        lines.push(`${idx + 1}. ${c.name} | 类型：${tag}\n${recent || '  （暂无记录）'}`);
    });
    return lines.join('\n');
}
async function ensureChatSynced(forceReload = false) {
    const { chatKey } = resolveChatIdentity();
    if (!chatKey) return;
    if (ensureSyncInFlight) {
        if (!forceReload && ensureSyncInFlight.chatKey === chatKey) return await ensureSyncInFlight.promise;
        try { await ensureSyncInFlight.promise; } catch {}
    }
    if (!forceReload && chatKey === currentChatKey && loadedChatKey === chatKey) return;

    const jobPromise = (async () => {
        const rec = await readChatRecord(chatKey);
        currentChatKey = chatKey; loadedChatKey = chatKey;
        currentPhoneData = rec.phoneData; currentHistoryIndex = rec.historyIndex;
        currentRounds = rec.rounds || []; currentKtStore = rec.ktStore || emptyKtStore();
        currentBubbleStore = rec.bubbleStore || emptyBubbleStore();
        currentWeiboDmStore = normalizeWeiboDmStore(rec.weiboDmStore);
        const bbInited = (currentRounds.length === 0) ? ensureDefaultBubbleChannel(currentBubbleStore) : false;
        if (!currentKtStore.storyRedirects || typeof currentKtStore.storyRedirects !== 'object') currentKtStore.storyRedirects = {};
        if (!Array.isArray(currentKtStore.deletedStoryKeys)) currentKtStore.deletedStoryKeys = [];
        currentSeenApps = { ...emptySeenApps(), ...(rec.seenApps || {}) };
        roundCursor = -1;

        let migratedOld = 0;
        const hasRoundSnapshots = currentRounds.some(r => r && (r.ktStore || r.bubbleStore));
        if (!currentKtStore.migratedLegacy && !hasRoundSnapshots && settings.carryOverPrevRecords !== false && (currentKtStore.contacts || []).length === 0 && (currentRounds.length > 0 || (currentPhoneData.kt_chats || []).length > 0)) {
            for (const r of currentRounds) { if (Array.isArray(r?.data?.kt_chats) && r.data.kt_chats.length) migratedOld += mergeGeneratedKtChatsIntoStore(r.data.kt_chats, currentKtStore); }
            if (Array.isArray(currentPhoneData?.kt_chats) && currentPhoneData.kt_chats.length) migratedOld += mergeGeneratedKtChatsIntoStore(currentPhoneData.kt_chats, currentKtStore);
            Object.values(currentKtStore.threads || {}).forEach(th => { if (th) th.unread = 0; });
            currentKtStore.migratedLegacy = true;
        }
        let addedFromStory = 0;
        if (settings.autoSyncStoryToKt !== false && (settings.carryOverPrevRecords !== false || currentRounds.length === 0)) {
            addedFromStory = syncStoryFloorsToKtStore(collectStoryFloorsForKtSync(Math.max(Number(settings.recentFloors) || 2, 4), null), currentKtStore);
            if (addedFromStory > 0) {
                currentSeenApps.kt = false;
                if (currentRounds.length > 0) { const li = currentRounds.length - 1; currentRounds[li].seenApps = { ...emptySeenApps(), ...(currentRounds[li].seenApps || {}), kt: false }; }
            }
        }
        const contactsHealed = sanitizeKtStoreContacts(currentKtStore), floorsFixed = ensureRoundFloorsAssigned();
        if (migratedOld > 0 || addedFromStory > 0 || contactsHealed || floorsFixed || bbInited) {
            await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
        }
        syncStateToIframe();
    })();
    ensureSyncInFlight = { chatKey, promise: jobPromise };
    try { await jobPromise; } finally { if (ensureSyncInFlight && ensureSyncInFlight.promise === jobPromise) ensureSyncInFlight = null; }
}

// --- 获取最近 N 个有效 AI 楼层列表（按楼层升序排列，跳过番外，附带摘要预览） ---
function collectRecentAiFloorList(maxCount = 25) {
    const ctx = getSTContext();
    const bb = globalThis.STBaiBaiBook;
    const chat = Array.isArray(ctx?.chat) ? ctx.chat : [];
    const list = [];
    for (let i = chat.length - 1; i >= 0 && list.length < maxCount; i--) {
        const msg = chat[i];
        if (!msg || msg.is_user || msg.is_system) continue;
        let body = '';
        if (bb && typeof bb.getFloor === 'function') {
            try {
                const f = bb.getFloor(i);
                if (f?.omitted) continue;
                body = f?.body || '';
            } catch {}
        }
        if (!body) body = String(msg.mes || '');
        body = body
            .replace(/<think>[\s\S]*?<\/think>/gi, '')
            .replace(/<thinking>[\s\S]*?<\/thinking>/gi, '')
            .replace(/<s26_ultra>[\s\S]*?<\/s26_ultra>/gi, '')
            .replace(/\s+/g, ' ')
            .trim();
        if (body) {
            list.push({ floor: i, preview: body.slice(0, 18) });
        }
    }
    return list.reverse();
}

// --- 获取当前酒馆最新 AI 有效楼层号（零基 mesid，跳过番外） ---
function getLatestAiFloorIndex() {
    const list = collectRecentAiFloorList(1);
    return list.length > 0 ? list[list.length - 1].floor : null;
}

// --- 判断当前是否正在浏览之前的旧轮次 ---
function isViewingOldRound() {
    return currentRounds.length > 1 && roundCursor >= 0 && roundCursor < currentRounds.length - 1;
}

// --- 自动为升级前未记录楼层号的旧存档补全对应楼层（按楼层顺序从后往前匹配） ---
function ensureRoundFloorsAssigned() {
    if (!currentRounds.length) return false;
    const hasMissing = currentRounds.some(r => typeof r?.sourceFloor !== 'number');
    if (!hasMissing) return false;
    const aiFloors = collectRecentAiFloorList(25).map(x => x.floor);
    if (!aiFloors.length) return false;

    let changed = false;
    let upperFloor = Infinity;
    for (let idx = currentRounds.length - 1; idx >= 0; idx--) {
        const r = currentRounds[idx];
        if (typeof r?.sourceFloor === 'number') {
            upperFloor = r.sourceFloor;
            continue;
        }
        let picked = null;
        if (idx === currentRounds.length - 1) {
            picked = aiFloors[aiFloors.length - 1];
        } else {
            // 寻找严格早于后一轮的最近 AI 楼层；若没有则取最早可用 AI 楼层
            for (let k = aiFloors.length - 1; k >= 0; k--) {
                if (aiFloors[k] < upperFloor) {
                    picked = aiFloors[k];
                    break;
                }
            }
            if (picked === null) picked = aiFloors[0];
        }
        if (typeof picked === 'number') {
            r.sourceFloor = picked;
            upperFloor = picked;
            changed = true;
        }
    }
    return changed;
}

// --- 轻量级柏宝书状态检测（专供界面刷新使用，不拉取历史正文，零卡顿） ---
function collectBaiBaiBookStatus() {
    const bb = globalThis.STBaiBaiBook;
    if (!bb || typeof bb.getSnapshot !== 'function') {
        return { ready: false, apiVersion: null, coverageText: '未连接' };
    }
    try {
        const snap = bb.getSnapshot();
        const cov = snap?.coverage || { complete: true, missingAiFloors: [] };
        const coverageText = cov.complete
            ? '完整无缺口'
            : `存在缺口（缺失AI楼层：${(cov.missingAiFloors || []).join(', ')}）`;
        return {
            ready: true,
            apiVersion: bb.apiVersion || snap?.apiVersion || 1,
            coverageText
        };
    } catch {
        return { ready: false, apiVersion: bb.apiVersion || 1, coverageText: '读取异常' };
    }
}

// --- 柏宝书记忆读取（按最早正文楼层动态截断历史、无缝去重、交由柏宝书层级压缩不做硬截断） ---
function collectBaiBaiBookMemory(snapshotFloor = null, historyBeforeFloor = null, { includeProtagonist = true } = {}) {
    const bb = globalThis.STBaiBaiBook;
    if (!bb || typeof bb.getSnapshot !== 'function') {
        return { ready: false, textBlock: '', coverageText: '未连接' };
    }
    try {
        const ctx = getSTContext();
        const chatLen = Array.isArray(ctx?.chat) ? ctx.chat.length : 0;
        const useSnapFloor = typeof snapshotFloor === 'number' && Number.isInteger(snapshotFloor) && snapshotFloor >= 0 && chatLen > 0 && snapshotFloor < chatLen;

        let snap = null;
        if (useSnapFloor) {
            try {
                snap = bb.getSnapshot({ floor: snapshotFloor, at: 'after' });
            } catch {
                snap = bb.getSnapshot();
            }
        } else {
            snap = bb.getSnapshot();
        }

        let injectedText = '';
        let histCoverage = null;
        const hasExactBefore = typeof historyBeforeFloor === 'number' && Number.isInteger(historyBeforeFloor) && historyBeforeFloor >= 0;

        if (hasExactBefore) {
            // 动态防重复：近期正文已覆盖 [historyBeforeFloor .. 最新]，因此柏宝书仅补发严格早于 historyBeforeFloor（mesid < before）的层级压缩摘要
            // 当 historyBeforeFloor === 0 时说明已包含开场白 #0，之前无更早楼层，直接跳过不重复发摘要
            if (historyBeforeFloor > 0 && typeof bb.getHistory === 'function') {
                const maxLen = chatLen > 0 ? chatLen : (snap?.chat?.length || historyBeforeFloor);
                const safeBefore = Math.min(historyBeforeFloor, maxLen);
                if (safeBefore > 0) {
                    try {
                        const hist = bb.getHistory({ before: safeBefore });
                        injectedText = hist?.relativeText || hist?.text || '';
                        histCoverage = hist?.coverage || null;
                    } catch {}
                }
            }
        } else {
            // 仅在未能采集到任何近期正文时的兜底路径（同样交由柏宝书层级压缩，不做机械字数截断）
            try {
                const inj = bb.getInjectedHistory?.();
                injectedText = inj?.relativeText || inj?.text || '';
                histCoverage = inj?.coverage || null;
            } catch {}

            if (!injectedText && chatLen > 0) {
                try {
                    const hist = bb.getHistory?.();
                    injectedText = hist?.relativeText || hist?.text || '';
                    histCoverage = hist?.coverage || null;
                } catch {}
            }
        }

        const cov = (snap?.coverage && !snap.coverage.complete)
            ? snap.coverage
            : (histCoverage || snap?.coverage || { complete: true, missingAiFloors: [] });
        const coverageText = cov.complete
            ? '完整无缺口'
            : `存在缺口（缺失AI楼层：${(cov.missingAiFloors || []).join(', ')}）`;

        const sections = [];
        if (!cov.complete) {
            sections.push(`【重要警告】柏宝书摘要覆盖不完整（缺失楼层：${(cov.missingAiFloors || []).join(', ')}），请勿将未提及事件视为从未发生，严格遵守非全知边界。`);
        }
        if (snap?.state) {
            sections.push(`【当前故事时间与地点】时间：${snap.state.time || '未知'}；地点：${snap.state.location || '未知'}`);
        }
        if (includeProtagonist && snap?.protagonist) {
            const p = snap.protagonist;
            sections.push(`【主角（{{user}}）公开形象与状态】性别：${p.gender || ''}，身份：${p.identity || ''}，外貌：${p.appearance || ''}，穿搭：${p.outfit || ''}，状态：${p.condition || ''}`);
        }
        if (Array.isArray(snap?.npcs) && snap.npcs.length > 0) {
            const npcLines = snap.npcs.slice(0, 20).map(n => {
                const name = n.name || n.id || '未知角色';
                const extras = [];
                const pushEx = (lbl, val) => {
                    const s = Array.isArray(val) ? val.filter(Boolean).join('、') : String(val ?? '').trim();
                    if (s && s !== 'null' && s !== 'undefined') extras.push(`${lbl}:${s.slice(0, 180)}`);
                };
                pushEx('身份', n.role || n.identity || n.job || n.occupation);
                pushEx('关系', n.relation || n.relationship);
                pushEx('人设', n.persona || n.personality || n.description || n.desc || n.profile || n.summary);
                pushEx('外貌', n.appearance || n.traits);
                pushEx('语气', n.speech || n.tone);
                if (n.affinityInner != null) extras.push(`内心好感:${n.affinityInner}`);
                if (n.affinityOuter != null) extras.push(`外在态度:${n.affinityOuter}`);
                pushEx('说明', n.affinityNote || n.note || n.notes);
                return `- ${name} ${extras.join(' | ')}`;
            });
            sections.push(`【已知人物人设、关系与态度快照（好感/态度刻度：-2强烈反感/敌对 至 +2感情深厚/明显亲近）】\n${npcLines.join('\n')}`);
        }
        if (Array.isArray(snap?.plans) && snap.plans.length > 0) {
            sections.push(`【当前公开计划/日程参考】\n${snap.plans.slice(0, 6).map(x => '- ' + (typeof x === 'string' ? x : JSON.stringify(x))).join('\n')}`);
        }
        if (Array.isArray(snap?.lifeDetails) && snap.lifeDetails.length > 0) {
            sections.push(`【角色生活细节档案】\n${snap.lifeDetails.slice(0, 12).map(d => `- [${d.subject || 'user'}] ${d.text}`).join('\n')}`);
        }
        if (injectedText) {
            const rangeNote = hasExactBefore ? `（仅包含 #${historyBeforeFloor} 楼之前的层级压缩摘要，与下方近期正文无缝衔接、无重复）` : '';
            sections.push(`【柏宝书剧情历史摘要${rangeNote}】\n${injectedText}`);
        }

        return {
            ready: true,
            textBlock: sections.join('\n\n'),
            coverageText
        };
    } catch (e) {
        console.warn('[S26-CN-Phone-Pro] 读取柏宝书异常:', e);
        return { ready: false, textBlock: '', coverageText: '读取异常' };
    }
}

// --- 读取近期主API小说正文（支持指定 maxFloor 上限，严格不读取后续楼层） ---
function collectRecentNovelFloors(limit = 2, maxFloor = null) {
    const ctx = getSTContext();
    const bb = globalThis.STBaiBaiBook;
    const chat = Array.isArray(ctx?.chat) ? ctx.chat : [];
    const results = [];
    const startIdx = (typeof maxFloor === 'number' && Number.isInteger(maxFloor) && maxFloor >= 0)
        ? Math.min(chat.length - 1, maxFloor)
        : chat.length - 1;

    for (let i = startIdx; i >= 0 && results.length < limit; i--) {
        const msg = chat[i];
        if (!msg || msg.is_user || msg.is_system) continue;

        let body = '';
        if (bb && typeof bb.getFloor === 'function') {
            try {
                const f = bb.getFloor(i);
                if (f?.omitted) continue;
                body = f?.body || '';
            } catch {}
        }
        if (!body) {
            body = String(msg.mes || '');
        }
        body = body
            .replace(/<think>[\s\S]*?<\/think>/gi, '')
            .replace(/<thinking>[\s\S]*?<\/thinking>/gi, '')
            .replace(/<s26_ultra>[\s\S]*?<\/s26_ultra>/gi, '')
            .trim();
        if (body) {
            results.unshift({ floor: i, text: body });
        }
    }
    return results;
}

// --- 获取当前激活的规范文本（独立拼入内置40个表情包 + 用户自定义表情包，修改规则永不丢失） ---
function buildStickerWhitelistBlock() {
    const stickerLines = [];
    const disabledBuiltinSet = new Set(Array.isArray(settings.disabledBuiltinIds) ? settings.disabledBuiltinIds : []);
    if (settings.enableBuiltinStickers !== false) {
        BUILTIN_STICKERS.forEach(s => {
            if (!disabledBuiltinSet.has(s.id)) {
                stickerLines.push(`- ${s.name} → [bqb:${s.id}:${s.name}]`);
            }
        });
    }
    const groupEnabledMap = new Map(
        (Array.isArray(globalAssets?.stickerGroups) ? globalAssets.stickerGroups : [{ id: 'default', enabled: true }])
            .map(g => [g.id, g.enabled !== false])
    );
    const customStickers = globalAssets?.customStickers || [];
    customStickers.forEach(s => {
        const gOk = groupEnabledMap.get(s.group || 'default') !== false;
        if (gOk && s.enabled !== false) {
            stickerLines.push(`- ${s.name} → [bqb:${s.id}:${s.name}]`);
        }
    });
    if (!stickerLines.length) return '';
    return `【可用表情包白名单（发表情包时请直接整段原样复制箭头右侧的 [bqb:图片ID:表情描述] 代码，切勿改写ID、切勿颠倒顺序、切勿漏掉右括号）】\n⚠️ 拆行铁律：同一人发一句话配表情包时，请拆成连续两条同发送人、同时间的消息行（第1条纯文字，第2条纯 [bqb:图片ID:表情描述]）。不说话只发表情包时直接发1条纯表情包。\n${stickerLines.join('\n')}`;
}

function getActiveRuleContent() {
    let base = DEFAULT_PROMPT_RULE;
    if (settings.activePresetId && settings.activePresetId !== 'default') {
        const found = (settings.presets || []).find(p => p.id === settings.activePresetId);
        if (found && found.content) base = found.content;
    }

    const stickerLines = [];
    const disabledBuiltinSet = new Set(Array.isArray(settings.disabledBuiltinIds) ? settings.disabledBuiltinIds : []);
    if (settings.enableBuiltinStickers !== false) {
        BUILTIN_STICKERS.forEach(s => {
            if (!disabledBuiltinSet.has(s.id)) {
                stickerLines.push(`- ${s.name} → [bqb:${s.id}:${s.name}]`);
            }
        });
    }
    const groupEnabledMap = new Map(
        (Array.isArray(globalAssets?.stickerGroups) ? globalAssets.stickerGroups : [{ id: 'default', enabled: true }])
            .map(g => [g.id, g.enabled !== false])
    );
    const customStickers = globalAssets?.customStickers || [];
    customStickers.forEach(s => {
        const gOk = groupEnabledMap.get(s.group || 'default') !== false;
        if (gOk && s.enabled !== false) {
            stickerLines.push(`- ${s.name} → [bqb:${s.id}:${s.name}]`);
        }
    });

    if (stickerLines.length > 0) {
        const whitelistBlock = `\n【可用表情包白名单（发表情包时请直接整段原样复制箭头右侧的 [bqb:图片ID:表情描述] 代码，切勿改写ID、切勿颠倒顺序、切勿漏掉右括号）】\n⚠️ 拆行铁律：同一人发一句话配表情包时，请拆成连续两条同发送人、同时间的 [Msg]（第1条纯文字，第2条纯 [bqb:图片ID:表情描述]，前端会自动合并渲染）。不说话只发表情包时直接发1条纯表情包。\n${stickerLines.join('\n')}\n`;
        if (base.includes('## 6. 输出前快速自检')) {
            base = base.replace('## 6. 输出前快速自检', whitelistBlock + '\n## 6. 输出前快速自检');
        } else {
            base += whitelistBlock;
        }
    }
    return base;
}

function extractTopicsFromPhoneData(d) {
    const out = [];
    if (!d || typeof d !== 'object') return out;
    (d.tq || []).forEach(p => p.t && out.push('[Theqoo] ' + p.t));
    (d.pn || []).forEach(p => p.t && out.push('[Pann] ' + p.t));
    (d.ins || []).forEach(f => f.caption && out.push('[Ins] ' + f.caption.slice(0, 50)));
    (d.tw || []).forEach(t => t.b && out.push('[X] ' + t.b.slice(0, 50)));
    (d.tk || []).forEach(v => v.caption && out.push('[TikTok] ' + v.caption.slice(0, 50)));
    (d.yt || []).forEach(v => v.title && out.push('[YouTube] ' + v.title));
    return out;
}

function findChronologicalInsertIndex(roundsList, newFloor) {
    if (!Array.isArray(roundsList) || roundsList.length === 0) return 0;
    if (typeof newFloor !== 'number') return roundsList.length;
    // 找到第一个楼层严格大于 newFloor 的位置，插在它之前；保证旧楼层新存档永不顶掉后面的最新轮
    for (let i = 0; i < roundsList.length; i++) {
        const f = roundsList[i]?.sourceFloor;
        if (typeof f === 'number' && f > newFloor) {
            return i;
        }
    }
    return roundsList.length;
}

function resolveHostContinuitySourceIndex(roundsList, { mode = 'all', curIdx = -1, targetFloor = null } = {}) {
    if (!Array.isArray(roundsList) || roundsList.length === 0) return -1;
    const hasFloor = typeof targetFloor === 'number' && Number.isInteger(targetFloor) && targetFloor >= 0;

    if (mode === 'reroll' || mode === 'single') {
        const upper = curIdx >= 0 ? curIdx - 1 : roundsList.length - 2;
        if (upper < 0) return -1;
        if (hasFloor) {
            for (let i = upper; i >= 0; i--) {
                const sf = roundsList[i]?.sourceFloor;
                if (typeof sf === 'number' && sf < targetFloor) return i;
            }
        }
        return upper;
    }

    if (hasFloor) {
        for (let i = roundsList.length - 1; i >= 0; i--) {
            const sf = roundsList[i]?.sourceFloor;
            if (typeof sf === 'number' && sf < targetFloor) return i;
        }
        return -1;
    }
    return roundsList.length - 1;
}

function rebuildRecentTopicsFromRounds(roundsList) {
    const rebuilt = [];
    (roundsList || []).forEach(r => {
        rebuilt.push(...extractTopicsFromPhoneData(r?.data));
    });
    return rebuilt.slice(-30);
}

// --- 常驻追踪社媒账号/站子解析 ---
function parseTrackedAccountsList(rawStr) {
    return String(rawStr || '')
        .split(/[,，\n;；]+/)
        .map(s => s.trim().replace(/^@+/, '').toLowerCase())
        .filter(Boolean);
}

function isAccountTracked(accountName, trackedList) {
    if (!accountName || !trackedList || trackedList.length === 0) return false;
    const norm = String(accountName).trim().replace(/^@+/, '').toLowerCase();
    if (!norm) return false;
    return trackedList.some(kw => norm.includes(kw) || kw.includes(norm));
}

// --- 为生成前弹窗提取轻量级可勾选的上一轮内容列表 ---
function buildContinuityCandidatesFromData(phoneData) {
    const trackedList = parseTrackedAccountsList(settings.continuityTrackedAccounts);
    const kt = [];
    const social = [];
    if (!phoneData || typeof phoneData !== 'object') return { kt, social };

    (phoneData.kt_chats || []).forEach((c, idx) => {
        const msgs = Array.isArray(c?.messages) ? c.messages : [];
        const lastMsg = msgs.length > 0 ? msgs[msgs.length - 1] : null;
        const preview = lastMsg ? `${lastMsg.n || ''}: ${String(lastMsg.m || '').replace(/\[bqb:[^\]]+\]/g, '[表情包]').slice(0, 34)}` : (c?.sub || '');
        kt.push({
            idx,
            name: c?.name || `聊天 ${idx + 1}`,
            count: c?.count || '',
            sub: c?.sub || '',
            preview
        });
    });

    (phoneData.ins || []).forEach((f, idx) => {
        const acc = f?.u || '';
        const text = f?.caption || (Array.isArray(f?.photos) ? f.photos[0] : '') || '';
        social.push({
            key: 'ins',
            idx,
            badge: '小红书',
            account: acc ? `@${acc}` : '',
            preview: String(text).slice(0, 36),
            tracked: isAccountTracked(acc, trackedList)
        });
    });
    (phoneData.tw || []).forEach((t, idx) => {
        const acc = t?.u || '';
        social.push({
            key: 'tw',
            idx,
            badge: '微博',
            account: acc ? `@${acc}` : '',
            preview: String(t?.b || '').slice(0, 36),
            tracked: isAccountTracked(acc, trackedList)
        });
    });
    return { kt, social };
}

// --- 分平台防重清单（确保 YouTube/社媒/论坛/KKT 各自保有足够配额，不被其他平台挤掉） ---
function buildStructuredAntiRepeatSection(priorRounds, targetKeys) {
    const rounds = (Array.isArray(priorRounds) ? priorRounds : []).slice(-4);
    if (rounds.length === 0) return '';
    const want = new Set(Array.isArray(targetKeys) ? targetKeys : []);
    const buckets = { yt: [], tk: [], ins: [], tw: [], tq: [], pn: [] };
    const seen = new Set();

    const addUnique = (key, str) => {
        const clean = String(str || '').trim();
        if (!clean) return;
        const sig = `${key}:${clean.slice(0, 50)}`;
        if (seen.has(sig)) return;
        seen.add(sig);
        buckets[key].push(clean);
    };

    rounds.forEach(r => {
        const d = r?.data || {};
        if (want.size === 0 || want.has('yt')) {
            (d.yt || []).forEach(v => {
                if (v?.title) addUnique('yt', `${v.channel ? `[${v.channel}] ` : ''}${v.title}`);
            });
        }
        if (want.size === 0 || want.has('tk')) {
            (d.tk || []).forEach(v => {
                const txt = v?.caption || v?.desc || '';
                if (txt) addUnique('tk', `${v.u ? `@${v.u}: ` : ''}${txt.slice(0, 55)}`);
            });
        }
        if (want.size === 0 || want.has('ins')) {
            (d.ins || []).forEach(f => {
                const txt = f?.caption || (Array.isArray(f?.photos) ? f.photos[0] : '') || '';
                if (txt) addUnique('ins', `${f.u ? `@${f.u}: ` : ''}${txt.slice(0, 55)}`);
            });
        }
        if (want.size === 0 || want.has('tw')) {
            (d.tw || []).forEach(t => {
                if (t?.b) addUnique('tw', `${t.u ? `@${t.u}: ` : ''}${t.b.slice(0, 55)}`);
            });
        }
        if (want.size === 0 || want.has('tq')) {
            (d.tq || []).forEach(p => { if (p?.t) addUnique('tq', p.t); });
        }
        if (want.size === 0 || want.has('pn')) {
            (d.pn || []).forEach(p => { if (p?.t) addUnique('pn', p.t); });
        }
    });

    const out = [];
    if (buckets.yt.length > 0) {
        out.push('• [B站已发视频（严禁重复相同主题、相同剪辑角度或相似标题！）]:\n' + buckets.yt.slice(-10).map(x => `  - ${x}`).join('\n'));
    }
    if (buckets.tk.length > 0) {
        out.push('• [抖音已发视频]:\n' + buckets.tk.slice(-8).map(x => `  - ${x}`).join('\n'));
    }
    if (buckets.ins.length > 0) {
        out.push('• [小红书已发笔记]:\n' + buckets.ins.slice(-8).map(x => `  - ${x}`).join('\n'));
    }
    if (buckets.tw.length > 0) {
        out.push('• [微博已发动态]:\n' + buckets.tw.slice(-8).map(x => `  - ${x}`).join('\n'));
    }
    if (buckets.tq.length > 0) {
        out.push('• [豆瓣小组已发帖标题]:\n' + buckets.tq.slice(-12).map(x => `  - ${x}`).join('\n'));
    }
    if (buckets.pn.length > 0) {
        out.push('• [Bubble 已发主题]:\n' + buckets.pn.slice(-12).map(x => `  - ${x}`).join('\n'));
    }
    if (out.length === 0) return '';
    return '【近期已发布内容防重清单（严禁原样复述、换标题重发或生成同质化重复内容；仅在有明确新剧情进展或用户指定延续时可写全新后续）】\n' + out.join('\n');
}

// --- 格式化用户勾选或常驻追踪的社媒账号/站子连续性线索 ---
function formatSelectedSocialContinuity(refPhoneData, selectedSocialItems) {
    if (!refPhoneData || !Array.isArray(selectedSocialItems) || selectedSocialItems.length === 0) return '';
    const seen = new Set();
    const lines = [];
    const formatComments = (arr) => {
        const list = (Array.isArray(arr) ? arr : []).slice(0, 2).map(c => {
            if (typeof c === 'string') return c.slice(0, 45);
            if (c && typeof c === 'object') return `${c.u || '网友'}: ${String(c.t || '').slice(0, 45)}`;
            return '';
        }).filter(Boolean);
        return list.length ? ` | 上轮热评：${list.join(' / ')}` : '';
    };

    selectedSocialItems.forEach(({ key, idx }) => {
        const sig = `${key}:${idx}`;
        if (seen.has(sig)) return;
        seen.add(sig);
        if (key === 'ins') {
            const f = refPhoneData.ins?.[idx];
            if (!f) return;
            const photoStr = Array.isArray(f.photos) && f.photos.length ? ` | 上轮配图：${f.photos.join(' / ').slice(0, 90)}` : '';
            lines.push(`- [Instagram] 账号：@${f.u || '匿名'}${f.loc ? `（地点：${f.loc}）` : ''}${photoStr} | 上轮文案：${String(f.caption || '').slice(0, 200)}${formatComments(f.comments)}`);
        } else if (key === 'tw') {
            const t = refPhoneData.tw?.[idx];
            if (!t) return;
            lines.push(`- [Twitter/X] 账号：@${t.u || '匿名'} | 上轮推文：${String(t.b || '').slice(0, 200)}${formatComments(t.comments)}`);
        }
    });

    if (lines.length === 0) return '';
    return [
        '【用户指定必须延续连续性的小红书 / 微博大粉、站姐或账号（最高优先级）】',
        '- 请在对应平台保留以下被指定的 Ins / X 账号或粉丝站子，让它们结合最新小说剧情与上一轮小手机已经发过的内容自然推进后续更新（例如站子承接上轮动态发新图/高清饭拍/新repo/呼应上轮评论区热梗），形成真实的跨轮剧情连续性！',
        '- 严禁照搬上一轮的旧文案或旧画面描述，必须体现新进展。',
        ...lines
    ].join('\n');
}

// --- 构建已有手机历史与群聊继承上下文（完全受用户开关、群聊勾选、社媒站子勾选与防重控制） ---
function buildPhoneContinuityContext({ refPhoneData = currentPhoneData, priorRounds = [], continuityChoice = null, targetKeys = [] } = {}) {
    const enabled = continuityChoice ? !!continuityChoice.enabled : (settings.continuityEnabled !== false);
    if (!enabled) return '';

    const antiRepeat = continuityChoice ? !!continuityChoice.antiRepeat : (settings.continuitySendAntiRepeat !== false);
    const kktMode = continuityChoice?.kktMode || settings.continuityKktDefaultMode || 'auto';
    const wantKeys = Array.isArray(targetKeys) ? targetKeys : [];
    const wantKkt = wantKeys.length === 0 || wantKeys.includes('kt');

    const sections = [];
    if (wantKkt) { const persistKt = buildPersistentKtPromptContext(currentKtStore); if (persistKt) sections.push(persistKt); }
    if (settings.onlyCharRelated !== false) {
        sections.unshift('【防污染提示】若下方旧轮次存档/旧群聊中曾出现与当前角色卡、世界书、正文无关的虚构艺人或团体，本轮请直接忽略，严禁继续沿用或新编无关虚构角色！');
    }
    const chats = refPhoneData?.kt_chats || [];

    // 1. KakaoTalk 群聊继承与防复读控制
    if (wantKkt && chats.length > 0) {
        const pickedIndices = Array.isArray(continuityChoice?.selectedKktIndices)
            ? [...new Set(continuityChoice.selectedKktIndices)].filter(i => Number.isInteger(i) && i >= 0 && i < chats.length)
            : [];
        const pickedSet = new Set(pickedIndices);
        const unpickedChats = chats.filter((_, idx) => !pickedSet.has(idx));

        const formatChatBriefTopic = (c) => {
            const snippet = (c.messages || []).slice(-3)
                .map(m => `${m.n}: ${String(m.m || '').replace(/\[bqb:[^\]]+\]/g, '[表情包]').slice(0, 42)}`)
                .join(' / ');
            return `- ${c.name}（${c.sub || ''}）：已聊过「${snippet}」`;
        };

        if (kktMode === 'none') {
            const block = ['【微信群聊控制：本轮全部换新（禁止继承旧群）】', '用户要求本轮不要沿用上一轮的旧群聊/旧私聊，请全部生成全新的群聊或私聊对象！'];
            if (antiRepeat) {
                block.push('以下为上一轮已经聊过的内容（严禁换个群名再重复聊相似话题或台词）：');
                chats.forEach(c => block.push(formatChatBriefTopic(c)));
            }
            sections.push(block.join('\n'));
        } else if (pickedIndices.length > 0) {
            const block = [
                `【用户指定本轮必须保留并延续的 KakaoTalk 聊天（共 ${pickedIndices.length} 个）】`,
                '请务必保留以下被勾选的微信群聊/私聊，基于最新剧情推进全新的后续对话（严禁复读下面已经说过的话、相同借口或旧梗）；其余聊天名额请全部生成全新的不同群聊/私聊，不要再保留未勾选的旧群：'
            ];
            pickedIndices.forEach((chatIdx, order) => {
                const c = chats[chatIdx];
                const recentMsgs = (c.messages || []).slice(-4).map(m => `  ${m.n}: ${m.m}`).join('\n');
                block.push(`${order + 1}. 聊天名：${c.name} | 人数/类型：${c.count} | 简介：${c.sub}\n${recentMsgs}`);
            });
            if (antiRepeat && unpickedChats.length > 0) {
                block.push('\n【以下未勾选的旧群聊本轮不继承，且严禁在其他群里重复聊这些已说过的话题】：');
                unpickedChats.forEach(c => block.push(formatChatBriefTopic(c)));
            }
            sections.push(block.join('\n'));
        } else if (kktMode === 'selected_only') {
            const block = ['【微信群聊控制：用户本轮未勾选任何旧群，请全部换新】', '不要强行保留上一轮旧群聊，请全部生成全新的群聊与私聊对象！'];
            if (antiRepeat) {
                block.push('以下为上一轮已经聊过的内容（严禁重复聊相似话题或台词）：');
                chats.forEach(c => block.push(formatChatBriefTopic(c)));
            }
            sections.push(block.join('\n'));
        } else {
            // auto 模式且未手动指定
            const block = ['【上一轮出现过的微信聊天参考（智能延续）】', '仅挑选 1~2 个与当前最新剧情最相关的旧聊天延续并推进全新进展（严禁把下面已经聊过的话题、借口或台词换种说法复读一遍）；其余请大胆替换为全新的不同群聊/私聊：'];
            chats.forEach((c, idx) => {
                const recentMsgs = (c.messages || []).slice(-3).map(m => `  ${m.n}: ${m.m}`).join('\n');
                block.push(`${idx + 1}. 聊天名：${c.name} | 人数/类型：${c.count} | 简介：${c.sub}\n${recentMsgs}`);
            });
            sections.push(block.join('\n'));
        }
    }

    // 2. 用户勾选的 Ins / X 粉丝站子与账号连续性（仅限 Ins / X，不包含论坛、TikTok 与 YouTube）
    const wantInsOrTw = wantKeys.length === 0 || wantKeys.includes('ins') || wantKeys.includes('tw');
    if (wantInsOrTw) {
        let socialPicks = Array.isArray(continuityChoice?.selectedSocialItems)
            ? continuityChoice.selectedSocialItems.filter(x => x.key === 'ins' || x.key === 'tw')
            : null;
        if (socialPicks === null) {
            const autoCand = buildContinuityCandidatesFromData(refPhoneData);
            socialPicks = autoCand.social.filter(x => x.tracked && (x.key === 'ins' || x.key === 'tw')).map(x => ({ key: x.key, idx: x.idx }));
        }
        const socialSection = formatSelectedSocialContinuity(refPhoneData, socialPicks);
        if (socialSection) {
            sections.push(socialSection);
        }
    }

    // 3. 分平台防重清单（重点强化 YouTube / 社媒 / 论坛防重）
    if (antiRepeat) {
        const roundsForAntiRepeat = priorRounds.length > 0
            ? priorRounds
            : (hasAnyPhoneData(refPhoneData) ? [{ data: refPhoneData }] : []);
        const arSection = buildStructuredAntiRepeatSection(roundsForAntiRepeat, wantKeys);
        if (arSection) {
            sections.push(arSection);
        }
    }

    return sections.join('\n\n');
}

// --- 双模式副 API 调用（模式1：独立 OpenAI 兼容接口；模式2：跟随酒馆主连接但指定其他模型） ---
function resolveChatCompletionsUrl(baseUrl) {
    let clean = String(baseUrl || '').trim().replace(/\/+$/, '');
    if (!clean) return '';
    if (/\/chat\/completions$/i.test(clean)) return clean;
    if (/\/v\d+(?:beta\d*)?(?:\/openai)?$/i.test(clean)) return clean + '/chat/completions';
    return clean + '/v1/chat/completions';
}

function resolveModelsUrls(baseUrl) {
    let clean = String(baseUrl || '').trim().replace(/\/+$/, '').replace(/\/chat\/completions$/i, '');
    if (!clean) return [];
    if (/\/v\d+(?:beta\d*)?(?:\/openai)?$/i.test(clean)) {
        return [clean + '/models'];
    }
    return [clean + '/v1/models', clean + '/models'];
}

function safeMaxTokens(customMaxTokens) {
    const raw = customMaxTokens || Number(settings.maxTokens) || 16384;
    return Math.min(Math.max(32, raw), 65536);
}

function formatHttpErrorPreview(rawText, status, statusText) {
    const t = String(rawText || '').trim();
    if (!t) return statusText || '请求失败';
    if (/<!DOCTYPE html|<html/i.test(t)) {
        const titleMatch = t.match(/<title>([^<]+)<\/title>/i);
        const title = titleMatch ? titleMatch[1].trim() : '';
        if (status === 524 || /524/.test(title)) {
            return `Cloudflare 524 超时（${title || '源站响应超过 100 秒'}）`;
        }
        return title ? `${title}` : `服务器返回 HTML 错误页 (HTTP ${status})`;
    }
    return t.slice(0, 200);
}

function extractTextFromAIResponse(rawBodyText) {
    const trimmed = String(rawBodyText || '').trim();
    if (!trimmed) {
        throw new Error('接口返回了空响应体');
    }

    if (/^data:\s*/m.test(trimmed)) {
        let combined = '';
        let lastFinishReason = '';
        let sseError = '';
        const lines = trimmed.split('\n');
        for (const rawLine of lines) {
            const line = rawLine.trim();
            if (!line.startsWith('data:')) continue;
            const payloadStr = line.slice(5).trim();
            if (!payloadStr || payloadStr === '[DONE]') continue;
            try {
                const chunk = JSON.parse(payloadStr);
                if (chunk?.error) {
                    sseError = typeof chunk.error === 'string'
                        ? chunk.error
                        : (chunk.error.message || JSON.stringify(chunk.error));
                }
                const choice = chunk?.choices?.[0];
                if (choice?.finish_reason) lastFinishReason = choice.finish_reason;
                const deltaText =
                    choice?.delta?.content ??
                    choice?.message?.content ??
                    chunk?.delta?.text ??
                    chunk?.candidates?.[0]?.content?.parts?.[0]?.text ??
                    '';
                if (deltaText) combined += deltaText;
            } catch {}
        }
        if (combined.trim()) return combined;
        if (sseError) throw new Error(`反代返回错误：${sseError}`);
        if (lastFinishReason) throw new Error(`流式返回内容为空（finish_reason: ${lastFinishReason}），请检查模型或触发拦截情况`);
    }

    let data = null;
    try {
        data = JSON.parse(trimmed);
    } catch {
        if (trimmed.includes('<s26_ultra>')) return trimmed;
        throw new Error(`无法解析接口响应：${formatHttpErrorPreview(trimmed, 200, '')}`);
    }

    if (data?.error) {
        const errMsg = typeof data.error === 'string' ? data.error : (data.error.message || JSON.stringify(data.error));
        throw new Error(`API 报错：${errMsg.slice(0, 180)}`);
    }

    const choice = data?.choices?.[0];
    const content =
        choice?.message?.content ||
        choice?.delta?.content ||
        data?.content?.[0]?.text ||
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        data?.reply ||
        '';

    if (!content) {
        const reason = choice?.finish_reason || data?.candidates?.[0]?.finishReason || '';
        const hint = reason ? `（结束原因: ${reason}）` : '';
        throw new Error(`模型返回内容为空${hint}。请将最大输出设为 16384~65536 或更换模型后重试`);
    }
    return String(content);
}

async function readAIResponseSmart(resp, { expectStream = true } = {}) {
    const contentType = String(resp.headers?.get?.('content-type') || '').toLowerCase();
    const shouldReadStream = !!(resp.body && typeof resp.body.getReader === 'function' && (expectStream || contentType.includes('text/event-stream')));

    if (!shouldReadStream) {
        const rawText = await resp.text().catch(() => '');
        return extractTextFromAIResponse(rawText);
    }

    const reader = resp.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let sseBuffer = '';
    let rawAccum = '';
    let combined = '';
    let reasoningChars = 0;
    let sawSseData = false;
    let lastFinishReason = '';
    let sseError = '';
    let lastNotifyTs = 0;

    const notifyProgress = (force = false) => {
        if (!isGenerating) return;
        const now = Date.now();
        if (!force && now - lastNotifyTs < 450) return;
        lastNotifyTs = now;
        if (combined.length > 0) {
            postToIframe({
                type: 'STREAM_PROGRESS',
                text: `⚡ 流式接收中...（已收 ${combined.length} 字）`,
                pillText: `流式 ${combined.length}字`
            });
        } else if (reasoningChars > 0) {
            postToIframe({
                type: 'STREAM_PROGRESS',
                text: `🧠 模型思考中...（已思考 ${reasoningChars} 字）`,
                pillText: `思考中...`
            });
        }
    };

    const processLine = (rawLine) => {
        const line = String(rawLine || '').trim();
        if (!line || line.startsWith(':')) return;
        if (!line.startsWith('data:')) return;
        sawSseData = true;
        const payloadStr = line.slice(5).trim();
        if (!payloadStr || payloadStr === '[DONE]') return;
        try {
            const chunk = JSON.parse(payloadStr);
            if (chunk?.error) {
                sseError = typeof chunk.error === 'string'
                    ? chunk.error
                    : (chunk.error.message || JSON.stringify(chunk.error));
            }
            const choice = chunk?.choices?.[0];
            if (choice?.finish_reason) lastFinishReason = choice.finish_reason;
            const reasoningDelta =
                choice?.delta?.reasoning_content ??
                choice?.delta?.reasoning ??
                chunk?.delta?.thinking ??
                '';
            if (reasoningDelta) reasoningChars += String(reasoningDelta).length;

            const deltaText =
                choice?.delta?.content ??
                choice?.message?.content ??
                chunk?.delta?.text ??
                chunk?.candidates?.[0]?.content?.parts?.[0]?.text ??
                '';
            if (deltaText) combined += String(deltaText);
            notifyProgress(false);
        } catch {}
    };

    while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const textChunk = decoder.decode(value, { stream: true });
        rawAccum += textChunk;
        sseBuffer += textChunk;
        const parts = sseBuffer.split(/\r?\n/);
        sseBuffer = parts.pop() || '';
        for (const l of parts) processLine(l);
    }
    const tail = decoder.decode();
    if (tail) {
        rawAccum += tail;
        sseBuffer += tail;
    }
    if (sseBuffer.trim()) processLine(sseBuffer);

    if (sawSseData) {
        if (combined.trim()) return combined;
        if (sseError) throw new Error(`反代流式错误：${sseError}`);
        if (lastFinishReason) throw new Error(`流式返回内容为空（finish_reason: ${lastFinishReason}），可能触发敏感词过滤或模型异常`);
    }
    // 兼容服务端忽略 stream:true 直接返回非流式 JSON / 纯文本的情况
    return extractTextFromAIResponse(rawAccum);
}

async function callSecondaryFollowST(messages, customMaxTokens) {
    const ctx = getSTContext();
    if (!ctx) throw new Error('未获取到 SillyTavern 上下文');
    if (!settings.model) throw new Error('请先选择或填写要使用的副模型名称');

    const headers = typeof ctx.getRequestHeaders === 'function'
        ? ctx.getRequestHeaders()
        : { 'Content-Type': 'application/json' };

    const useStream = settings.enableStream !== false;
    const oai = ctx.chatCompletionSettings || {};
    const body = {
        messages,
        model: settings.model,
        temperature: Number(settings.temperature) || 0.85,
        max_tokens: safeMaxTokens(customMaxTokens),
        stream: useStream,
        chat_completion_source: oai.chat_completion_source || 'openai',
        custom_url: oai.custom_url || '',
        reverse_proxy: oai.reverse_proxy || '',
        proxy_password: oai.proxy_password || '',
        custom_include_body: oai.custom_include_body || '',
        custom_include_headers: oai.custom_include_headers || '',
        custom_exclude_body: oai.custom_exclude_body || ''
    };

    const resp = await fetch('/api/backends/chat-completions/generate', {
        method: 'POST',
        headers,
        body: JSON.stringify(body)
    });

    if (!resp.ok) {
        const rawText = await resp.text().catch(() => '');
        throw new Error(`酒馆接口 HTTP ${resp.status}: ${formatHttpErrorPreview(rawText, resp.status, resp.statusText)}`);
    }
    return await readAIResponseSmart(resp, { expectStream: useStream });
}

function resolveProxyBaseCandidates(baseUrl) {
    const clean = String(baseUrl || '')
        .trim()
        .replace(/\/+$/, '')
        .replace(/\/chat\/completions$/i, '')
        .replace(/\/models$/i, '');
    if (!clean) return [];
    if (/\/v\d+(?:beta\d*)?(?:\/openai)?$/i.test(clean)) {
        return [clean];
    }
    return [clean + '/v1', clean];
}

function getSTBackendHeaders() {
    const ctx = getSTContext();
    return (ctx && typeof ctx.getRequestHeaders === 'function')
        ? ctx.getRequestHeaders()
        : { 'Content-Type': 'application/json' };
}

async function callSecondaryViaSTProxy(messages, customMaxTokens, baseUrl, apiKey, model) {
    const candidates = resolveProxyBaseCandidates(baseUrl);
    if (!candidates.length) throw new Error('未填写 API Base URL');
    const headers = getSTBackendHeaders();
    const keyStr = String(apiKey || '').trim();
    const temp = Number(settings.temperature) || 0.85;
    const maxTok = safeMaxTokens(customMaxTokens);
    const useStream = settings.enableStream !== false;

    const attempts = [];
    for (const base of candidates) {
        attempts.push({
            messages,
            model,
            temperature: temp,
            max_tokens: maxTok,
            stream: useStream,
            chat_completion_source: 'openai',
            reverse_proxy: base,
            proxy_password: keyStr
        });
        attempts.push({
            messages,
            model,
            temperature: temp,
            max_tokens: maxTok,
            stream: useStream,
            chat_completion_source: 'custom',
            custom_url: base,
            custom_include_headers: keyStr ? JSON.stringify({ Authorization: `Bearer ${keyStr}` }) : ''
        });
    }

    let lastErr = null;
    for (const body of attempts) {
        try {
            const resp = await fetch('/api/backends/chat-completions/generate', {
                method: 'POST',
                headers,
                body: JSON.stringify(body)
            });
            if (!resp.ok) {
                const rawText = await resp.text().catch(() => '');
                lastErr = new Error(`酒馆后端转发 HTTP ${resp.status}: ${formatHttpErrorPreview(rawText, resp.status, resp.statusText)}`);
                continue;
            }
            return await readAIResponseSmart(resp, { expectStream: useStream });
        } catch (e) {
            lastErr = e;
            // 若已连通服务端但属于内容审核拦截，无需重复发起二次请求
            if (/content_filter|sensitive words|prohibited/i.test(String(e?.message || ''))) {
                throw e;
            }
        }
    }
    throw lastErr || new Error('酒馆后端转发请求失败');
}

async function callSecondaryBrowserFetch(messages, customMaxTokens, baseUrl, apiKey, model) {
    const url = resolveChatCompletionsUrl(baseUrl);
    if (!url) throw new Error('未填写 API Base URL');
    const useStream = settings.enableStream !== false;
    const reqHeaders = { 'Content-Type': 'application/json' };
    if (String(apiKey || '').trim()) {
        reqHeaders['Authorization'] = `Bearer ${String(apiKey).trim()}`;
    }
    const resp = await fetch(url, {
        method: 'POST',
        headers: reqHeaders,
        body: JSON.stringify({
            model,
            messages,
            temperature: Number(settings.temperature) || 0.85,
            max_tokens: safeMaxTokens(customMaxTokens),
            stream: useStream
        })
    });

    if (!resp.ok) {
        const rawText = await resp.text().catch(() => '');
        throw new Error(`HTTP ${resp.status}: ${formatHttpErrorPreview(rawText, resp.status, resp.statusText)}`);
    }
    return await readAIResponseSmart(resp, { expectStream: useStream });
}

async function callSecondaryDirectOpenAI(messages, customMaxTokens) {
    if (!settings.baseUrl) throw new Error('未填写 API Base URL');
    if (!settings.model) throw new Error('未选择或填写模型名称');

    const preferProxy = settings.useStProxy !== false;
    if (preferProxy) {
        try {
            return await callSecondaryViaSTProxy(messages, customMaxTokens, settings.baseUrl, settings.apiKey, settings.model);
        } catch (proxyErr) {
            if (/content_filter|sensitive words|prohibited/i.test(String(proxyErr?.message || ''))) {
                throw proxyErr;
            }
            try {
                return await callSecondaryBrowserFetch(messages, customMaxTokens, settings.baseUrl, settings.apiKey, settings.model);
            } catch {
                throw proxyErr;
            }
        }
    }

    try {
        return await callSecondaryBrowserFetch(messages, customMaxTokens, settings.baseUrl, settings.apiKey, settings.model);
    } catch (directErr) {
        const msg = String(directErr?.message || directErr || '');
        if (/failed to fetch|networkerror|load failed|cors/i.test(msg)) {
            return await callSecondaryViaSTProxy(messages, customMaxTokens, settings.baseUrl, settings.apiKey, settings.model);
        }
        throw directErr;
    }
}

async function callSecondaryAI(messages, customMaxTokens) {
    if (settings.apiMode === 'st_follow') {
        return await callSecondaryFollowST(messages, customMaxTokens);
    }
    return await callSecondaryDirectOpenAI(messages, customMaxTokens);
}


function sanitizeKakaoStickerHost(rawMsg) {
    let text = String(rawMsg || '').trim();
    if (!text.includes('bqb')) return text;

    const allStickers = [];
    if (settings.enableBuiltinStickers !== false) {
        BUILTIN_STICKERS.forEach(s => allStickers.push({ id: s.id, name: s.name }));
    }
    (globalAssets?.customStickers || []).forEach(s => {
        if (s?.id && s?.name) allStickers.push({ id: s.id, name: s.name });
    });
    const byId = new Map(allStickers.map(s => [s.id, s]));
    const byName = new Map(allStickers.map(s => [s.name, s]));

    text = text.replace(/【\s*bqb\s*:([^】\n]+)】/gi, '[bqb:$1]');
    text = text.replace(/\(\s*bqb\s*:([^)\n]+)\)/gi, '[bqb:$1]');

    // 自动修复旧版被括号提前截断的残缺表情包（如 [bqb:id:你这里]（脑袋）没事吧?]）
    text = text.replace(/\[\s*bqb\s*:([^|\]\n]+)\]([（(][^\[\]\n]+?)\]/gi, (full, inner, tail) => {
        return `[bqb:${inner}${tail}]`;
    });

    // 仅对确实漏写闭合右括号的 [bqb:... 补全 ]；已经正常闭合的 [bqb:...]（即使描述里包含中英文括号）原样保留不被截断
    text = text.replace(/\[\s*bqb\s*:([^\[\]\n]+)\]|\[\s*bqb\s*:([^\[\]\n]+?)(?=\s*(?:\[|\n|$))/gi, (full, closedInner, unclosedInner, offset) => {
        if (closedInner !== undefined) return `[bqb:${closedInner}]`;
        const beforeText = text.slice(0, offset).trim();
        const hasUntranslatedForeignBefore = beforeText.length > 0 && /[\uac00-\ud7af\u3040-\u30ff]/.test(beforeText) && !/[（(][^()（）]*[\u4e00-\u9fff][^()（）]*[）)]\s*$/.test(beforeText);
        if (hasUntranslatedForeignBefore) {
            const mTail = unclosedInner.match(/^(.*?)([（(][^()（）]*[\u4e00-\u9fff][^()（）]*[）)]\s*)$/);
            if (mTail && mTail[1].trim()) {
                const cand = mTail[1].trim();
                const fullColon = unclosedInner.indexOf(':');
                const maybeId = fullColon > 0 ? unclosedInner.slice(0, fullColon).trim() : '';
                const regName = byId.get(maybeId)?.name || '';
                if (!regName || !unclosedInner.trim().endsWith(regName)) {
                    return `[bqb:${cand}]${mTail[2]}`;
                }
            }
        }
        return `[bqb:${unclosedInner.trim()}]`;
    });
    const looksLikeId = (s) => /^(https?:\/\/|data:image\/|local_)/i.test(s) || /^[A-Za-z0-9_-]+\/[A-Za-z0-9._()-]+$/.test(s) || /\.(jpg|jpeg|png|gif|webp)(\?.*)?$/i.test(s);

    return text.replace(/\[\s*bqb\s*:([^|\]\n]+)\]/gi, (full, innerRaw) => {
        const inner = String(innerRaw || '').trim();
        if (!inner) return '';
        let colonIdx = -1;
        const protoMatch = inner.match(/^(?:https?:\/\/|data:image\/[^;]+;base64,)/i);
        colonIdx = protoMatch ? inner.indexOf(':', protoMatch[0].length) : inner.indexOf(':');
        let id = '', desc = '';
        if (colonIdx < 0) {
            if (byName.has(inner)) { id = byName.get(inner).id; desc = inner; }
            else if (byId.has(inner)) { id = inner; desc = byId.get(inner).name; }
            else if (looksLikeId(inner)) { id = inner; desc = '表情包'; }
            else return `[${inner}]`;
        } else {
            let left = inner.slice(0, colonIdx).trim();
            let right = inner.slice(colonIdx + 1).trim();
            if (!looksLikeId(left) && !byId.has(left) && (looksLikeId(right) || byId.has(right))) {
                const tmp = left; left = right; right = tmp;
            }
            id = left;
            desc = right || byId.get(id)?.name || '表情包';
        }
        if (!byId.has(id) && !looksLikeId(id)) {
            if (byName.has(desc)) id = byName.get(desc).id;
            else return `[${desc}]`;
        }
        return `[bqb:${id}:${desc}]`;
    }).replace(/^([^\n\[\]]+?)\s*((?:\[bqb:[^\]]+\]\s*)+)[（(]([^()（）]*[\u4e00-\u9fff][^()（）]*)[）)]\s*$/g, (full, preText, stickers, cnTrans) => {
        const cleanPre = preText.trim();
        if (!cleanPre || /[（(][^()（）]*[\u4e00-\u9fff][^()（）]*[）)]\s*$/.test(cleanPre)) {
            return full;
        }
        return `${cleanPre}（${cnTrans.trim()}）${stickers.trim()}`;
    });
}

// --- 自动检测并补全 KakaoTalk 漏译（重点兜底表情包上方韩语漏翻） ---
function needsChineseTranslation(textSegment) {
    const t = String(textSegment || '').trim();
    if (!t) return false;
    // 已经以包含中文的括号结尾（标准双语格式）则无需补翻
    if (/[（(][^()（）]*[\u4e00-\u9fff][^()（）]*[）)]\s*$/.test(t)) return false;
    // 含完整韩文音节或日文假名
    if (/[\uac00-\ud7af\u3040-\u30ff]/.test(t)) return true;
    // 纯英文长句（至少两个英文单词且不含中文）
    if (/[A-Za-z]{2,}\s+[A-Za-z]{2,}/.test(t) && !/[\u4e00-\u9fff]/.test(t)) return true;
    return false;
}

async function repairMissingKakaoTranslations(ktChats) {
    return;
}

// =========================================================================
// 🫧 粉丝视角互动式 Bubble 泡泡引擎（独立永久库 · 支持粉丝连发 & 触发艺人新泡泡）
// =========================================================================
function ensureBubbleChannelInStore(store, artistName, days = 128, sub = '') {
    if (!store || typeof store !== 'object') return null;
    if (!Array.isArray(store.channels)) store.channels = [];
    if (!store.threads || typeof store.threads !== 'object') store.threads = {};
    const rawClean = String(artistName || '').trim() || getSTContext()?.name2 || '主角艺人';
    const cleanName = rawClean;
    const low = cleanName.toLowerCase();
    const rawLow = rawClean.toLowerCase();
    let ch = store.channels.find(c => {
        if (!c) return false;
        const cn = String(c.name || '').trim().toLowerCase();
        if (cn === low || cn === rawLow) return true;
        if (Array.isArray(c.aliases) && c.aliases.some(a => {
            const al = String(a || '').trim().toLowerCase();
            return al === low || al === rawLow;
        })) return true;
        return false;
    });
    if (!ch) {
        const id = 'bb_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
        ch = { id, name: cleanName, sub: sub || '已订阅 · 粉丝视角泡泡广播', days: Math.max(1, Number(days) || 128), avatar: '', updatedAt: Date.now() };
        store.channels.unshift(ch);
        store.threads[id] = { messages: [], unread: 0 };
    } else {
        if (Number(days) > 0 && !ch.days) ch.days = Number(days);
        if (sub && !ch.sub) ch.sub = sub;
        if (!store.threads[ch.id]) store.threads[ch.id] = { messages: [], unread: 0 };
    }
    return ch;
}

function ensureDefaultBubbleChannel(store) {
    if (!store || !Array.isArray(store.channels)) return false;
    if (store.channels.length > 0) return false;
    const ctx = getSTContext();
    const charName = String(ctx?.name2 || '').trim();
    if (!charName) return false;
    ensureBubbleChannelInStore(store, charName, 128, '已订阅 · 粉丝视角泡泡广播');
    return true;
}

function mergeGeneratedBubbleIntoStore(bubbleDrops, store = currentBubbleStore) {
    if (!Array.isArray(bubbleDrops) || bubbleDrops.length === 0) return 0;
    let addedTotal = 0;
    for (const drop of bubbleDrops) {
        if (!drop || !Array.isArray(drop.messages) || drop.messages.length === 0) continue;
        const ch = ensureBubbleChannelInStore(store, drop.artist || getSTContext()?.name2 || '主角艺人', drop.days || 128);
        if (!ch) continue;
        const th = store.threads[ch.id] || (store.threads[ch.id] = { messages: [], unread: 0 });
        if (!Array.isArray(th.messages)) th.messages = [];
        // 艺人发出新一波泡泡后，自动把此前粉丝的未读「1」标为已读
        th.messages.forEach(m => { if (m && !m.isArtist && m.read === false) m.read = true; });
        const existingSigs = new Set(th.messages.slice(-30).map(m => `${m.isArtist ? 'a' : 'f'}|${m.kind || 'text'}|${String(m.text || '').trim()}`));
        for (const m of drop.messages) {
            const txt = String(m.text || '').trim();
            if (!txt) continue;
            const kind = m.kind || 'text';
            const sig = `a|${kind}|${txt}`;
            if (existingSigs.has(sig)) continue;
            existingSigs.add(sig);
            th.messages.push({
                id: 'bbm_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7),
                sender: ch.name,
                isArtist: true,
                kind,
                duration: m.duration || '',
                text: sanitizeKakaoStickerHost(txt),
                time: m.time || '',
                read: true,
                source: 'ai'
            });
            th.unread = Number(th.unread || 0) + 1;
            addedTotal += 1;
        }
        ch.updatedAt = Date.now();
    }
    return addedTotal;
}

function getCnTimeNowStr() {
    const d = new Date();
    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
}

async function handleBubbleStageFanMessage({ channelId, text, timeStr }) {
    await ensureChatSynced();
    const ch = (currentBubbleStore.channels || []).find(c => c.id === channelId);
    if (!ch || !String(text || '').trim()) return;
    const th = currentBubbleStore.threads[channelId] || (currentBubbleStore.threads[channelId] = { messages: [], unread: 0 });
    const persona = getEffectiveUserPersonaContext();
    const userName = persona.name || getSTContext()?.name1 || '我';
    th.messages.push({
        id: 'bbf_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
        sender: userName,
        isArtist: false,
        kind: 'text',
        text: String(text).trim(),
        time: timeStr || getCnTimeNowStr(),
        read: false,
        source: 'user'
    });
    ch.updatedAt = Date.now();
    await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
    syncStateToIframe();
}

async function handleBubbleTriggerReply({ channelId, pendingText = '', topic = '', timeStr = '' }) {
    await ensureChatSynced();
    const ch = (currentBubbleStore.channels || []).find(c => c.id === channelId);
    if (!ch) return;
    if (String(pendingText || '').trim()) {
        await handleBubbleStageFanMessage({ channelId, text: String(pendingText).trim(), timeStr });
    }
    if (!isApiReady()) {
        postToIframe({ type: 'KT_TOAST', text: '⚠️ 尚未配置副 API，无法接收新泡泡' });
        return;
    }
    if (isGenerating) return;
    isGenerating = true; regenTarget = 'bb_reply'; updateOrbVisualState();
    postToIframe({ type: 'GENERATION_STATUS', isGenerating: true, regenTarget: 'bb_reply' });
    try {
        const ctx = getSTContext(), persona = getEffectiveUserPersonaContext();
        const userName = persona.name || ctx?.name1 || '粉丝';
        const charName = ch.name || ctx?.name2 || '主角艺人';
        const th = currentBubbleStore.threads[channelId] || { messages: [], unread: 0 };
        const allMsgs = Array.isArray(th.messages) ? th.messages : [];
        const fanBurst = [];
        for (let i = allMsgs.length - 1; i >= 0; i--) {
            if (!allMsgs[i].isArtist) fanBurst.unshift(allMsgs[i].text);
            else break;
        }
        const recentHistory = allMsgs.slice(-16).map(m => `${m.isArtist ? `[艺人 ${charName}]` : `[粉丝留言]`} ${m.kind === 'voice' ? `(语音 ${m.duration || ''}) ` : ''}${m.text}`).join('\n');
        const latestFloors = collectRecentNovelFloors(2, null);
        const bbMemBubble = collectBaiBaiBookMemory(null, latestFloors.length > 0 ? latestFloors[0].floor : null, { includeProtagonist: false });
        const bbRefBubble = bbMemBubble.textBlock ? `\n${bbMemBubble.textBlock}\n` : '';
        const storyRef = (bbRefBubble || '') + (latestFloors.length ? `\n【近期小说正文参考（了解角色当下行程、心境与公开动态）】\n${latestFloors.map(f => f.text.slice(-1200)).join('\n---\n')}\n` : '');
        const baseRule = getActiveRuleContent().replace(/\{\{user\}\}/gi, userName).replace(/\{\{char\}\}/gi, charName);
        const charPersonaBlock = buildCharPersonaPromptBlock({ targetNames: [charName], descLimit: 6000, exLimit: 1800 }, { compact: true, focusName: charName });
        const npcPersonaBlock = await buildNpcPersonaPromptBlockAsync({ targetNames: [charName], scanText: `${topic || ''}\n${recentHistory}`, primaryCharName: ctx?.name2 || '', userName, descLimit: 10000, exLimit: 800 }, { compact: true });
        const hardBubbleBlock = buildHardAntiOocAndFocusBlock(charName, { isBubble: true, isChat: true });
        const prompt = `你正在以「${charName}」本人的身份发送 Bubble（泡泡）订阅广播消息！${storyRef}
【当前视角与机制（极其重要！）】
- 用户此刻是**订阅你泡泡的粉丝视角**（已订阅 +${ch.days || 128} 天）。
- 艺人端是**全员群发广播**，粉丝端呈 1v1 私聊窗口形态。**必须 100% 贴合「${charName}」的真实人设说话**：高冷/寡言就简短克制，毒舌/傲娇就嘴硬吐槽，温和话多才多发日常，**严禁为了营业强行套用“温柔男友/高甜撒娇/刚刚练完舞好累”模板！**
${fanBurst.length ? `- 刚才粉丝发来的留言（你可以假装在茫茫留言海里恰好刷到了类似的话题，用自然群发口吻巧妙呼应/疑似翻牌，但保持艺人营业分寸，不要直接点破1v1私联）：\n${fanBurst.map(x => '  - ' + x).join('\n')}` : '- 粉丝正在蹲守你的今日份泡泡更新，请主动来营业！'}
${topic ? `- 本次指定泡泡主题：${topic}` : ''}

【输出格式铁律】
1. 必须输出 **3~6 条简短口语化的泡泡消息行**（绝不发一长段作文，模拟艺人刷手机随手一条条连发碎碎念）。
2. 纯现代中文自然口语（贴合「${charName}」人设性格），**严禁出现任何现实内娱真人明星姓名**，严禁强行韩文双语翻译！
3. 每条严格单行使用以下格式（时间用 24 小时制如 ${timeStr || getCnTimeNowStr()}）：
   - 普通文字：\`[BMsg|普通|碎碎念内容|时间]\`
   - 自拍/日常照片卡（可选 0~1 条）：\`[BMsg|自拍|╒═════ 照片画面描述 ╘═════|时间]\`
   - 语音条（可选 0~1 条）：\`[BMsg|语音|7''|语音转文字内容|时间]\`
   - 表情包（可选 0~1 条，从系统提示词白名单原样复制）：\`[BMsg|普通|[bqb:图片ID:表情描述]|时间]\`
4. 只输出这 3~6 条 \`[BMsg|...]\` 行，不要输出任何解释或多余符号。

【此前泡泡记录（请接着往下更新，不要重复）】
${recentHistory || '（暂无历史泡泡，请自然开启今日营业）'}`;
        const customBlocks = collectActiveCustomPromptBlocks(userName, charName);
        const stickerBlock = buildStickerWhitelistBlock();
        const raw = await callSecondaryAI([
            { role: 'system', content: [customBlocks.headText, charPersonaBlock, npcPersonaBlock, hardBubbleBlock, stickerBlock].filter(Boolean).join('\n\n====================\n\n') },
            { role: 'user', content: [prompt, `【最终输出提醒】严格保持「${charName}」原本的性格、语气、句长与习惯！直接输出 3~6 行 [BMsg|普通|内容|时间]，不要输出 <s26_ultra> 或其他 App！`, customBlocks.tailText].filter(Boolean).join('\n\n') }
        ], resolveChatReplyMaxTokens(8192));
        const fallbackTime = timeStr || getCnTimeNowStr();
        const newMsgs = parseBubbleMessagesWithFallback(raw, fallbackTime, userName);
        if (newMsgs.length > 0) {
            mergeGeneratedBubbleIntoStore([{ artist: ch.name, days: ch.days || 128, messages: newMsgs.slice(0, 7) }], currentBubbleStore);
            if (currentBubbleStore.threads[channelId]) currentBubbleStore.threads[channelId].unread = 0;
        } else {
            throw new Error(`艺人泡泡解析为空（${formatRawPreviewForErr(raw)}），请重试`);
        }
        await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
        isGenerating = false; regenTarget = null; updateOrbVisualState(); syncStateToIframe();
    } catch (err) {
        console.warn('[S26-CN-Phone-Pro] Bubble 回复失败:', err);
        isGenerating = false; regenTarget = null; updateOrbVisualState();
        postToIframe({ type: 'GENERATION_STATUS', isGenerating: false, error: err?.message || String(err) });
    }
}


function parseS26RawOutput(rawText) {
    let text = String(rawText || '')
        .replace(/<think>[\s\S]*?<\/think>/gi, '')
        .replace(/<thinking>[\s\S]*?<\/thinking>/gi, '')
        .replace(/<thought>[\s\S]*?<\/thought>/gi, '')
        .replace(/<reasoning>[\s\S]*?<\/reasoning>/gi, '')
        .trim();

    // 若存在 <s26_ultra> 块（即使前面有未闭合思考片段或 markdown 围栏），优先精确截出
    const blockMatch = text.match(/<s26_ultra>([\s\S]*?)(?:<\/s26_ultra>|$)/i);
    if (blockMatch) {
        text = blockMatch[1].trim();
    } else {
        // 去掉外层 ```xml / ``` 等代码块围栏
        text = text.replace(/^```[a-zA-Z0-9_-]*\s*\n?/gm, '').replace(/```\s*$/gm, '').trim();
    }

    const userName = collectUserPersonaContext().name || getSTContext()?.name1 || '用户';
    const defaultCharName = getSTContext()?.name2 || '主角艺人';
    const parsed = emptyPhoneData();
    const presentModules = new Set();
    let currentApp = null;
    let currentKtChat = null;
    let currentBubbleDrop = null;

    // 规范化单行：剥离 Markdown 标题(#)、列表(- / *)、加粗(**)与行内反引号(`)，兼容全角【】模块标题
    const normalizeParsedLine = (rawLine) => {
        let s = String(rawLine || '').trim();
        if (!s || /^```/.test(s)) return '';
        s = s.replace(/^[#>*\-\s•·]+/, '').trim();
        s = s.replace(/^\*{1,2}(.+?)\*{1,2}$/, '$1').trim();
        s = s.replace(/^`+(.+?)`+$/, '$1').trim();
        // 兼容 【微博】 / [Weibo]： / 微博： 等轻微变体
        const cnHeader = s.match(/^(?:[\[【]\s*)?(Theqoo|Douban|豆瓣|豆瓣小组|KakaoTalk|WeChat|微信|Pann|Bubble|泡泡|Instagram|Xiaohongshu|小红书|Twitter|Weibo|微博|TikTok|Douyin|抖音|YouTube|Bilibili|B站)(?:\s*[\]】])?\s*[:：]?$/i);
        if (cnHeader) {
            return `[${cnHeader[1]}]`;
        }
        // 兼容 `【CalendarWidget|...】` 等误用全角方括号
        if (s.startsWith('【') && s.endsWith('】') && s.includes('|')) {
            s = '[' + s.slice(1, -1) + ']';
        }
        return s;
    };

    const rawLines = text.split('\n').map(normalizeParsedLine).filter(Boolean);
    const lines = [];
    for (let idx = 0; idx < rawLines.length; idx++) {
        let cur = rawLines[idx];
        const isRichLine = /^\[(消息|语音|引用|定位|转账|撤回|系统|日期)([\-|\]]|$)/.test(cur);
        const isSectionHeader = /^\[(Theqoo|Douban|豆瓣|豆瓣小组|KakaoTalk|WeChat|微信|Pann|Bubble|泡泡|Instagram|Xiaohongshu|小红书|Twitter|Weibo|微博|TikTok|Douyin|抖音|YouTube|Bilibili|B站)\]$/i.test(cur);
        if (!isRichLine && cur.startsWith('[') && !cur.endsWith(']') && !isSectionHeader) {
            while (idx + 1 < rawLines.length && !cur.endsWith(']')) {
                const nxt = rawLines[idx + 1];
                if (/^\[(CalendarWidget\||Theqoo\]|Douban\]|豆瓣\]|豆瓣小组\]|KakaoTalk\]|WeChat\]|微信\]|Pann\]|Bubble\]|泡泡\]|Instagram\]|Xiaohongshu\]|小红书\]|Twitter\]|Weibo\]|微博\]|TikTok\]|Douyin\]|抖音\]|YouTube\]|Bilibili\]|B站\]|Post\||WeiboPost\||Chat\||Msg\||Artist\||BMsg\||Feed\||Tweet\||Video\||消息|语音|引用|定位|转账|撤回|系统|日期)/i.test(nxt)) break;
                cur += ' ' + nxt; idx += 1;
            }
        }
        lines.push(cur);
    }

    for (const line of lines) {
        if (line.startsWith('[CalendarWidget|')) {
            const parts = line.slice(1, line.endsWith(']') ? -1 : undefined).split('|');
            if (parts.length >= 5 && /生理期|安全期|排卵期|月经/.test(parts[2])) {
                parsed.calendar = { date: parts[1] || '', event1: parts[3] || '', event2: parts[4] || '', event3: parts[5] || '' };
            } else {
                parsed.calendar = { date: parts[1] || '', event1: parts[2] || '', event2: parts[3] || '', event3: parts[4] || '' };
            }
            presentModules.add('calendar');
            continue;
        }
        if (/^\[(Theqoo|Douban|豆瓣|豆瓣小组)\]$/i.test(line)) { currentApp = 'tq'; presentModules.add('tq'); continue; }
        if (/^\[(KakaoTalk|WeChat|微信)\]$/i.test(line)) { currentApp = 'kt'; presentModules.add('kt'); continue; }
        if (/^\[(Pann|Bubble|泡泡)\]$/i.test(line)) { currentApp = 'pn'; presentModules.add('pn'); continue; }
        if (/^\[(Instagram|Xiaohongshu|小红书)\]$/i.test(line)) { currentApp = 'ins'; presentModules.add('ins'); continue; }
        if (/^\[(Twitter|Weibo|微博)\]$/i.test(line)) { currentApp = 'tw'; presentModules.add('tw'); continue; }
        if (/^\[(TikTok|Douyin|抖音)\]$/i.test(line)) { currentApp = 'tk'; presentModules.add('tk'); continue; }
        if (/^\[(YouTube|Bilibili|B站)\]$/i.test(line)) { currentApp = 'yt'; presentModules.add('yt'); continue; }

        // 自动兜底：即使模型漏写模块大标题，按条目标签也能自动归入对应模块！
        if (line.startsWith('[WeiboPost|') || line.startsWith('[Tweet|')) { currentApp = 'tw'; presentModules.add('tw'); }
        else if (line.startsWith('[Feed|')) { currentApp = 'ins'; presentModules.add('ins'); }
        else if (line.startsWith('[Artist|') || line.startsWith('[BMsg|')) { currentApp = 'pn'; presentModules.add('pn'); }
        else if (line.startsWith('[Chat|')) { currentApp = 'kt'; presentModules.add('kt'); }
        else if (!currentApp && line.startsWith('[Post|')) { currentApp = 'tq'; presentModules.add('tq'); }
        else if (!currentApp && /^\[(Msg\||消息|语音|引用|定位|转账|撤回)/.test(line)) { currentApp = 'kt'; presentModules.add('kt'); }

        if (currentApp === 'kt') {
            if (line.startsWith('[Chat|') && line.endsWith(']')) {
                const parts = line.slice(1, -1).split('|');
                currentKtChat = { name: parts[1] || '微信群聊', count: parts[2] || '', sub: parts[3] || '', messages: [] };
                parsed.kt_chats.push(currentKtChat);
                continue;
            }
            const richMsg = parseRichKakaoLine(line, userName, 'ai', null);
            if (richMsg) {
                if (!currentKtChat) { currentKtChat = { name: richMsg.sender || '微信好友', count: '单人', sub: '', messages: [] }; parsed.kt_chats.push(currentKtChat); }
                currentKtChat.messages.push(richMsg);
                continue;
            }
        }

        if (currentApp === 'pn') {
            if (line.startsWith('[Artist|') && line.endsWith(']')) {
                const parts = line.slice(1, -1).split('|');
                const aName = (parts[1] || defaultCharName).trim();
                const aDays = parseInt(String(parts[2] || '128').replace(/[^\d]/g, ''), 10) || 128;
                currentBubbleDrop = { artist: aName, days: aDays, messages: [] };
                parsed.bubble_drops.push(currentBubbleDrop);
                continue;
            }
            if (line.startsWith('[BMsg|') && line.endsWith(']')) {
                const parts = line.slice(1, -1).split('|');
                if (!currentBubbleDrop) {
                    currentBubbleDrop = { artist: defaultCharName, days: 128, messages: [] };
                    parsed.bubble_drops.push(currentBubbleDrop);
                }
                const bType = String(parts[1] || '普通').trim();
                if (bType === '语音' && parts.length >= 4) {
                    currentBubbleDrop.messages.push({ kind: 'voice', duration: parts[2] || "7''", text: parts[3] || '', time: parts[4] || '' });
                } else {
                    currentBubbleDrop.messages.push({ kind: 'text', text: sanitizeKakaoStickerHost(parts[2] || ''), time: parts[3] || '' });
                }
                continue;
            }
            if (line.startsWith('[Msg|') && line.endsWith(']')) {
                const parts = line.slice(1, -1).split('|');
                const aName = (parts[1] || defaultCharName).trim();
                if (!currentBubbleDrop || currentBubbleDrop.artist !== aName) {
                    currentBubbleDrop = { artist: aName, days: 128, messages: [] };
                    parsed.bubble_drops.push(currentBubbleDrop);
                }
                currentBubbleDrop.messages.push({ kind: 'text', text: sanitizeKakaoStickerHost(parts[2] || ''), time: parts[3] || '' });
                continue;
            }
            const richBb = parseRichKakaoLine(line, userName, 'ai', null);
            if (richBb && richBb.kind === 'voice') {
                if (!currentBubbleDrop) {
                    currentBubbleDrop = { artist: richBb.sender || defaultCharName, days: 128, messages: [] };
                    parsed.bubble_drops.push(currentBubbleDrop);
                }
                currentBubbleDrop.messages.push({ kind: 'voice', duration: richBb.duration || "7''", text: richBb.text || '', time: richBb.time || '' });
                continue;
            }
        }

        if (line.startsWith('[') && line.endsWith(']')) {
            const parts = line.slice(1, -1).split('|');
            if (currentApp === 'tq' && parts[0] === 'Post') {
                const rawReplies = parts.slice(3).map(x => String(x || '').trim()).filter(Boolean);
                const isIdToken = (s) => s.length <= 42 && (/^(user|me|我)$/i.test(s) || /^[A-Za-z0-9_.-]+$/.test(s));
                const cleanReplies = [];
                for (let k = 0; k < rawReplies.length; k++) {
                    if (isIdToken(rawReplies[k]) && k + 1 < rawReplies.length && !isIdToken(rawReplies[k + 1])) continue;
                    if (isIdToken(rawReplies[k])) continue;
                    cleanReplies.push(rawReplies[k]);
                }
                parsed.tq.push({ t: String(parts[1] || '').trim(), b: parts[2] || '', r: cleanReplies });
            } else if (currentApp === 'kt') {
                if (parts[0] === 'Chat') {
                    currentKtChat = { name: parts[1] || '微信群聊', count: parts[2] || '', sub: parts[3] || '', messages: [] };
                    parsed.kt_chats.push(currentKtChat);
                } else if (parts[0] === 'Msg') {
                    if (!currentKtChat) {
                        currentKtChat = { name: '微信群聊', count: '', sub: '', messages: [] };
                        parsed.kt_chats.push(currentKtChat);
                    }
                    currentKtChat.messages.push({ n: parts[1] || '', m: sanitizeKakaoStickerHost(parts[2] || ''), t: parts[3] || '' });
                }
            } else if (currentApp === 'ins' && parts[0] === 'Feed') {
                parsed.ins.push({
                    u: parts[1] || '', v: parts[2] || '', loc: parts[3] || '',
                    imgDesc: parts[4] || '', likes: parts[5] || '', caption: parts[6] || '',
                    comments: parts.slice(7)
                });
            } else if (currentApp === 'tw' && (parts[0] === 'WeiboPost' || parts[0] === 'Tweet' || parts[0] === 'Post')) {
                if (parts[0] === 'WeiboPost') {
                    parsed.tw.push({
                        u: parts[1] || '', v: parts[2] || '', cat: parts[3] || '', b: parts[4] || '',
                        rt: parts[5] || '', likes: parts[6] || '', comments: parts.slice(7)
                    });
                } else {
                    parsed.tw.push({
                        u: parts[1] || '', v: parts[2] || '', cat: '', b: parts[3] || '',
                        rt: parts[4] || '', likes: parts[5] || '', comments: parts.slice(6)
                    });
                }
            } else if (currentApp === 'tk' && parts[0] === 'Video') {
                parsed.tk.push({
                    u: parts[1] || '', v: parts[2] || '', desc: parts[3] || '',
                    likes: parts[4] || '', caption: parts[5] || '', comments: parts.slice(6)
                });
            } else if (currentApp === 'yt' && parts[0] === 'Video') {
                parsed.yt.push({
                    channel: parts[1] || '', v: parts[2] || '', title: parts[3] || '',
                    views: parts[4] || '', time: parts[5] || '', comments: parts.slice(6)
                });
            }
        }
    }

    return { parsed, presentModules };
}


// --- 核心生成流程 ---
async function runPhoneGeneration({ mode = 'all', singleKey = null, direction = null, targetFloor = null, replaceIndex = -1, continuityChoice = null } = {}) {
    if (isGenerating) return;
    await ensureChatSynced();

    // 若当前已有旧版或未归档的手机画面，且历史轮次数组为空，先将其保留为第 1 轮存档（含微信/Bubble 快照）
    if (currentRounds.length === 0 && (hasAnyPhoneData(currentPhoneData) || (currentKtStore?.contacts || []).length > 0 || (currentBubbleStore?.channels || []).length > 0)) {
        currentRounds.push({
            savedAt: Date.now() - 1000,
            sourceFloor: null,
            data: JSON.parse(JSON.stringify(currentPhoneData)),
            ktStore: cloneKtStore(currentKtStore),
            bubbleStore: cloneBubbleStore(currentBubbleStore)
        });
    } else if (currentRounds.length > 0) {
        // 确保当前所在轮次已保存微信/Bubble 快照，避免关闭「延续上轮记录」后切回旧轮丢失旧微信/泡泡
        const snapIdx = roundCursor >= 0 ? Math.min(roundCursor, currentRounds.length - 1) : (currentRounds.length - 1);
        if (currentRounds[snapIdx]) {
            if (!currentRounds[snapIdx].ktStore) currentRounds[snapIdx].ktStore = cloneKtStore(currentKtStore);
            if (!currentRounds[snapIdx].bubbleStore) currentRounds[snapIdx].bubbleStore = cloneBubbleStore(currentBubbleStore);
        }
    }

    const carryOver = (continuityChoice && typeof continuityChoice.carryOver === 'boolean')
        ? continuityChoice.carryOver
        : (settings.carryOverPrevRecords !== false);

    const targetKeys = mode === 'single' && singleKey
        ? [singleKey]
        : MODULE_META.filter(m => settings.enabledModules?.[m.key]).map(m => m.key);

    if (targetKeys.length === 0) {
        postToIframe({ type: 'GENERATION_STATUS', isGenerating: false, error: '请至少勾选 1 个要生成的模块！' });
        return;
    }

    isGenerating = true;
    regenTarget = mode === 'single' ? singleKey : null;
    updateOrbVisualState();
    postToIframe({ type: 'GENERATION_STATUS', isGenerating: true, regenTarget });

    try {
        const ctx = getSTContext();
        const persona = getEffectiveUserPersonaContext();
        const userName = persona.name || ctx?.name1 || '用户';
        const charName = ctx?.name2 || '主角';

        // 确定本次生成的目标楼层与时间线参考点：
        // - 只要指定了 targetFloor 且早于最新楼层（或处于旧轮次重生成/重roll），严格回溯至该楼层，绝不注入后续楼层
        const latestFloorNow = getLatestAiFloorIndex();
        const hasExplicitFloor = typeof targetFloor === 'number' && Number.isInteger(targetFloor) && targetFloor >= 0;
        const effectiveFloor = hasExplicitFloor ? targetFloor : latestFloorNow;
        const isRewind = hasExplicitFloor && (latestFloorNow === null || effectiveFloor < latestFloorNow);

        const recentFloors = collectRecentNovelFloors(Number(settings.recentFloors) || 2, isRewind ? effectiveFloor : null);
        if (carryOver) {
            pruneDeletedStoryMsgsFromKtStore(currentKtStore);
            if (settings.autoSyncStoryToKt !== false) syncStoryFloorsToKtStore(collectStoryFloorsForKtSync(Math.max(Number(settings.recentFloors) || 2, 4), isRewind ? effectiveFloor : null), currentKtStore);
        }
        const historyBeforeFloor = recentFloors.length > 0
            ? recentFloors[0].floor
            : (isRewind ? effectiveFloor : null);
        const bbMem = collectBaiBaiBookMemory(isRewind ? effectiveFloor : null, historyBeforeFloor, { includeProtagonist: settings.injectUserPersona !== false });

        // 选择防重/继承的参考上下文：
        // - 继承来源（refPhoneData）：严格锁定「上一轮」（或用户在弹窗里明确选择的来源轮次），绝不把当前正要重生成的这一轮当成上一轮！
        // - 防重清单（priorRoundsForContext）：按时间线纳入目标位置之前（含同楼层已有档）的轮次，防止同楼层重复生成
        const curViewingIdx = currentRounds.length > 0
            ? (roundCursor >= 0 ? Math.min(roundCursor, currentRounds.length - 1) : currentRounds.length - 1)
            : -1;
        const effectiveCurIdx = (mode === 'reroll' && replaceIndex >= 0) ? replaceIndex : curViewingIdx;

        let priorRoundsForContext = [];
        if (mode === 'reroll' && replaceIndex >= 0) {
            priorRoundsForContext = currentRounds.slice(0, replaceIndex);
        } else if (mode === 'all' && currentRounds.length > 0) {
            const insertIdxPreview = findChronologicalInsertIndex(currentRounds, effectiveFloor);
            priorRoundsForContext = currentRounds.slice(0, insertIdxPreview);
        } else if (mode === 'single' && currentRounds.length > 0 && curViewingIdx >= 0) {
            priorRoundsForContext = currentRounds.slice(0, curViewingIdx + 1);
        }

        let resolvedSourceIdx = -1;
        if (continuityChoice && typeof continuityChoice.sourceRoundIndex === 'number') {
            if (continuityChoice.sourceRoundIndex >= 0 && continuityChoice.sourceRoundIndex < currentRounds.length) {
                resolvedSourceIdx = continuityChoice.sourceRoundIndex;
            } else {
                resolvedSourceIdx = -1;
            }
        } else {
            resolvedSourceIdx = resolveHostContinuitySourceIndex(currentRounds, {
                mode,
                curIdx: effectiveCurIdx,
                targetFloor: effectiveFloor
            });
        }
        const refPhoneData = (resolvedSourceIdx >= 0 && currentRounds[resolvedSourceIdx]?.data)
            ? currentRounds[resolvedSourceIdx].data
            : emptyPhoneData();
        const effectiveContinuityChoice = carryOver
            ? continuityChoice
            : { ...(continuityChoice || {}), enabled: false };
        const continuity = carryOver
            ? buildPhoneContinuityContext({
                refPhoneData,
                priorRounds: priorRoundsForContext,
                continuityChoice: effectiveContinuityChoice,
                targetKeys
            })
            : '';
        const baseRule = getActiveRuleContent()
            .replace(/\{\{user\}\}/gi, userName)
            .replace(/\{\{char\}\}/gi, charName);

        const targetLabels = targetKeys.map(k => MODULE_META.find(m => m.key === k)?.label || k).join('、');

        let directionBlock = '';
        if (mode === 'single' && direction?.singleText) {
            directionBlock = `
【用户本轮内容侧重偏好（仅限内容题材与人物侧重，严禁突破底层规范）】
- 用户指定本模块重点内容：${direction.singleText}
- 强制约束：以上偏好仅用于决定本模块写什么内容/聚焦哪些人物，输出仍必须 100% 严格遵守系统提示词中的标签格式、竖线分隔、条数/字数限制、非全知边界与严禁现实真人明星红线，绝不可破坏格式。`;
        } else if ((mode === 'all' || mode === 'reroll') && direction) {
            const dirLines = [];
            if (direction.overall) {
                dirLines.push(`- 整体内容侧重：${direction.overall}`);
            }
            if (direction.perModule && typeof direction.perModule === 'object') {
                for (const [mKey, mText] of Object.entries(direction.perModule)) {
                    if (!mText || !targetKeys.includes(mKey)) continue;
                    const mLabel = MODULE_META.find(m => m.key === mKey)?.label || mKey;
                    dirLines.push(`- 「${mLabel}」模块侧重：${mText}`);
                }
            }
            if (dirLines.length > 0) {
                directionBlock = `
【用户本轮内容侧重偏好（仅限内容题材与人物侧重，严禁突破底层规范）】
${dirLines.join('\n')}
- 强制约束：以上偏好仅用于决定各模块侧重写什么话题或人物，所有输出仍必须 100% 严格遵守系统提示词中的标签格式、竖线分隔、条数/字数限制、非全知边界与严禁现实真人明星红线，绝不可破坏格式。`;
            }
        }

        let taskInstruction = '';
        if (mode === 'single') {
            const singleMeta = MODULE_META.find(m => m.key === singleKey);
            const allowOldRef = continuityChoice ? (continuityChoice.enabled && continuityChoice.antiRepeat) : (settings.continuityEnabled !== false && settings.continuitySendAntiRepeat !== false);
            const prevSnapshot = allowOldRef ? JSON.stringify(
                singleKey === 'kt' ? currentPhoneData.kt_chats :
                singleKey === 'calendar' ? currentPhoneData.calendar :
                currentPhoneData[singleKey] || []
            ).slice(0, 1800) : '';

            taskInstruction = allowOldRef ? `
【本次任务：仅单独重新生成「${singleMeta?.label || singleKey}」模块】
1. 严格按照规范，只输出 <s26_ultra> ... </s26_ultra>，且内部**只包含 ${singleMeta?.tag} 这一项模块**，绝对不要输出其他未指定的 APP！
2. 必须与刚才被刷新的旧内容有所区别（换新的帖子角度/新视频主题/新对话进展/新动态），严禁原样照搬下方旧数据：
旧模块参考（请刷新换新，不要重复）：${prevSnapshot}
` : `
【本次任务：仅单独全新生成「${singleMeta?.label || singleKey}」模块】
1. 严格按照规范，只输出 <s26_ultra> ... </s26_ultra>，且内部**只包含 ${singleMeta?.tag} 这一项模块**，绝对不要输出其他未指定的 APP！
2. 用户已关闭旧手机内容参考，请结合当前最新剧情与柏宝书记忆全新生成本模块内容。
`;
        } else {
            const disabledKeys = MODULE_META.filter(m => !targetKeys.includes(m.key)).map(m => m.label);
            taskInstruction = `
【本次任务：按用户勾选生成以下模块】
- **必须生成的模块**：${targetLabels}
${disabledKeys.length ? `- **本次已关闭、严禁输出的模块**：${disabledKeys.join('、')}` : ''}
- 请严格以 <s26_ultra> 开头、</s26_ultra> 结尾输出上述必须生成的模块。
`;
        }

        const recentNovelText = recentFloors.length
            ? recentFloors.map(f => `[第 ${f.floor} 楼正文]\n${f.text}`).join('\n\n---\n\n')
            : '（当前暂无小说正文，请根据角色卡与内娱混搭生态自由生成虚构日常动态，严禁出现任何内娱真人明星姓名）';

        const personaBlock = (settings.injectUserPersona !== false && persona.description)
            ? `【当前用户（{{user}}：${userName}）酒馆人设描述（仅供掌握主角基本资料、外貌气质、性格与背景；公开平台仍须严格遵守非全知边界，未在正文中公开的私密身世或内心设定不可直接写成路人皆知的事实）】\n${persona.description}`
            : '';

        const customBlocks = collectActiveCustomPromptBlocks(userName, charName);
        const charPersonaBlock = buildCharPersonaPromptBlock({ descLimit: 8000, exLimit: 2200 });
        const mainNpcTargets = collectKnownNpcTargetNamesFromStore();
        const scanFloorsExtra = collectRecentNovelFloors(4, isRewind ? effectiveFloor : null).map(f => f.text).join('\n');
        const npcScanText = [scanFloorsExtra, recentNovelText, bbMem.textBlock || '', direction?.overall || '', direction?.singleText || '', ...Object.values(direction?.perModule || {})].filter(Boolean).join('\n');
        const npcPersonaBlock = await buildNpcPersonaPromptBlockAsync({ targetNames: mainNpcTargets, scanText: npcScanText, primaryCharName: charName, userName, descLimit: 22000, exLimit: 1400 });
        const hardAntiOocBlock = buildHardAntiOocAndFocusBlock(charName, { isBubble: false, isChat: false });
        const finalReminder = `【输出格式与防 OOC 最终铁律（必须严格遵守！）】\n1. **严禁续写小说正文或输出任何解释/开场白/Markdown代码块**：你现在是“小手机数据生成器”，不是主聊天写手！必须直接以 \`<s26_ultra>\` 开头、\`</s26_ultra>\` 结尾，仅输出本次启用的结构化模块标签（如 \`[CalendarWidget|...]\`、\`[Weibo]\`、\`[Douban]\`、\`[Bubble]\`、\`[WeChat]\`、\`[Xiaohongshu]\`、\`[Douyin]\`、\`[Bilibili]\`）。\n2. **绝对防 OOC**：严格按上方角色卡与世界书（蓝灯+绿灯）设定还原 ${charName} 及所有出场 NPC 的性格、口癖与关系边界！${settings.onlyCharRelated !== false ? `\n3. **严格聚焦已有角色**：禁止编造任何与 ${charName}、世界书、正文无关的新虚构艺人、团体、剧组、对家或无关聊天群！` : ''}`;
        // 关键：参考资料（角色卡 + 蓝/绿灯世界书）放前，小手机格式铁律（baseRule + hardAntiOocBlock）压轴放后，防止大世界书冲淡 <s26_ultra> 输出指令！
        const sysPrompt = [customBlocks.headText, charPersonaBlock, npcPersonaBlock, hardAntiOocBlock, baseRule].filter(Boolean).join('\n\n====================\n\n');
        const userPrompt = [
            taskInstruction.trim(), directionBlock.trim(), personaBlock, bbMem.textBlock, continuity,
            `【近期小说正文（仅作手机事件背景参考，严禁续写正文！）】\n${recentNovelText}`, finalReminder, customBlocks.tailText
        ].filter(Boolean).join('\n\n====================\n\n');
        const rawReply = await callSecondaryAI([
            { role: 'system', content: sysPrompt },
            { role: 'user', content: userPrompt }
        ]);

        const { parsed, presentModules } = parseS26RawOutput(rawReply);
        if (presentModules.size === 0) {
            const rawStr = String(rawReply || '').trim();
            const preview = rawStr.replace(/\s+/g, ' ').slice(0, 220);
            console.warn('[S26-CN-Phone-Pro] 模型未返回有效 <s26_ultra> 数据块，原始输出预览：', rawStr.slice(0, 1200));
            throw new Error(`返回格式未包含有效 <s26_ultra> 数据块（模型实际返回 ${rawStr.length} 字，开头预览：「${preview || '空文本'}」）`);
        }
        if (targetKeys.includes('kt') && parsed.kt_chats.length > 0) {
            await repairMissingKakaoTranslations(parsed.kt_chats);
        }

        const resolvedSourceFloor = recentFloors.length > 0
            ? recentFloors[recentFloors.length - 1].floor
            : effectiveFloor;

        // 构造目标轮次的新数据基底（严格区分「延续上轮记录」开启 vs 关闭）：
        // - carryOver === true：延续上一轮记录（公开平台新内容置顶+保留上轮记录；微信/Bubble 保留上轮聊天并追加；未勾选模块保留上轮）
        // - carryOver === false：生成本轮不显示上一轮记录（all/reroll 从空白基底生成，仅展示本轮新内容；single 仅清空重生成目标模块，不动同轮其他 App）
        let baseDataForMerge;
        let workingKtStore;
        let workingBubbleStore;
        const targetInsertIdx = mode === 'all' ? findChronologicalInsertIndex(currentRounds, resolvedSourceFloor) : -1;

        if (mode === 'all') {
            const prevRoundObj = targetInsertIdx > 0 ? currentRounds[targetInsertIdx - 1] : null;
            if (carryOver) {
                baseDataForMerge = prevRoundObj?.data ? JSON.parse(JSON.stringify(prevRoundObj.data)) : emptyPhoneData();
                workingKtStore = prevRoundObj?.ktStore ? cloneKtStore(prevRoundObj.ktStore) : cloneKtStore(currentKtStore);
                workingBubbleStore = prevRoundObj?.bubbleStore ? cloneBubbleStore(prevRoundObj.bubbleStore) : cloneBubbleStore(currentBubbleStore);
            } else {
                baseDataForMerge = emptyPhoneData();
                workingKtStore = freshKtStoreKeepingMeta(currentKtStore);
                workingBubbleStore = emptyBubbleStore();
            }
        } else if (mode === 'reroll') {
            const prevRoundObj = (replaceIndex > 0 && currentRounds[replaceIndex - 1]) ? currentRounds[replaceIndex - 1] : null;
            const oldSlotData = (replaceIndex >= 0 && currentRounds[replaceIndex]?.data) ? currentRounds[replaceIndex].data : currentPhoneData;
            if (carryOver) {
                baseDataForMerge = prevRoundObj?.data ? JSON.parse(JSON.stringify(prevRoundObj.data)) : emptyPhoneData();
                // 若只重roll了部分模块，未勾选模块保留被替换轮次原有内容
                if (oldSlotData) {
                    for (const mMeta of MODULE_META) {
                        if (!targetKeys.includes(mMeta.key) && oldSlotData[mMeta.key] != null) {
                            baseDataForMerge[mMeta.key] = JSON.parse(JSON.stringify(oldSlotData[mMeta.key]));
                        }
                    }
                }
                workingKtStore = prevRoundObj?.ktStore
                    ? cloneKtStore(prevRoundObj.ktStore)
                    : (replaceIndex === 0 ? freshKtStoreKeepingMeta(currentKtStore) : cloneKtStore(currentKtStore));
                workingBubbleStore = prevRoundObj?.bubbleStore
                    ? cloneBubbleStore(prevRoundObj.bubbleStore)
                    : (replaceIndex === 0 ? emptyBubbleStore() : cloneBubbleStore(currentBubbleStore));
            } else {
                baseDataForMerge = emptyPhoneData();
                workingKtStore = freshKtStoreKeepingMeta(currentKtStore);
                workingBubbleStore = emptyBubbleStore();
            }
        } else {
            // mode === 'single'：只作用于当前单个 App，绝不清空当前轮次的其他 7 个 App
            baseDataForMerge = JSON.parse(JSON.stringify(currentPhoneData || emptyPhoneData()));
            workingKtStore = (!carryOver && singleKey === 'kt') ? freshKtStoreKeepingMeta(currentKtStore) : cloneKtStore(currentKtStore);
            workingBubbleStore = (!carryOver && singleKey === 'pn') ? emptyBubbleStore() : cloneBubbleStore(currentBubbleStore);
        }

        const updatedBadgeKeys = new Set();
        for (const key of targetKeys) {
            if (key === 'calendar' && parsed.calendar?.date) {
                baseDataForMerge.calendar = parsed.calendar;
            } else if (key === 'kt' && parsed.kt_chats.length > 0) {
                const ktAdded = mergeGeneratedKtChatsIntoStore(parsed.kt_chats, workingKtStore);
                baseDataForMerge.kt_chats = parsed.kt_chats;
                if (ktAdded > 0) updatedBadgeKeys.add('kt');
            } else if (key === 'pn' && Array.isArray(parsed.bubble_drops) && parsed.bubble_drops.length > 0) {
                const bbAdded = mergeGeneratedBubbleIntoStore(parsed.bubble_drops, workingBubbleStore);
                baseDataForMerge.bubble_drops = parsed.bubble_drops;
                if (bbAdded > 0) updatedBadgeKeys.add('pn');
            } else if (Array.isArray(parsed[key]) && parsed[key].length > 0) {
                baseDataForMerge[key] = carryOver
                    ? mergeSocialModuleItems(parsed[key], baseDataForMerge[key], key, 24)
                    : parsed[key];
                if (['tq', 'pn', 'ins', 'tw', 'tk', 'yt'].includes(key)) updatedBadgeKeys.add(key);
            }
        }

        let nextSeenApps;
        if (!carryOver && (mode === 'all' || mode === 'reroll')) {
            // 不延续上轮时，未生成/空白模块不挂旧红点，仅本轮新生成模块亮红点
            nextSeenApps = allSeenApps();
        } else if (mode === 'all') {
            nextSeenApps = { ...emptySeenApps(), ...((targetInsertIdx > 0 && currentRounds[targetInsertIdx - 1]?.seenApps) || currentSeenApps || {}) };
        } else if (mode === 'reroll' && replaceIndex >= 0 && currentRounds[replaceIndex]) {
            nextSeenApps = { ...emptySeenApps(), ...(currentRounds[replaceIndex].seenApps || currentSeenApps || {}) };
        } else {
            nextSeenApps = { ...emptySeenApps(), ...(currentSeenApps || {}) };
        }
        updatedBadgeKeys.forEach(k => { nextSeenApps[k] = false; });

        currentPhoneData = baseDataForMerge;
        currentKtStore = workingKtStore;
        currentBubbleStore = workingBubbleStore;
        currentSeenApps = nextSeenApps;

        const roundKtSnap = cloneKtStore(currentKtStore);
        const roundBbSnap = cloneBubbleStore(currentBubbleStore);

        if (mode === 'all') {
            const newEntry = {
                savedAt: Date.now(),
                sourceFloor: typeof resolvedSourceFloor === 'number' ? resolvedSourceFloor : null,
                data: JSON.parse(JSON.stringify(currentPhoneData)),
                ktStore: roundKtSnap,
                bubbleStore: roundBbSnap,
                seenApps: { ...currentSeenApps }
            };
            let insertedAt = findChronologicalInsertIndex(currentRounds, newEntry.sourceFloor);
            currentRounds.splice(insertedAt, 0, newEntry);
            while (currentRounds.length > 8) { if (insertedAt === 0) currentRounds.splice(1, 1); else { currentRounds.shift(); insertedAt -= 1; } }
            roundCursor = insertedAt === currentRounds.length - 1 ? -1 : insertedAt;
        } else if (mode === 'reroll' && replaceIndex >= 0 && currentRounds[replaceIndex]) {
            currentRounds[replaceIndex] = {
                savedAt: Date.now(),
                sourceFloor: typeof resolvedSourceFloor === 'number' ? resolvedSourceFloor : currentRounds[replaceIndex].sourceFloor ?? null,
                data: JSON.parse(JSON.stringify(currentPhoneData)),
                ktStore: roundKtSnap,
                bubbleStore: roundBbSnap,
                seenApps: { ...currentSeenApps }
            };
            roundCursor = replaceIndex === currentRounds.length - 1 ? -1 : replaceIndex;
        } else if (currentRounds.length > 0) {
            const idx = roundCursor >= 0 ? roundCursor : currentRounds.length - 1;
            if (currentRounds[idx]) {
                currentRounds[idx].data = JSON.parse(JSON.stringify(currentPhoneData));
                currentRounds[idx].ktStore = roundKtSnap;
                currentRounds[idx].bubbleStore = roundBbSnap;
                currentRounds[idx].seenApps = { ...currentSeenApps };
                if (typeof resolvedSourceFloor === 'number') currentRounds[idx].sourceFloor = resolvedSourceFloor;
            }
        }
        currentHistoryIndex = { recentTopics: rebuildRecentTopicsFromRounds(currentRounds) };
        await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);

        const modal = document.getElementById('s26cnp-phone-modal');
        if (!modal || !modal.classList.contains('open')) {
            unreadCount += 1;
        }

        isGenerating = false;
        regenTarget = null;
        updateOrbVisualState();
        syncStateToIframe();
    } catch (err) {
        console.error('[S26-CN-Phone-Pro] 生成失败:', err);
        isGenerating = false;
        regenTarget = null;
        updateOrbVisualState();
        postToIframe({
            type: 'GENERATION_STATUS',
            isGenerating: false,
            error: err?.message || String(err)
        });
    }
}

// --- KKT 双发送键互动引擎（仅本地保存，绝不注入酒馆正文） & 单对话续写 ---
function buildUserKtMsgObject(msgPayload, userName, fallbackTime = '') {
    const p = msgPayload && typeof msgPayload === 'object' ? msgPayload : {};
    const kind = p.kind || 'text', time = String(p.time || fallbackTime || '').trim();
    const base = { kind, sender: userName, avatar: '__USER__', time, read: false, source: 'user', sourceFloor: null };
    if (kind === 'voice') return { ...base, duration: String(p.duration || "5''").trim(), text: String(p.text || '').trim() };
    if (kind === 'location') { const locTitle = String(p.locTitle || p.text || '').trim(); return { ...base, locRegion: String(p.locRegion || '').trim(), locTitle, text: locTitle }; }
    if (kind === 'transfer') { const note = String(p.note ?? p.text ?? '').trim(); return { ...base, amount: String(p.amount || '').trim(), note, text: note }; }
    if (kind === 'quote') return { ...base, quoteSender: String(p.quoteSender || '').trim(), quoteType: String(p.quoteType || '文字').trim(), quoteContent: String(p.quoteContent || '').trim(), text: String(p.text || '').trim() };
    return { ...base, text: String(p.text || '').trim() };
}
function formatKtMsgForAiPrompt(m) {
    if (!m) return '';
    if (m.kind === 'voice') return `[语音|${m.sender}|${m.duration}|${m.time}]（语音内容）：${m.text}`;
    if (m.kind === 'transfer') return `[转账|${m.sender}|${m.amount}|${m.time}]（转账金额：${m.amount}${m.note ? '，备注：' + m.note : ''}）`;
    if (m.kind === 'location') return `[定位|${m.sender}|${m.time}]（分享定位：${m.locRegion ? m.locRegion + '-' : ''}${m.locTitle}）`;
    if (m.kind === 'recall') return `[撤回|${m.sender}|${m.time}]（已撤回原话：${m.text}）`;
    if (m.kind === 'quote') return `[引用|${m.sender}|${m.time}|${m.quoteSender}|${m.quoteType}|${m.quoteContent}]：${m.text}`;
    if (m.kind === 'system') return `[系统|${m.time}]：${m.text}`;
    if (m.kind === 'date') return `[日期]: ${m.text}`;
    const raw = String(m.text || '');
    if (raw.includes('╒═════') && raw.includes('╘═════')) return `[Msg|${m.sender}|[发送了照片，画面内容：${raw.replace(/╒═════|╘═════/g, '').trim()}]|${m.time}]`;
    return `[Msg|${m.sender}|${raw.replace(/\[bqb:([^|\]]+):([^\]]+)\]/g, '[$2（表情包）]')}|${m.time}]`;
}
function splitCombinedTextAndStickerMsgs(msgs) {
    const out = [], tokenRe = /\[bqb:([^|\]]+):([^\]]+)\]/g;
    for (const m of (Array.isArray(msgs) ? msgs : [])) {
        if (!m || m.kind !== 'text') { if (m) out.push(m); continue; }
        const raw = String(m.text || ''); if (!raw.includes('[bqb:')) { out.push(m); continue; }
        const parts = []; let last = 0, match; tokenRe.lastIndex = 0;
        while ((match = tokenRe.exec(raw)) !== null) { if (match.index > last) { const seg = raw.slice(last, match.index).trim(); if (seg) parts.push(seg); } parts.push(match[0]); last = match.index + match[0].length; }
        if (last < raw.length) { const seg = raw.slice(last).trim(); if (seg) parts.push(seg); }
        if (parts.length <= 1) out.push(m); else parts.forEach(p => out.push({ ...m, id: undefined, sig: undefined, text: p }));
    }
    return out;
}
async function appendUserStageMessage(contactId, msgPayload, fallbackTime = '') {
    await ensureChatSynced();
    const contact = (currentKtStore.contacts || []).find(c => c.id === contactId); if (!contact) return null;
    const userName = getEffectiveUserPersonaContext().name || getSTContext()?.name1 || '我';
    const userMsg = buildUserKtMsgObject(msgPayload, userName, fallbackTime);
    if (userMsg.kind === 'text' && !userMsg.text) return null;
    if (contact.isGroup && !contact.isDuo) {
        if (!(contact.members || []).some(m => isUserSenderHost(m, userName))) { contact.members = [userName, ...(contact.members || [])]; contact.sub = contact.members.join('、'); }
        if (Array.isArray(contact.removedMembers)) contact.removedMembers = contact.removedMembers.filter(r => !isUserSenderHost(r, userName));
    }
    appendMessagesToKtThread(currentKtStore, contactId, [userMsg], { markUnread: false, skipDeleted: false });
    await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
    syncStateToIframe();
    return { contact, userName, userMsg };
}
async function handleKakaoStageMessage({ contactId, msgPayload, timeStr }) { await appendUserStageMessage(contactId, msgPayload, timeStr); }
async function handleKakaoTriggerReply({ contactId, pendingText = '', pendingPayload = null, timeStr = '' }) {
    await ensureChatSynced();
    const contact = (currentKtStore.contacts || []).find(c => c.id === contactId); if (!contact) return;
    if (pendingPayload) await appendUserStageMessage(contactId, pendingPayload, timeStr);
    else if (String(pendingText || '').trim()) await appendUserStageMessage(contactId, { kind: 'text', text: String(pendingText).trim(), time: timeStr }, timeStr);
    if (!isApiReady()) { postToIframe({ type: 'KT_TOAST', text: '⚠️ 消息已上屏，但尚未配置副 API 无法触发回复' }); return; }
    if (isGenerating) return;
    isGenerating = true; regenTarget = 'kt_reply'; updateOrbVisualState();
    postToIframe({ type: 'GENERATION_STATUS', isGenerating: true, regenTarget: 'kt_reply' });
    try {
        const ctx = getSTContext(), persona = getEffectiveUserPersonaContext(), userName = persona.name || ctx?.name1 || '我', charName = ctx?.name2 || '主角';
        const baseRule = getActiveRuleContent().replace(/\{\{user\}\}/gi, userName).replace(/\{\{char\}\}/gi, charName);
        const allMsgs = currentKtStore.threads?.[contactId]?.messages || [], userBurst = [];
        for (let i = allMsgs.length - 1; i >= 0; i--) {
            const m = allMsgs[i]; if (!m) break;
            if (m.kind === 'date' || m.kind === 'system') continue;
            if (m.source === 'user' || isUserSenderHost(m.sender, userName, m.avatar)) userBurst.unshift(m); else break;
        }
        const recentHistory = allMsgs.slice(-18).map(formatKtMsgForAiPrompt).filter(Boolean).join('\n');
        const userBurstText = userBurst.length ? userBurst.map(formatKtMsgForAiPrompt).join('\n') : '（请承接上方最新记录自然回复）';
        const latestFloors = collectRecentNovelFloors(1, null);
        const bbMemKt1 = collectBaiBaiBookMemory(null, latestFloors.length > 0 ? latestFloors[0].floor : null, { includeProtagonist: settings.injectUserPersona !== false });
        const bbRefKt1 = bbMemKt1.textBlock ? `\n${bbMemKt1.textBlock}\n` : '';
        const storyRef = bbRefKt1 + (latestFloors.length ? `\n【当前故事背景参考（最新正文节选）】\n${latestFloors[0].text.slice(-1500)}\n` : '');
        const personaHint = (settings.injectUserPersona !== false && persona.description) ? `\n【当前用户（${userName}）人设参考（遵守非全知边界）】\n${persona.description.slice(0, 1400)}\n` : '';
        const ktTargetNames = contact.isGroup ? (Array.isArray(contact.members) && contact.members.length ? contact.members : [contact.name]) : [contact.name];
        const removedSetKt = new Set((Array.isArray(contact.removedMembers) ? contact.removedMembers : []).map(normalizeCardMatchName));
        const ktNpcTargets = ktTargetNames.filter(n => !isUserSenderHost(n, userName) && !removedSetKt.has(normalizeCardMatchName(n)));
        const charPersonaHintRaw = buildCharPersonaPromptBlock({ targetNames: ktNpcTargets.length ? ktNpcTargets : ktTargetNames, descLimit: 6000, exLimit: 1800 }, { compact: true });
        const npcPersonaHintRaw = await buildNpcPersonaPromptBlockAsync({ targetNames: ktNpcTargets, scanText: `${recentHistory}\n${userBurstText}`, primaryCharName: charName, userName, descLimit: 16000, exLimit: 1200 }, { compact: true });
        const hardKt1Block = buildHardAntiOocAndFocusBlock(charName, { isBubble: false, isChat: true });
        const charPersonaHint = '';
        const removedBan = (contact.isGroup && Array.isArray(contact.removedMembers) && contact.removedMembers.length) ? `；注意：${contact.removedMembers.join('、')} 已移出本群，严禁发言` : '';
        const chatDesc = contact.isGroup
            ? (Number(contact.totalCount) > (contact.members || []).length ? `微信大型群聊「${contact.name}」（全群共 ${contact.totalCount} 人，重要活跃成员：${(contact.members || []).join('、') || contact.sub}${removedBan}；请由 1~3 位相关群成员自然互动回复）` : `微信群聊「${contact.name}」（群成员：${(contact.members || []).join('、') || contact.sub}${removedBan}；请由 1~3 位群成员自然回应）`)
            : `微信单人私聊对象「${contact.name}」（${contact.sub || '微信好友'}）`;
        const prompt = `你正在扮演微信 ${chatDesc} 中的角色。${charPersonaHint}${personaHint}${storyRef}
用户（${userName}）刚刚连续发来了以下消息（请务必仔细阅读其中的文字、照片画面描述、语音内容、定位地点、转账金额备注、引用对象与表情包含义，并全部自然回应）：
${userBurstText}

【回复硬性规则（极其重要！）】
1. **多条短消息拆分（绝不发一长段文字！）**：模拟真实微信聊天习惯，必须将回复自然拆成 **2~5 条简短、极度口语化的独立消息行**（**最少 2 条、最多绝对不超过 5 条**；每条只说 1~2 句短话，严禁把所有话挤进一个长气泡！）。
2. **禁止代替用户发言 & 严禁内娱真人**：绝对不要替 ${userName}（我）发消息，严禁提及任何现实中真实存在的内娱明星姓名！
3. **纯中文与微信富媒体格式**（24小时制时间，不要强行写韩语翻译）：
   - 普通消息：\`[Msg|发送人|消息内容|21:30]\`
   - 表情包（可选 0~1 个，算在总条数 ≤ 5 内，单独占一行）：\`[Msg|发送人|[bqb:图片ID:表情描述]|21:30]\`
   - 也支持语音 \`[语音|发送人|6''|21:30]：语音内容\`、照片 \`[Msg|发送人|╒═════ 画面描述 ╘═════|21:30]\`、定位 \`[定位|发送人|21:30]：[北京-朝阳区-三里屯]\`、转账 \`[转账|发送人|¥200.00|21:30]：备注\`、引用回复等。
4. 只输出这 2~5 条消息行，严禁输出任何解释、序号或多余文字。

【本对话最近聊天记录】
${recentHistory}`;
        const customBlocks = collectActiveCustomPromptBlocks(userName, charName);
        const stickerBlock = buildStickerWhitelistBlock();
        const ktSys1 = [customBlocks.headText, charPersonaHintRaw, npcPersonaHintRaw, hardKt1Block, stickerBlock].filter(Boolean).join('\n\n====================\n\n');
        const raw = await callSecondaryAI([
            { role: 'system', content: ktSys1 },
            { role: 'user', content: [prompt, '【最终输出提醒】严格按当前角色卡与世界书设定的性格/口癖回复，严禁 OOC 或串戏！直接输出 2~5 行 [Msg|发送人|消息内容|时间]，不要输出 <s26_ultra>、其他 App、解释或代码块！', customBlocks.tailText].filter(Boolean).join('\n\n') }
        ], resolveChatReplyMaxTokens(8192));
        const defaultSender = (!contact.isGroup && !contact.isDuo) ? (contact.name || charName) : '';
        const finalMsgs = parseKakaoMessagesWithFallback(raw, {
            userName,
            defaultSender,
            fallbackTime: timeStr || getCnTimeNowStr(),
            allowUserSender: false,
            maxCount: 5
        });
        if (finalMsgs.length > 0) {
            await repairMissingKakaoTranslations([{ messages: finalMsgs }]);
            appendMessagesToKtThread(currentKtStore, contactId, finalMsgs, { markUnread: false, skipDeleted: false });
        } else {
            throw new Error(`对方回复解析为空（${formatRawPreviewForErr(raw)}），请重试`);
        }
        await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
        isGenerating = false; regenTarget = null; updateOrbVisualState(); syncStateToIframe();
    } catch (err) {
        console.warn('[S26-CN-Phone-Pro] KKT 回复失败:', err);
        isGenerating = false; regenTarget = null; updateOrbVisualState();
        postToIframe({ type: 'GENERATION_STATUS', isGenerating: false, error: err?.message || String(err) });
    }
}
async function handleKakaoSendMessage({ contactId, text, timeStr }) { await handleKakaoTriggerReply({ contactId, pendingText: text, timeStr }); }
async function handleKakaoGenerateSingleChat({ contactId, direction = '' }) {
    if (isGenerating) return;
    await ensureChatSynced();
    const contact = (currentKtStore.contacts || []).find(c => c.id === contactId); if (!contact) return;
    if (!isApiReady()) { postToIframe({ type: 'GENERATION_STATUS', isGenerating: false, error: '请先在设置中配置副 API 接口与模型！' }); return; }
    isGenerating = true; regenTarget = 'kt_single'; updateOrbVisualState();
    postToIframe({ type: 'GENERATION_STATUS', isGenerating: true, regenTarget: 'kt_single' });
    try {
        const ctx = getSTContext(), persona = getEffectiveUserPersonaContext(), userName = persona.name || ctx?.name1 || '用户', charName = ctx?.name2 || '主角';
        const recentFloors = collectRecentNovelFloors(Number(settings.recentFloors) || 2, null);
        pruneDeletedStoryMsgsFromKtStore(currentKtStore);
        if (settings.autoSyncStoryToKt !== false) syncStoryFloorsToKtStore(collectStoryFloorsForKtSync(Math.max(Number(settings.recentFloors) || 2, 4), null), currentKtStore);
        const bbMem = collectBaiBaiBookMemory(null, recentFloors.length > 0 ? recentFloors[0].floor : null, { includeProtagonist: settings.injectUserPersona !== false });
        const recentHistory = (currentKtStore.threads?.[contactId]?.messages || []).slice(-18).map(formatKtMsgForAiPrompt).filter(Boolean).join('\n');
        const baseRule = getActiveRuleContent().replace(/\{\{user\}\}/gi, userName).replace(/\{\{char\}\}/gi, charName);
        const chatScope = contact.isDuo
            ? `双人私聊「${contact.name}」（仅限 ${(contact.members || []).join(' 与 ')} 两人之间的 1 对 1 窥屏私聊，${userName} 不在此对话中！请只输出这两人的来回消息，不要让 ${userName} 或其他群成员发言）`
            : (contact.isGroup
                ? (() => {
                    const ban = (Array.isArray(contact.removedMembers) && contact.removedMembers.length) ? `；注意：${contact.removedMembers.join('、')} 已移出本群，严禁让其发言` : '';
                    const userNote = (contact.members || []).some(m => isUserSenderHost(m, userName)) ? `；${userName} 也在本群中，可自然互动` : `；注意：${userName} 不在本群中（窥屏视角），不要让 ${userName} 发言`;
                    return Number(contact.totalCount) > (contact.members || []).length
                        ? `大型群聊「${contact.name}」（全群共 ${contact.totalCount} 人，重要活跃角色：${(contact.members || []).join('、') || contact.sub || '群成员'}；主要围绕这些重要角色自然互动${userNote}${ban}）`
                        : `群聊「${contact.name}」（群成员：${(contact.members || []).join('、') || contact.sub || '群成员'}；请让以上群成员自然参与发言${userNote}${ban}）`;
                })()
                : `单人私聊「${contact.name}」（${contact.sub || '微信好友'}）`);
        const recentNovelText = recentFloors.length ? recentFloors.map(f => `[第 ${f.floor} 楼正文]\n${f.text}`).join('\n\n---\n\n') : '（当前暂无小说正文，请根据虚构内娱与追星背景自然续写，严禁出现现实真人明星）';
        const personaBlock = (settings.injectUserPersona !== false && persona.description) ? `【当前用户（${userName}）人设描述】\n${persona.description.slice(0, 1800)}` : '';
        const sglTargetNames = (contact.isGroup || contact.isDuo) ? (Array.isArray(contact.members) && contact.members.length ? contact.members : [contact.name]) : [contact.name];
        const removedSetSgl = new Set((Array.isArray(contact.removedMembers) ? contact.removedMembers : []).map(normalizeCardMatchName));
        const sglNpcTargets = sglTargetNames.filter(n => !isUserSenderHost(n, userName) && !removedSetSgl.has(normalizeCardMatchName(n)));
        const charPersonaBlock = buildCharPersonaPromptBlock({ targetNames: sglNpcTargets.length ? sglNpcTargets : sglTargetNames, descLimit: 6000, exLimit: 1800 }, { compact: true });
        const npcPersonaBlock = await buildNpcPersonaPromptBlockAsync({ targetNames: sglNpcTargets, scanText: `${recentHistory}\n${direction}\n${recentNovelText}`, primaryCharName: charName, userName, descLimit: 16000, exLimit: 1200 }, { compact: true });
        const hardKt2Block = buildHardAntiOocAndFocusBlock(charName, { isBubble: false, isChat: true });
        const userPrompt = [
            `【本次任务：仅为微信 ${chatScope} 单独续写 6~14 条新聊天记录】`,
            `1. 只输出这个聊天的消息行（禁止输出微博/豆瓣/Bubble/小红书/抖音/B站/日程等其他 App，禁止输出解释文字，严禁出现现实内娱真人明星）。`,
            `2. 必须紧接着下方【当前已有聊天记录】的结尾继续往下聊，**严禁重复已经说过的话或刚同步的正文原话**！`,
            `3. 纯中文自然口语（无需韩语双语），24小时制时间，可自然穿插普通消息 \`[Msg|发送人|消息内容|21:30]\`、表情包（文字与 \`[bqb:图片ID:描述]\` 拆成连续两条）、语音 \`[语音|发送人|时长|时间]：内容\`、引用、图片 \`╒═════ 描述 ╘═════\`、定位 \`[定位|发送人|时间]：[北京-朝阳区-地点]\`、转账 \`[转账|发送人|¥200.00|时间]：备注\`、撤回等。`,
            direction ? `4. 用户指定本段聊天剧情方向：${direction}` : '',
            personaBlock, bbMem.textBlock,
            `【当前已有聊天记录（请接着往下续写，不要重复）】\n${recentHistory || '（暂无历史记录，请自然开启对话）'}`,
            `【近期小说正文参考】\n${recentNovelText}`
        ].filter(Boolean).join('\n\n====================\n\n');
        const customBlocks = collectActiveCustomPromptBlocks(userName, charName);
        const stickerBlock = buildStickerWhitelistBlock();
        const ktSys2 = [customBlocks.headText, charPersonaBlock, npcPersonaBlock, hardKt2Block, stickerBlock].filter(Boolean).join('\n\n====================\n\n');
        const raw = await callSecondaryAI([
            { role: 'system', content: ktSys2 },
            { role: 'user', content: [userPrompt, '【最终输出提醒】严格贴合当前角色卡与世界书设定的性格/口吻，严禁编造无关虚构角色或 OOC！直接逐行输出 [Msg|发送人|消息内容|时间]，不要输出 <s26_ultra>、其他 App 或说明文字！', customBlocks.tailText].filter(Boolean).join('\n\n====================\n\n') }
        ], resolveChatReplyMaxTokens(8192));
        const defaultSender = (!contact.isGroup && !contact.isDuo) ? (contact.name || charName) : '';
        const addedMsgs = parseKakaoMessagesWithFallback(raw, {
            userName,
            defaultSender,
            fallbackTime: getCnTimeNowStr(),
            allowUserSender: !contact.isDuo,
            maxCount: 16
        });
        if (addedMsgs.length === 0) throw new Error(`未能解析出有效聊天消息（${formatRawPreviewForErr(raw)}），请重试`);
        await repairMissingKakaoTranslations([{ messages: addedMsgs }]);
        appendMessagesToKtThread(currentKtStore, contactId, addedMsgs, { markUnread: false, skipDeleted: false });
        await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
        isGenerating = false; regenTarget = null; updateOrbVisualState(); syncStateToIframe();
    } catch (err) {
        console.error('[S26-CN-Phone-Pro] 单独生成 KKT 失败:', err);
        isGenerating = false; regenTarget = null; updateOrbVisualState();
        postToIframe({ type: 'GENERATION_STATUS', isGenerating: false, error: err?.message || String(err) });
    }
}

async function handleCharProactiveMessage({ contactId = '', topic = '', activeOpenContactId = '' } = {}) {
    if (isGenerating) return;
    await ensureChatSynced();
    if (!isApiReady()) {
        postToIframe({ type: 'GENERATION_STATUS', isGenerating: false, error: '请先在设置中配置副 API 接口与模型！' });
        return;
    }
    const ctx = getSTContext();
    const persona = getEffectiveUserPersonaContext();
    const userName = persona.name || ctx?.name1 || '我';
    const charName = String(ctx?.name2 || '').trim() || '主角';

    let contact = contactId ? (currentKtStore.contacts || []).find(c => c.id === contactId && !c.isGroup && !c.isDuo) : null;
    if (!contact) {
        contact = findSingleContactInStore(currentKtStore, charName)
            || ensureSingleContactInStore(currentKtStore, charName, '', '微信好友');
    }
    if (!contact) {
        postToIframe({ type: 'GENERATION_STATUS', isGenerating: false, error: '未识别到当前角色，请先进入角色聊天' });
        return;
    }

    isGenerating = true; regenTarget = 'char_ping'; updateOrbVisualState();
    postToIframe({ type: 'GENERATION_STATUS', isGenerating: true, regenTarget: 'char_ping', pingName: contact.name });
    try {
        const targetId = contact.id;
        const targetName = contact.name || charName;
        const recentFloors = collectRecentNovelFloors(Math.max(Number(settings.recentFloors) || 2, 2), null);
        const bbMem = collectBaiBaiBookMemory(null, recentFloors.length > 0 ? recentFloors[0].floor : null, { includeProtagonist: settings.injectUserPersona !== false });
        const bbRef = bbMem.textBlock ? `\n${bbMem.textBlock}\n` : '';
        const storyRef = bbRef + (recentFloors.length ? `\n【当前故事背景与最新正文参考】\n${recentFloors.map(f => `[第 ${f.floor} 楼]\n${f.text.slice(-1400)}`).join('\n---\n')}\n` : '');
        const personaHint = (settings.injectUserPersona !== false && persona.description)
            ? `\n【当前用户（${userName}）人设参考（遵守非全知边界）】\n${persona.description.slice(0, 1400)}\n`
            : '';
        const recentHistory = (currentKtStore.threads?.[targetId]?.messages || []).slice(-16).map(formatKtMsgForAiPrompt).filter(Boolean).join('\n');
        const charPersonaHintRaw = buildCharPersonaPromptBlock({ targetNames: [targetName, charName], descLimit: 6000, exLimit: 1800 }, { compact: true, focusName: targetName });
        const npcPersonaHintRaw = await buildNpcPersonaPromptBlockAsync({ targetNames: [targetName], scanText: `${recentHistory}\n${topic}\n${storyRef.slice(-1500)}`, primaryCharName: charName, userName, descLimit: 14000, exLimit: 1000 }, { compact: true });
        const hardBlock = buildHardAntiOocAndFocusBlock(charName, { isBubble: false, isChat: true });
        const stickerBlock = buildStickerWhitelistBlock();
        const nowTime = getCnTimeNowStr();

        const prompt = `你正在扮演「${targetName}」，此刻是 **你主动先给 ${userName} 发微信消息**（对方并没有先找你，是你突然想起对方、或者刚忙完/刚看到什么/顺着最近剧情与情绪主动发来的）！${personaHint}${storyRef}
${topic ? `【用户悄悄许愿的触发方向】${topic}\n` : ''}
【主动发消息硬性规则（极其重要！）】
1. **严格贴合「${targetName}」本人的性格与关系边界**：高冷/嘴硬/克制就用别扭、简短、找借口或顺口问一句的方式发来；直球/黏人/话痨才自然碎碎念，**绝不 OOC 套用统一模板！**
2. **多条短消息拆分（2~5 条）**：模拟真实微信习惯，自然连发 **2~5 条简短、口语化的独立消息行**（每条 1~2 句短话，不要写一整段小作文）。
3. **禁止代替 ${userName} 发言 & 严禁复读旧消息 & 严禁现实真人明星**：只写「${targetName}」发来的消息，紧接剧情自然开启新话头或承接未尽情绪。
4. **严格输出格式**（纯现代中文，24小时制时间如 ${nowTime}）：
   - 普通消息：\`[Msg|${targetName}|消息内容|${nowTime}]\`
   - 可按性格自然穿插 0~1 条：表情包 \`[Msg|${targetName}|[bqb:图片ID:表情描述]|${nowTime}]\`、随手拍照片 \`[Msg|${targetName}|╒═════ 照片画面描述 ╘═════|${nowTime}]\`、语音 \`[语音|${targetName}|5''|${nowTime}]：简短口语\`、或撤回一句没敢发出去的话 \`[撤回|${targetName}|${nowTime}]：被撤回的原话\`。
5. 只输出这 2~5 条消息行，严禁输出 <s26_ultra>、其他 App、解释文字或代码块！

【你与 ${userName} 最近的微信聊天记录（不要重复已说过的话）】
${recentHistory || '（暂无历史记录，请自然发出第一波主动联系的消息）'}`;

        const customBlocks = collectActiveCustomPromptBlocks(userName, charName);
        const sysPrompt = [customBlocks.headText, charPersonaHintRaw, npcPersonaHintRaw, hardBlock, stickerBlock].filter(Boolean).join('\n\n====================\n\n');
        const raw = await callSecondaryAI([
            { role: 'system', content: sysPrompt },
            { role: 'user', content: [prompt, `【最终输出提醒】以「${targetName}」的口吻主动发来 2~5 行 [Msg|${targetName}|消息内容|${nowTime}]，严禁 OOC 或输出无关文字！`, customBlocks.tailText].filter(Boolean).join('\n\n') }
        ], resolveChatReplyMaxTokens(8192));

        const finalMsgs = parseKakaoMessagesWithFallback(raw, {
            userName,
            defaultSender: targetName,
            fallbackTime: nowTime,
            allowUserSender: false,
            maxCount: 5
        });
        if (!finalMsgs.length) {
            throw new Error(`TA 主动消息解析为空（${formatRawPreviewForErr(raw)}），请重试`);
        }

        await repairMissingKakaoTranslations([{ messages: finalMsgs }]);
        const isViewingThisChat = !!(activeOpenContactId && activeOpenContactId === targetId);
        appendMessagesToKtThread(currentKtStore, targetId, finalMsgs, { markUnread: !isViewingThisChat, skipDeleted: false });
        if (!isViewingThisChat) currentSeenApps.kt = false;
        await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);

        const lastMsg = finalMsgs[finalMsgs.length - 1];
        const previewRaw = lastMsg.kind === 'voice'
            ? `[语音 ${lastMsg.duration || ''}] ${lastMsg.text || ''}`
            : lastMsg.kind === 'recall'
                ? '撤回了一条消息'
                : String(lastMsg.text || '').includes('╒═════')
                    ? '[图片]'
                    : String(lastMsg.text || '').replace(/\[bqb:[^|\]]+:([^\]]+)\]/g, '[$1]');

        isGenerating = false; regenTarget = null; updateOrbVisualState();
        syncStateToIframe();
        postToIframe({
            type: 'S26_PUSH_NOTIFY',
            contactId: targetId,
            sender: targetName,
            preview: previewRaw.slice(0, 48),
            count: finalMsgs.length,
            time: lastMsg.time || nowTime
        });
    } catch (err) {
        console.warn('[S26-CN-Phone-Pro] TA主动发消息失败:', err);
        isGenerating = false; regenTarget = null; updateOrbVisualState();
        postToIframe({ type: 'GENERATION_STATUS', isGenerating: false, error: err?.message || String(err) });
    }
}

async function handleWeiboCharDm({ userReplyText = '', topic = '', isInDmRoom = false } = {}) {
    if (isGenerating) return;
    await ensureChatSynced();
    const ctx = getSTContext();
    const persona = getEffectiveUserPersonaContext();
    const userName = persona.name || ctx?.name1 || '我';
    const charName = String(ctx?.name2 || '').trim() || '主角';
    if (!currentWeiboDmStore || typeof currentWeiboDmStore !== 'object') currentWeiboDmStore = emptyWeiboDmStore();
    if (!currentWeiboDmStore.charName) currentWeiboDmStore.charName = charName;
    const nowTime = getCnTimeNowStr();

    const cleanUserText = String(userReplyText || '').trim();
    if (cleanUserText) {
        currentWeiboDmStore.messages.push({
            id: `wbdm_u_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            role: 'user',
            kind: 'text',
            sender: userName,
            text: cleanUserText,
            time: nowTime,
            createdAt: Date.now()
        });
        currentWeiboDmStore.unread = 0;
        await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
        syncStateToIframe();
    }

    if (!isApiReady()) {
        postToIframe({ type: 'GENERATION_STATUS', isGenerating: false, error: '请先在设置中配置副 API 接口与模型！' });
        return;
    }

    isGenerating = true; regenTarget = 'wb_dm'; updateOrbVisualState();
    postToIframe({ type: 'GENERATION_STATUS', isGenerating: true, regenTarget: 'wb_dm' });
    try {
        const recentFloors = collectRecentNovelFloors(Math.max(Number(settings.recentFloors) || 2, 2), null);
        const bbMem = collectBaiBaiBookMemory(null, recentFloors.length > 0 ? recentFloors[0].floor : null, { includeProtagonist: settings.injectUserPersona !== false });
        const bbRef = bbMem.textBlock ? `\n${bbMem.textBlock}\n` : '';
        const storyRef = bbRef + (recentFloors.length ? `\n【当前故事背景与最新正文参考】\n${recentFloors.map(f => `[第 ${f.floor} 楼]\n${f.text.slice(-1400)}`).join('\n---\n')}\n` : '');
        const personaHint = (settings.injectUserPersona !== false && persona.description)
            ? `\n【当前用户（${userName}）人设参考（遵守非全知边界）】\n${persona.description.slice(0, 1400)}\n`
            : '';

        const recentWeiboPosts = (currentPhoneData?.tw || []).slice(0, 4).map(p => `- @${p.u || '网友'}：${String(p.b || '').slice(0, 80)}`).join('\n');
        const weiboContext = recentWeiboPosts ? `\n【当前微博舆论/广场氛围参考（可自然作为搭话由头，不必强提）】\n${recentWeiboPosts}\n` : '';

        const recentHistory = (currentWeiboDmStore.messages || []).slice(-16).map(m => {
            const who = m.role === 'user' ? userName : (m.sender || charName);
            if (m.kind === 'recall') return `[撤回|${who}|${m.time || ''}]：${m.text || ''}`;
            if (m.kind === 'voice') return `[语音|${who}|${m.duration || "5''"}|${m.time || ''}]：${m.text || ''}`;
            return `[Msg|${who}|${m.text || ''}|${m.time || ''}]`;
        }).join('\n');

        const charPersonaHintRaw = buildCharPersonaPromptBlock({ targetNames: [charName], descLimit: 6000, exLimit: 1800 }, { compact: true, focusName: charName });
        const npcPersonaHintRaw = await buildNpcPersonaPromptBlockAsync({ targetNames: [charName], scanText: `${recentHistory}\n${cleanUserText}\n${topic}\n${storyRef.slice(-1400)}`, primaryCharName: charName, userName, descLimit: 14000, exLimit: 1000 }, { compact: true });
        const hardBlock = buildHardAntiOocAndFocusBlock(charName, { isBubble: false, isChat: true });
        const stickerBlock = buildStickerWhitelistBlock();

        const modeDesc = cleanUserText
            ? `用户（${userName}）刚刚在微博私信里回复了你：「${cleanUserText}」。请你以「${charName}」本人身份在微博私信里继续回复，把那股隐秘、私下、只对对方流露的暧昧张力自然延续下去。`
            : `此刻是 **你（「${charName}」）在微博私信里偷偷主动私联 ${userName}**！你明明平时在公开台前要注意分寸、不能被人发现，却还是忍不住切号或趁夜色/间隙点开了对方的微博私信窗口，主动发去几句**带着隐秘心动、暗昧试探、私下偏爱与暧昧拉扯**的消息。`;

        const prompt = `【任务：微博私信 · 偷偷私联（必须严格符合「${charName}」人设的暧昧语句！）】
${modeDesc}${personaHint}${storyRef}${weiboContext}
${topic ? `【可选氛围/触发由头】${topic}\n` : ''}
【核心铁律：符合人设的暧昧拉扯（最高优先级！）】
1. **100% 贴合「${charName}」本人性格，严禁 OOC 油腻模板！**
   - 绝不能写成千篇一律的土味霸总或廉价撒娇（严禁“宝贝想你了”“小笨蛋”“今晚来我房间”这类油腻套话）！
   - 必须把**暧昧藏进「${charName}」自己独特的说话口吻、口癖与克制感里**：
     - 若角色**清冷/克制/寡言/嘴硬/傲娇**：用找借口、明知故问、欲言又止、看似随口其实暗藏占有欲与心动的短句，甚至发一句差点露馅的话又撤回。
     - 若角色**散漫/毒舌/痞气/游刃有余**：用漫不经心的调侃、带着钩子的反问、似笑非笑的逗弄与只对一个人放软的尾音。
     - 若角色**温柔/隐忍/细腻/年下敏感**：用轻声试探、藏不住的偏爱、深夜悄悄越界的一点脆弱或依赖。
   - 字里行间必须带有**明确可感的暧昧张力、私联的隐秘刺激感、以及“只对你这样”的专属偏爱**，让人看完心跳加速！
2. **多条短消息拆分（2~5 条）**：模拟真实微博私信习惯，自然连发 **2~5 条简短、极具活人感的独立短消息行**（每条 1~2 句，留白与停顿感要好，绝不写一大段作文）。
3. **禁止代替 ${userName} 发言 & 严禁复读旧私信 & 严禁现实真人明星**。
4. **严格输出格式**（纯现代中文，24小时制时间如 ${nowTime}）：
   - 普通私信：\`[Msg|${charName}|符合人设的暧昧短句|${nowTime}]\`
   - 可自然穿插 0~1 条增强私联氛围感：
     - 撤回一句太直白的话：\`[撤回|${charName}|${nowTime}]：差点发出去又害羞/克制撤回的暧昧原话\`
     - 压低声音的语音：\`[语音|${charName}|5''|${nowTime}]：低声/轻笑/欲言又止的短口语\`
     - 随手拍的私下局部照：\`[Msg|${charName}|╒═════ 深夜/后台/窗边氛围感照片画面描述 ╘═════|${nowTime}]\`
5. 只输出这 2~5 条消息行，严禁输出 <s26_ultra>、其他 App、解释文字或代码块！

【此前微博私信记录（请承接情绪，绝不重复已说过的话）】
${recentHistory || '（暂无历史私信，这是 TA 第一次偷偷在微博私信里私联你）'}`;

        const customBlocks = collectActiveCustomPromptBlocks(userName, charName);
        const sysPrompt = [customBlocks.headText, charPersonaHintRaw, npcPersonaHintRaw, hardBlock, stickerBlock].filter(Boolean).join('\n\n====================\n\n');
        const raw = await callSecondaryAI([
            { role: 'system', content: sysPrompt },
            { role: 'user', content: [prompt, `【最终提醒】严格按「${charName}」原人设写出令人心动的微博私联暧昧短句，直接输出 2~5 行 [Msg|${charName}|内容|${nowTime}]，不要输出任何解释或代码块！`, customBlocks.tailText].filter(Boolean).join('\n\n') }
        ], resolveChatReplyMaxTokens(8192));

        const finalMsgs = parseKakaoMessagesWithFallback(raw, {
            userName,
            defaultSender: charName,
            fallbackTime: nowTime,
            allowUserSender: false,
            maxCount: 5
        });
        if (!finalMsgs.length) {
            throw new Error(`微博私联解析为空（${formatRawPreviewForErr(raw)}），请重试`);
        }

        const tsBase = Date.now();
        for (let idx = 0; idx < finalMsgs.length; idx++) {
            const fm = finalMsgs[idx];
            currentWeiboDmStore.messages.push({
                id: `wbdm_c_${tsBase}_${idx}_${Math.random().toString(36).slice(2, 5)}`,
                role: 'char',
                kind: fm.kind || 'text',
                sender: charName,
                text: fm.text || '',
                duration: fm.duration || '',
                time: fm.time || nowTime,
                createdAt: tsBase + idx
            });
        }
        currentWeiboDmStore.charName = charName;
        if (!isInDmRoom) {
            currentWeiboDmStore.unread = (Number(currentWeiboDmStore.unread) || 0) + finalMsgs.length;
        } else {
            currentWeiboDmStore.unread = 0;
        }
        await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
        isGenerating = false; regenTarget = null; updateOrbVisualState();
        syncStateToIframe();
    } catch (err) {
        console.warn('[S26-CN-Phone-Pro] 微博私联生成失败:', err);
        isGenerating = false; regenTarget = null; updateOrbVisualState();
        postToIframe({ type: 'GENERATION_STATUS', isGenerating: false, error: err?.message || String(err) });
    }
}

// --- 拉取模型（支持独立接口 & 跟随酒馆接口） ---
async function handleFetchModelsFollowST() {
    const ctx = getSTContext();
    const modelSet = new Set();

    if (ctx) {
        try {
            const headers = typeof ctx.getRequestHeaders === 'function'
                ? ctx.getRequestHeaders()
                : { 'Content-Type': 'application/json' };
            const oai = ctx.chatCompletionSettings || {};
            const res = await fetch('/api/backends/chat-completions/status', {
                method: 'POST',
                headers,
                body: JSON.stringify({
                    chat_completion_source: oai.chat_completion_source || 'openai',
                    custom_url: oai.custom_url || '',
                    reverse_proxy: oai.reverse_proxy || '',
                    proxy_password: oai.proxy_password || ''
                })
            });
            if (res.ok) {
                const data = await res.json();
                const arr = Array.isArray(data?.models) ? data.models : Array.isArray(data?.data) ? data.data : [];
                arr.forEach(item => {
                    const id = typeof item === 'string' ? item : (item?.id || item?.name);
                    if (id) modelSet.add(id);
                });
            }
        } catch (e) {
            console.warn('[S26-CN-Phone-Pro] 酒馆后端拉取模型异常:', e);
        }
    }

    const selectors = [
        '#model_openai_select option',
        '#model_custom_select option',
        '#model_openrouter_select option',
        '#model_google_select option',
        '#model_claude_select option',
        '#model_deepseek_select option'
    ];
    document.querySelectorAll(selectors.join(',')).forEach(opt => {
        const v = String(opt.value || '').trim();
        if (v && v !== 'none' && !v.startsWith('--')) {
            modelSet.add(v);
        }
    });

    const models = Array.from(modelSet).sort();
    if (models.length > 0) {
        postToIframe({ type: 'MODELS_RESULT', models });
    } else {
        postToIframe({ type: 'MODELS_RESULT', error: '未能从酒馆主连接拉取到模型列表，请直接在上方手动填写模型名' });
    }
}

async function fetchModelsViaSTProxy(baseUrl, apiKey) {
    const candidates = resolveProxyBaseCandidates(baseUrl);
    if (!candidates.length) return { models: [], error: '请先填写 API Base URL' };
    const headers = getSTBackendHeaders();
    const keyStr = String(apiKey || '').trim();
    const attempts = [];
    for (const base of candidates) {
        attempts.push({
            chat_completion_source: 'openai',
            reverse_proxy: base,
            proxy_password: keyStr
        });
        attempts.push({
            chat_completion_source: 'custom',
            custom_url: base,
            custom_include_headers: keyStr ? JSON.stringify({ Authorization: `Bearer ${keyStr}` }) : ''
        });
    }

    let lastErr = '';
    for (const body of attempts) {
        try {
            const res = await fetch('/api/backends/chat-completions/status', {
                method: 'POST',
                headers,
                body: JSON.stringify(body)
            });
            if (!res.ok) {
                lastErr = `酒馆转发 HTTP ${res.status}`;
                continue;
            }
            const data = await res.json();
            const arr = Array.isArray(data?.models)
                ? data.models
                : Array.isArray(data?.data)
                    ? data.data
                    : Array.isArray(data)
                        ? data
                        : [];
            const models = [...new Set(arr.map(item => typeof item === 'string' ? item : (item?.id || item?.name)).filter(Boolean))].sort();
            if (models.length > 0) {
                return { models, error: '' };
            }
            lastErr = '接口返回模型列表为空';
        } catch (e) {
            lastErr = e?.message || String(e);
        }
    }
    return { models: [], error: lastErr || '酒馆后端转发拉取模型失败' };
}

async function fetchModelsViaBrowserDirect(baseUrl, apiKey) {
    const urls = resolveModelsUrls(baseUrl);
    if (!urls.length) return { models: [], error: '请先填写 API Base URL' };
    const keyStr = String(apiKey || '').trim();
    let lastErr = '';
    for (const url of urls) {
        try {
            const res = await fetch(url, {
                headers: keyStr ? { 'Authorization': `Bearer ${keyStr}` } : {}
            });
            if (!res.ok) {
                lastErr = `HTTP ${res.status}`;
                continue;
            }
            const data = await res.json();
            const arr = Array.isArray(data?.data)
                ? data.data
                : Array.isArray(data?.models)
                    ? data.models
                    : Array.isArray(data)
                        ? data
                        : [];
            const models = [...new Set(arr.map(item => typeof item === 'string' ? item : (item?.id || item?.name)).filter(Boolean))].sort();
            if (models.length > 0) {
                return { models, error: '' };
            }
            lastErr = '接口返回模型列表为空';
        } catch (e) {
            lastErr = e?.message || String(e);
        }
    }
    return { models: [], error: lastErr || '无法拉取模型，请手动输入模型名' };
}

async function handleFetchModels({ apiMode, useStProxy, baseUrl, apiKey }) {
    if (apiMode === 'st_follow') {
        await handleFetchModelsFollowST();
        return;
    }
    if (!String(baseUrl || '').trim()) {
        postToIframe({ type: 'MODELS_RESULT', error: '请先填写 API Base URL' });
        return;
    }

    const preferProxy = typeof useStProxy === 'boolean' ? useStProxy : (settings.useStProxy !== false);
    const first = preferProxy
        ? await fetchModelsViaSTProxy(baseUrl, apiKey)
        : await fetchModelsViaBrowserDirect(baseUrl, apiKey);
    if (first.models.length > 0) {
        postToIframe({ type: 'MODELS_RESULT', models: first.models });
        return;
    }

    const second = preferProxy
        ? await fetchModelsViaBrowserDirect(baseUrl, apiKey)
        : await fetchModelsViaSTProxy(baseUrl, apiKey);
    if (second.models.length > 0) {
        postToIframe({ type: 'MODELS_RESULT', models: second.models });
        return;
    }

    postToIframe({ type: 'MODELS_RESULT', error: first.error || second.error || '无法拉取模型，请手动输入模型名' });
}


async function handleTestApi(tempSettings) {
    const backup = { ...settings };
    settings = { ...settings, ...tempSettings };
    const t0 = Date.now();
    try {
        const reply = await callSecondaryAI([
            { role: 'user', content: '请只回复 OK 两个字母。' }
        ], 32);
        const ms = Date.now() - t0;
        postToIframe({ type: 'TEST_RESULT', ok: true, ms, reply: reply.slice(0, 40) });
    } catch (e) {
        postToIframe({ type: 'TEST_RESULT', ok: false, error: e?.message || String(e) });
    } finally {
        settings = backup;
    }
}

// --- 宿主与 Iframe 通信 ---
function postToIframe(payload) {
    const iframe = document.getElementById('s26cnp-phone-iframe');
    if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage({ source: 's26cnp-host', ...payload }, '*');
    }
}

function syncStateToIframe() {
    syncModalViewportBounds();
    if (ensureRoundFloorsAssigned() && currentChatKey) {
        writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds);
    }
    const ctx = getSTContext(), { chatLabel } = resolveChatIdentity(), bbStatus = collectBaiBaiBookStatus(), persona = collectUserPersonaContext(), charPersona = collectCharPersonaContext(), npcStatus = getNpcPersonaStatusSummary();
    const aiFloors = collectRecentAiFloorList(25), latestAiFloor = aiFloors.length > 0 ? aiFloors[aiFloors.length - 1].floor : null, oldRoundFlag = isViewingOldRound();
    let currentFloor = null;
    if (currentRounds.length > 0) { const idx = roundCursor < 0 ? currentRounds.length - 1 : Math.min(roundCursor, currentRounds.length - 1); const f = currentRounds[idx]?.sourceFloor; currentFloor = typeof f === 'number' ? f : (oldRoundFlag ? null : latestAiFloor); }
    postToIframe({
        type: 'SYNC_STATE', settings, assets: globalAssets, builtinStickers: BUILTIN_STICKERS, defaultRule: DEFAULT_PROMPT_RULE,
        phoneData: currentPhoneData, ktStore: currentKtStore, bubbleStore: currentBubbleStore, weiboDmStore: currentWeiboDmStore, seenApps: currentSeenApps,
        modalOpen: !!document.getElementById('s26cnp-phone-modal')?.classList.contains('open'),
        userName: persona.name || ctx?.name1 || '我', charName: ctx?.name2 || '',
        memoryInfo: { chatLabel, personaName: persona.name, personaLength: persona.charCount, stPersonaDescription: persona.description || '', charName: charPersona.name, charPersonaLength: charPersona.charCount, charPersonaParts: charPersona.partsLabel, charIsGroupCard: charPersona.isGroupCard, charMemberCount: charPersona.memberCount, stCharPersonaDescription: charPersona.rawForEdit || '', npcBookCount: npcStatus.bookCount, npcEntryCount: npcStatus.entryCount, npcCardCount: npcStatus.cardCount, npcBbCount: npcStatus.bbNpcCount, npcBookNames: npcStatus.bookNames, npcConstantCount: npcStatus.constantCount, npcGreenCount: npcStatus.greenCount, npcFailedBooks: npcStatus.failedBooks, isCustomPreset: !!(settings.activePresetId && settings.activePresetId !== 'default'), baibaiReady: bbStatus.ready, baibaiApiVersion: bbStatus.apiVersion, coverageText: bbStatus.coverageText },
        historyMeta: {
            total: currentRounds.length,
            cursor: roundCursor,
            currentFloor,
            latestAiFloor,
            isOldRound: oldRoundFlag,
            aiFloors
        },
        continuityRounds: currentRounds.map((r, idx) => ({
            roundIndex: idx,
            roundNumber: idx + 1,
            sourceFloor: typeof r?.sourceFloor === 'number' ? r.sourceFloor : null,
            ...buildContinuityCandidatesFromData(r?.data)
        })),
        isGenerating,
        regenTarget
    });
}

window.addEventListener('message', async (event) => {
    const msg = event.data;
    if (!msg || msg.source !== 's26cnp-phone-iframe') return;

    switch (msg.type) {
        case 'S26_IFRAME_READY':
            iframeReady = true;
            globalAssets = await readGlobalAssets();
            await ensureChatSynced(true);
            syncStateToIframe();
            break;
        case 'S26_SAVE_SETTINGS':
            settings = { ...settings, ...msg.settings };
            saveSettings();
            syncStateToIframe();
            break;
        case 'S26_SAVE_ASSETS':
            await writeGlobalAssets(msg.assets);
            break;
        case 'S26_UPDATE_MODULES':
            settings.enabledModules = { ...settings.enabledModules, ...(msg.enabledModules || {}) };
            saveSettings();
            break;
        case 'S26_FETCH_MODELS':
            await handleFetchModels(msg);
            break;
        case 'S26_TEST_API':
            await handleTestApi(msg.settings);
            break;
        case 'S26_GENERATE_ALL': {
            const explicitFloor = typeof msg.targetFloor === 'number' ? msg.targetFloor : null;
            let chosenFloor = explicitFloor;
            if (chosenFloor === null && isViewingOldRound() && currentRounds.length > 0) {
                const cur = Math.min(roundCursor, currentRounds.length - 1);
                if (typeof currentRounds[cur]?.sourceFloor === 'number') {
                    chosenFloor = currentRounds[cur].sourceFloor;
                }
            }
            // 不覆盖旧存档，按楼层号从旧到新自动归位（旧楼新存档插在同楼层旁，绝不顶掉最新轮）
            await runPhoneGeneration({
                mode: 'all',
                targetFloor: chosenFloor,
                continuityChoice: msg.continuityChoice || null,
                direction: msg.direction || null
            });
            break;
        }
        case 'S26_REROLL_ROUND': {
            const explicitFloor = typeof msg.targetFloor === 'number' ? msg.targetFloor : null;
            if (!currentRounds.length) {
                await runPhoneGeneration({
                    mode: 'all',
                    targetFloor: explicitFloor,
                    continuityChoice: msg.continuityChoice || null,
                    direction: msg.direction || null
                });
                break;
            }
            const cur = roundCursor < 0 ? currentRounds.length - 1 : Math.min(roundCursor, currentRounds.length - 1);
            const isOld = isViewingOldRound();
            const fallbackFloor = isOld
                ? (typeof currentRounds[cur]?.sourceFloor === 'number' ? currentRounds[cur].sourceFloor : null)
                : getLatestAiFloorIndex();
            await runPhoneGeneration({
                mode: 'reroll',
                replaceIndex: cur,
                targetFloor: explicitFloor !== null ? explicitFloor : fallbackFloor,
                continuityChoice: msg.continuityChoice || null,
                direction: msg.direction || null
            });
            break;
        }
        case 'S26_REGEN_SINGLE': {
            const explicitFloor = typeof msg.targetFloor === 'number' ? msg.targetFloor : null;
            const isOld = isViewingOldRound();
            let fallbackFloor = getLatestAiFloorIndex();
            if (isOld && currentRounds.length > 0) {
                const cur = Math.min(roundCursor, currentRounds.length - 1);
                if (typeof currentRounds[cur]?.sourceFloor === 'number') {
                    fallbackFloor = currentRounds[cur].sourceFloor;
                }
            }
            await runPhoneGeneration({
                mode: 'single',
                singleKey: msg.moduleKey,
                targetFloor: explicitFloor !== null ? explicitFloor : fallbackFloor,
                continuityChoice: msg.continuityChoice || null,
                direction: msg.direction || null
            });
            break;
        }
        case 'S26_KT_SEND': await handleKakaoSendMessage(msg); break;
        case 'S26_KT_STAGE_MSG': await handleKakaoStageMessage(msg); break;
        case 'S26_KT_TRIGGER_REPLY': await handleKakaoTriggerReply(msg); break;
        case 'S26_KT_GENERATE_CHAT': await handleKakaoGenerateSingleChat(msg); break;
        case 'S26_CHAR_PROACTIVE_MSG': await handleCharProactiveMessage(msg); break;
        case 'S26_WB_DM_RECEIVE': await handleWeiboCharDm({ userReplyText: '', topic: msg.topic || '', isInDmRoom: !!msg.isInDmRoom }); break;
        case 'S26_WB_DM_SEND': await handleWeiboCharDm({ userReplyText: msg.text || '', isInDmRoom: true }); break;
        case 'S26_WB_DM_MARK_READ': {
            await ensureChatSynced();
            if (currentWeiboDmStore && currentWeiboDmStore.unread > 0) {
                currentWeiboDmStore.unread = 0;
                await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
                syncStateToIframe();
            }
            break;
        }
        case 'S26_WB_DM_CLEAR': {
            await ensureChatSynced();
            currentWeiboDmStore = { unread: 0, charName: currentWeiboDmStore?.charName || getSTContext()?.name2 || '', messages: [] };
            await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
            syncStateToIframe();
            break;
        }
        case 'S26CNP_BB_MARK_READ': {
            const th = currentBubbleStore.threads?.[msg.channelId];
            if (th && th.unread > 0) {
                th.unread = 0;
                await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
                syncStateToIframe();
            }
            break;
        }
        case 'S26CNP_BB_ADD_CHANNEL': {
            await ensureChatSynced();
            ensureBubbleChannelInStore(currentBubbleStore, msg.name, msg.days || 128);
            await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
            syncStateToIframe();
            break;
        }
        case 'S26CNP_BB_EDIT_CHANNEL': {
            await ensureChatSynced();
            const ch = (currentBubbleStore.channels || []).find(c => c.id === msg.channelId);
            if (ch) {
                if (typeof msg.days === 'number' && msg.days > 0) ch.days = msg.days;
                if (typeof msg.sub === 'string') ch.sub = msg.sub || '已订阅 · 粉丝视角泡泡广播';
                await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
                syncStateToIframe();
            }
            break;
        }
        case 'S26CNP_BB_RENAME_CHANNEL': {
            await ensureChatSynced();
            const ch = (currentBubbleStore.channels || []).find(c => c.id === msg.channelId);
            const newName = normalizeNameUnicode(msg.newName || '');
            if (ch && newName && newName !== ch.name) {
                const oldName = String(ch.name || '').trim();
                if (!Array.isArray(ch.aliases)) ch.aliases = [];
                if (oldName && !ch.aliases.includes(oldName)) ch.aliases.push(oldName);
                // 若旧名有自定义头像且新名没有，顺滑迁移头像映射
                try {
                    const oldKey = resolveCanonicalChar(oldName).canonical || oldName;
                    const newKey = resolveCanonicalChar(newName).canonical || newName;
                    if (globalAssets?.customAvatars && oldKey && newKey && oldKey !== newKey && !globalAssets.customAvatars[newKey]) {
                        const existingAv = globalAssets.customAvatars[oldKey] || globalAssets.customAvatars[oldName];
                        if (existingAv) {
                            globalAssets.customAvatars[newKey] = existingAv;
                            await writeGlobalAssets(globalAssets);
                        }
                    }
                } catch {}
                ch.name = newName;
                ch.updatedAt = Date.now();
                await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
                syncStateToIframe();
                postToIframe({ type: 'KT_TOAST', text: `✅ Bubble 角色已改名为「${newName}」` });
            }
            break;
        }
        case 'S26CNP_BB_DELETE_CHANNEL': {
            await ensureChatSynced();
            currentBubbleStore.channels = (currentBubbleStore.channels || []).filter(c => c.id !== msg.channelId);
            if (currentBubbleStore.threads) delete currentBubbleStore.threads[msg.channelId];
            await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
            syncStateToIframe();
            break;
        }
        case 'S26CNP_BB_CLEAR_THREAD': {
            await ensureChatSynced();
            if (currentBubbleStore.threads?.[msg.channelId]) {
                currentBubbleStore.threads[msg.channelId] = { messages: [], unread: 0 };
                await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
                syncStateToIframe();
            }
            break;
        }
        case 'S26CNP_BB_STAGE_FAN_MSG': await handleBubbleStageFanMessage(msg); break;
        case 'S26CNP_BB_TRIGGER_REPLY': await handleBubbleTriggerReply(msg); break;
        case 'S26_INSPECT_CONTEXT': {
            try {
                const debug = await inspectCurrentContextDebug();
                syncStateToIframe();
                postToIframe({ type: 'S26_CONTEXT_DEBUG_RESULT', debug });
            } catch (e) {
                postToIframe({ type: 'S26_CONTEXT_DEBUG_RESULT', error: e?.message || String(e) });
            }
            break;
        }
        case 'S26_KT_LIST_STORY_FLOORS': { await ensureChatSynced(); postToIframe({ type: 'KT_STORY_FLOORS_LIST', floors: collectAllChatFloorsForKtPicker() }); break; }
        case 'S26_KT_RECOVER_FROM_ROUNDS': {
            await ensureChatSynced(); let recovered = 0; const roundsList = Array.isArray(currentRounds) ? currentRounds : [];
            for (const r of roundsList) { if (Array.isArray(r?.data?.kt_chats) && r.data.kt_chats.length > 0) recovered += mergeGeneratedKtChatsIntoStore(r.data.kt_chats, currentKtStore); }
            if (Array.isArray(currentPhoneData?.kt_chats) && currentPhoneData.kt_chats.length > 0) recovered += mergeGeneratedKtChatsIntoStore(currentPhoneData.kt_chats, currentKtStore);
            const healed = sanitizeKtStoreContacts(currentKtStore);
            if (recovered > 0 || healed) { await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe(); }
            postToIframe({ type: 'BACKUP_RESULT', text: recovered > 0 ? `✅ 已从 ${roundsList.length} 轮历史存档中成功补回 ${recovered} 条自动生成的 KKT 消息！` : `✓ 已检查全部 ${roundsList.length} 轮历史存档，其中的 KKT 自动生成消息均已在当前列表中，无遗漏。` });
            break;
        }
        case 'S26_EXPORT_CHAT_BACKUP': {
            await ensureChatSynced(); const { chatLabel } = resolveChatIdentity();
            const safeName = String(chatLabel || 's26_kpop').replace(/[^a-zA-Z0-9\u4e00-\u9fa5_-]+/g, '_').slice(0, 32), dateStr = new Date().toISOString().slice(0, 10);
            const backupObj = { backupFormat: 's26cnp-ent-chat-backup-v1', exportedAt: new Date().toISOString(), chatKey: currentChatKey, chatLabel, phoneData: currentPhoneData, historyIndex: currentHistoryIndex, rounds: currentRounds, ktStore: currentKtStore, bubbleStore: currentBubbleStore, weiboDmStore: currentWeiboDmStore, seenApps: currentSeenApps };
            const msgTotal = Object.values(currentKtStore?.threads || {}).reduce((s, t) => s + (t?.messages?.length || 0), 0);
            postToIframe({ type: 'BACKUP_RESULT', downloadJson: JSON.stringify(backupObj, null, 2), filename: `S26CnEntPhonePro_${safeName}_${dateStr}.json`, text: `✅ 备份已导出（含 ${currentRounds.length} 轮存档、${(currentKtStore.contacts || []).length} 个联系人/群聊、共 ${msgTotal} 条 KKT 消息）。` });
            break;
        }
        case 'S26_IMPORT_CHAT_BACKUP': {
            await ensureChatSynced(); const b = msg.backup; if (!b || typeof b !== 'object') break;
            if (b.phoneData && typeof b.phoneData === 'object') currentPhoneData = { ...emptyPhoneData(), ...b.phoneData };
            if (b.historyIndex && typeof b.historyIndex === 'object') currentHistoryIndex = b.historyIndex;
            if (Array.isArray(b.rounds)) currentRounds = b.rounds;
            if (b.ktStore && typeof b.ktStore === 'object') currentKtStore = { contacts: Array.isArray(b.ktStore.contacts) ? b.ktStore.contacts : [], threads: (b.ktStore.threads && typeof b.ktStore.threads === 'object') ? b.ktStore.threads : {}, deletedMsgSigs: Array.isArray(b.ktStore.deletedMsgSigs) ? b.ktStore.deletedMsgSigs : [], deletedStoryKeys: Array.isArray(b.ktStore.deletedStoryKeys) ? b.ktStore.deletedStoryKeys : [], storyRedirects: (b.ktStore.storyRedirects && typeof b.ktStore.storyRedirects === 'object') ? b.ktStore.storyRedirects : {} };
            if (b.bubbleStore && typeof b.bubbleStore === 'object') currentBubbleStore = { channels: Array.isArray(b.bubbleStore.channels) ? b.bubbleStore.channels : [], threads: (b.bubbleStore.threads && typeof b.bubbleStore.threads === 'object') ? b.bubbleStore.threads : {} };
            if (b.weiboDmStore && typeof b.weiboDmStore === 'object') currentWeiboDmStore = normalizeWeiboDmStore(b.weiboDmStore);
            if (b.seenApps && typeof b.seenApps === 'object') currentSeenApps = { ...emptySeenApps(), ...b.seenApps };
            roundCursor = -1; loadedChatKey = currentChatKey;
            await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps, { allowUnloaded: true });
            syncStateToIframe();
            const msgTotal = Object.values(currentKtStore?.threads || {}).reduce((s, t) => s + (t?.messages?.length || 0), 0);
            postToIframe({ type: 'BACKUP_RESULT', text: `✅ 存档恢复成功！已还原 ${currentRounds.length} 轮历史存档与 ${msgTotal} 条 KKT 消息。` });
            break;
        }
        case 'S26_KT_PRUNE_DELETED_STORY': {
            await ensureChatSynced();
            const { removed, updatedFloor } = pruneDeletedStoryMsgsFromKtStore(currentKtStore, { allowEmptyChat: false, force: true });
            if (removed > 0 || updatedFloor > 0) { await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe(); }
            postToIframe({ type: 'KT_PRUNE_RESULT', removed, text: removed > 0 ? `✅ 已精准清理 ${removed} 条来自已删/换页正文楼层的残留气泡（小手机手发与副API消息未受影响）！` : '✓ 核对完成：当前 KKT 中的正文气泡均存在于酒馆正文，无废楼层残留。' });
            break;
        }
        case 'S26_KT_SYNC_STORY': {
            await ensureChatSynced();
            const forceResync = !!msg.forceResync, hasExplicitSelection = Array.isArray(msg.selectedFloors) && msg.selectedFloors.length > 0;
            const { removed: prunedCnt, updatedFloor: prunedMoved } = pruneDeletedStoryMsgsFromKtStore(currentKtStore);
            const syncFloors = hasExplicitSelection ? collectSpecificStoryFloorsForKtSync(msg.selectedFloors) : collectStoryFloorsForKtSync(Math.max(Number(settings.recentFloors) || 2, 6), null);
            const { added, skippedDeleted } = syncStoryFloorsToKtStoreDetailed(syncFloors, currentKtStore, { forceResync });
            const healed = sanitizeKtStoreContacts(currentKtStore);
            if (added > 0 || prunedCnt > 0 || prunedMoved > 0 || healed) await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
            syncStateToIframe();
            const floorDesc = hasExplicitSelection ? `所选 ${syncFloors.length} 层楼` : '正文', cleanSuffix = prunedCnt > 0 ? `，同时清理 ${prunedCnt} 条已删楼层气泡` : '';
            postToIframe({ type: 'KT_TOAST', btnText: added > 0 ? `✅ +${added}条` : (prunedCnt > 0 ? `🧹 -${prunedCnt}条` : '✓ 已最新'), text: added > 0 ? `✅ 已从${floorDesc}同步 ${added} 条消息到 KKT${cleanSuffix}` : (prunedCnt > 0 ? `🧹 已自动清理 ${prunedCnt} 条已删楼层的残留气泡` : `✓ ${floorDesc}消息均已同步，无新增`), askForceResync: (!forceResync && added === 0 && skippedDeleted > 0), skippedDeleted });
            break;
        }
        case 'S26_KT_MARK_READ': {
            const th = currentKtStore.threads?.[msg.contactId];
            if (th) { th.unread = 0; await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); }
            break;
        }
        case 'S26_KT_TRANSLATE_LOCATION': {
            await ensureChatSynced();
            const targetMsg = (currentKtStore.threads?.[msg.contactId]?.messages || []).find(m => m && m.id === msg.msgId && m.kind === 'location');
            if (!targetMsg) break;
            const rawTitle = String(targetMsg.locTitle || targetMsg.text || '').trim(), rawRegion = String(targetMsg.locRegion || '').trim(), itemsToTrans = [];
            if (rawTitle && !targetMsg.locTitleCn && needsChineseTranslation(rawTitle)) itemsToTrans.push({ field: 'locTitleCn', orig: rawTitle });
            if (rawRegion && !targetMsg.locRegionCn && needsChineseTranslation(rawRegion)) itemsToTrans.push({ field: 'locRegionCn', orig: rawRegion });
            if (itemsToTrans.length > 0 && isApiReady()) {
                try {
                    const raw = await callSecondaryAI([{ role: 'system', content: '你是专业的韩语地名/地址中文翻译助手，只按 `编号|中文地名` 逐行输出，不要输出原文、括号或多余解释。' }, { role: 'user', content: `请将以下韩国地点/区域名称准确自然地翻译成中文，严格按 \`编号|中文翻译\` 逐行输出：\n\n${itemsToTrans.map((it, idx) => `${idx + 1}. ${it.orig}`).join('\n')}` }], 1024);
                    String(raw || '').replace(/<think>[\s\S]*?<\/think>/gi, '').replace(/<thinking>[\s\S]*?<\/thinking>/gi, '').trim().split('\n').forEach(line => {
                        const mm = line.trim().match(/^(\d+)\s*[|｜:：.、]\s*(.+)$/); if (!mm) return;
                        const idx = parseInt(mm[1], 10) - 1, cn = mm[2].trim().replace(/^[（(]|[）)]$/g, '').trim();
                        if (idx >= 0 && idx < itemsToTrans.length && cn) targetMsg[itemsToTrans[idx].field] = cn;
                    });
                    await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
                    syncStateToIframe();
                } catch (e) { console.warn('[S26-CN-Phone-Pro] 翻译定位卡片失败:', e); postToIframe({ type: 'KT_TOAST', text: '❌ 定位翻译失败，请检查副 API 连接' }); syncStateToIframe(); }
            } else if (!isApiReady()) { postToIframe({ type: 'KT_TOAST', text: '⚠️ 请先在「⚙️ 设置」配置副 API 后再点翻译' }); syncStateToIframe(); }
            break;
        }
        case 'S26_KT_DELETE_MSG': {
            const th = currentKtStore.threads?.[msg.contactId];
            if (th && Array.isArray(th.messages)) {
                const target = th.messages.find(m => m.id === msg.msgId); if (target) recordDeletedMessagesInStore(currentKtStore, [target]);
                th.messages = th.messages.filter(m => m.id !== msg.msgId);
                await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe();
            }
            break;
        }
        case 'S26_KT_DELETE_MSGS': {
            const th = currentKtStore.threads?.[msg.contactId], idSet = new Set(Array.isArray(msg.msgIds) ? msg.msgIds : []);
            if (th && Array.isArray(th.messages) && idSet.size > 0) {
                recordDeletedMessagesInStore(currentKtStore, th.messages.filter(m => m && idSet.has(m.id)));
                th.messages = th.messages.filter(m => !idSet.has(m.id));
                await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe();
            }
            break;
        }
        case 'S26_KT_MOVE_MSGS': {
            const srcId = msg.sourceContactId; let dstId = msg.targetContactId;
            const idSet = new Set(Array.isArray(msg.msgIds) ? msg.msgIds : []), srcTh = currentKtStore.threads?.[srcId];
            if (!srcTh || !Array.isArray(srcTh.messages) || idSet.size === 0) break;
            if (!dstId && msg.createNew && (msg.createNew.name || (msg.createNew.isDuo && Array.isArray(msg.createNew.members) && msg.createNew.members.length >= 2))) {
                const created = msg.createNew.isDuo ? ensureDuoContactInStore(currentKtStore, msg.createNew.name || '', msg.createNew.members || [], msg.createNew.sub || '') : (msg.createNew.isGroup ? ensureGroupContactInStore(currentKtStore, msg.createNew.name, msg.createNew.members || [], msg.createNew.sub || '') : ensureSingleContactInStore(currentKtStore, msg.createNew.name, '', msg.createNew.sub || ''));
                if (created) dstId = created.id;
            }
            if (!dstId || dstId === srcId) break;
            const dstContact = (currentKtStore.contacts || []).find(c => c.id === dstId); if (!dstContact) break;
            const toMove = srcTh.messages.filter(m => idSet.has(m.id)); if (!toMove.length) break;
            const userNameForMove = collectUserPersonaContext().name || getSTContext()?.name1 || '用户';
            if (!Array.isArray(currentKtStore.deletedMsgSigs)) currentKtStore.deletedMsgSigs = [];
            if (!currentKtStore.storyRedirects || typeof currentKtStore.storyRedirects !== 'object') currentKtStore.storyRedirects = {};
            const movedPrepared = toMove.map(m => {
                const oldSig = m.sig || makeMsgSig(srcId, m);
                if (oldSig && !currentKtStore.deletedMsgSigs.includes(oldSig)) currentKtStore.deletedMsgSigs.push(oldSig);
                const ckey = makeStoryBubbleContentKey(m, userNameForMove);
                if (ckey && m.source === 'story') { currentKtStore.storyRedirects[ckey] = dstId; if (Array.isArray(currentKtStore.deletedStoryKeys)) currentKtStore.deletedStoryKeys = currentKtStore.deletedStoryKeys.filter(k => k !== ckey); }
                const clone = { ...m, manuallyMoved: true }; clone.sig = makeMsgSig(dstId, clone); return clone;
            });
            if (currentKtStore.deletedMsgSigs.length > 3000) currentKtStore.deletedMsgSigs = currentKtStore.deletedMsgSigs.slice(-3000);
            srcTh.messages = srcTh.messages.filter(m => !idSet.has(m.id));
            const { added } = appendMessagesToKtThreadDetailed(currentKtStore, dstId, movedPrepared, { markUnread: false, skipDeleted: false, forceResync: true });
            await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe();
            postToIframe({ type: 'KT_TOAST', text: `✅ 已将 ${added || toMove.length} 条消息移至「${dstContact.name}」` });
            break;
        }
        case 'S26_KT_CLEAR_THREAD': {
            const th = currentKtStore.threads?.[msg.contactId];
            if (th && Array.isArray(th.messages)) { recordDeletedMessagesInStore(currentKtStore, th.messages); th.messages = []; th.unread = 0; await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe(); }
            break;
        }
        case 'S26_KT_DELETE_CONTACT': {
            const th = currentKtStore.threads?.[msg.contactId];
            if (th && Array.isArray(th.messages)) recordDeletedMessagesInStore(currentKtStore, th.messages);
            currentKtStore.contacts = (currentKtStore.contacts || []).filter(c => c.id !== msg.contactId);
            if (currentKtStore.threads) delete currentKtStore.threads[msg.contactId];
            if (currentKtStore.storyRedirects && typeof currentKtStore.storyRedirects === 'object') { for (const [k, v] of Object.entries(currentKtStore.storyRedirects)) { if (v === msg.contactId) delete currentKtStore.storyRedirects[k]; } }
            await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe();
            break;
        }
        case 'S26_KT_DELETE_CONTACTS': {
            await ensureChatSynced();
            const idSet = new Set(Array.isArray(msg.contactIds) ? msg.contactIds.filter(Boolean) : []);
            if (idSet.size === 0) break;
            let deletedCount = 0;
            for (const cid of idSet) {
                const exists = (currentKtStore.contacts || []).some(c => c && c.id === cid);
                if (exists) deletedCount += 1;
                const th = currentKtStore.threads?.[cid];
                if (th && Array.isArray(th.messages) && th.messages.length) {
                    recordDeletedMessagesInStore(currentKtStore, th.messages);
                }
                if (currentKtStore.threads && currentKtStore.threads[cid]) delete currentKtStore.threads[cid];
            }
            currentKtStore.contacts = (currentKtStore.contacts || []).filter(c => c && !idSet.has(c.id));
            if (currentKtStore.storyRedirects && typeof currentKtStore.storyRedirects === 'object') {
                for (const [k, v] of Object.entries(currentKtStore.storyRedirects)) {
                    if (idSet.has(v)) delete currentKtStore.storyRedirects[k];
                }
            }
            await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
            syncStateToIframe();
            postToIframe({ type: 'KT_TOAST', text: `✅ 已批量删除 ${deletedCount} 个联系人/群聊（不会自动复活）` });
            break;
        }
        case 'S26_KT_MERGE_CONTACTS': {
            await ensureChatSynced();
            const rawIds = [...new Set(Array.isArray(msg.contactIds) ? msg.contactIds.filter(Boolean) : [])];
            if (rawIds.length < 2) break;
            const keepId = rawIds[0];
            const mergeIds = rawIds.slice(1);
            const mergeIdSet = new Set(mergeIds);
            const keepContact = (currentKtStore.contacts || []).find(c => c && c.id === keepId);
            if (!keepContact) break;

            const userName = collectUserPersonaContext().name || getSTContext()?.name1 || '用户';
            if (!Array.isArray(currentKtStore.deletedMsgSigs)) currentKtStore.deletedMsgSigs = [];
            if (!currentKtStore.storyRedirects || typeof currentKtStore.storyRedirects !== 'object') currentKtStore.storyRedirects = {};

            const collectedMsgs = [];
            const extraMembers = [];
            for (const srcId of mergeIds) {
                const srcContact = (currentKtStore.contacts || []).find(c => c && c.id === srcId);
                if (srcContact && keepContact.isGroup && Array.isArray(srcContact.members)) {
                    extraMembers.push(...srcContact.members);
                }
                if (srcContact && !keepContact.isGroup && !keepContact.isDuo) {
                    if (!Array.isArray(keepContact.aliases)) keepContact.aliases = [];
                    [srcContact.name, srcContact.canonicalName, ...(Array.isArray(srcContact.aliases) ? srcContact.aliases : [])].forEach(a => {
                        const cleanA = normalizeNameUnicode(a);
                        if (cleanA && !keepContact.aliases.includes(cleanA)) keepContact.aliases.push(cleanA);
                    });
                }
                const srcTh = currentKtStore.threads?.[srcId];
                if (srcTh && Array.isArray(srcTh.messages)) {
                    for (const m of srcTh.messages) {
                        if (!m) continue;
                        const oldSig = m.sig || makeMsgSig(srcId, m);
                        if (oldSig && !currentKtStore.deletedMsgSigs.includes(oldSig)) currentKtStore.deletedMsgSigs.push(oldSig);
                        const ckey = makeStoryBubbleContentKey(m, userName);
                        if (ckey && m.source === 'story') {
                            currentKtStore.storyRedirects[ckey] = keepId;
                            if (Array.isArray(currentKtStore.deletedStoryKeys)) {
                                currentKtStore.deletedStoryKeys = currentKtStore.deletedStoryKeys.filter(k => k !== ckey);
                            }
                        }
                        const clone = { ...m, manuallyMoved: true };
                        clone.sig = makeMsgSig(keepId, clone);
                        collectedMsgs.push(clone);
                    }
                }
                if (currentKtStore.threads && currentKtStore.threads[srcId]) delete currentKtStore.threads[srcId];
            }
            if (currentKtStore.deletedMsgSigs.length > 3000) {
                currentKtStore.deletedMsgSigs = currentKtStore.deletedMsgSigs.slice(-3000);
            }
            // 更新所有原本指向被合并对话的 storyRedirects 到保留项
            for (const [k, v] of Object.entries(currentKtStore.storyRedirects)) {
                if (mergeIdSet.has(v)) currentKtStore.storyRedirects[k] = keepId;
            }
            if (collectedMsgs.length > 0) {
                appendMessagesToKtThreadDetailed(currentKtStore, keepId, collectedMsgs, { markUnread: false, skipDeleted: false, forceResync: true });
            }
            if (keepContact.isGroup && extraMembers.length > 0) {
                const hasUser = (keepContact.members || []).some(m => isUserSenderHost(m, userName)) || extraMembers.some(m => isUserSenderHost(m, userName));
                const mergedNonUser = dedupeAndNormalizeMembers([...(keepContact.members || []), ...extraMembers].filter(m => !isUserSenderHost(m, userName)));
                keepContact.members = hasUser ? [userName, ...mergedNonUser] : mergedNonUser;
                keepContact.sub = keepContact.members.join('、') || keepContact.sub;
            }
            keepContact.updatedAt = Date.now();
            currentKtStore.contacts = (currentKtStore.contacts || []).filter(c => c && !mergeIdSet.has(c.id));
            sanitizeKtStoreContacts(currentKtStore);
            await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
            syncStateToIframe();
            postToIframe({ type: 'KT_TOAST', text: `✅ 已将 ${mergeIds.length} 个重复对话合并保留到「${keepContact.name}」` });
            break;
        }
        case 'S26_KT_CREATE_CONTACT': {
            if (msg.isDuo) ensureDuoContactInStore(currentKtStore, msg.name || '', msg.members || [], msg.sub || '');
            else if (msg.isGroup) ensureGroupContactInStore(currentKtStore, msg.name, msg.members || [], msg.sub || '', Number(msg.totalCount) || 0);
            else ensureSingleContactInStore(currentKtStore, msg.name, '', msg.sub || '');
            await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe();
            break;
        }
        case 'S26_KT_ADD_GROUP_MEMBER': {
            const c = (currentKtStore.contacts || []).find(x => x.id === msg.contactId && x.isGroup), rawNames = Array.isArray(msg.names) ? msg.names : [];
            if (c && rawNames.length) {
                const userName = collectUserPersonaContext().name || getSTContext()?.name1 || '用户';
                let wantsAddUser = false, changed = false; const nonUserRaw = [];
                for (const n of rawNames) { if (isUserSenderHost(n, userName)) wantsAddUser = true; else nonUserRaw.push(n); }
                const incomingNonUser = dedupeAndNormalizeMembers(nonUserRaw);
                if (wantsAddUser) { c.userManuallyAdded = true; if (Array.isArray(c.removedMembers)) c.removedMembers = c.removedMembers.filter(r => !isUserSenderHost(r, userName)); if (!(c.members || []).some(m => isUserSenderHost(m, userName))) { c.members = [userName, ...(c.members || [])]; changed = true; } }
                if (incomingNonUser.length) {
                    const addedCanons = new Set(incomingNonUser.map(m => resolveCanonicalChar(m).canonical));
                    if (Array.isArray(c.removedMembers)) c.removedMembers = c.removedMembers.filter(r => !addedCanons.has(resolveCanonicalChar(r).canonical));
                    const curHasUser = (c.members || []).some(m => isUserSenderHost(m, userName));
                    const mergedNonUser = dedupeAndNormalizeMembers([...(c.members || []).filter(m => !isUserSenderHost(m, userName)), ...incomingNonUser]);
                    c.members = curHasUser ? [userName, ...mergedNonUser] : mergedNonUser; changed = true;
                }
                if (changed) { c.sub = c.members.join('、'); if (Number(c.totalCount) > 0 && c.members.length > Number(c.totalCount)) c.totalCount = c.members.length; c.updatedAt = Date.now(); await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe(); }
            }
            break;
        }
        case 'S26_KT_REMOVE_GROUP_MEMBER': {
            const c = (currentKtStore.contacts || []).find(x => x.id === msg.contactId && x.isGroup), targetName = String(msg.memberName || '').trim();
            if (c && targetName) {
                const userName = collectUserPersonaContext().name || getSTContext()?.name1 || '用户', removingUser = isUserSenderHost(targetName, userName), targetCanon = resolveCanonicalChar(targetName).canonical, beforeLen = (c.members || []).length;
                c.members = (c.members || []).filter(m => !(removingUser && isUserSenderHost(m, userName)) && m !== targetName && !(targetCanon && resolveCanonicalChar(m).canonical === targetCanon));
                if (c.members.length !== beforeLen) {
                    if (!Array.isArray(c.removedMembers)) c.removedMembers = [];
                    if (removingUser) { c.userManuallyAdded = false; if (!c.removedMembers.some(r => isUserSenderHost(r, userName))) c.removedMembers.push(userName); }
                    else if (targetCanon && !c.removedMembers.includes(targetCanon)) c.removedMembers.push(targetCanon);
                    c.forceGroup = true; c.sub = c.members.join('、') || 'K-POP 群聊'; c.updatedAt = Date.now();
                    await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe();
                }
            }
            break;
        }
        case 'S26_KT_RENAME_GROUP': {
            const c = (currentKtStore.contacts || []).find(x => x.id === msg.contactId && x.isGroup), newName = String(msg.newName || '').trim();
            if (c && newName) { c.name = newName; c.canonicalName = newName.replace(/\s+/g, ''); c.customNamed = true; c.updatedAt = Date.now(); await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe(); }
            break;
        }
        case 'S26_KT_RENAME_MEMBER': {
            await ensureChatSynced();
            const c = (currentKtStore.contacts || []).find(x => x && x.id === msg.contactId && (x.isGroup || x.isDuo));
            const oldName = normalizeNameUnicode(msg.oldName || '');
            const newName = normalizeNameUnicode(msg.newName || '');
            if (!c || !oldName || !newName || oldName === newName) break;

            const userName = collectUserPersonaContext().name || getSTContext()?.name1 || '用户';
            const oldCanon = resolveCanonicalChar(oldName).canonical || oldName.replace(/\s+/g, '');
            const oldNorm = normalizeCardMatchName(oldName);
            const newCanon = resolveCanonicalChar(newName).canonical || newName.replace(/\s+/g, '');

            // 1. 更新成员列表（保持顺序并去重）
            const curMembers = Array.isArray(c.members) ? [...c.members] : [];
            const nextMembers = [];
            const seenNorm = new Set();
            let replacedAny = false;
            for (const m of curMembers) {
                const mCanon = resolveCanonicalChar(m).canonical || String(m || '').replace(/\s+/g, '');
                const mNorm = normalizeCardMatchName(m);
                const isTarget = (m === oldName || (oldCanon && mCanon === oldCanon) || (oldNorm && mNorm === oldNorm));
                const val = isTarget ? newName : m;
                if (isTarget) replacedAny = true;
                const valNorm = normalizeCardMatchName(val);
                if (val && !seenNorm.has(valNorm)) {
                    seenNorm.add(valNorm);
                    nextMembers.push(val);
                }
            }
            if (!replacedAny && newName && !seenNorm.has(normalizeCardMatchName(newName))) {
                nextMembers.push(newName);
            }
            c.members = nextMembers;

            // 2. 记录本群/双人私聊的改名映射，后续续写或正文同步若再出现旧名自动替换为新名
            if (!c.memberAliases || typeof c.memberAliases !== 'object') c.memberAliases = {};
            c.memberAliases[oldName] = newName;
            if (oldNorm) c.memberAliases[oldNorm] = newName;
            if (oldCanon) c.memberAliases[normalizeCardMatchName(oldCanon)] = newName;
            // 若旧映射链条指向 oldName，一并刷新指向 newName
            for (const [k, v] of Object.entries(c.memberAliases)) {
                if (v === oldName || normalizeCardMatchName(v) === oldNorm) c.memberAliases[k] = newName;
            }

            if (c.isDuo) {
                if (c.members.length >= 2) {
                    c.name = `${c.members[0]} ↔ ${c.members[1]}`;
                    c.canonicalName = c.name.replace(/\s+/g, '');
                    c.sub = `双人私聊 · ${c.members[0]} / ${c.members[1]}`;
                }
                if (c.rightMember && (c.rightMember === oldName || normalizeCardMatchName(c.rightMember) === oldNorm || resolveCanonicalChar(c.rightMember).canonical === oldCanon)) {
                    c.rightMember = newName;
                }
            } else {
                c.sub = c.members.join('、');
            }
            c.updatedAt = Date.now();

            // 3. 同步修正本对话内所有历史气泡的发信人与引用人
            const th = currentKtStore.threads?.[c.id];
            if (th && Array.isArray(th.messages)) {
                th.messages.forEach(m => {
                    if (!m || m.kind === 'date' || m.kind === 'system') return;
                    if (m.sender && m.source !== 'user' && !isUserSenderHost(m.sender, userName, m.avatar)) {
                        const msCanon = resolveCanonicalChar(m.sender).canonical || String(m.sender).replace(/\s+/g, '');
                        const msNorm = normalizeCardMatchName(m.sender);
                        if (m.sender === oldName || (oldCanon && msCanon === oldCanon) || (oldNorm && msNorm === oldNorm)) {
                            if (!m.origSender) m.origSender = m.sender;
                            m.sender = newName;
                        }
                    }
                    if (m.quoteSender && !isUserSenderHost(m.quoteSender, userName)) {
                        const qsCanon = resolveCanonicalChar(m.quoteSender).canonical || String(m.quoteSender).replace(/\s+/g, '');
                        const qsNorm = normalizeCardMatchName(m.quoteSender);
                        if (m.quoteSender === oldName || (oldCanon && qsCanon === oldCanon) || (oldNorm && qsNorm === oldNorm)) {
                            m.quoteSender = newName;
                        }
                    }
                });
            }

            // 4. 自动迁移该角色的自定义头像（如有）
            try {
                if (globalAssets?.customAvatars && oldCanon && newCanon && oldCanon !== newCanon && !globalAssets.customAvatars[newCanon]) {
                    const existAv = globalAssets.customAvatars[oldCanon] || globalAssets.customAvatars[oldName];
                    if (existAv) {
                        globalAssets.customAvatars[newCanon] = existAv;
                        await writeGlobalAssets(globalAssets);
                    }
                }
            } catch {}

            await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
            syncStateToIframe();
            postToIframe({ type: 'KT_TOAST', text: `✅ 已将「${oldName}」改名为「${newName}」` });
            break;
        }
        case 'S26_KT_RENAME_CONTACT': {
            await ensureChatSynced();
            const oldId = String(msg.contactId || '').trim();
            const c = (currentKtStore.contacts || []).find(x => x && x.id === oldId && !x.isGroup && !x.isDuo);
            const newName = normalizeNameUnicode(msg.newName || '');
            if (!c || !newName) break;

            const userName = collectUserPersonaContext().name || getSTContext()?.name1 || '用户';
            const oldName = c.name || '';
            const oldCanon = c.canonicalName || resolveCanonicalChar(oldName).canonical;
            const newInfo = resolveCanonicalChar(newName);
            const newCanon = newInfo.canonical || newName.replace(/\s+/g, '');

            // 1. 记录旧名字与旧规范名到 aliases，以后同步正文若再出现旧错字名，自动归入此人绝不重开重复窗口
            if (!Array.isArray(c.aliases)) c.aliases = [];
            [oldName, oldCanon].forEach(a => {
                const ca = normalizeNameUnicode(a);
                if (ca && ca !== newName && ca !== newCanon && !c.aliases.includes(ca)) c.aliases.push(ca);
            });

            c.name = newName;
            c.canonicalName = newCanon;
            c.members = [newName];
            c.customNamed = true;
            c.updatedAt = Date.now();

            // 2. 若新 ID `single:${newCanon}` 未被其他联系人占用，顺滑迁移 ID 与线程/重定向映射
            const candidateNewId = `single:${newCanon}`;
            let finalId = oldId;
            if (candidateNewId !== oldId && !(currentKtStore.contacts || []).some(x => x && x.id === candidateNewId)) {
                c.id = candidateNewId;
                finalId = candidateNewId;
                if (currentKtStore.threads && currentKtStore.threads[oldId]) {
                    currentKtStore.threads[candidateNewId] = { ...currentKtStore.threads[oldId], contactId: candidateNewId };
                    delete currentKtStore.threads[oldId];
                }
                if (currentKtStore.storyRedirects && typeof currentKtStore.storyRedirects === 'object') {
                    for (const [k, v] of Object.entries(currentKtStore.storyRedirects)) {
                        if (v === oldId) currentKtStore.storyRedirects[k] = candidateNewId;
                    }
                }
            }

            // 3. 同步修正该对话内对方所有历史气泡上的发信人名（保留 origSender 确保删楼核对与去重 100% 正常）
            const th = currentKtStore.threads?.[finalId];
            if (th && Array.isArray(th.messages)) {
                th.messages.forEach(m => {
                    if (!m || m.kind === 'date' || m.kind === 'system') return;
                    if (m.source === 'user' || isUserSenderHost(m.sender, userName, m.avatar)) return;
                    if (!m.origSender && m.sender) m.origSender = m.sender;
                    m.sender = newName;
                });
            }

            // 4. 若曾给旧名字上传过自定义头像，一并迁移到新名字键下
            if (oldCanon && newCanon && oldCanon !== newCanon && globalAssets?.customAvatars?.[oldCanon] && !globalAssets.customAvatars[newCanon]) {
                globalAssets.customAvatars[newCanon] = globalAssets.customAvatars[oldCanon];
                await writeGlobalAssets(globalAssets);
            }

            await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
            syncStateToIframe();
            if (finalId !== oldId) {
                postToIframe({ type: 'SWITCH_ACTIVE_KT_CONTACT', contactId: finalId });
            }
            postToIframe({ type: 'KT_TOAST', text: `✅ 已将联系人改名为「${newName}」` });
            break;
        }
        case 'S26_KT_EDIT_CONTACT_SUB': {
            await ensureChatSynced();
            const c = (currentKtStore.contacts || []).find(x => x && x.id === msg.contactId && !x.isGroup && !x.isDuo);
            if (c) {
                c.sub = normalizeNameUnicode(msg.newSub || '') || 'KakaoTalk 好友';
                c.updatedAt = Date.now();
                await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
                syncStateToIframe();
            }
            break;
        }
        case 'S26_KT_SET_GROUP_COUNT': {
            const c = (currentKtStore.contacts || []).find(x => x.id === msg.contactId && x.isGroup);
            if (c) { const n = parseInt(msg.totalCount, 10); c.totalCount = (!Number.isNaN(n) && n >= 3 && n <= 999) ? n : 0; c.updatedAt = Date.now(); await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe(); }
            break;
        }
        case 'S26_KT_CONVERT_TO_DUO': {
            const duo = convertGroupContactToDuoInStore(currentKtStore, msg.contactId);
            if (duo) { await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe(); postToIframe({ type: 'SWITCH_ACTIVE_KT_CONTACT', contactId: duo.id }); }
            break;
        }
        case 'S26_KT_SWAP_DUO_SIDE': {
            const c = (currentKtStore.contacts || []).find(x => x.id === msg.contactId && x.isDuo);
            if (c && Array.isArray(c.members) && c.members.length >= 2) {
                const c0 = resolveCanonicalChar(c.members[0]).canonical, c1 = resolveCanonicalChar(c.members[1]).canonical;
                c.rightMember = ((c.rightMember ? resolveCanonicalChar(c.rightMember).canonical : c1) === c1) ? c0 : c1;
                await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe();
            }
            break;
        }
        case 'S26_MARK_APP_SEEN': {
            const appKey = String(msg.appKey || '').trim();
            if (['tq', 'kt', 'pn', 'ins', 'tw', 'tk', 'yt'].includes(appKey)) {
                currentSeenApps[appKey] = true;
                if (currentRounds.length > 0) { const idx = roundCursor < 0 ? currentRounds.length - 1 : Math.min(roundCursor, currentRounds.length - 1); if (currentRounds[idx]) currentRounds[idx].seenApps = { ...emptySeenApps(), ...(currentRounds[idx].seenApps || {}), ...currentSeenApps }; }
                await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
            }
            break;
        }
        case 'S26_CLEAR_CHAT_DATA':
            currentPhoneData = emptyPhoneData(); currentHistoryIndex = { recentTopics: [] }; currentRounds = []; currentKtStore = emptyKtStore(); currentBubbleStore = emptyBubbleStore(); currentWeiboDmStore = emptyWeiboDmStore(); currentSeenApps = emptySeenApps(); roundCursor = -1;
            await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe();
            break;
        case 'S26_FACTORY_RESET': await performFactoryReset(); break;
        case 'S26_SWITCH_ROUND': {
            if (!currentRounds.length) break;
            const cur = roundCursor < 0 ? currentRounds.length - 1 : roundCursor, next = Math.min(Math.max(0, cur + (Number(msg.delta) || 0)), currentRounds.length - 1);
            if (currentRounds[cur]) {
                currentRounds[cur].ktStore = cloneKtStore(currentKtStore);
                currentRounds[cur].bubbleStore = cloneBubbleStore(currentBubbleStore);
            }
            roundCursor = next === currentRounds.length - 1 ? -1 : next;
            currentPhoneData = JSON.parse(JSON.stringify(currentRounds[next].data));
            if (currentRounds[next]?.ktStore) currentKtStore = cloneKtStore(currentRounds[next].ktStore);
            if (currentRounds[next]?.bubbleStore) currentBubbleStore = cloneBubbleStore(currentRounds[next].bubbleStore);
            currentSeenApps = { ...(next < currentRounds.length - 1 ? allSeenApps() : emptySeenApps()), ...(currentRounds[next].seenApps || {}) };
            syncStateToIframe();
            break;
        }
        case 'S26_DELETE_ROUND': {
            if (!currentRounds.length) break;
            const cur = roundCursor < 0 ? currentRounds.length - 1 : roundCursor; currentRounds.splice(cur, 1);
            if (currentRounds.length === 0) {
                roundCursor = -1; currentPhoneData = emptyPhoneData(); currentHistoryIndex = { recentTopics: [] }; currentSeenApps = emptySeenApps();
                if (settings.carryOverPrevRecords === false) { currentKtStore = freshKtStoreKeepingMeta(currentKtStore); currentBubbleStore = emptyBubbleStore(); currentWeiboDmStore = emptyWeiboDmStore(); }
            } else {
                const next = Math.min(cur, currentRounds.length - 1);
                roundCursor = next === currentRounds.length - 1 ? -1 : next;
                currentPhoneData = JSON.parse(JSON.stringify(currentRounds[next].data));
                if (currentRounds[next]?.ktStore) currentKtStore = cloneKtStore(currentRounds[next].ktStore);
                if (currentRounds[next]?.bubbleStore) currentBubbleStore = cloneBubbleStore(currentRounds[next].bubbleStore);
                currentSeenApps = { ...allSeenApps(), ...(currentRounds[next].seenApps || {}) };
                currentHistoryIndex = { recentTopics: rebuildRecentTopicsFromRounds(currentRounds) };
            }
            await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); syncStateToIframe();
            break;
        }
        case 'S26_PREVIEW_BORDER':
            syncShellFrameBorder(msg.borderColor);
            break;
        case 'S26_INPUT_FOCUS':
            iframeInputFocused = !!msg.focused;
            syncModalViewportBounds();
            break;
    }
});

// --- 悬浮球与弹窗挂载 ---
let iframeInputFocused = false;
let lockedFullHeight = Math.max(window.innerHeight || 0, document.documentElement.clientHeight || 0, 740);

function getViewportMetrics() {
    const vv = window.visualViewport;
    const w = vv?.width || window.innerWidth || document.documentElement.clientWidth || 375;
    const h = vv?.height || window.innerHeight || document.documentElement.clientHeight || 750;
    const top = vv?.offsetTop || 0;
    const left = vv?.offsetLeft || 0;

    const currentWinH = Math.max(window.innerHeight || 0, document.documentElement.clientHeight || 0, h);
    if (!iframeInputFocused && currentWinH > lockedFullHeight * 0.85) {
        lockedFullHeight = currentWinH;
    }
    const baseHeight = Math.max(lockedFullHeight, 680);
    const keyboardOpen = iframeInputFocused || (baseHeight > 0 && h < baseHeight * 0.78);

    return { top, left, width: w, height: h, baseHeight, keyboardOpen };
}

function getDefaultOrbPosition(orb) {
    const vp = getViewportMetrics();
    const w = orb.offsetWidth || 56;
    const h = orb.offsetHeight || 72;
    return {
        x: Math.max(10, Math.round(vp.left + vp.width - w - 12)),
        y: Math.max(56, Math.round(vp.top + vp.baseHeight * 0.44 - h / 2))
    };
}

function clampOrbPosition(orb, left, top) {
    const vp = getViewportMetrics();
    const w = orb.offsetWidth || 56;
    const h = orb.offsetHeight || 72;
    const minX = vp.left + 6;
    const minY = vp.top + 6;
    const maxX = Math.max(minX, vp.left + vp.width - w - 6);
    const maxY = Math.max(minY, vp.top + vp.baseHeight - h - 6);
    return {
        x: Math.min(Math.max(minX, left), maxX),
        y: Math.min(Math.max(minY, top), maxY)
    };
}

function applyOrbPosition(orb, x, y) {
    const clamped = clampOrbPosition(orb, x, y);
    orb.style.left = clamped.x + 'px';
    orb.style.top = clamped.y + 'px';
    orb.style.right = 'auto';
    orb.style.bottom = 'auto';
}

function restoreOrbPosition(orb) {
    try {
        const raw = localStorage.getItem(LS_ORB_POS_KEY);
        if (raw) {
            const pos = JSON.parse(raw);
            if (typeof pos.x === 'number' && typeof pos.y === 'number') {
                applyOrbPosition(orb, pos.x, pos.y);
                return;
            }
        }
    } catch {}
    const def = getDefaultOrbPosition(orb);
    applyOrbPosition(orb, def.x, def.y);
}

function resetOrbPosition() {
    localStorage.removeItem(LS_ORB_POS_KEY);
    const orb = document.getElementById('s26cnp-floating-orb');
    if (orb) {
        orb.classList.remove('hidden-orb');
        const def = getDefaultOrbPosition(orb);
        applyOrbPosition(orb, def.x, def.y);
    }
}

function syncShellFrameBorder(overrideColor) {
    const shell = document.querySelector('#s26cnp-phone-modal .s26cnp-phone-shell-wrap');
    if (!shell) return;
    const color = overrideColor || (settings.shellCustomEnabled
        ? (settings.shellBorderColor || '#f2e1e4')
        : (settings.darkMode ? '#2c3042' : '#f2e1e4'));
    shell.style.borderColor = color;
}

function syncModalViewportBounds() {
    const modal = document.getElementById('s26cnp-phone-modal');
    if (!modal) return;
    const vp = getViewportMetrics();

    modal.style.top = '0px';
    modal.style.left = '0px';
    modal.style.width = vp.width + 'px';
    modal.style.height = vp.baseHeight + 'px';
    modal.classList.toggle('keyboard-open', vp.keyboardOpen);

    const targetShellH = Math.min(820, Math.max(620, Math.round(vp.baseHeight * 0.88)));
    const innerH = Math.max(580, targetShellH - 8);
    const shell = modal.querySelector('.s26cnp-phone-shell-wrap');
    const iframe = document.getElementById('s26cnp-phone-iframe');
    if (shell) {
        shell.style.height = targetShellH + 'px';
        syncShellFrameBorder();
    }
    if (iframe) iframe.style.height = innerH + 'px';
    postToIframe({ type: 'LOCK_SHELL_HEIGHT', height: innerH });
}

function updateOrbVisualState() {
    const orb = document.getElementById('s26cnp-floating-orb');
    if (!orb) return;
    orb.classList.toggle('generating', isGenerating);
    orb.classList.toggle('hidden-orb', settings.showOrb === false);
    const dot = orb.querySelector('.s26cnp-orb-dot');
    if (dot) {
        if (unreadCount > 0) {
            dot.style.display = 'flex';
            dot.textContent = unreadCount > 9 ? '9+' : String(unreadCount);
        } else {
            dot.style.display = 'none';
        }
    }
}

function togglePhoneModal(forceOpen) {
    const modal = document.getElementById('s26cnp-phone-modal');
    if (!modal) return;
    const willOpen = typeof forceOpen === 'boolean' ? forceOpen : !modal.classList.contains('open');
    if (willOpen) {
        iframeInputFocused = false;
        syncModalViewportBounds();
    }
    if (willOpen) {
        modal.style.pointerEvents = 'none';
        setTimeout(() => { modal.style.pointerEvents = ''; }, 240);
    }
    modal.classList.toggle('open', willOpen);
    if (willOpen) {
        unreadCount = 0;
        updateOrbVisualState();
        ensureChatSynced().then(async () => {
            if (!currentChatKey || loadedChatKey !== currentChatKey) return;
            if (settings.autoSyncStoryToKt !== false && (settings.carryOverPrevRecords !== false || currentRounds.length === 0)) {
                const added = syncStoryFloorsToKtStore(collectStoryFloorsForKtSync(Math.max(Number(settings.recentFloors) || 2, 4), null), currentKtStore);
                if (added > 0) {
                    currentSeenApps.kt = false;
                    if (currentRounds.length > 0) { const li = currentRounds.length - 1; currentRounds[li].seenApps = { ...emptySeenApps(), ...(currentRounds[li].seenApps || {}), kt: false }; }
                    await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps);
                }
            }
            syncStateToIframe();
        });
    }
}

function mountFloatingPhoneUI() {
    const mountRoot = document.documentElement || document.body;
    if (!mountRoot) return;

    if (!document.getElementById('s26cnp-floating-orb')) {
        const orb = document.createElement('div');
        orb.id = 's26cnp-floating-orb';
        orb.title = '打开 S26 Ultra 内娱追星小手机（可拖拽）';
        orb.innerHTML = `
            <img src="https://iili.io/nBQxBeI.png" alt="内娱" style="filter: drop-shadow(0 6px 14px rgba(0,0,0,0.42)) hue-rotate(320deg);" onerror="this.style.display='none';this.nextElementSibling.style.display='block';">
            <span class="s26cnp-orb-fallback" style="display:none;">📱</span>
            <span style="position:absolute;bottom:-4px;left:50%;transform:translateX(-50%);background:linear-gradient(135deg,#FF8200,#E6162D);color:#fff;font-size:9px;font-weight:800;padding:1px 5px;border-radius:999px;white-space:nowrap;border:1.5px solid #fff;box-shadow:0 2px 5px rgba(0,0,0,0.28);pointer-events:none;line-height:1.2;">内娱</span>
            <span class="s26cnp-orb-dot"></span>
        `;
        mountRoot.appendChild(orb);
        restoreOrbPosition(orb);
        updateOrbVisualState();

        let isDragging = false;
        let moved = false;
        let lastTouchTs = 0;
        let startX = 0, startY = 0, origLeft = 0, origTop = 0;

        const onPointerDown = (e) => {
            if (e.type === 'mousedown' && Date.now() - lastTouchTs < 500) return;
            if (e.type === 'touchstart') lastTouchTs = Date.now();
            const pt = e.touches ? e.touches[0] : e;
            isDragging = true;
            moved = false;
            startX = pt.clientX;
            startY = pt.clientY;
            const rect = orb.getBoundingClientRect();
            origLeft = rect.left;
            origTop = rect.top;
            orb.classList.add('dragging');
        };

        const onPointerMove = (e) => {
            if (!isDragging) return;
            const pt = e.touches ? e.touches[0] : e;
            const dx = pt.clientX - startX;
            const dy = pt.clientY - startY;
            if (Math.abs(dx) > 6 || Math.abs(dy) > 6) moved = true;
            if (!moved) return;
            if (e.cancelable) e.preventDefault();
            applyOrbPosition(orb, origLeft + dx, origTop + dy);
        };

        const onPointerUp = (e) => {
            if (!isDragging) return;
            isDragging = false;
            orb.classList.remove('dragging');
            if (e && e.type === 'touchend') {
                lastTouchTs = Date.now();
                if (e.cancelable) e.preventDefault();
            }
            if (moved) {
                const rect = orb.getBoundingClientRect();
                try {
                    localStorage.setItem(LS_ORB_POS_KEY, JSON.stringify({ x: rect.left, y: rect.top }));
                } catch {}
            } else {
                togglePhoneModal();
            }
        };

        const onViewportChange = () => {
            const vp = getViewportMetrics();
            if (!vp.keyboardOpen) {
                if (orb.style.left && orb.style.left !== 'auto') {
                    applyOrbPosition(orb, parseFloat(orb.style.left), parseFloat(orb.style.top));
                } else {
                    restoreOrbPosition(orb);
                }
            }
            const modal = document.getElementById('s26cnp-phone-modal');
            if (modal && modal.classList.contains('open')) {
                syncModalViewportBounds();
            }
        };

        orb.addEventListener('mousedown', onPointerDown);
        window.addEventListener('mousemove', onPointerMove);
        window.addEventListener('mouseup', onPointerUp);
        orb.addEventListener('touchstart', onPointerDown, { passive: true });
        window.addEventListener('touchmove', onPointerMove, { passive: false });
        window.addEventListener('touchend', onPointerUp, { passive: false });
        window.addEventListener('resize', onViewportChange);
        if (window.visualViewport) {
            window.visualViewport.addEventListener('resize', onViewportChange);
            window.visualViewport.addEventListener('scroll', onViewportChange);
        }
    }

    if (!document.getElementById('s26cnp-phone-modal')) {
        const modal = document.createElement('div');
        modal.id = 's26cnp-phone-modal';
        modal.innerHTML = `
            <div class="s26cnp-phone-shell-wrap">
                <button id="s26cnp-modal-close" title="收起小手机">✕</button>
                <iframe id="s26cnp-phone-iframe" sandbox="allow-scripts allow-same-origin allow-modals"></iframe>
            </div>
        `;
        mountRoot.appendChild(modal);
        syncModalViewportBounds();

        const iframe = document.getElementById('s26cnp-phone-iframe');
        iframe.srcdoc = buildPhoneIframeHtml();

        document.getElementById('s26cnp-modal-close').addEventListener('click', () => togglePhoneModal(false));
        modal.addEventListener('click', (e) => {
            if (e.target === modal) togglePhoneModal(false);
        });
    }
}

// --- 在酒馆“扩展程序”列表里占一栏 ---
function mountExtensionPanelEntry() {
    if (document.getElementById('s26cnp-ext-settings-root')) return true;
    const container = document.getElementById('extensions_settings2') || document.getElementById('extensions_settings');
    if (!container) return false;

    const wrapper = document.createElement('div');
    wrapper.id = 's26cnp-ext-settings-root';
    wrapper.className = 'inline-drawer';
    wrapper.innerHTML = `
        <div class="inline-drawer-toggle inline-drawer-header">
            <b>✨ S26 Ultra 内娱追星小手机 Pro</b>
            <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
        </div>
        <div class="inline-drawer-content">
            <div class="s26cnp-ext-card">
                <div class="s26cnp-ext-row">
                    <span class="s26cnp-ext-badge">🌸 Pro v2.0 · 独立隔离版</span>
                    <label style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;font-size:12px;">
                        <input type="checkbox" id="s26cnp-ext-show-orb" ${settings.showOrb !== false ? 'checked' : ''}>
                        <span>显示悬浮球</span>
                    </label>
                </div>
                <div class="s26cnp-ext-row">
                    <button type="button" class="s26cnp-ext-btn" id="s26cnp-ext-open-phone">📱 打开/收起小手机</button>
                    <button type="button" class="s26cnp-ext-btn" id="s26cnp-ext-reset-orb">📍 重置悬浮球位置</button>
                </div>
                <div class="s26cnp-ext-hint">
                    所有 API 连接、壁纸/字体美化、表情包库、每轮生成 App 与规范预设均内置于小手机桌面的「⚙️ 设置」中。
                </div>
            </div>
        </div>
    `;
    container.appendChild(wrapper);

    wrapper.querySelector('#s26cnp-ext-show-orb').addEventListener('change', (e) => {
        settings.showOrb = e.target.checked;
        saveSettings();
        updateOrbVisualState();
    });
    wrapper.querySelector('#s26cnp-ext-open-phone').addEventListener('click', () => togglePhoneModal());
    wrapper.querySelector('#s26cnp-ext-reset-orb').addEventListener('click', () => resetOrbPosition());
    return true;
}

// --- 监听主 API 回复完成 & 切换角色卡事件 ---
function bindSillyTavernEvents() {
    const ctx = getSTContext();
    if (!ctx?.eventSource || !ctx?.event_types) return false;

    const { eventSource, event_types } = ctx;

    let storyReconcileTimer = null;
    const scheduleStoryReconcile = ({ allowEmptyChat = false, shouldAutoSync = false } = {}) => {
        clearTimeout(storyReconcileTimer);
        storyReconcileTimer = setTimeout(async () => {
            try {
                await ensureChatSynced();
                const { removed, updatedFloor } = pruneDeletedStoryMsgsFromKtStore(currentKtStore, { allowEmptyChat });
                let added = 0;
                if (shouldAutoSync && settings.autoSyncStoryToKt !== false) {
                    added = syncStoryFloorsToKtStore(collectStoryFloorsForKtSync(Math.max(Number(settings.recentFloors) || 2, 4), null), currentKtStore);
                    if (added > 0) { currentSeenApps.kt = false; if (currentRounds.length > 0) { const li = currentRounds.length - 1; currentRounds[li].seenApps = { ...emptySeenApps(), ...(currentRounds[li].seenApps || {}), kt: false }; } }
                }
                if (removed > 0 || updatedFloor > 0 || added > 0) { await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); if (iframeReady) syncStateToIframe(); }
            } catch {}
        }, 240);
    };
    const onAiTurnFinished = async () => {
        try {
            await ensureChatSynced();
            const { removed, updatedFloor } = pruneDeletedStoryMsgsFromKtStore(currentKtStore);
            let added = 0;
            if (settings.autoSyncStoryToKt !== false) {
                added = syncStoryFloorsToKtStore(collectStoryFloorsForKtSync(Math.max(Number(settings.recentFloors) || 2, 4), null), currentKtStore);
                if (added > 0) { currentSeenApps.kt = false; if (currentRounds.length > 0) { const li = currentRounds.length - 1; currentRounds[li].seenApps = { ...emptySeenApps(), ...(currentRounds[li].seenApps || {}), kt: false }; } }
            }
            if (removed > 0 || updatedFloor > 0 || added > 0) { await writeChatRecord(currentChatKey, currentPhoneData, currentHistoryIndex, currentRounds, currentKtStore, currentSeenApps); if (iframeReady) syncStateToIframe(); }
        } catch {}
        if (!settings.autoGenerate) return;
        if (!isApiReady()) return;
        const latestCtx = getSTContext();
        const chat = Array.isArray(latestCtx?.chat) ? latestCtx.chat : [];
        let lastAiIdx = -1;
        for (let i = chat.length - 1; i >= 0; i--) {
            if (chat[i] && !chat[i].is_user && !chat[i].is_system && String(chat[i].mes || '').trim()) {
                lastAiIdx = i;
                break;
            }
        }
        if (lastAiIdx < 0) return;

        const sig = `${latestCtx?.chatId || ''}_${lastAiIdx}_${String(chat[lastAiIdx].mes || '').slice(0, 60)}`;
        if (sig === lastTriggeredSignature) return;
        lastTriggeredSignature = sig;

        setTimeout(() => {
            runPhoneGeneration({ mode: 'all', targetFloor: lastAiIdx });
        }, 900);
    };

    if (event_types.GENERATION_ENDED) {
        eventSource.on(event_types.GENERATION_ENDED, onAiTurnFinished);
    }
    if (event_types.MESSAGE_RECEIVED) eventSource.on(event_types.MESSAGE_RECEIVED, onAiTurnFinished);
    if (event_types.MESSAGE_DELETED) eventSource.on(event_types.MESSAGE_DELETED, () => { lastTriggeredSignature = ''; scheduleStoryReconcile({ allowEmptyChat: true, shouldAutoSync: false }); });
    if (event_types.MESSAGE_SWIPED) eventSource.on(event_types.MESSAGE_SWIPED, () => { lastTriggeredSignature = ''; scheduleStoryReconcile({ allowEmptyChat: false, shouldAutoSync: true }); });
    if (event_types.MESSAGE_EDITED) eventSource.on(event_types.MESSAGE_EDITED, () => { scheduleStoryReconcile({ allowEmptyChat: false, shouldAutoSync: true }); });
    if (event_types.CHAT_CHANGED) {
        eventSource.on(event_types.CHAT_CHANGED, async () => {
            invalidateWorldInfoCache();
            s26WorldInfoActivatedCache.clear();
            lastTriggeredSignature = '';
            unreadCount = 0;
            updateOrbVisualState();
            await ensureChatSynced(true);
        });
    }
    if (event_types.PERSONA_CHANGED) {
        eventSource.on(event_types.PERSONA_CHANGED, () => {
            if (iframeReady) syncStateToIframe();
        });
    }
    if (event_types.CHARACTER_EDITED) {
        eventSource.on(event_types.CHARACTER_EDITED, () => {
            invalidateWorldInfoCache();
            if (iframeReady) syncStateToIframe();
        });
    }
    if (event_types.GROUP_UPDATED) {
        eventSource.on(event_types.GROUP_UPDATED, () => {
            invalidateWorldInfoCache();
            if (iframeReady) syncStateToIframe();
        });
    }
    if (event_types.WORLDINFO_SETTINGS_UPDATED) {
        eventSource.on(event_types.WORLDINFO_SETTINGS_UPDATED, () => {
            invalidateWorldInfoCache();
            if (iframeReady) syncStateToIframe();
        });
    }
    if (event_types.WORLDINFO_UPDATED) {
        eventSource.on(event_types.WORLDINFO_UPDATED, () => {
            invalidateWorldInfoCache();
            if (iframeReady) syncStateToIframe();
        });
    }
    if (event_types.WORLD_INFO_ACTIVATED) {
        eventSource.on(event_types.WORLD_INFO_ACTIVATED, (entries) => {
            try {
                const list = Array.isArray(entries) ? entries : [];
                const normalized = normalizeWorldInfoEntriesList({ entries: list }, '已激活世界书', { isBoundBook: true, fromActivated: true });
                for (const e of normalized) {
                    const key = `${e.comment}::${e.content.slice(0, 60)}`;
                    s26WorldInfoActivatedCache.set(key, e);
                }
                if (s26WorldInfoActivatedCache.size > 120) {
                    const keys = Array.from(s26WorldInfoActivatedCache.keys());
                    for (const k of keys.slice(0, keys.length - 120)) s26WorldInfoActivatedCache.delete(k);
                }
            } catch {}
        });
    }
    return true;
}

// --- 柏宝书就绪与变更监听（防抖 + 仅在手机展开时刷新，绝不拖慢酒馆） ---
function bindBaiBaiBookEvents() {
    let bbSyncTimer = null;
    const onBBChange = () => {
        if (!iframeReady) return;
        const modal = document.getElementById('s26cnp-phone-modal');
        if (!modal || !modal.classList.contains('open')) return;
        clearTimeout(bbSyncTimer);
        bbSyncTimer = setTimeout(() => {
            syncStateToIframe();
        }, 260);
    };
    window.addEventListener('st-baibai-book:ready', onBBChange);
    window.addEventListener('st-baibai-book:changed', onBBChange);
}

// --- 弹性启动引导 ---
(function bootstrap() {
    let stEventsBound = false;
    let extPanelMounted = false;
    let attempts = 0;

    const tick = async () => {
        attempts += 1;
        if (document.body) {
            mountFloatingPhoneUI();
        }
        if (!extPanelMounted) {
            extPanelMounted = mountExtensionPanelEntry();
        }
        if (!stEventsBound) {
            stEventsBound = bindSillyTavernEvents();
        }
        await ensureChatSynced();

        if ((!stEventsBound || !extPanelMounted) && attempts < 40) {
            setTimeout(tick, 400);
        }
    };

    bindBaiBaiBookEvents();
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', tick);
    } else {
        tick();
    }
})();
})();
