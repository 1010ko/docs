# FuloMax 平台端 PRD

***

## 文档信息

| 属性         | 内容                    |
| ---------- | --------------------- |
| **文档版本**   | v4.0                  |
| **创建日期**   | 2026-05-18            |
| **最后更新**   | 2026-06-25            |
| **基准原型版本** | prototype-v2026.06.25 |
| **适用范围**   | FuloMax 平台端 (Admin)   |
| **文档类型**   | 产品需求文档 (PRD)          |

***

## 1. 平台端概述

### 1.1 规模统计

| 指标         | 数值                |
| ---------- | ----------------- |
| 页面总数       | 88                |
| 功能模块数      | 19                |
| 核心 JS 框架文件 | common.js (2902行) |

### 1.2 模块地图

| 序号 | 模块名称   | 页面数 | 核心页面                                                                                                                                                                                                                               |
| -- | ------ | --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1  | 仪表盘    | 1   | dashboard.html                                                                                                                                                                                                                     |
| 2  | 供应商管理  | 7   | suppliers.html, supplier-detail.html, supplier-form.html, supplier-circuit-breaker.html, supplier-linkage.html, supplier-performance.html, supplier-rating-config.html                                                             |
| 3  | 产品中心   | 10  | product-list.html, product-detail.html, product-form.html, product-audit.html, product-category.html, product-api.html, product-sales.html, product-supplier-link.html, product-auth-overview\.html, attribute-dictionary.html     |
| 4  | API产品  | 2   | api-product-detail.html, api-product-edit.html                                                                                                                                                                                     |
| 5  | 订单管理   | 3   | order-management.html, order-detail.html, order-monitor.html                                                                                                                                                                       |
| 6  | 分销商管理  | 8   | distributor-management.html, distributor-detail.html, distributor-form.html, distributor-levels.html, distributor-order-management.html, distributor-purchase-orders.html, distributor-recharge.html, customer-management.html |
| 7  | ~~代理商管理~~ | —   | ~~已删除：区域代理端已从原型中移除，代理商不再作为独立管理模块~~ |
| 8  | 佣金管理   | 1   | commission-management.html                                                                                                                                                                                                         |
| 9  | 分配分发管理 | 4   | allocation-rule-list.html, allocation-log.html, distribution-rules.html, distribution-log.html                                                                                                                                     |
| 10 | 结算管理   | 4   | settlements.html, settlement-rules.html, settlement-audit.html, operator-settlements.html                                                                                                                                          |
| 11 | 支付管理   | 7   | payment-channels.html, payment-channel-detail.html, payment-methods.html, payment-promotions.html, payment-risk.html, payment-routing.html, routing-monitor.html                                                                   |
| 12 | 熔断管理   | 1   | circuit-breaker.html                                                                                                                                                                                                               |
| 13 | 商城管理   | 7   | mall-orders.html, mall-order-detail.html, mall-products.html, mall-promotion.html, mall-home-config.html, mall-decoration.html, mall-list.html                                                                                     |
| 14 | 商户管理   | 4   | merchant-management.html, merchant-orders.html, merchant-order-detail.html, merchant-product-auth.html                                                                                                                             |
| 15 | 会员管理   | 2   | member-list.html, member-levels.html                                                                                                                                                                                               |
| 16 | 用户权限   | 4   | user-management.html, roles.html, permissions.html, operators.html                                                                                                                                                                 |
| 17 | 其他（通用） | 9   | financial-reports.html, inventory-management.html, fulfillment-monitor.html, notification.html, operation-log.html, params.html, reconciliation.html, globalization-config.html, health-score-rules.html, customer-management.html, recharge-management.html, refund-management.html, tag-library.html, website-overview.html, digital-report.html |
| 18 | 数字报表   | 1   | digital-report.html                                                                                                                                                                                                               |
| 19 | 广告投放管理 | 6   | ads-overview-new.html, ads-channels-new.html, ads-domains.html, ads-tracking-links-new.html, ads-templates.html, ads-template-create.html                                                                                          |

> 注：其他模块含10个页面，包含对账、财务、库存、履约监控、系统参数、全球化配置、健康评分等系统级功能。

### 1.3 页面布局统一规范

所有页面遵循统一的布局结构：

- **Header（顶部导航）**：Logo (FuloMax) → 通知图标(带Badge) → 语言切换(中文) → 管理员头像
- **Sidebar（侧边菜单）**：通过 `sidebar.js` 动态加载，由菜单配置驱动
- **Main Content（主内容区）**：
  - Page Header: 页面标题 + 副标题 + 操作按钮区
  - Content: 统计卡片 + 筛选栏(FilterBar) + 表格/数据区 + 分页组件
- **Modal（弹窗层）**：详情/编辑/确认等弹窗，统一使用 `modal-overlay` + `modal` 结构

***

## 2. 模块功能需求（EARS格式）

### 2.1 仪表盘 (Dashboard)

**页面**：`dashboard.html`

**功能概述**：平台首页KPI概览，聚合展示核心运营指标、待办事项、快捷操作入口和最近操作日志。

#### 2.1.1 核心数据卡片

| 卡片     | 数据字段                                        | 说明              |
| ------ | ------------------------------------------- | --------------- |
| 今日订单   | totalOrders, completedOrders, pendingOrders | 今日订单数/已处理/待处理   |
| 今日交易额  | totalAmount, refundAmount, netAmount        | 今日GMV/退款金额/净交易额 |
| 供应商健康度 | healthScore, trendPercent                   | 供给侧健康指数及趋势      |
| 库存预警   | warningLevel, outOfStock, lowStock          | 库存预警级别/售罄数/低库存数 |

**需求**：

- \[WHEN 管理员登录系统] 系统 SHALL 自动加载并展示仪表盘页面。
- \[WHEN 页面加载完成] 系统 SHALL 显示实时KPI数据卡片（今日订单、交易额、供应商健康度、库存预警）。
- \[WHEN 今日日期展示模块渲染] 系统 SHALL 根据当前时间动态显示日期与问候语（"早上好/下午好/晚上好，张经理"）。

#### 2.1.2 待办事项（Todo List）

| 待办项         | 跳转页面                  | 优先级标签 |
| ----------- | --------------------- | ----- |
| 未分配订单（12笔）  | order-management.html | 紧急    |
| 待审核商品（3款）   | product-audit.html    | 紧急    |
| 供应商资质过期（2家） | suppliers.html        | 紧急    |
| 对账差异待处理（5笔） | reconciliation.html   | 一般    |
| 结算单待确认（3笔）  | settlements.html      | 一般    |
| 熔断规则待复核（1条） | circuit-breaker.html  | 低     |

**需求**：

- \[WHEN 有待办事项存在] 系统 SHALL 在待办列表中以优先级（紧急/一般/低）分组展示各事项。
- \[WHEN 管理员点击待办项] 系统 SHALL 跳转至对应的处理页面。

#### 2.1.3 快捷操作

| 快捷操作  | 跳转                       | 图标色    |
| ----- | ------------------------ | ------ |
| 新增供应商 | supplier-form.html       | blue   |
| 创建商品  | product-form.html        | green  |
| 订单查询  | order-management.html    | orange |
| 对账管理  | reconciliation.html      | purple |
| 支付路由  | payment-routing.html     | blue   |
| 商户管理  | merchant-management.html | green  |
| 权限配置  | roles.html               | orange |
| 通知中心  | notification.html        | purple |

#### 2.1.4 商品销售TOP10 & 系统公告 & 最近操作

**需求**：

- \[WHEN 仪表盘渲染] 系统 SHALL 展示商品销售TOP10排行（含月销量、月交易额）。
- \[WHEN 有系统公告发布] 系统 SHALL 在前端展示公告标题、标签（紧急/系统/更新）和时间。
- \[WHEN 管理员执行操作] 系统 SHALL 记录并展示最近5条操作日志（含操作内容、时间戳）。

***

### 2.2 供应商管理

**页面**：`suppliers.html`, `supplier-detail.html`, `supplier-form.html`, `supplier-circuit-breaker.html`, `supplier-linkage.html`, `supplier-performance.html`, `supplier-rating-config.html`

**功能概述**：管理供应商全生命周期——准入、评级、健康度监控、熔断、绩效评估。

#### 2.2.1 供应商列表 (suppliers.html)

**页面头部**：

- 标题："供应商管理"
- 副标题："准入管理 · 健康度监控 · 绩效评级 · 供应商关系维护"

**统计卡片**：

| 卡片      | 关键数据                |
| ------- | ------------------- |
| 供给侧健康度  | 98.5%（↑2.3%）        |
| 分销侧增长率  | 15.2%（↑3.8%）        |
| 风险敞口规模  | ¥10,000（↓5.2%）      |
| 资金池结算余额 | ¥100,000（可用¥85,000） |

**主Tab标签**：

1. 供应商列表 (`switchMainTab('list')`)
2. 等级设置 (`switchMainTab('rating')`)
3. 健康评分规则 (`switchMainTab('health')`)

**筛选条件**：

- 供应商名称/ID（文本搜索）
- 行业筛选：通信运营商 / 视频平台 / 游戏厂商 / 音乐平台 / 数字权益
- 等级筛选：S级 / A级 / B级 / C级 / D级
- 状态筛选：正常(active) / 预警(warning) / 熔断(breaker) / 暂停(inactive)
- 履约率筛选：≥95% / 80%-95% / <80%

**操作按钮**：

- 新增供应商 (addSupplier)
- 批量冻结 (batchFreeze)
- 批量导出 (exportData)

**表格列**：选择框 / 供应商编号 / 名称 / 行业 / 等级(S/A/B/C/D) / 联系人 / 履约率 / 状态(正常/预警/熔断/暂停) / 操作(查看/编辑/冻结/删除)

**分页组件**：Pagination 组件，默认每页10条

**需求**：

- \[WHEN 管理员进入供应商管理页] 系统 SHALL 默认展示"供应商列表"Tab，显示统计卡片与供应商数据表。
- \[WHEN 管理员选择筛选条件并点击查询] 系统 SHALL 按条件（名称/行业/等级/状态/履约率）过滤供应商列表。
- \[WHEN 管理员点击重置] 系统 SHALL 清空所有筛选条件并恢复完整列表。
- \[WHEN 管理员点击新增供应商] 系统 SHALL 跳转至 supplier-form.html 创建页面。
- \[WHEN 管理员点击查看] 系统 SHALL 打开供应商详情弹窗或跳转至 supplier-detail.html。
- \[WHEN 管理员点击编辑] 系统 SHALL 打开供应商编辑弹窗（inline modal）。
- \[WHEN 管理员点击冻结] 系统 SHALL 弹出确认框："确定要冻结该供应商吗？"，确认后更新状态为"暂停"。
- \[WHEN 管理员点击批量冻结] 系统 SHALL 对选中供应商执行批量冻结操作。
- \[WHEN 管理员点击批量导出] 系统 SHALL 导出已选供应商数据为 Excel/CSV 文件。
- \[WHEN 管理员切换至等级设置Tab] 系统 SHALL 展示供应商评级配置页面。
- \[WHEN 管理员切换至健康评分规则Tab] 系统 SHALL 展示健康评分规则配置（含评分维度、权重、阈值等）。

#### 2.2.2 供应商详情 (supplier-detail.html)

**核心数据字段**：

- 基础信息：供应商编号、名称、行业、联系人、联系电话、邮箱、注册地址、注册时间、状态
- 评级信息：当前等级(S/A/B/C/D)、上次评级时间、评级历史
- 财务数据：结算余额、累计交易额、保证金
- 履约数据：整体履约率、近30天履约率、平均响应时间
- 熔断状态：是否已熔断、熔断原因、熔断时间

**Tab结构**：

1. 基础信息
2. 产品关联
3. 订单记录
4. 结算记录
5. 操作日志

**操作按钮**：编辑 / 冻结/解冻 / 调整等级 / 配置熔断规则

**需求**：

- \[WHEN 管理员查看供应商详情] 系统 SHALL 展示完整的基础信息、评级、财务、履约数据。
- \[WHEN 管理员点击编辑] 系统 SHALL 跳转至 supplier-form.html 编辑模式。
- \[WHEN 管理员执行冻结/解冻] 系统 SHALL 弹出确认框后变更供应商状态。
- \[WHEN 管理员点击调整等级] 系统 SHALL 弹出等级调整弹窗，允许选择新等级并填写调整原因。

#### 2.2.3 供应商表单 (supplier-form.html)

> **原型版本**: prototype-v2026.06.08/admin/supplier-form.html

**表单字段**：

**基本信息区**：

- 供应商名称（必填）
- **实体运营类型**（必填，下拉选择：个人 / 企业）— ⚠️ 切换时动态切换下方资质区域
- **所属行业**（必填，下拉选择：通信运营商 / 视频平台 / 游戏厂商 / 音乐平台 / 数字权益 / 实物商品 / 其他）
- **合作类型**（必填，下拉选择：自主操作 / 平台运营操作）
- 注册地址

> **⚠️ 资质信息区（根据实体运营类型条件显示）**：
>
> **当选择「个人」时显示**：
>
> - 证件姓名（必填）
> - 身份证号（必填，18位）
>
> **当选择「企业」时显示（默认）**：
>
> - 统一社会信用代码（必填，18位）
> - 营业执照号
> - 税号
>
> **交互规则**：
>
> 1. 默认选中「企业」，展示企业资质字段
> 2. 切换为「个人」时，企业资质区折叠隐藏，个人证件区展开
> 3. 切换时已填写数据保留不清空
> 4. 提交时仅校验当前可见区域的必填字段

**联系人信息区**：

- 联系人（必填）
- 联系电话（必填）
- 联系邮箱
- 备用联系人
- 备用电话

**供货配置区**：

- **供货模式**（必填，下拉选择：直连API / 卡密导入 / 混合）
- **供货方式**（必填，下拉选择：API商品 / 正常商品）

**结算与评级区**：

- 初始等级（S/A/B/C/D）
- 结算周期（T+0/T+7/T+15/T+30）
- 保证金金额

**银行信息区**：

- 开户银行
- 银行账号
- 银行户名

**其他**：

- 备注

**需求**：

- \[WHEN 管理员创建新供应商] 系统 SHALL 提供完整的表单，所有必填字段校验通过后方可提交。
- \[WHEN 管理员编辑已有供应商] 系统 SHALL 预填当前数据并允许修改。
- \[WHEN 表单验证失败] 系统 SHALL 高亮错误字段并显示提示信息。
- \[WHEN 提交成功] 系统 SHALL 显示 Toast 提示并跳转回供应商列表页。

#### 2.2.4 供应商熔断配置 (supplier-circuit-breaker.html)

**功能**：为单个供应商配置熔断规则。

**核心字段**：

- 熔断启用开关（toggle）
- 熔断类型：失败率 / 延迟 / 错误率 / 库存不足
- 阈值配置：阈值百分比、时间窗口（秒/分钟）
- 半开状态探测配置
- 恢复策略（手动/自动）

**需求**：

- \[WHEN 管理员配置供应商熔断] 系统 SHALL 提供独立的熔断规则配置页面。
- \[WHEN 供应商触发熔断条件] 系统 SHALL 自动将该供应商标记为"熔断"状态，停止新订单分配。
- \[WHEN 管理员手动操作] 系统 SHALL 支持手动开启/关闭熔断，并提供半开状态探测功能。

#### 2.2.5 供应商联动管理 (supplier-linkage.html)

**功能**：管理供应商之间的联动关系（主选/备选/替代关系）。

**核心数据字段**：

- 主供应商 / 备选供应商
- 联动触发条件
- 切换优先级
- 状态（启用/停用）

**需求**：

- \[WHEN 主供应商不可用] 系统 SHALL 根据联动规则自动切换到备选供应商。
- \[WHEN 管理员配置联动规则] 系统 SHALL 支持设置触发条件（熔断/库存不足/超时）和切换优先级。

#### 2.2.6 供应商绩效管理 (supplier-performance.html)

**核心指标**：

- 履约率趋势（日/周/月）
- 响应时间趋势
- 质量评分（成功率）
- 投诉/退货率
- 综合绩效评分

**图表**：折线图（履约率趋势）、柱状图（各供应商对比）

**需求**：

- \[WHEN 管理员查看供应商绩效] 系统 SHALL 以可视化图表展示各供应商的多维度绩效指标。
- \[WHEN 管理员选择时间范围] 系统 SHALL 支持按日/周/月切换数据粒度。

#### 2.2.7 供应商评级配置 (supplier-rating-config.html)

**核心配置项**：

- 评级维度：履约率权重、响应时间权重、质量评分权重、交易规模权重
- 等级阈值：S级（≥90分）、A级（80-89分）、B级（70-79分）、C级（60-69分）、D级（<60分）
- 评级周期：月度/季度
- 自动降级规则

**需求**：

- \[WHEN 管理员配置评级规则] 系统 SHALL 提供各维度权重和等级阈值的配置界面。
- \[WHEN 评级周期到达] 系统 SHALL 自动触发供应商评级计算，并根据配置的降级规则更新等级。

***

### 2.3 产品中心

**页面**：`product-list.html`, `product-detail.html`, `product-form.html`, `product-audit.html`, `product-category.html`, `product-api.html`, `product-sales.html`, `product-supplier-link.html`, `product-auth-overview.html`, `attribute-dictionary.html`

**功能概述**：管理SPU/SKU产品全生命周期——创建、审核、上架/下架、分类管理、API接入、销售数据、供应商关联。

#### 2.3.1 产品列表 (product-list.html) <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;margin-left:4px;">20</span>

**Tab结构**：

1. 产品列表 Tab
2. 分类管理 Tab
3. API产品 Tab

**产品列表Tab - 统计卡片**：

- 全部商品数 / 已上架 / 待审核 / 待上架 / 已下架

**筛选条件**：

- 搜索关键字（名称/SPU编码）
- 分类筛选
- 状态筛选：全部 / 已上架 / 待审核 / 待上架 / 已下架

**操作按钮**：

- 创建商品 → product-form.html
- 批量上架 (batchPublishProducts)
- 批量下架 (batchUnpublishProducts)
- 批量导出

**表格列**：选择框 / 图片 / 商品名称+子名称 / 分类 / 成本价 / 批发价 / 销售价 / 库存 / 状态(已上架/待审核/待上架/已下架) / 操作(上架/下架 切换 / 查看 / 编辑)

**SPU数据结构**：

```
{ id, name, subName, category, brand, template, description, tags, 
  cost, wholesale, sale, stock, status, createTime, markets[] }
```

**SKU数据结构**：

```
{ market, desc, sku, spec, cost, basePrice, wholesale, sale, stock, 
  warn, limit, status }
```

**产品供应商关联数据**：

```
{ name, role(主选/备选), contact, phone, price(协议价/市场价), 
  skus, supplyStock, status(合作中/已暂停) }
```

**产品操作日志**：

```
{ time, operator, type(创建/编辑/上架/同步), content }
```

**需求**：

- \[WHEN 管理员进入产品列表页] 系统 SHALL 默认展示"产品列表"Tab，含统计卡片和产品数据表。
- \[WHEN 管理员点击创建商品] 系统 SHALL 跳转至 product-form.html。
- \[WHEN 管理员点击上架/下架] 系统 SHALL 弹出确认框，确认后切换商品上下架状态。
- \[WHEN 管理员点击查看] 系统 SHALL 跳转至 product-detail.html。
- \[WHEN 管理员点击编辑] 系统 SHALL 打开两步向导弹窗（step1: SPU基础信息 + 目标市场 → step2: 按地区SKU配置）。
- \[WHEN 管理员点击批量上架/下架] 系统 SHALL 对选中商品执行批量状态变更。
- \[WHEN 筛选条件变更] 系统 SHALL 按关键词/分类/状态过滤产品列表。

#### 2.3.2 产品详情 (product-detail.html)

**Tab结构**：

- 基本信息 Tab
- SKU管理 Tab
- 供应商关联 Tab
- 销售数据 Tab
- 操作日志 Tab

**基本信息卡片**：SPU编码、商品名称、分类、品牌、描述、标签、成本价、批发价、销售价、库存总量、状态、创建时间

**供应商关联表**：供应商名称、角色(主选/备选)、联系人、联系电话、供货价格类型、关联SKU、供应库存、合作状态

**需求**：

- \[WHEN 管理员查看商品详情] 系统 SHALL 以多Tab结构展示完整的商品信息。
- \[WHEN 管理员查看SKU管理Tab] 系统 SHALL 列出该SPU下所有SKU（含各地区配置）。
- \[WHEN 管理员查看供应商关联Tab] 系统 SHALL 展示主选/备选供应商及供货详情。
- \[WHEN 管理员查看操作日志Tab] 系统 SHALL 以时间线形式展示商品的操作历史。

#### 2.3.3 产品表单 (product-form.html)

**编辑弹窗两步向导**：

- Step 1（基础信息）：SPU通用属性 + 目标市场选择
  - 商品名称（必填，最长80字）
  - 所属分类（必填，下拉选择）
  - 品牌
  - 关联模板（数字礼品卡/订阅服务/游戏充值）
  - 商品描述（最长200字）
  - 商品标签（逗号分隔）
  - 目标市场：🇨🇳中国大陆/🇺🇸美国/🇯🇵日本/🇪🇺欧洲/🇰🇷韩国/🌏东南亚
- Step 2（按地区配置）：为每个选中市场生成独立配置Tab
  - SKU编码、规格描述、成本价、基准价、批发价、销售价、库存、预警阈值、限购数量、状态

**需求**：

- \[WHEN 管理员创建商品] 系统 SHALL 提供两步向导流程。
- \[WHEN 管理员进入Step1] 系统 SHALL 强制校验商品名称、分类和至少一个目标市场。
- \[WHEN 管理员选择目标市场后进入Step2] 系统 SHALL 为每个选中的市场生成独立Tab页签。
- \[WHEN 管理员配置各市场SKU] 系统 SHALL 允许独立设置价格、库存等参数。
- \[WHEN 所有必填字段校验通过] 系统 SHALL 允许保存并提交审核。

#### 2.3.4 产品审核 (product-audit.html)

**功能**：审核待上架商品。

**表格列**：商品名称 / SPU编码 / 分类 / 提交人 / 提交时间 / 状态(待审核/审核通过/审核拒绝) / 操作(通过/拒绝/查看详情)

**需求**：

- \[WHEN 有新商品提交审核] 系统 SHALL 在审核列表中显示待审核商品。
- \[WHEN 管理员审核通过] 系统 SHALL 将商品状态从"待审核"变更为"待上架"或"已上架"。
- \[WHEN 管理员审核拒绝] 系统 SHALL 要求填写拒绝原因，状态变更为"已拒绝"。
- \[WHEN 管理员查看详情] 系统 SHALL 展示完整商品信息供审核参考。

#### 2.3.5 产品分类管理 (product-category.html)

**核心功能**：树形分类结构管理，支持添加/编辑/删除分类、拖拽排序。

**需求**：

- \[WHEN 管理员管理产品分类] 系统 SHALL 提供树形分类结构（多级分类支持）。
- \[WHEN 管理员添加分类] 系统 SHALL 支持设置分类名称、上级分类、排序号。
- \[WHEN 管理员删除分类] 系统 SHALL 校验该分类下无关联产品方可删除。

#### 2.3.6 产品API管理 (product-api.html)

**功能**：管理产品的API接入配置（供下游分销商/代理商调用）。

**需求**：

- \[WHEN 管理员配置API] 系统 SHALL 支持为产品生成API Key、设置访问权限和调用频率限制。

#### 2.3.7 产品销售数据 (product-sales.html)

**核心图表**：销售趋势图、分类销售占比（饼图）、地域销售分布（热力图）

**需求**：

- \[WHEN 管理员查看销售数据] 系统 SHALL 以多维度图表展示产品销售情况。

#### 2.3.8 产品供应商关联 (product-supplier-link.html)

**功能**：批量管理产品与供应商的关联关系。

**需求**：

- \[WHEN 管理员关联供应商] 系统 SHALL 支持为产品选择主选/备选供应商并设置供货价格类型。

#### 2.3.9 产品授权概览 (product-auth-overview\.html)

**功能**：查看产品对各商户/渠道的授权状态。

**需求**：

- \[WHEN 管理员查看授权概览] 系统 SHALL 展示各产品在不同商户/渠道的授权状态。

#### 2.3.10 属性字典 (attribute-dictionary.html)

**功能**：管理产品SPU/SKU的属性字典（如规格、颜色、地区等可枚举属性）。

**需求**：

- \[WHEN 管理员管理属性字典] 系统 SHALL 支持添加/编辑/删除属性项，并与产品分类关联。

***

### 2.4 API产品 <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;margin-left:4px;">21</span>

**页面**：`product-api.html`, `api-product-detail.html`, `api-product-edit.html`

**功能概述**：管理API化产品的详情与编辑，供外部系统通过API接入。

> ⚠️ **重要说明（2026-05-19 业务确认）**：API商品与普通商品**不需要合并**，两者完全不同：
>
> - **普通商品**：涉及线下业务，价格和库存波动大，需运营每日维护变更
> - **API商品**：有API接入能力的企业专用，价格稳定，直连对方系统实时同步库存
>   两类产品独立维护，API商品由商户通过API方式接入。

**需求**：

- \[WHEN 管理员查看API产品详情] 系统 SHALL 展示API接入信息（Endpoint、Method、认证方式、请求/响应格式）。
- \[WHEN 管理员编辑API产品] 系统 SHALL 提供API产品配置编辑表单（含接口参数、限流策略、定价模式）。

***

### 2.5 订单管理

**页面**：`order-management.html`, `order-detail.html`, `order-monitor.html`

**功能概述**：订单全生命周期管理——查询、分配、履约跟踪、监控告警。

#### 2.5.1 订单列表 (order-management.html)

**统计卡片**：今日订单数 / 交易额 / 待分配订单 / 异常订单

**筛选条件**：

- 订单号 / 商品名称（文本搜索）
- 订单来源：全部 / 经营方(分销商) / 商城用户 / 经营方(区域代理)
- 分配状态：全部 / 已分配 / 未分配
- 订单状态：全部 / 未分配 / 已分配 / 已发货 / 待完成 / 已完成
- 日期范围：开始日期 \~ 结束日期

**表格列**：选择框 / 订单号 / 商品名称 / 销售金额 / 订单来源 / 分配状态(已分配/未分配) / 履约供应商 / 订单状态 / 下单时间 / 完成时间 / 操作(查看)

**订单来源类型**：

- 经营方（分销商）
- 商城用户
- 经营方（区域代理）

**需求**：

- \[WHEN 管理员进入订单管理页] 系统 SHALL 展示订单列表及统计卡片。
- \[WHEN 管理员筛选订单] 系统 SHALL 支持按订单号/商品名/来源/分配状态/订单状态/日期范围多条件组合筛选。
- \[WHEN 管理员点击查看] 系统 SHALL 打开订单详情弹窗（orderDetailModal）。
- \[WHEN 管理员点击导出] 系统 SHALL 支持导出订单数据为 Excel 文件。

#### 2.5.2 订单详情 (order-detail.html / orderDetailModal)

**详情弹窗结构**：

| 分区   | 内容                    |
| ---- | --------------------- |
| 订单信息 | 订单号、状态、来源、下单时间、完成时间   |
| 商品信息 | 商品名称、SPU/SKU、数量、单价、金额 |
| 买家信息 | 买家ID/名称、联系方式          |
| 分配信息 | 分配状态、履约供应商、分配时间       |
| 支付信息 | 支付方式、支付金额、支付时间、支付状态   |
| 履约信息 | 履约状态、卡密/交付内容、交付时间     |
| 操作记录 | 时间线展示订单操作历史           |

**需求**：

- \[WHEN 管理员查看订单详情] 系统 SHALL 在弹窗中分区展示订单完整信息。
- \[WHEN 订单有履约记录] 系统 SHALL 展示履约供应商、交付内容和时间。

#### 2.5.3 订单监控 (order-monitor.html)

**功能**：实时监控订单处理状态、异常订单告警、履约超时预警。

**核心面板**：

- 实时订单流水
- 异常订单列表（超时未分配、履约失败、退款争议）
- 履约时效监控图表

**需求**：

- \[WHEN 订单出现异常] 系统 SHALL 在监控面板中高亮显示，并支持告警通知。
- \[WHEN 管理员查看监控面板] 系统 SHALL 实时展示订单流水和异常订单。

***

### 2.6 分销商管理

**页面**：`distributor-management.html`, `distributor-detail.html`, `distributor-form.html`, `distributor-levels.html`, `distributor-order-management.html`, `distributor-purchase-orders.html`, `distributor-recharge.html`

**功能概述**：管理分销商全生命周期——准入审核、信息管理、等级设置、订单管理、采购订单管理、充值审核。

#### 2.6.1 分销商列表 (distributor-management.html)

**统计卡片**：总分销商数 / 活跃分销商 / 待审核 / 暂停/冻结

**筛选**：名称/ID、等级、状态(正常/暂停/冻结/待审核)

**表格列**：分销商编号 / 名称 / 等级 / 联系人 / 电话 / 累计交易额 / 状态 / 注册时间 / 操作

**操作按钮**：新增 / 批量审核 / 批量导出

**需求**：

- \[WHEN 管理员查看分销商列表] 系统 SHALL 展示分销商数据及关键统计指标。
- \[WHEN 管理员新增分销商] 系统 SHALL 跳转至 distributor-form.html。
- \[WHEN 管理员执行审核操作] 系统 SHALL 支持通过/拒绝分销商申请。

#### 2.6.2 分销商详情 (distributor-detail.html)

**核心字段**：分销商编号、名称、等级、联系人、电话、邮箱、地址、累计交易额、佣金余额、注册时间、状态

**Tab**：基础信息 / 订单记录 / 佣金记录 / 结算记录

#### 2.6.3 分销商表单 (distributor-form.html)

**表单字段**：名称（必填）、联系人（必填）、电话（必填）、邮箱、等级、地址、备注

#### 2.6.4 分销商审核 (distributor-audit.html)

**功能**：审核待批准的分销商申请。

**操作**：通过（状态→正常）/ 拒绝（填写拒绝原因）/ 查看详情

#### 2.6.5 分销商订单 (distributor-orders.html)

**功能**：查看特定分销商的所有订单记录。

***

### 2.7 广告投放管理

**页面**：`ads-overview-new.html`, `ads-channels-new.html`, `ads-domains.html`, `ads-tracking-links-new.html`, `ads-templates.html`, `ads-template-create.html`

**功能概述**：管理全平台广告投放活动——渠道管理、域名配置、追踪链接创建、投放模板创建与复用、投放数据概览。

#### 2.7.1 投放概览 (ads-overview-new.html)

**功能**：投放数据统计概览，环比变化追踪，各渠道投放效果对比与多维度数据分析。

#### 2.7.2 渠道管理 (ads-channels-new.html)

**功能**：管理广告投放渠道，包括内置渠道和第三方渠道的配置、状态监控与费率管理。

#### 2.7.3 域名配置 (ads-domains.html)

**功能**：管理广告投放域名，配置域名类型与应用类型映射关系，支持批量导入。

#### 2.7.4 投放链接 (ads-tracking-links-new.html)

**功能**：创建和管理UTM追踪参数，生成带完整参数的投放长链与短链，支持批量创建。

#### 2.7.5 投放模板管理 (ads-templates.html)

**功能**：管理多渠道广告投放模板，支持网站/APP双产品形态模板的创建、编辑、复用与删除。

#### 2.7.6 创建投放模板 (ads-template-create.html)

**功能**：可视化创建广告投放模板，支持多渠道配置与参数预设，提供预览与保存功能。

***

### 2.8 佣金管理

**页面**：`commission-management.html`

**功能概述**：管理佣金计算、发放和审核。佣金规则配置、审核、日志和全局设置功能已整合到佣金管理页面内（以Tab/弹窗形式实现），不再作为独立页面。

#### 2.8.1 佣金管理 (commission-management.html)

**核心数据**：佣金单号、关联订单、分销商、佣金金额、计算方式、状态、创建时间

**功能**：佣金列表展示、佣金规则配置(Tab)、佣金审核(Tab)、佣金日志(Tab)、全局设置(Tab)

**需求**：

- \[WHEN 管理员管理佣金] 系统 SHALL 在佣金管理页面中以Tab结构提供规则配置、审核、日志和设置功能。
- \[WHEN 管理员配置佣金规则] 系统 SHALL 支持多维度佣金计算规则（固定比例/阶梯比例/固定金额）。
- \[WHEN 管理员审核佣金] 系统 SHALL 支持通过/拒绝/批量审核操作。

***

### 2.9 分配分发管理

**页面**：`allocation-rule-list.html`, `allocation-log.html`, `distribution-rules.html`, `distribution-log.html`

**功能概述**：管理和监控订单的分配规则与分发规则。

#### 2.9.1 分配规则列表 (allocation-rule-list.html)

**统计卡片**：规则总数(8) / 已启用(6) / 已禁用(2) / 优先级层级(3)

**筛选**：搜索规则名称/描述、状态（已启用/已禁用）

**表格列**：选择框 / 规则名称 / 分配方式 / 优先级 / 最近分配时间 / 启用/禁用(Toggle) / 最后更新 / 操作

**操作按钮**：新建规则 / 批量启用/禁用

**需求**：

- \[WHEN 管理员管理分配规则] 系统 SHALL 提供规则的创建、编辑、启用/禁用和优先级管理功能。
- \[WHEN 订单到达] 系统 SHALL 根据优先级匹配分配规则，确定履约供应商。
- \[WHEN 管理员切换规则启用状态] 系统 SHALL 通过 Toggle Switch 即时切换并提示结果。

#### 2.9.2 分配日志 (allocation-log.html)

**功能**：记录每次订单分配的详细日志（订单号、分配规则、分配结果、时间）。

#### 2.9.3 分发规则 (distribution-rules.html)

**功能**：管理商品/订单向下游渠道的分发规则。

#### 2.9.4 分发日志 (distribution-log.html)

**功能**：记录分发操作的详细日志。

***

### 2.10 结算管理

**页面**：`settlements.html`, `settlement-rules.html`, `settlement-audit.html`

**功能概述**：管理供应商结算——结算单生成、审核流、付款跟踪。

#### 2.10.1 结算列表 (settlements.html)

**页面副标题**："供应商结算 · 审核流管理 · 付款跟踪"

**统计卡片（结算状态流转）**：

| 状态                       | 说明             |
| ------------------------ | -------------- |
| 待提交申请 (pending-submit)   | 2笔，待提交金额 ¥0.00 |
| 已接收 (received)           | 2笔，待审核金额 ¥0.00 |
| 财务审核中 (financial-review) | N笔             |
| 待付款 (pending-payment)    | N笔             |
| 已付款 (paid)               | N笔             |

**表格筛选**：

- 结算单号 / 供应商（文本搜索）
- 状态筛选（下拉）
- 日期范围

**表格列**：结算单号 / 供应商 / 结算金额 / 结算周期 / 状态 / 创建时间 / 操作

**结算状态流**：

```
待提交申请 → 已接收 → 财务审核中 → 待付款 → 已付款
```

**详情弹窗结构**：

- 结算信息：结算单号、供应商、金额、周期、状态
- 结算明细：关联订单数、产品明细
- 审核流程：时间线展示（财务审核→审批→付款）
- 付款信息：付款方式、付款时间、付款凭证

**需求**：

- \[WHEN 系统生成结算单] 系统 SHALL 按结算周期自动汇总供应商交易数据，生成待提交的结算单。
- \[WHEN 供应商提交结算申请] 系统 SHALL 将状态从"待提交申请"变更为"已接收"。
- \[WHEN 财务人员审核] 系统 SHALL 支持审核通过（进入待付款）或退回（备注原因）。
- \[WHEN 结算单进入待付款状态] 系统 SHALL 支持发起付款操作，支付完成后状态变更为"已付款"。
- \[WHEN 管理员查看结算详情] 系统 SHALL 以时间线形式展示结算审核流程的每个环节。

#### 2.10.2 结算规则 (settlement-rules.html)

**核心配置**：

- 结算周期（T+0 / T+7 / T+15 / T+30，均以 UTC+8 基准时刻触发）
- 结算方式（按订单汇总 / 按周期汇总）
- 最低结算金额
- 结算币种
- 手续费配置
- **结算基准时区：UTC+8（Asia/Shanghai），全平台统一**

#### 2.10.3 结算审核 (settlement-audit.html)

**功能**：财务审核结算单，支持批量审核和驳回。

#### 2.10.4 \[61] 经营方结算管理 (operator-settlements.html)

**功能概述**：\[61] 管理区域代理与分销商的佣金结算——结算单审核、付款跟踪、状态流转。与供应商结算（2.10.1）并行，共同构成 J6 结算系统的核心模块。

**页面副标题**："区域代理、分销商佣金结算管理 · 审核流程 · 付款跟踪"

**统计卡片（6列）**：

| 卡片    | 图标色 | 指标            | 说明                 |
| ----- | --- | ------------- | ------------------ |
| 待审核申请 | 蓝色  | 8 笔           | 经营方已提交结算申请，等待管理员初审 |
| 审核中   | 橙色  | 5 笔           | 已进入财务审核流程，待审批人操作   |
| 待付款   | 紫色  | 12 笔          | 审核通过，等待财务发起付款      |
| 已到账   | 绿色  | 156 笔         | 已完成付款，资金已到账经营方账户   |
| 已驳回   | 红色  | 3 笔           | 审核驳回，需经营方修正后重新提交   |
| 佣金总额  | 青色  | ¥1,196,000.00 | 本季度累计佣金结算总额        |

**Tab 切换**：

| Tab  | data-tab    | 数量  | 说明                   |
| ---- | ----------- | --- | -------------------- |
| 全部   | all         | 184 | 展示所有类型结算单（默认视图）      |
| 区域代理 | agent       | 42  | 仅展示区域代理的月度佣金/季度奖金结算单 |
| 分销商  | distributor | 142 | 仅展示分销商的销售佣金/推广奖励结算单  |

**筛选栏（5维度）**：

- 搜索框：支持模糊搜索结算单号(OP-STL-xxxxx)或经营方名称
- 经营方下拉：分组展示 — 区域代理组(4家) / 分销商组(5家常用+更多)
- 状态下拉：待审核 / 审核中 / 待付款 / 已到账 / 已驳回（5种状态）
- 日期范围：开始日期 \~ 结束日期（双 date input）
- 操作按钮：重置 / 查询

**表格列（9列）**：
结算单号 / 经营方类型 / 经营方名称 / 结算金额 / 佣金类型 / 申请时间 / 收款账户 / 状态 / 操作

**结算状态机**：

```
待审核(pending) → 审核中(reviewing) → 待付款(wait_pay) → 已到账(paid)
                      ↘ 已驳回(rejected) —— 可重新提交→回到待审核
```

**业务规则**：

- **区域代理佣金**：按代理区域订单流水阶梯计算（月流水<¥50万→10% / ¥50-200万→15% />¥200万→20%）
- **分销商佣金**：按采购订单金额 × 商品佣金比例计算
- **结算周期**：默认 T+7（**每周一 00:00 UTC+8 汇总上周结算单**），可配置为 T+0/T+15/T+30。所有结算周期均以 **UTC+8（北京时间）** 为统一基准时区，不按区域本地时间分别结算
- **结算汇率快照**：结算触发时刻锁定 Bloomberg BFIX 定盘价作为本周期统一结算汇率，T+7 冻结期内汇率波动由平台承担
- **最低结算金额**：¥500.00（未达到则累计至下一周期，外币金额按结算快照汇率折算）

> ⚠️ **重要业务规则（2026-06-01 确认）**：佣金结算采用统一时区机制。全球 8+ 国家区域代理商、分销商的佣金均以同一 UTC+8 基准时刻的汇率为准，确保跨区域结算公平性。

**权限控制**：

- **普通管理员**：查看列表、查看详情、开始审核
- **财务审核员**：审核通过/驳回操作权限
- **财务主管**：确认付款操作权限
- **超级管理员**：全部操作 + 结算规则配置

**需求**：

- \[WHEN 经营方提交结算申请] 系统 SHALL 生成待审核状态的结算单，展示在列表中。
- \[WHEN 管理员开始审核] 系统 SHALL 将状态从"待审核"变更为"审核中"，记录审核人。
- \[WHEN 财务人员审核通过] 系统 SHALL 支持将状态变更为"待付款"。
- \[WHEN 财务人员驳回] 系统 SHALL 要求填写驳回原因，状态变更为"已驳回"。
- \[WHEN 结算单进入待付款状态] 系统 SHALL 支持发起付款操作，完成后状态变更为"已到账"。
- \[WHEN 管理员按类型筛选] 系统 SHALL 支持 Tab 切换（全部/区域代理/分销商）快速过滤。

***

### 2.11 支付管理

**页面**：`payment-channels.html`, `payment-channel-detail.html`, `payment-methods.html`, `payment-promotions.html`, `payment-risk.html`, `payment-routing.html`, `routing-monitor.html`

**功能概述**：管理支付渠道、支付方式、支付路由、支付风控和支付促销。

#### 2.11.1 支付渠道 (payment-channels.html)

**页面副标题**："多渠道管理 · 费率对比 · 路由权重配置 · 健康监控"

**筛选**：搜索渠道名称 / 类型 / 国家 / 币种 / API类型 / 状态(已启用/已停用)

**表格列**：

- 渠道信息（Icon + 名称 + 描述）
- API类型
- 支持国家
- 支持币种
- 交易量(TPS)
- 成功率
- 响应时间
- 费率
- 结算周期
- 健康状态
- 路由权重
- 状态（启用/停用）
- 操作

**渠道Icon样式**：alipay, wechat, unionpay, card, bank, crypto, applepay, paypal

**操作按钮**：新建渠道 / 批量导入 / 导出

**需求**：

- \[WHEN 管理员管理支付渠道] 系统 SHALL 提供渠道列表、新建、编辑、启用/停用功能。
- \[WHEN 管理员查看渠道] 系统 SHALL 展示渠道费率、成功率、响应时间、健康状态等关键指标。
- \[WHEN 管理员设置路由权重] 系统 SHALL 支持在线调整各渠道的路由权重。

#### 2.11.2 支付渠道详情 (payment-channel-detail.html)

**核心字段**：渠道编号、名称、类型、API配置、费率结构、支持国家/币种、交易限额、健康指标历史

#### 2.11.3 支付方式 (payment-methods.html)

**功能**：管理支付方式（如微信支付/支付宝/银行卡/Apple Pay等）及其与渠道的映射关系。

#### 2.11.4 支付促销 (payment-promotions.html)

**功能**：管理支付相关促销活动（满减、折扣、立减等）。

#### 2.11.5 支付风控 (payment-risk.html)

**功能**：支付风控规则配置——单笔限额、日累计限额、风控策略、黑名单管理。

#### 2.11.6 支付路由 (payment-routing.html)

**功能**：配置智能支付路由规则——按金额、按渠道费率、按成功率、按地域自动选择最优支付渠道。

#### 2.11.7 路由监控 (routing-monitor.html)

**功能**：监控支付路由的执行效果——各渠道分流比例、成功率对比、响应时间对比。

***

### 2.12 熔断管理

**页面**：`circuit-breaker.html`

**功能概述**：全局订单熔断机制配置——规则配置、自动/手动熔断、系统稳定性保护。

**页面副标题**："熔断规则配置 · 自动/手动熔断 · 保护系统稳定性"

**Tab结构**：

1. 熔断规则 Tab
2. 熔断记录 Tab
3. 恢复记录 Tab

**熔断规则核心字段**：

| 指标类型         | 颜色标识   | 说明           |
| ------------ | ------ | ------------ |
| 失败率 (fail)   | Red    | 订单失败比例超过阈值触发 |
| 延迟 (latency) | Yellow | 平均响应时间超过阈值触发 |
| 错误率 (error)  | Purple | 系统错误比例超过阈值触发 |
| 库存不足 (stock) | Blue   | 库存预警触发熔断     |

**熔断规则配置**：

- 规则名称
- 应用范围（全局/按供应商/按产品）
- 指标类型
- 阈值百分比/绝对值
- 时间窗口
- 半开状态探测间隔
- 最大熔断时长
- 恢复策略（自动/手动）

**需求**：

- \[WHEN 系统检测到指标超过熔断阈值] 系统 SHALL 自动触发熔断，停止新订单分配给受影响的目标。
- \[WHEN 熔断进入半开状态] 系统 SHALL 以探测请求测试目标可用性，成功后自动恢复。
- \[WHEN 管理员手动操作] 系统 SHALL 支持手动熔断、手动恢复、调整规则。
- \[WHEN 熔断事件发生] 系统 SHALL 记录完整的熔断日志（触发时间、触发指标、阈值、处理结果）。

***

### 2.13 商城管理

**页面**：`mall-orders.html`, `mall-order-detail.html`, `mall-products.html`, `mall-promotion.html`, `mall-home-config.html`, `mall-decoration.html`, `mall-list.html`

**功能概述**：管理自营商城——订单处理、商品管理、优惠券管理、首页配置、商城装修、装修方案管理。

#### 2.13.1 商城订单 (mall-orders.html)

**Tab结构**：

1. 全部订单
2. 售后订单

**统计卡片**：今日订单 / 交易额 / 待发货 / 售后中

**筛选条件**：订单号/商品名 / 订单类型(普通/售后) / 支付方式 / 状态 / 日期

**订单状态**：已支付(paid) / 待发货(pending) / 已发货(shipped) / 处理中(processing) / 已完成(completed) / 已取消(cancelled) / 退款中(refunding) / 争议中(disputing) / 已退款(refunded)

**表格列**：订单号 / 买家 / 商品信息(缩略图+名称) / 订单类型 / 金额 / 支付方式 / 状态 / 下单时间 / 操作

**需求**：

- \[WHEN 管理员管理商城订单] 系统 SHALL 支持全部订单和售后订单两个Tab的独立管理。
- \[WHEN 管理员处理订单] 系统 SHALL 支持查看详情、发货、退款处理等操作。
- \[WHEN 用户发起售后] 系统 SHALL 在售后订单Tab中显示退款/退货/争议订单。

#### 2.13.2 商城订单详情 (mall-order-detail.html)

**详情结构**：

- 订单信息：订单号、状态、类型、金额、时间
- 买家信息：用户ID、昵称、联系方式
- 商品信息：商品名称、SKU、数量、单价
- 支付信息：支付方式、支付时间、交易流水号
- 物流/交付信息：交付方式、交付状态、卡密/凭证
- 售后信息（如有）：售后类型、退款金额、处理进度

#### 2.13.3 商城商品 (mall-products.html)

**功能**：管理自营商城展示的商品（选择平台商品上架到商城、设置商城专属价格、库存同步）。

#### 2.13.4 优惠券管理 (mall-promotion.html)

**功能**：管理商城优惠券——优惠券创建、发放、核销与过期管理。

#### 2.13.5 商城首页配置 (mall-home-config.html)

**功能**：配置商城首页布局——Banner、推荐商品、分类导航、专题活动。

#### 2.13.6 商城装修 (mall-decoration.html)

**功能**：商城装修编辑器——页面模板选择、组件拖拽布局、样式配置、商城预览模式。

#### 2.13.7 装修方案管理 (mall-list.html)

**功能**：管理商城装修方案列表——方案创建、编辑、删除、发布、版本管理。

***

### 2.14 商户管理

**页面**：`merchant-management.html`, `merchant-orders.html`, `merchant-detail.html`, `merchant-product-auth.html`

**功能概述**：管理接入平台的商户——商户是商务合作-资源互换的合作方，只提供API商品及订单支付，结算由双方线下完成。商户与分销商的本质区别：①分销商在平台内完成采购、支付、佣金全链路；②商户仅接入API商品，订单和支付由我方处理，结算由双方线下对账完成。

> ⚠️ **重要说明（2026-05-19 业务确认）**：商户管理 (merchant-management) 与分销商管理 (distributor-management) 是两个独立模块，虽然都属于分发渠道体系，但业务模式完全不同：
>
> - **分销商**：平台分销体系成员，在平台内完成采购→支付→佣金全链路
> - **商户**：商务合作-资源互换合作伙伴，仅接入API商品，订单支付由平台处理，结算由双方线下对账（API接入适合大型企业，价格稳定，直连对方库存）

#### 2.14.1 商户列表 (merchant-management.html)

**统计卡片**：商户总数 / 活跃商户 / 待审核 / 暂停商户

**筛选**：商户名称/ID、类型、状态

**表格列**：商户编号 / 名称 / 类型 / 联系人 / 电话 / API Key / 累计交易额 / 状态 / 操作

**详情Tab**：

- 商户信息
- API接入信息（API Key、密钥、回调URL、IP白名单）
- 授权产品列表（产品缩略图 + 名称 + SKU）
- 业绩概览（交易额、订单数、成功率）

**操作**：\[查看详情] \[编辑] \[暂停]

**需求**：

- \[WHEN 管理员管理商户] 系统 SHALL 提供商户列表、详情、编辑功能。
- \[WHEN 商户接入API] 系统 SHALL 自动生成API Key并支持密钥管理。
- \[WHEN 管理员为商户授权产品] 系统 SHALL 支持选择产品并设置授权范围。
- \[WHEN 管理员查看商户业绩] 系统 SHALL 展示交易额、订单数、成功率等关键指标。

#### 2.14.2 商户订单 (merchant-orders.html)

**功能**：查看商户关联的API商品订单。

#### 2.14.3 商户详情 (merchant-detail.html)

**功能**：查看商户详细信息，包含商户信息、API配置、授权产品、结算信息。

#### 2.14.4 商户产品授权 (merchant-product-auth.html)

**功能**：管理商户可调用的API商品列表，支持按商品授权和按品类授权两种模式。

> ⚠️ **重要说明（2026-05-19 业务确认）**：商户管理中的API商品价格随时变动，一般由运营每日维护变更价格与库存。

- 订单记录

**需求**：

- \[WHEN 管理员管理商户] 系统 SHALL 提供商户列表、详情、编辑功能。
- \[WHEN 商户接入API] 系统 SHALL 自动生成API Key并支持密钥管理。
- \[WHEN 管理员为商户授权产品] 系统 SHALL 支持选择产品并设置授权范围。
- \[WHEN 管理员查看商户业绩] 系统 SHALL 展示交易额、订单数、成功率等关键指标。

#### 2.14.2 商户订单 (merchant-orders.html)

**功能**：查看指定商户的全部订单记录。

#### 2.14.3 商户产品授权 (merchant-product-auth.html)

**功能**：管理商户的产品授权——授权/取消授权、设置价格策略、库存配额。

***

### 2.15 会员管理

**页面**：`member-list.html`, `member-levels.html`

**功能概述**：管理平台会员——信息查询、等级积分管理。

#### 2.15.1 会员列表 (member-list.html)

**页面副标题**："会员信息查询 · 等级积分管理"

**统计卡片**：总会员数(3,245) / 活跃会员 / 新增会员(本月) / VIP会员

**筛选**：会员ID/名称/手机号、等级、状态(活跃/冻结/已过期)

**表格列**：会员ID / 头像+昵称 / 等级 / 积分 / 手机号 / 注册来源 / 注册时间 / 状态(active/frozen/expired) / 操作(查看详情/编辑)

**详情弹窗结构**：

- 会员信息：头像、昵称、会员ID、手机号、邮箱、注册时间
- 等级积分：当前等级、当前积分、累计消费
- 消费记录：订单列表
- 账户状态：活跃/冻结/过期

**需求**：

- \[WHEN 管理员查看会员信息] 系统 SHALL 提供会员搜索、筛选、详情查看功能。
- \[WHEN 管理员编辑会员] 系统 SHALL 支持修改会员基本信息、调整等级、冻结/解冻账户。

#### 2.15.2 会员等级 (member-levels.html)

**核心配置**：等级名称、等级图标、升级条件（累计消费金额/订单数）、权益描述、折扣率

**需求**：

- \[WHEN 管理员配置会员等级] 系统 SHALL 支持添加/编辑/删除等级，设置升级条件和等级权益。
- \[WHEN 管理员切换等级状态] 系统 SHALL 支持启用/禁用某个等级。

***

### 2.16 用户权限

**页面**：`user-management.html`, `roles.html`, `permissions.html`, `operators.html`

**功能概述**：平台用户与权限管理体系——RBAC模型。

#### 2.16.1 用户管理 (user-management.html)

**页面副标题**："平台用户 · 分销商用户 · 会员管理 · 游客管理"

**Tab结构**：

1. 平台用户 Tab（管理员/运营人员）
2. 分销商用户 Tab
3. 会员管理 Tab
4. 游客管理 Tab

**统计卡片**：总用户数 / 管理员 / 分销商用户 / 会员

**用户类型标签**：平台用户(user) / 管理员(admin) / 会员(member) / 游客(visitor)

**来源标签**：分销商导入(distributor\_import) / 分销活动(distribution\_activity) / 直接流量(direct\_traffic)

**筛选**：用户名/手机号、用户类型、状态(active/inactive/pending/frozen/vip)

**表格列**：ID / 头像+用户名 / 手机号 / 用户类型 / 来源 / 注册时间 / 状态 / 操作(查看/编辑/删除)

**需求**：

- \[WHEN 管理员管理用户] 系统 SHALL 以多Tab结构分类管理不同类型的用户。
- \[WHEN 管理员新增用户] 系统 SHALL 提供用户创建表单（含用户名、手机号、角色分配）。
- \[WHEN 管理员编辑用户] 系统 SHALL 支持修改用户信息和角色分配。
- \[WHEN 管理员删除用户] 系统 SHALL 弹出二次确认框后执行删除。

#### 2.16.2 角色管理 (roles.html)

**核心字段**：角色名称、角色编码、描述、关联权限列表、用户数

**需求**：

- \[WHEN 管理员管理角色] 系统 SHALL 支持创建/编辑/删除角色，并为角色分配权限。
- \[WHEN 角色被删除] 系统 SHALL 校验该角色下无关联用户方可删除。

#### 2.16.3 权限管理 (permissions.html)

**功能**：权限点管理——菜单权限、操作权限、数据权限。

**需求**：

- \[WHEN 管理员管理权限] 系统 SHALL 以树形结构展示所有权限点，支持分组管理。

#### 2.16.4 操作员管理 (operators.html)

**功能**：管理平台后台操作人员（客服、运营、财务等）的账号和工作状态。

***

### 2.17 其他（通用/系统级）

#### 2.17.1 标签库 (tag-library.html)

**功能**：统一管理商品标签，规范标签体系，支持按标签圈选商品与数据分析。

#### 2.17.2 网站概况 (website-overview.html)

**功能**：官网数据概览——访问量、转化率、渠道来源、SEO指标。

#### 2.17.3 合同管理 (contract-management.html)

**核心字段**：合同编号、签约方、合同类型、签订日期、生效日期、到期日期、合同金额、状态(生效中/即将到期/已到期/已终止)

**需求**：

- \[WHEN 管理员管理合同] 系统 SHALL 以多Tab分类管理不同签约方的合同。
- \[WHEN 合同即将到期] 系统 SHALL 在列表中高亮标记（如"30天内到期"）。

#### 2.17.2 财务报表 (financial-reports.html)

**功能**：财务报表生成与查看——收入报表、成本报表、利润报表、佣金报表。

#### 2.17.3 库存管理 (inventory-management.html)

**功能**：库存监控与管理——实时库存、库存预警、入库/出库记录。

#### 2.17.4 履约监控 (fulfillment-monitor.html)

**功能**：监控订单履约状态——履约时效、履约成功率、异常履约告警。

#### 2.17.5 通知中心 (notification.html)

**功能**：系统通知管理——公告发布、消息推送、通知模板配置。

#### 2.17.6 操作日志 (operation-log.html)

**功能**：系统操作审计日志——操作人、操作类型、操作内容、IP地址、操作时间。

#### 2.17.7 系统参数 (params.html)

**功能**：系统全局参数配置——业务参数、技术参数、开关配置。

#### 2.17.8 对账管理 (reconciliation.html)

**功能**：供应商/渠道对账——对账文件上传/下载、差异处理、对账结果确认。

#### 2.17.9 全球化配置 (globalization-config.html)

**功能**：多语言/多币种/多时区配置——语言包管理、币种汇率、地区化参数。

> ⚠️ **重要说明（2026-05-19 业务确认）**：全球化配置需覆盖东南亚、北美各国家。支持语言清单：
>
> | 区域        | 语言   | 语言代码        | 状态 |
> | --------- | ---- | ----------- | -- |
> | 🇨🇳 中国大陆 | 简体中文 | zh-CN       | 默认 |
> | 🇭🇰 港澳台  | 繁体中文 | zh-TW/zh-HK | 支持 |
> | 🇺🇸 美国   | 英语   | en-US       | 支持 |
> | 🇯🇵 日本   | 日语   | ja-JP       | 支持 |
> | 🇰🇷 韩国   | 韩语   | ko-KR       | 支持 |
> | 🇮🇩 印尼   | 印尼语  | id-ID       | 支持 |
> | 🇲🇾 马来西亚 | 马来语  | ms-MY       | 支持 |
> | 🇹🇭 泰国   | 泰语   | th-TH       | 支持 |
> | 🇵🇭 菲律宾  | 菲律宾语 | fil-PH      | 支持 |
> | 🇻🇳 越南   | 越南语  | vi-VN       | 支持 |
>
> 支持币种：CNY / USD / IDR / MYR / SGD / THB / PHP / BRL / KRW / JPY / VND

#### 2.17.10 健康评分规则 (health-score-rules.html) <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;margin-left:4px;">18</span>

**功能**：供应商健康评分模型配置——评分维度、权重、阈值、自动降级规则。

> **页面位置**：同时存在于 `suppliers.html` 的「健康评分规则」Tab（角标\[18]）和独立页面 `health-score-rules.html`（归属通用功能模块\[17]）。Tab 版本聚焦供应商维度评分规则，独立页面为全局通用评分规则配置。

***

## 3. common.js 核心API说明

> common.js 是平台端所有页面的核心 JavaScript 框架，共计2902行，封装了导航、弹窗、通知、分页、排序、筛选、批量操作等通用功能。

### 3.1 导航API

#### goTo(url)

**功能**：页面跳转（使用页面过渡动画）。

```javascript
// 跳转到指定URL
goTo('suppliers.html');
// 跳转到带查询参数的URL
goTo('supplier-detail.html?id=SUP001');
```

#### goToPage(page)

**功能**：基于页面名称跳转（配合过渡动画）。

```javascript
goToPage('dashboard');
goToPage('supplier-detail');
```

### 3.2 弹窗API

#### openModal(modalId)

**功能**：打开指定ID的弹窗。

```javascript
// 打开弹窗
openModal('supplierDetailModal');
openModal('orderDetailModal');
```

**弹窗标准结构**：

```html
<div class="modal-overlay" id="xxxModal" style="display:none;">
    <div class="modal modal-lg">  <!-- modal-sm/modal-md/modal-lg -->
        <div class="modal-header">
            <h3 class="modal-title">标题</h3>
            <button class="modal-close" onclick="closeModal('xxxModal')">&times;</button>
        </div>
        <div class="modal-body">
            <!-- 弹窗内容 -->
        </div>
        <div class="modal-footer">
            <button class="btn btn-default" onclick="closeModal('xxxModal')">取消</button>
            <button class="btn btn-primary" onclick="save()">确认</button>
        </div>
    </div>
</div>
```

#### closeModal(modalId)

**功能**：关闭指定ID的弹窗。

```javascript
closeModal('supplierDetailModal');
```

### 3.3 通知API

#### showToast(message, type)

**功能**：显示Toast消息提示。

**type可选值**：'success'（绿色）| 'error'（红色）| 'warning'（橙色）| 'info'（蓝色）

```javascript
showToast('保存成功！', 'success');
showToast('请先选择记录', 'warning');
showToast('操作失败，请重试', 'error');
```

### 3.4 确认弹窗API

#### showConfirmModal(title, message, onConfirm, onCancel)

**功能**：显示二次确认弹窗。

```javascript
showConfirmModal(
    '删除确认',
    '确定要删除该供应商吗？此操作不可恢复！',
    function() {
        // 确认回调
        showToast('删除成功', 'success');
    },
    function() {
        // 取消回调（可选）
    }
);
```

### 3.5 输入弹窗API

#### showInputModal(title, label, placeholder, onConfirm)

**功能**：显示带输入框的弹窗（用于获取用户输入）。

```javascript
showInputModal(
    '拒绝原因',
    '请输入拒绝原因',
    '请填写拒绝原因...',
    function(value) {
        showToast('已拒绝：' + value, 'info');
    }
);
```

### 3.6 分页组件

#### Pagination(containerSelector, tableSelector, pageSize)

**功能**：为指定表格绑定分页功能。

```javascript
// HTML标记
// <div id="pg-orders" class="pagination-container" 
//      data-pg-table="#orderTable" data-pg-size="10"></div>

// JS初始化
new Pagination('#pg-orders', '#orderTable', 10);

// 刷新分页
paginationInstance.refresh(totalCount);
```

**分页控件样式**：

- 页码按钮（1 2 3 ... 末页）
- 上一页/下一页箭头
- 当前页高亮（active样式）
- 首尾页禁用状态

### 3.7 排序组件

#### TableSort(tableSelector)

**功能**：为指定表格的 `.sortable` 列绑定排序功能（点击表头切换升序/降序）。

```javascript
new TableSort('#ruleTable');
```

### 3.8 筛选API

#### filterTable()

**功能**：根据筛选栏条件过滤表格数据（从 filter-bar 区域的 input/select 控件收集条件）。

**典型实现**：

```javascript
// HTML中绑定
// <input oninput="filterTable()">
// <select onchange="filterTable()">

function filterTable() {
    var keyword = document.getElementById('searchInput').value.toLowerCase();
    var statusFilter = document.getElementById('statusFilter').value;
    // 遍历表格行进行过滤
    var rows = document.querySelectorAll('#tableBody tr');
    rows.forEach(function(row) {
        var match = true;
        if (statusFilter && row.dataset.status !== statusFilter) match = false;
        if (keyword && row.textContent.toLowerCase().indexOf(keyword) === -1) match = false;
        row.style.display = match ? '' : 'none';
    });
}
```

### 3.9 表单验证

#### validateForm(formElement)

**功能**：验证表单必填字段，返回布尔值。

**验证规则**：

- 必填字段（含 `required` 属性或 `.required` 类）不能为空
- `maxlength` 属性校验长度限制
- 校验失败时高亮字段并显示提示

```javascript
if (!validateForm(document.getElementById('supplierForm'))) {
    return;
}
```

### 3.10 批量操作

**典型批量操作模式**：

```javascript
// 全选/取消全选
function toggleSelectAll(checkbox) {
    document.querySelectorAll('.row-checkbox').forEach(function(cb) {
        cb.checked = checkbox.checked;
    });
}

// 批量冻结
function batchFreeze() {
    var checked = document.querySelectorAll('.row-checkbox:checked');
    if (checked.length === 0) {
        showToast('请先选择记录', 'warning');
        return;
    }
    showConfirmModal('批量冻结', '确定要冻结选中的' + checked.length + '条记录吗？', function() {
        showToast('已批量冻结 ' + checked.length + ' 条记录', 'success');
    });
}
```

### 3.11 Data-Action 事件委托框架

**功能**：通过 `data-action` 属性声明式绑定操作事件，统一处理页面交互。

**支持的操作类型**：

| data-action值    | 功能   | 说明                            |
| --------------- | ---- | ----------------------------- |
| `navigate`      | 导航   | 跳转到 data-url 或 data-page 指定页面 |
| `open-modal`    | 打开弹窗 | 打开 data-modal 指定弹窗            |
| `close-modal`   | 关闭弹窗 | 关闭 data-modal 指定弹窗            |
| `confirm`       | 确认操作 | 弹出确认框后执行操作                    |
| `toggle-status` | 状态切换 | 切换记录的启用/禁用状态                  |
| `goto-step`     | 步骤跳转 | 向导中跳转到指定步骤                    |
| `switch-type`   | 类型切换 | 切换Tab内容区域                     |
| `unlock`        | 解锁   | 解除记录的锁定状态                     |
| `batch-delete`  | 批量删除 | 删除选中的多条记录                     |
| `more`          | 更多操作 | 展示下拉菜单                        |

**使用方式**：

```html
<button data-action="navigate" data-url="suppliers.html">跳转</button>
<button data-action="open-modal" data-modal="detailModal">查看详情</button>
<button data-action="confirm" data-message="确定删除？">删除</button>
```

### 3.12 FuloMax 命名空间

**FuloMax.toast**：Toast通知

```javascript
FuloMax.toast.show('操作成功', 'success');
```

**FuloMax.confirm**：确认弹窗

```javascript
FuloMax.confirm.show('标题', '消息', onConfirmCallback);
```

**FuloMax.modal**：弹窗管理

```javascript
FuloMax.modal.open('modalId');
FuloMax.modal.close('modalId');
```

**FuloMax.pagination**：分页

```javascript
var pg = new FuloMax.pagination(container, table, pageSize);
```

**通用辅助函数**：

- `updateRowStatusUI(id, status, text)`：更新表格行的状态显示
- `updateSelectedCount()`：更新已选择计数
- `resetFilter()`：重置筛选条件
- `getTargetDisplayName(target)`：获取目标类型的显示名称

***

## 4. 状态机定义

### 4.1 供应商状态机

```
                    ┌─────────────────────────────────┐
                    │                                 │
                    ▼                                 │
┌──────┐  准入审核  ┌──────┐  风险触发  ┌──────┐     │
│ 待审核 │ ──────► │ 正常  │ ────────► │ 预警  │     │
└──────┘          └──────┘            └──────┘     │
                      │                    │         │
                      │ 手动冻结           │ 恶化     │
                      ▼                    ▼         │
                  ┌──────┐            ┌──────┐      │
                  │ 暂停  │            │ 熔断  │      │
                  └──────┘            └──────┘      │
                      │                    │         │
                      │ 解冻               │ 恢复     │
                      ▼                    │         │
                  ┌──────┐                 │         │
                  │ 正常  │ ◄──────────────┘         │
                  └──────┘                           │
                      │                             │
                      │ 终止合作                     │
                      ▼                             │
                  ┌──────┐                          │
                  │ 已终止 │                          │
                  └──────┘                          │
```

**状态说明**：

| 状态  | 标识         | 说明        | 触发条件         | 可转换状态             |
| --- | ---------- | --------- | ------------ | ----------------- |
| 待审核 | pending    | 新供应商准入审核中 | 供应商注册提交      | 正常                |
| 正常  | active     | 正常合作状态    | 审核通过/恢复      | 预警、暂停、已终止         |
| 预警  | warning    | 健康度低于阈值   | 履约率下降/投诉增多   | 正常、熔断、暂停          |
| 熔断  | breaker    | 触发熔断规则    | 失败率/延迟/错误率超标 | 正常(手动恢复)、预警(半开探测) |
| 暂停  | inactive   | 手动冻结      | 管理员操作        | 正常(解冻)            |
| 已终止 | terminated | 合作关系终止    | 管理员操作        | —                 |

### 4.2 产品状态机

```
┌──────┐  创建     ┌──────┐  提交审核  ┌──────┐  审核通过  ┌──────┐
│ 草稿  │ ───────► │ 待审核 │ ────────► │ 待上架 │ ────────► │ 已上架 │
└──────┘          └──────┘            └──────┘            └──────┘
                      │                    │                   │
                      │ 审核拒绝            │ 下架              │ 下架
                      ▼                    ▼                   ▼
                  ┌──────┐            ┌──────┐            ┌──────┐
                  │ 已拒绝 │            │ 已下架 │ ◄────────── │ 已下架 │
                  └──────┘            └──────┘            └──────┘
                                          │
                                          │ 重新上架
                                          ▼
                                      ┌──────┐
                                      │ 已上架 │
                                      └──────┘
```

**状态说明**：

| 状态  | CSS类            | 说明       |
| --- | --------------- | -------- |
| 草稿  | status-draft    | 商品创建中未提交 |
| 待审核 | status-pending  | 等待管理员审核  |
| 待上架 | status-warning  | 审核通过待上架  |
| 已上架 | status-active   | 正常销售     |
| 已下架 | status-inactive | 手动下架     |
| 已拒绝 | status-rejected | 审核拒绝     |

### 4.3 订单状态机

```
┌──────┐  分配     ┌──────┐  履约     ┌──────┐  完成     ┌──────┐
│ 未分配 │ ───────► │ 已分配 │ ───────► │ 待完成 │ ───────► │ 已完成 │
└──────┘          └──────┘            └──────┘            └──────┘
                      │                    │
                      │ 取消               │ 异常
                      ▼                    ▼
                  ┌──────┐            ┌──────┐
                  │ 已取消 │            │ 异常  │
                  └──────┘            └──────┘
                                          │
                                          │ 处理
                                          ▼
                                      ┌──────┐
                                      │ 已完成 │
                                      └──────┘
```

**状态说明**：

| 状态  | CSS类              | 说明           |
| --- | ----------------- | ------------ |
| 未分配 | unassigned        | 订单已创建等待分配供应商 |
| 已分配 | assigned          | 已匹配供应商等待履约   |
| 已发货 | shipped           | 供应商已发货/交付    |
| 待完成 | pending\_complete | 等待确认完成       |
| 已完成 | completed         | 订单已完成        |
| 已取消 | cancelled         | 订单已取消        |
| 异常  | error             | 履约异常需人工处理    |

### 4.4 结算状态机

```
┌─────────┐  提交     ┌──────┐  审核     ┌──────────┐  财务     ┌──────────┐  付款     ┌──────┐
│ 待提交申请 │ ───────► │ 已接收 │ ───────► │ 财务审核中  │ ───────► │  待付款   │ ───────► │ 已付款 │
└─────────┘          └──────┘            └──────────┘            └──────────┘            └──────┘
                           │                    │                      │
                           │ 退回               │ 退回                 │ 驳回
                           ▼                    ▼                      ▼
                       ┌─────────┐          ┌─────────┐           ┌─────────┐
                       │ 待提交申请 │          │ 待提交申请 │           │ 待提交申请 │
                       └─────────┘          └─────────┘           └─────────┘
```

### 4.5 分销商状态机

```
┌──────┐  审核通过  ┌──────┐  冻结     ┌──────┐
│ 待审核 │ ────────► │ 正常  │ ────────► │ 冻结  │
└──────┘            └──────┘            └──────┘
    │                   │                    │
    │ 审核拒绝           │ 终止合作            │ 解冻
    ▼                   ▼                    ▼
┌──────┐            ┌──────┐            ┌──────┐
│ 已拒绝 │            │ 已终止 │            │ 正常  │
└──────┘            └──────┘            └──────┘
```

### 4.6 熔断规则状态

```
┌──────┐  触发     ┌──────┐  半开探测  ┌──────┐  成功     ┌──────┐
│ 正常  │ ───────► │ 熔断  │ ────────► │ 半开  │ ────────► │ 正常  │
└──────┘          └──────┘            └──────┘            └──────┘
                      │                    │
                      │ 手动恢复            │ 探测失败
                      ▼                    ▼
                  ┌──────┐            ┌──────┐
                  │ 正常  │            │ 熔断  │
                  └──────┘            └──────┘
```

### 4.7 支付渠道状态

```
┌──────┐  启用     ┌──────┐
│ 已停用 │ ◄──────► │ 已启用 │
└──────┘  停用     └──────┘
```

***

## 5. 通用交互模式

### 5.1 表格操作模式

所有数据表格遵循统一的操作模式：

```
[选择框] [数据列...] [操作列: 查看 | 编辑 | 删除 | ...]
     │                                          │
     ├── 全选/单项选择 ──► 批量操作按钮 (批量冻结/删除/导出等)
     └── 每行支持独立操作按钮
```

### 5.2 筛选栏模式 (FilterBar)

```
┌──────────────────────────────────────────────────────┐
│ [搜索输入框] [下拉筛选1] [下拉筛选2] ... │ [重置] [查询] │
└──────────────────────────────────────────────────────┘
```

### 5.3 增量式数据渲染

- 数据通过JavaScript数组 `xxxData` 存储在页面脚本中
- 渲染通过 `renderXxxList(data)` 函数动态生成表格HTML
- 筛选搜索通过 `searchXxxList()` / `filterXxxList()` 函数执行客户端过滤
- 分页通过 `Pagination` 组件控制，刷新操作调用 `xxxPagination.refresh(totalCount)`

### 5.4 弹窗交互模式

- **查看详情弹窗**：`modal-lg` 宽度，包含 info-grid / detail-section 结构
- **编辑弹窗**：可能包含多步骤向导（如产品编辑的2步流程）
- **确认弹窗**：小型对话框，含标题+消息+确认/取消按钮
- **输入弹窗**：含文本输入框的对话框

### 5.5 Toast通知层级

| 级别      | CSS类 | 用途      |
| ------- | ---- | ------- |
| success | 绿色   | 操作成功反馈  |
| error   | 红色   | 操作失败/错误 |
| warning | 橙色   | 警告提示    |
| info    | 蓝色   | 信息通知    |

***

## 6. 技术规范说明

### 6.1 CSS架构

| 层级      | 文件                             | 内容                            |
| ------- | ------------------------------ | ----------------------------- |
| **基础层** | `layout/base.css`              | CSS变量（颜色、间距、圆角、字体、过渡、阴影）、重置样式 |
| **组件层** | `layout/shared-components.css` | 通用组件样式（按钮、表单、表格、弹窗、标签、分页等）    |
| **管理端** | `layout/admin-common.css`      | Admin专属样式                     |
| **页面级** | 各页面内联 `<style>`                | 页面特有样式（覆盖和扩展）                 |

### 6.2 JavaScript架构

| 层级      | 文件                            | 功能             |
| ------- | ----------------------------- | -------------- |
| **布局层** | `layout/sidebar.js`           | 侧边菜单动态加载       |
| <br />  | `layout/transition.js`        | 页面过渡动画         |
| <br />  | `layout/header-enhanced.js`   | 顶部导航增强         |
| <br />  | `layout/shared-components.js` | 共享组件逻辑         |
| **框架层** | `admin/common.js`             | 核心API框架（2902行） |
| **页面层** | 各页面内联 `<script>`              | 页面特有逻辑和数据      |

### 6.3 外部依赖

| 依赖           | 版本  | 用途                       | 加载方式 |
| ------------ | --- | ------------------------ | ---- |
| Font Awesome | 6.x | 图标库（导航菜单图标、操作按钮图标、状态图标等） | CDN  |
| Google Fonts | —   | 中文字体（Noto Sans SC）       | CDN  |

### 6.4 浏览器兼容性

| 浏览器     | 最低版本 | 说明   |
| ------- | ---- | ---- |
| Chrome  | 90+  | 推荐使用 |
| Edge    | 90+  | 兼容   |
| Firefox | 88+  | 兼容   |
| Safari  | 14+  | 兼容   |

### 6.5 代码规范

- **HTML**: 语义化标签，以 `data-action` 属性驱动交互，避免内联事件绑定
- **CSS**: CSS变量统一管理主题色和间距，BEM风格命名
- **JavaScript**: 命名空间 `FuloMax` 封装全局API，`DataAction` 事件委托框架统一交互处理
- **数据**: 页面内以 `xxxData` 数组模拟后端数据，通过 `renderXxxList()` 函数渲染
- **分页**: 使用 `Pagination` 类统一管理，默认每页10条

***

***

## 7. 模块功能 — 业务流程图

### 7.1 供应商管理业务流程图

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                         供应商管理全生命周期业务流程                              │
│                                                                              │
│  ┌──────────┐                                                               │
│  │ 供应商注册  │                                                               │
│  └────┬─────┘                                                               │
│       │                                                                      │
│       ▼                                                                      │
│  ┌──────────┐    驳回     ┌──────────┐                                      │
│  │ 准入审核  │ ──────────▶ │ 驳回修改  │                                      │
│  │ (资质/证照)│◀────────── │          │                                      │
│  └────┬─────┘  重新提交    └──────────┘                                      │
│       │ 审核通过                                                            │
│       ▼                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐           │
│  │                      供应商健康度监控                          │           │
│  │                                                              │           │
│  │  ┌──────────┐  评分下降   ┌──────────┐  恶化     ┌──────────┐ │           │
│  │  │ 正常     │ ──────────▶ │ 预警     │ ────────▶ │ 熔断     │ │           │
│  │  │ (健康)   │◀────────── │ (提醒)    │◀───────── │ (暂停)   │ │           │
│  │  └──────────┘  恢复       └──────────┘  手动恢复  └──────────┘ │           │
│  │       │                        │                              │           │
│  │       │ 手动冻结                │ 手动恢复                      │           │
│  │       ▼                        ▼                              │           │
│  │  ┌──────────┐            ┌──────────┐                        │           │
│  │  │ 暂停     │ ──────────▶ │ 正常     │                        │           │
│  │  │ (冻结)   │   解冻       │ (恢复)   │                        │           │
│  │  └────┬─────┘            └──────────┘                        │           │
│  └───────┼──────────────────────────────────────────────────────┘           │
│          │                                                                   │
│          ▼                                                                   │
│  ┌──────────┐                                                               │
│  │ 终止合作  │                                                               │
│  └──────────┘                                                               │
│                                                                              │
│  评级维度：履约率(30%) + 质量评分(25%) + 响应速度(20%) + 投诉率(15%) + 价格竞争力(10%) │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 7.2 产品中心业务流程图

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                         产品中心业务流程 (商品全生命周期)                         │
│                                                                              │
│  ┌──────────┐                                                               │
│  │ 商品创建  │ (供应商/平台录入)                                                │
│  └────┬─────┘                                                               │
│       │                                                                      │
│       ▼                                                                      │
│  ┌──────────┐                                                               │
│  │ 草稿     │ ◄──── 编辑后保存                                               │
│  └────┬─────┘                                                               │
│       │ 提交审核                                                              │
│       ▼                                                                      │
│  ┌──────────┐    审核不通过   ┌──────────┐                                   │
│  │ 待审核    │ ────────────▶ │ 已拒绝    │                                   │
│  │ (平台审核) │◀──────────── │ (驳回修改) │                                   │
│  └────┬─────┘  重新提交       └──────────┘                                   │
│       │ 审核通过                                                            │
│       ▼                                                                      │
│  ┌──────────┐    上架       ┌──────────┐    下架       ┌──────────┐         │
│  │ 待上架    │ ───────────▶ │ 已上架    │ ───────────▶ │ 已下架    │         │
│  └──────────┘              └────┬─────┘◀───────────── └──────────┘         │
│                                 │           重新上架                         │
│                                 │                                            │
│                     ┌───────────┼───────────┐                               │
│                     │           │           │                               │
│                     ▼           ▼           ▼                               │
│              ┌─────────┐ ┌─────────┐ ┌─────────┐                           │
│              │ 自营商城  │ │ 分销渠道 │ │ 商户API │                           │
│              │ (B2C)   │ │ (B2B2C) │ │ (B2B)  │                           │
│              └─────────┘ └─────────┘ └─────────┘                           │
│                                                                              │
│  审核要素：商品信息完整性 + 图片合规性 + 价格合理性 + 区域可用性                      │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 7.3 订单管理与履约业务流程图

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                         订单管理与履约业务流程                                   │
│                                                                              │
│  ┌──────────┐                                                               │
│  │ 订单创建  │ (来源：商城/分销商/商户API)                                       │
│  └────┬─────┘                                                               │
│       │                                                                      │
│       ▼                                                                      │
│  ┌──────────┐                                                               │
│  │ 未分配    │ (等待供应商匹配)                                                 │
│  └────┬─────┘                                                               │
│       │                                                                      │
│       ▼                                                                      │
│  ┌──────────────────────────────────────┐                                   │
│  │         分配规则引擎                   │                                   │
│  │                                       │                                   │
│  │  ┌──────────┐    ┌──────────┐        │                                   │
│  │  │ 按商品匹配 │───▶│ 按地区匹配 │        │                                   │
│  │  └──────────┘    └──────────┘        │                                   │
│  │       │               │              │                                   │
│  │       ▼               ▼              │                                   │
│  │  ┌──────────┐    ┌──────────┐        │                                   │
│  │  │ 按优先级  │───▶│ 按库存/价格│        │                                   │
│  │  │ (P1→P4) │    └──────────┘        │                                   │
│  │  └──────────┘                        │                                   │
│  └────────────────┬─────────────────────┘                                   │
│                   │                                                          │
│      分配成功     │     分配失败                                               │
│          │         │        │                                                 │
│          ▼         │        ▼                                                 │
│  ┌──────────┐     │   ┌──────────┐                                          │
│  │ 已分配    │     │   │ 人工处理  │                                          │
│  └────┬─────┘     │   └──────────┘                                          │
│       │            │                                                          │
│       ▼            │                                                          │
│  ┌──────────┐     │                                                          │
│  │ 待履约    │─────┘                                                          │
│  └────┬─────┘                                                               │
│       │                                                                      │
│       ▼                                                                      │
│  ┌──────────────────────────────────────┐                                   │
│  │         履约执行                       │                                   │
│  │                                       │                                   │
│  │  ┌──────────┐  失败  ┌──────────────┐│                                   │
│  │  │ P1 供应商 │──────▶│ P2→P3→P4 切换 ││                                   │
│  │  │ (默认)   │       │ (自动降级)     ││                                   │
│  │  └────┬─────┘       └──────┬───────┘│                                   │
│  └───────┼────────────────────┼─────────┘                                   │
│          │ 成功               │ 全部失败                                       │
│          ▼                    ▼                                               │
│  ┌──────────┐          ┌──────────┐                                         │
│  │ 已完成    │          │ 异常处理  │                                         │
│  └────┬─────┘          └────┬─────┘                                         │
│       │                    │                                                 │
│       ▼                    ▼                                                 │
│  ┌──────────┐          ┌──────────┐                                         │
│  │ 结算流程  │          │ 退款/取消 │                                         │
│  └──────────┘          └──────────┘                                         │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 7.4 财务结算业务流程图

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                         财务结算业务流程 (T+N结算模型)                           │
│                                                                              │
│  ┌──────────┐                                                               │
│  │ 结算周期  │ (T+N配置：T+1 / T+7 / T+15 / T+30)                              │
│  └────┬─────┘                                                               │
│       │                                                                      │
│       ▼                                                                      │
│  ┌──────────┐                                                               │
│  │ 交易数据  │ (周期内完成的订单和退款汇总)                                       │
│  │ 汇总     │                                                               │
│  └────┬─────┘                                                               │
│       │                                                                      │
│       ▼                                                                      │
│  ┌──────────┐                                                               │
│  │ 结算单   │ (自动生成)                                                       │
│  │ 生成     │ 含：交易笔数/金额/退款/佣金/手续费                                  │
│  └────┬─────┘                                                               │
│       │                                                                      │
│       ▼                                                                      │
│  ┌──────────┐    审核不通过   ┌──────────┐                                   │
│  │ 财务审核  │ ────────────▶ │ 退回修改  │                                   │
│  │ (平台)   │◀──────────── │          │                                   │
│  └────┬─────┘  重新提交      └──────────┘                                   │
│       │ 审核通过                                                            │
│       ▼                                                                      │
│  ┌──────────┐                                                               │
│  │ 待付款    │                                                               │
│  └────┬─────┘                                                               │
│       │                                                                      │
│       ▼                                                                      │
│  ┌──────────┐                                                               │
│  │ 财务打款  │ (供应商结算款 / 分销商佣金 / 代理商佣金)                            │
│  └────┬─────┘                                                               │
│       │                                                                      │
│       ▼                                                                      │
│  ┌──────────┐                                                               │
│  │ 已付款    │ (结算完成)                                                       │
│  └──────────┘                                                               │
│                                                                              │
│  结算分配：                                                                     │
│  消费者付款 → 平台代收 → [供应商结算款 + 平台佣金 + 分销商佣金 + 代理商佣金差]         │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 7.5 用户权限管理业务流程图

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                         用户权限管理业务流程 (RBAC模型)                          │
│                                                                              │
│  ┌──────────┐                                                               │
│  │ 角色创建  │                                                               │
│  │ (角色编码) │                                                               │
│  └────┬─────┘                                                               │
│       │                                                                      │
│       ▼                                                                      │
│  ┌──────────┐                                                               │
│  │ 权限分配  │                                                                │
│  │ (菜单权限) │ ──── 树形权限点选择                                              │
│  │ (操作权限) │ ──── 增/删/改/查/导出/审核                                        │
│  │ (数据权限) │ ──── 数据范围/供应商范围/区域范围                                   │
│  └────┬─────┘                                                               │
│       │                                                                      │
│       ▼                                                                      │
│  ┌──────────┐                                                               │
│  │ 用户创建  │                                                               │
│  │ (账号/信息)│                                                               │
│  └────┬─────┘                                                               │
│       │                                                                      │
│       ▼                                                                      │
│  ┌──────────┐                                                               │
│  │ 角色绑定  │ ──── 用户 ←→ 角色 ←→ 权限                                        │
│  └────┬─────┘                                                               │
│       │                                                                      │
│       ▼                                                                      │
│  ┌──────────────────────────────────────────┐                               │
│  │              用户登录                      │                               │
│  │                                          │                               │
│  │  菜单可见性 ← 角色菜单权限过滤              │                               │
│  │  按钮可用性 ← 角色操作权限控制              │                               │
│  │  数据范围   ← 角色数据权限限制              │                               │
│  └──────────────────────────────────────────┘                               │
│                                                                              │
│  角色类型：超级管理员 / 运营经理 / 财务专员 / 客服专员 / 审核员 / 只读观察者         │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 7.6 营销活动管理业务流程图

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                         营销活动管理业务流程                                     │
│                                                                              │
│  ┌──────────┐                                                               │
│  │ 活动创建  │                                                               │
│  │ (选择类型)│                                                               │
│  └────┬─────┘                                                               │
│       │                                                                      │
│       ├─────────────┬─────────────┬──────────────┐                          │
│       ▼             ▼             ▼              ▼                          │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌──────────┐                       │
│  │ 秒杀活动 │  │ 抽奖活动 │  │ 优惠券  │  │ 满减/满赠 │                       │
│  │ (限时)  │  │ (Lucky) │  │ (Coupon) │  │ (Promo)  │                       │
│  └────┬────┘  └────┬────┘  └────┬────┘  └────┬─────┘                       │
│       │            │            │            │                               │
│       └────────────┴────────────┴────────────┘                               │
│                         │                                                    │
│                         ▼                                                    │
│  ┌──────────┐    审核不通过   ┌──────────┐                                   │
│  │ 活动审核  │ ────────────▶ │ 驳回修改  │                                   │
│  └────┬─────┘◀──────────── └──────────┘                                   │
│       │ 审核通过                                                            │
│       ▼                                                                      │
│  ┌──────────┐                                                               │
│  │ 活动发布  │                                                               │
│  │ (设置时间)│                                                               │
│  └────┬─────┘                                                               │
│       │                                                                      │
│       ▼                                                                      │
│  ┌──────────┐    到期       ┌──────────┐                                    │
│  │ 进行中    │ ───────────▶ │ 已结束    │                                    │
│  └──────────┘              └──────────┘                                    │
│       │                                                                      │
│       │ 手动终止                                                              │
│       ▼                                                                      │
│  ┌──────────┐                                                               │
│  │ 已终止    │                                                               │
│  └──────────┘                                                               │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

***

> **文档版本**: v4.0
> **生成日期**: 2026-06-25
> **原型版本**: prototype-v2026.06.08
> **页面总数**: 81
> **模块数量**: 18
>
> **v3.6 更新内容（2026-06-03）**：供应商表单新增实体运营条件显示逻辑（个人→身份证姓名/号，企业→统一社会信用代码/营业执照/税号），原型同步至 v2026.06.02；合作类型选项对齐原型（自主操作/平台运营操作）
>
> **v3.5 更新内容（2026-06-03）**：供应商表单字段重构为5维分类体系（实体运营类型/所属行业/供货模式/供货方式/合作类型），对齐原型 supplier-form.html 与属性字段总览 §11.6
>
> **v3.4 更新内容（2026-06-01）**：佣金结算时区与汇率规则统一化：结算基准时区 UTC+8、Bloomberg BFIX 定盘价快照机制、T+7 冻结期汇率风险承担方定义
>
> - 同步原型版本至 prototype-v2026.05.27
> - 核实页面总数从 74 更新为 80（与 admin/ 目录实际HTML文件数一致）
>
> **v3.3 更新内容（2026-05-21）**：
>
> - 补充商户管理模块与分销商管理的业务边界说明（独立模块，分销商=平台全链路，商户=商务合作API接入，线下结算）
> - 补充API商品与普通商品独立维护说明（普通商品价格波动大每日维护，API商品价格稳定直连对方库存）
> - 补充全球化配置语言清单（10种语言覆盖东南亚+北美市场）
> - 补充退款政策说明（虚拟商品无退款，走争议流程）

