// 项目数据源：新增项目请参考根目录 README.md。
window.PORTFOLIO_PROJECTS = [
 {id:'automation',category:'work',type:'工作案例',status:'已交付内部使用',selected:true,art:'automation',icon:'⊞',title:'把重复采集，变成可运行的工具',shortTitle:'多平台回答采集自动化工具',summary:'承接自动化方向，将人工操作拆成任务配置、运行状态与异常规则，并借助 AI 编程工具完成实现、测试与文档交付。',tags:['需求拆解','异常设计','工具交付'],evidence:'约 200 道历史题自测',role:'流程与规则拆解、AI 辅助实现、自测交付',blocks:[
 {title:'背景与问题',text:'评测任务需要在多个应用中反复完成输入、等待、采集与归档。既有人工批量流程处理约 40 题，需要约 3 小时人工投入。导师提出自动化方向后，我负责把这个方向细化为可执行方案。'},
 {title:'我的关键决策',items:['从实际人工流程反推任务输入、状态、结果与失败条件，明确程序需要判断什么。','为非技术使用者增加本地 Web 控制台，减少进入代码修改设置的操作。','将结果校验、超时处理、异常跳过、日志与失败补跑纳入方案，避免单个任务阻断整个批次。']},
 {title:'实现与验证',text:'借助 AI 编程工具完成自动化程序与操作入口。交付前使用约 200 道历史题自测，覆盖不同任务条件、40—50 题批次与部分应用执行失败的情况，并附使用文档交付。'},
 {title:'任务恢复与产物核验',text:'本次核对的本地程序包含已有产物跳过、未完成任务补跑、执行轮次上限和最终产物扫描。日志中的成功状态需要与产物是否存在相互核对。公开文档解释这些设计，并附本次独立重写的合成示例，不公开实际应用交互或内部任务规则。'},
 {title:'结果与复盘',text:'约 40 题的批次通常可在约 2 小时内无人值守运行，结束后检查并补跑错漏，累计处理近千道测试题。运行时间与人工占用属于不同口径，不计算精确效率提升比例。后续观察到团队再次使用，也暴露出输入格式变化时的适配问题。'}],note:'工作经历的脱敏复盘。本人负责方案细化、AI 辅助实现与自测交付；项目没有正式验收记录，后续维护不再由本人负责。页面图为作品集重绘示意，非内部系统截图。公开示例为本次新写，不是内部工具开源版。',links:[{label:'脱敏设计与验证说明',url:'https://github.com/Zuozhitc/ai-product-portfolio/blob/main/docs/cases/batch-recovery.md'},{label:'合成任务恢复示例',url:'https://github.com/Zuozhitc/ai-product-portfolio/blob/main/examples/batch_recovery_demo.py'}],related:['evaluation']},
 {id:'tutor',category:'personal',type:'个人产品',status:'中英文版已上线',selected:true,art:'tutor',icon:'◇',title:'知序：AI 产品经理学习与练习网站',shortTitle:'知序 · AI 产品经理学习与练习',summary:'我把自己学习 AI 产品经理知识时遇到的问题做成了一个网站。通过 3 节课和 22 个主题的 66 道练习题，学习者可以练习从业务目标判断模型要解决什么问题，以及如何解读模型结果。',tags:['AI 产品经理','课程设计','题目设计'],evidence:'公开网页 · 中英文均可直接体验',role:'设计学习流程、改编题库，借助 AI 完成网页开发',blocks:[
 {title:'为什么做知序',text:'我能听懂分类和回归的定义，但看到模型给出的购买概率时，仍会犹豫该选哪种任务。我用同一个客户场景串起分类、回归和聚类三节课，让学习者从业务问题出发，判断模型需要预测什么。'},
 {title:'一道练习题',text:'模型预测客户在未来 30 天内购买的概率为 0.73。为什么这是分类任务？因为要预测的结果是客户是否购买。把概率写成小数，容易让人误选回归。题目解析会引导学习者回到业务目标。'},
 {title:'如何练习',text:'可以按主题练习 3 道题，也可以选择 6 道、12 道或全部 66 道题。提交后查看解析和来源，首次作答与重练分开记录。题库改编自破壁的 AIPM-Wiki，来源与许可见网页页脚。'},
 {title:'课后问答',text:'网页用 BM25 检索 11 张教学卡片。6 个常见问题有预先写好的回答，其他问题可查看匹配的教材片段和来源。'}],note:'进度保存在当前浏览器。课程和练习使用固定内容，尚未接入实时模型。下一步想观察学习者看完解析后，能否独立判断新的业务场景。',links:[{label:'中文练习题库',url:'https://zuozhitc.github.io/ai-learning-tutor/web-prototype/dist/?lang=zh#/practice'},{label:'英文练习题库',url:'https://zuozhitc.github.io/ai-learning-tutor/web-prototype/dist/?lang=en#/practice'},{label:'学习三节课',url:'https://zuozhitc.github.io/ai-learning-tutor/web-prototype/dist/?lang=zh#/'},{label:'课后问答',url:'https://zuozhitc.github.io/ai-learning-tutor/web-prototype/dist/?lang=zh#/qa'},{label:'题库来源与许可',url:'https://zuozhitc.github.io/ai-learning-tutor/web-prototype/dist/?lang=zh#/sources'},{label:'GitHub 项目首页',url:'https://github.com/Zuozhitc/ai-learning-tutor'}],related:['retrieval']},
 {id:'daily',category:'work',type:'工作案例',status:'已有工作实践',selected:true,icon:'▤',title:'让日报与周报流程更稳定、更可控',shortTitle:'AI 日报与行业周报工作流维护',summary:'接手已有程序，围绕采集范围、摘要完整性、重复与失败处理进行维护，并在现用本地版本中检查内容校验和写入前拦截。',tags:['工作流优化','质量控制','人机分工'],evidence:'现用版本核对 · 脱敏案例',role:'既有程序维护、内容筛选与终稿交付',blocks:[
 {title:'任务与职责',text:'按工作日参与 AI 行业简报制作。程序辅助采集和总结，我负责入选内容筛选、摘要检查、标题配图、编辑及审核修改。导师负责审核与最终发布。'},
 {title:'遇到的问题',items:['采集内容过多，导致收集阶段与后续总结耗时过长。','摘要需要控制长度，但调整中曾出现展示不完整的问题。','重复条目与部分失败增加人工检查和重新总结的负担。']},
 {title:'我的改动',text:'接手维护既有程序，调整采集范围、处理规模与摘要长度，增加去重、失败处理与备用解析路径，并完成模型接口、输出格式及邮件流程适配。摘要展示问题经过多版修正恢复。'},
 {title:'现用日报与周报版本',text:'2026-12-07 对当前使用的本地版本进行核对，整理候选去重、内容处理状态，以及校验、有限重试和写入前拦截等逻辑。离线验证使用固定模拟响应；本次未运行真实模型、生成工作报告或发送邮件。代码存在与实际效果验证分别呈现。'},
 {title:'结果与经验',text:'去重减少重复生成与人工检查，失败处理减少部分重新总结的返工，未记录精确改善比例。维护中需要同时考虑信息覆盖、处理时间与内容完整性；内容的最终取舍和质量检查仍由人工完成。'}],note:'这是已有程序的接手、维护与改版经历。本次补充基于本地文件只读核对与已有验证记录，不把所有模块都归为个人原创；公开内容为抽象复盘和独立重建示例。',links:[{label:'日报与周报脱敏案例',url:'https://github.com/Zuozhitc/ai-product-portfolio/blob/main/docs/cases/report-quality.md'},{label:'摘要校验重建示例',url:'https://github.com/Zuozhitc/ai-product-portfolio/blob/main/examples/summary_gate_demo.py'},{label:'日报历史公开版本',url:'https://github.com/Zuozhitc/dailynews'}],related:['report-quality','topic']},
 {id:'evaluation',category:'work',type:'工作案例',status:'已有工作实践',selected:true,icon:'◎',title:'从评测执行中，找到流程改进点',shortTitle:'大模型回答质量评测与流程优化',summary:'参与多场景开放式问答评测，结合任务判断回答质量，并将反复判断的操作条件结构化，供后续任务沿用。',tags:['任务理解','质量判断','流程改进'],evidence:'流程改进被后续同类任务沿用',role:'用例筛选、采集、标注与个人评价',blocks:[
 {title:'评测范围',text:'参与多平台大模型开放式问答评测，涉及不同场景与题目类型。本人工作包括用例筛选、回答采集、人工标注，以及对本人采集的回答进行个人质量评价。'},
 {title:'我的判断关注',text:'先看回答是否真正回应了用户问题，再结合表达、细节充分程度与长度是否适合任务进行判断。这是我的个人评价关注点，不是我制定的团队统一标准。'},
 {title:'一项具体改进',text:'执行中存在反复查看材料、判断操作条件的重复工作。我提出将条件结构化记录，便于集中查看与分组执行。做法进入团队共用材料，并在后续同类任务中继续使用。'},
 {title:'经验与后续方向',text:'评测不仅需要执行，也需要明确任务、判断依据与可追溯证据。后续个人作品可以使用公开问题重新演示评价过程，并清楚标注为新的公开实践。当前未把这项计划计入已完成成果。'}],note:'本人参与评测执行与流程改进，未主导完整评测体系、第三方 AI 评分或最终报告。案例不披露内部题库、评分规则及具体操作配置。',links:[],related:['automation']},
 {id:'topic',category:'personal',type:'个人产品',status:'MVP 定义阶段',selected:false,icon:'✳',title:'AI 选题助手',shortTitle:'AI 选题助手',summary:'从内容创作中的重复选题问题出发，探索结合历史议题，给出少量有解释的候选方向。',tags:['需求定义','推荐解释','MVP 范围'],role:'个人需求分析与产品方案探索',blocks:[
 {title:'问题与场景',text:'内容创作者收集了很多新闻，却仍需判断值得讨论的方向。通用 AI 生成大量候选时，可能增加选择负担，也容易重复过去的观点。该方向来自个人内容实践，普遍需求仍待验证。'},
 {title:'当前产品设想',text:'输入本期新闻与历史议题，归纳趋势，比较核心问题、观点和结论的相似性，最后给出 3 个候选及新意解释，由用户确认一个方向。'},
 {title:'范围与待验证假设',items:['首版到确认选题为止，暂不扩展到完整写作与自动新闻抓取。','验证“观点重复”是否比标题相似更符合用户判断。','验证少量候选与区别解释，是否帮助用户更容易做出选择。']},
 {title:'当前阶段',text:'已有产品定位、流程与输入输出定义，下一步用真实新闻和历史议题手动走通。尚无可确认的外部用户验证或商业结果。'}],note:'方案探索中的个人产品。当前没有可提供的独立公开仓库入口，后续形成公开产物后补充。',links:[],related:['daily']},
 {id:'report-quality',category:'practice',type:'专项实践',status:'离线验证记录 · 公开重建示例',selected:false,icon:'✓',title:'让不合格摘要停在写入之前',shortTitle:'日报与周报摘要质量校验',summary:'从现用本地版本拆出的专项案例：将输出要求变成可检查的条件，带原因有限重试，耗尽后跳过并记录。',tags:['质量门禁','异常处理','验证边界'],role:'现有流程复盘与公开样例重建',blocks:[
 {title:'具体问题',text:'摘要出现缺段、重复或疑似截断时，仅靠人工逐条处理会增加返工。更严格的格式要求也不能以裁字、重复内容或补充未经支持的事实来满足。'},
 {title:'处理策略',items:['安全格式整理只处理可明确判断的呈现问题。','校验不通过时返回具体原因，有限重试后仍不合格则跳过写入。','在候选处理、摘要输出和文档写入之间保留可检查的条件。']},
 {title:'证据与边界',text:'本地文件已有共用校验器与固定模拟响应验证记录，本次做了只读检查。公开演示是新写的标准库示例，使用独立构造的素材与规则；离线结果不代表真实模型遵循率、事实准确性或实际返工下降。'}],note:'不公开实际栏目规范、内部提示词、测试原文及工作日志。公开代码是机制演示，不是原程序副本。',links:[{label:'完整脱敏案例',url:'https://github.com/Zuozhitc/ai-product-portfolio/blob/main/docs/cases/report-quality.md'},{label:'运行合成示例',url:'https://github.com/Zuozhitc/ai-product-portfolio/blob/main/examples/summary_gate_demo.py'}],related:['daily']},
 {id:'retrieval',category:'practice',type:'专项实践',status:'检索原型与诊断报告',selected:false,icon:'⌕',title:'小知识库：检索方式的取舍',shortTitle:'小知识库检索方式对比',summary:'从知序拆出的专项实践：比较基础检索与概念增强，在召回和无支持问题之间观察取舍。',tags:['检索策略','诊断集','方案比较'],role:'检索需求、诊断与方案取舍',blocks:[
 {title:'关联主项目',text:'为知序的分类、回归与聚类学习单元准备教学卡片与来源，先验证内容检索，再讨论生成模型接入。该实践属于知序的一部分。'},
 {title:'方案比较',text:'实现 BM25 与概念增强检索，使用 17 道自编诊断题：13 道库内题与 4 道无支持题。库内题中，基础检索 12/13 在前三位找到相关卡，增强版为 13/13；增强版同时在 2/4 无支持题上返回候选。'},
 {title:'决策与限制',text:'默认保留基础 BM25，增强版作为对照。更高召回不自动代表更可靠，需要同时检查无支持输入。此结果来自小规模自编诊断，不是独立盲测，也不是教学效果验证。'}],note:'原型只检索并导出上下文，不生成答案，未实现向量检索或完整 RAG 应用。',links:[{label:'方案与运行说明',url:'https://github.com/Zuozhitc/ai-learning-tutor/blob/main/docs/retrieval-prototype.md'},{label:'诊断报告',url:'https://github.com/Zuozhitc/ai-learning-tutor/blob/main/reports/retrieval-v0/retrieval.md'}],related:['tutor']}
];
