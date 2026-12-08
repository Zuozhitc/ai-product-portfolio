# 刘祚志｜AI 产品实践作品集

目前是一名 AI 训练师，正在向 AI 产品经理方向发展。本作品集通过工作案例与个人项目，展示问题拆解、规则设计、AI 辅助实现和验证交付。

## Language / 语言

- [English portfolio — public website](https://zuozhitc.github.io/ai-product-portfolio/en/)
- [中文作品集 — 公开网站](https://zuozhitc.github.io/ai-product-portfolio/)
- [English source & running guide](en/README.md)

## 精选案例

- 多平台回答采集自动化工具：任务拆解、异常设计与工具交付。
- [知序 · AI 基础概念学习辅导](https://github.com/Zuozhitc/ai-learning-tutor)：场景定义、教学流程与交互原型。
- AI 日报与行业周报工作流维护：接手维护、质量控制与人机分工。
- 大模型评测实践：任务理解、质量判断与执行流程优化。

项目库还包含 AI 选题助手与从知序拆出的小知识库检索专项实践。工作案例为脱敏复盘，页面界面图为作品集重绘示意。

## 浏览与本地运行

[打开作品集网站](https://zuozhitc.github.io/ai-product-portfolio/)

网站由 GitHub Pages 从 main 分支根目录发布。可在仓库 Settings → Pages 查看实际发布状态与地址。

本地执行 `python -m http.server 8772 --bind 127.0.0.1`，打开 http://127.0.0.1:8772/ 。

## 文件与扩展

- `index.html`：首页、实践方法、关于我。
- `styles.css`：桌面与手机布局。
- `projects.js`：全部项目的内容数据源。
- `app.js`：分类筛选、案例详情和直达链接。
- `favicon.svg`：站点图标。
- 无构建依赖或第三方运行依赖。

在 `projects.js` 数组添加一条记录即可新增项目，不必更改页面布局：

```js
{
  id: 'new-project',
  category: 'personal', // work / personal / practice
  type: '个人产品',
  status: '原型阶段',
  selected: false, // true 同时出现在首页精选，建议保持 4 个精选
  icon: '◇',
  title: '面向问题的案例标题',
  shortTitle: '项目名称',
  summary: '问题与个人贡献简介',
  tags: ['需求分析', '交互设计'],
  evidence: '验证或产物',
  role: '本人实际职责',
  blocks: [
    {title: '问题与依据', text: '具体场景与依据'},
    {title: '我的决策', items: ['方案取舍']},
    {title: '产物与验证', text: '实际完成的结果'},
    {title: '复盘与下一步', text: '限制与后续方向'}
  ],
  note: '阶段与贡献边界',
  links: [{label: 'GitHub', url: 'https://github.com/用户名/仓库名'}],
  related: ['tutor'] // 关联现有项目 id，大项目与拆分案例可以互链
}
```

案例支持 `#case/项目id` 直接打开。新增项目后，分类列表和数量自动更新。公开链接只填写真实入口，工作资料不上传内部代码、题库、截图、配置与规则。


## 脱敏案例与可运行样例

- [日报与周报质量流程](docs/cases/report-quality.md)：现用本地版本核对、流程取舍与验证边界。
- [自动化采集任务恢复](docs/cases/batch-recovery.md)：已有产物跳过、未完成任务补跑与结果核验。
- `python -B examples/summary_gate_demo.py`：运行合成摘要的校验与有限重试示例。
- `python -B examples/batch_recovery_demo.py`：运行合成批次的恢复与产物检查示例。

以上示例为 2026-12-07 本次作品集补充时独立重写，只依赖 Python 标准库，不读取原项目、不调用外部服务。原始工作代码、配置、题库、报告与内部规则不在本仓库公开。
