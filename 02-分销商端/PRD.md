# FuloMax 分销商端 PRD

> **文档版本**: v4.2
> **更新日期**: 2026-07-01
> **原型版本**: prototype-v2026.07.01
> **适用范围**: 分销商端 (Distributor)

---

## 目录

1. [产品概述](#1-产品概述)
2. [分销商端功能](#2-分销商端功能-distributor)
   - 2.1 [M0 工作台](#21-m0-工作台)
   - 2.2 [M1 商品资源库](#22-m1-商品资源库)
   - 2.3 [M2 分销资源库](#23-m2-分销资源库)
   - 2.4 [M3 财务与结算](#24-m3-财务与结算)
   - 2.5 [M4 通知管理](#25-m4-通知管理)
   - 2.6 [M5 账户管理](#26-m5-账户管理)
   - 2.7 [分销商端公共模块](#27-分销商端公共模块)
   - 2.8 [订单管理](#28-订单管理)
3. [跨端交互与数据流](#3-跨端交互与数据流)
4. [业务流程图](#4-业务流程图)
5. [版本历史](#5-版本历史)

---

## 1. 产品概述

### 1.1 产品定位

FuloMax 分销商端服务于分销商角色：

| 角色 | 定位 | 核心业务 | 页面数 |
|------|------|----------|--------|
| **分销商 (Distributor)** | 内容/权益运营方 | 采购商品、建立分销网络、营销活动 | 33 页 |

### 1.2 角色关系

```
FuloMax 平台
  └── 分销商 (Distributor)
        ├── 从平台采购商品
        ├── 自定义商品定价与权益
        ├── 管理客户（分销商自行导入的福利对象）
        ├── 通过营销活动(优惠券包/单张优惠券/秒杀促销/权益包/余额赠送/邮件兑换/抽奖类)投放商品
        └── 发放给终端用户
```

---

## 2. 分销商端功能 (Distributor)

### 2.1 M0 工作台

**文件**: `distributor/dashboard.html`

#### 功能概述

**模块定位**: 分销商登录后的首页与数据驾驶舱，聚合核心经营指标、销售趋势分析、待办事项提醒及常用操作入口，是分销商日常运营的决策中枢。

**核心职责**:
- 实时展示分销商的核心经营KPI（销售额、订单量、客户数、利润率）及环比变化趋势
- 通过 Chart.js 折线图提供多周期（7天/30天）销售趋势可视化
- 展示商品销量 Top10 排行，辅助选品决策
- 聚合待办提醒（付款订单、审核结算、发放任务、库存预警），降低遗漏风险
- 提供快速操作入口，一键跳转高频功能页面

**关联页面**: `benefit-distribution.html` / `customers.html` / `distribution-platform.html` / `wallet-recharge.html`

#### 业务逻辑

**1. KPI 数据计算规则**

| 指标 | 计算逻辑 | 数据来源 |
|------|----------|----------|
| 总销售额 | 统计周期内所有已完成分销订单的金额合计（含退款退回扣减） | 订单表 `orders` WHERE status='completed' |
| 订单量 | 统计周期内创建的订单总数（含已取消） | 订单表 COUNT(*) |
| 客户数 | 统计周期内有消费记录的去重客户数量 | 客户表 DISTINCT buyer_id WHERE has_order=1 |
| 利润率 | (总佣金收入 ÷ 总销售额) × 100% | 佣金表 SUM(commission) ÷ 订单表 SUM(amount) |

> **环比计算**: 环比 = (本期值 - 上期值) / 上期值 × 100%，正值显示 ↑ 绿色，负值显示 ↓ 红色

**2. 销售趋势图表逻辑**

```
用户点击 [7天] 或 [30天] 按钮
  → 调用 switchPeriod(btn, period)
  → 请求后端 API: GET /api/distributor/dashboard/trend?period={7d|30d}
  → 返回每日销售额数组 [{date, amount}]
  → 重绘 Chart.js line 图表:
     - X轴: 日期标签
     - Y轴: 销售额（自动缩放）
     - 填充色: rgba(37,99,235,0.1)
     - 线条色: #2563EB
     - Tooltip: "销售额: ¥XXX,XXX"
```

**3. 待办提醒触发条件**

| 待办类型 | 触发条件 | 跳转目标 |
|----------|----------|----------|
| 🔴 待付款订单 | 存在 status='pending' 的采购订单 | `purchase-order.html?tab=pending` |
| 🟠 待审核结算 | 存在 settle_status='pending' 的结算申请 | `settlements.html?tab=pending` |
| 🔵 待发放任务 | 存在 status!='completed' 的权益发放任务 | `benefit-management.html` |
| 🟠 库存预警商品 | 授权商品库存 < 阈值(默认10) | `authorized-products.html?filter=low_stock` |

**4. 快速操作路由映射**

| 操作 | 图标 | 目标页面 | 说明 |
|------|------|----------|------|
| 新建发放 | 🎁 | benefit-distribution.html | 跳转至发放工具选择页 |
| 导入客户 | 👤 | customers.html | 跳转至客户管理页，高亮导入按钮 |
| 创建活动 | 📢 | distribution-platform.html | 跳转至营销工具选择页 |
| 去充值 | 💰 | wallet-recharge.html | 跳转至钱包充值页 |

#### 字段概述

**KPI 卡片字段**

| 字段名 | 类型 | 格式 | 说明 |
|--------|------|------|------|
| label | String | - | 指标名称（总销售额/订单量/客户数/利润率） |
| value | Number/String | ¥XX.X万 / XX,XXX / XX.X% | 指标数值 |
| trend | Number | +XX.X% / -XX.X% | 环比变化率 |
| trendDirection | Enum | up/down | 趋势方向，决定箭头颜色和方向 |
| color | Hex | #2563EB/#10B981/#F59E0B/#8B5CF6 | 左边框着色 |

**销售趋势字段**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| period | Enum | 7d / 30d |
| dates | Array<String> | 日期标签数组 |
| amounts | Array<Number> | 对应日期销售额数组 |

**商品排行字段**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| rank | Number | 排名（1-10） |
| productName | String | 商品名称 |
| salesCount | Number | 销售单量 |
| rankBadge | Enum | gold/silver/bronze/normal | 排名徽章样式（前3名特殊着色） |

**待办提醒字段**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| type | Enum | pending_order/pending_settle/pending_task/low_stock |
| count | Number | 待处理数量 |
| label | String | 显示文案 |
| dotColor | Hex | 圆点颜色 |
| targetUrl | String | 点击跳转目标URL |

#### 视觉规格

| 属性 | 值 |
|------|-----|
| 图表库 | Chart.js 4.4.1 (CDN) |
| 公用样式 | `dist-sup-common.css` |
| KPI 卡片 | 左边框 4px 着色 |
| 卡片 hover | translateY(-2px) + shadow-md |

#### 布局结构

```
┌──────────────────────────────────────────────┐
│  核心 KPI 卡片 (4列)                           │
│  ├─ [蓝边] 总销售额 ¥128.7万  ↑12.5%         │
│  ├─ [绿边] 订单量 3,842    ↑8.3%             │
│  ├─ [橙边] 客户数 1,256    ↑5.1%             │
│  └─ [紫边] 利润率 18.6%    ↓1.2%             │
├──────────────────────────────────────────────┤
│  图表区域 (2列)                                │
│  ├─ [左] 销售趋势折线图                         │
│  │   [7天] [30天] 切换 → switchPeriod()       │
│  │   Chart.js line，蓝色区域填充               │
│  │   tooltip: "销售额: ¥XXX,XXX"             │
│  └─ [右] 商品销量排行 Top10                    │
│       排名圆圈 (top1金色/top2灰色/top3棕色)      │
│       1. 视频VIP年卡  892单                   │
│       2. 外卖会员季卡  756单                   │
│       ...                                     │
├──────────────────────────────────────────────┤
│  待办提醒 + 快速操作 (2列)                      │
│  ├─ [左] 待办提醒                              │
│  │    ├─ [红点] 待付款订单 5                   │
│  │    ├─ [橙点] 待审核结算 2                   │
│  │    ├─ [蓝点] 待发放任务 3                   │
│  │    └─ [橙点] 库存预警商品 8                 │
│  └─ [右] 快速操作                              │
│       ├─ [🎁] 新建发放 → benefit-distribution  │
│       ├─ [👤] 导入客户 → customers            │
│       ├─ [📢] 创建活动 → distribution-platform  │
│       └─ [💰] 去充值 → wallet-recharge        │
└──────────────────────────────────────────────┘
```

#### 交互行为

| 触发元素 | 行为 |
|----------|------|
| 图表周期 [7天]/[30天] | switchPeriod(btn, period), 重绘 Chart.js |
| KPI 卡片 hover | translateY(-2px) |
| 待办事项行 | 点击跳转对应页面 |
| 快速操作按钮 | 点击跳转对应功能页 |
| 响应式布局 | ≤1199px: 2列; ≤575px: 1列 |

#### Mock 数据

| KPI | 值 |
|-----|-----|
| 总销售额 | ¥1,286,500 |
| 订单量 | 3,842 |
| 客户数 | 1,256 |
| 利润率 | 18.6% |

---

### 2.2 M1 商品资源库

本模块涵盖分销商的**商品采购、客户管理、权益发放**全流程。

#### 功能概述

**模块定位**: 分销商的核心业务操作区，覆盖从商品浏览与采购、订单履约跟踪、授权商品管理到权益发放与客户运营的完整业务链路。

**核心职责**:
- 采购中心：浏览平台可用商品，加入采购车并提交采购订单
- 采购订单：跟踪采购订单全生命周期（待付款→支付→履约完成）
- 商品中心：查看与管理已获授权的分销商品，支持批量设价
- 发放平台：一站式权益发放入口，提供7种发放工具
- 权益管理：追踪发放记录，管理权益生命周期（发放→使用→延期→回收）
- 客户管理：维护客户档案，支持标签分类与多维度筛选
- 客户导入：批量导入客户数据，支持模板校验与重复策略
- 邮件分发：通过邮件渠道批量发送权益兑换码

**关联页面**: 本模块内8个子页面互相关联；`purchase-center.html` → `purchase-order.html` → `authorized-products.html` 形成采购-订单-库存闭环

#### 业务逻辑

**1. 采购流程状态机**

```
[浏览商品] → [加入采购车] → [去结算下单]
     ↓
[创建采购订单: pending]
     ↓ 支付
[paid] ←→ [取消: cancelled]
     ↓ 履约
[completed]
```

| 状态 | 允许操作 | 后置状态 |
|------|----------|----------|
| pending (待付款) | 去支付 / 取消 | paid / cancelled |
| paid (已支付) | 查看详情 | completed (自动) |
| completed (已完成) | 查看详情 | 终态 |
| cancelled (已取消) | - | 终态 |

> **规则**: 采购订单由分销商向平台发起，支付方式仅限余额支付；取消后金额原路退回账户余额

**2. 授权商品状态流转**

```
[已授权(active)] → [即将到期(expiring, ≤7天)] → [已到期(expired)]
                    ↕ 库存变化
              [可用(in_stock)] ↔ [库存不足(low_stock)] ↔ [不可用(out_of_stock)]
```

**3. 权益发放生命周期（双维度状态）**

```
发放记录维度（任务级）：
[待执行 pending] ──开始执行──→ [进行中 in_progress] ──全部完成──→ [已完成 completed]
                                    │
                                    ├──部分失败──→ [部分失败 partial_failed]
                                    ├──手动暂停──→ [已暂停 paused] ──恢复──→ [in_progress]
                                    └──手动取消──→ [已取消 cancelled]

权益跟踪维度（单权益级）：
[未使用 unused] ──客户使用──→ [已使用 used]
       │
       ├──超过有效期──→ [已过期 expired]
       │
       └──分销商回收──→ [回收中 recovering] ──回收完成──→ [已回收 recovered]
```

**4. 客户标签体系**

| 标签 | 颜色 | 赋值规则 |
|------|------|----------|
| VIP | 🟠 橙色 | 累计消费 ≥ ¥5,000 |
| 新客户 | 🟢 绿色 | 注册时间 ≤ 30天 |
| 活跃 | 🔵 蓝色 | 最近消费时间 ≤ 30天 |
| 不活跃 | ⚪ 灰色 | 最近消费时间 > 90天 |

---

##### 2.2.1 采购中心 (purchase-center.html)

**文件**: `purchase-center.html`

###### 功能概述

**模块定位**: 分销商的商品选品与采购入口，提供分类导航、多维度筛选、价格排序及购物车式采购体验。

**核心职责**:
- 展示平台可供分销商采购的全部商品，含实时库存与利润率信息
- 通过左侧分类侧边栏实现品类快速定位
- 支持搜索、排序（默认/销量/利润率/价格）、价格区间多维度筛选
- 提供采购车临时存储，支持批量结算下单

**关联页面**: `purchase-order.html` (去结算跳转目标)

###### 业务逻辑

**1. 商品列表加载流程**

```
页面初始化 → 加载分类树 + 默认商品列表(第1页)
  → 用户点击分类 → 筛选该分类下商品 + 重置页码
  → 用户切换排序 → 保持分类条件 + 重新排序
  → 用户输入价格区间 → 输入框失焦时触发筛选
  → 结果数实时更新
```

**2. 加入采购车规则**

| 规则项 | 说明 |
|--------|------|
| 单次上限 | 单次加入数量不超过商品最大可采量 |
| 去重逻辑 | 同一商品再次点击 → 数量+1，不新增记录 |
| 库存校验 | 加入时校验当前库存，不足则提示"库存不足" |
| Toast提示 | 成功后显示"已加入采购车" + 浮标数字递增 |

**3. 采购车浮标交互**

- 固定于右下角，显示当前商品种类数和总金额
- 点击打开右侧抽屉面板（宽度400px）
- 抽屉内支持修改数量/删除单品/清空全部
- [去结算]按钮 → 跳转 `purchase-order.html?cart=1` 并携带采购车数据

###### 字段概述

**Hero横幅统计字段**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| availableProducts | Number | 可用商品总数 |
| cartItemCount | Number | 采购车内商品种类数 |
| monthOrderCount | Number | 本月采购订单数 |
| monthProfit | Number | 本月利润总额（¥格式） |

**分类侧边栏字段**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| categoryId | String | 分类ID |
| categoryName | String | 分类名称 |
| productCount | Number | 该分类下商品数量（徽章显示） |
| children | Array | 子分类数组（多级嵌套） |
| active | Boolean | 是否选中（蓝色左边框） |

**筛选栏字段**

| 字段名 | 类型 | 约束 | 说明 |
|--------|------|------|------|
| keyword | String | 必填 | 搜索关键词（商品名称/SKU） |
| sortBy | Enum | 默认default | default/sales_count/profit_rate/price_asc/desc |
| priceMin | Number | ≥0 | 最低价格 |
| priceMax | Number | >priceMin | 最高价格 |

**商品卡片字段**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| productId | String | 商品唯一标识 |
| productName | String | 商品名称 |
| sku | String | SKU编码 |
| thumbnail | URL | 缩略图URL |
| salePrice | Number | 平台供货价（分销商采购价） |
| marketPrice | Number | 建议市场价（可编辑） |
| profitRate | Number | 利润率百分比（(marketPrice-salePrice)/salePrice×100） |
| stock | Number | 当前库存 |
| stockStatus | Enum | in_stock/low_stock/out_of_stock |
| category | String | 所属分类路径 |

**布局**: 左侧 220px 分类侧边栏 + 右侧商品网格

| 属性 | 说明 |
|------|------|
| Hero 横幅 | 4 列统计 (可用商品 / 采购车商品数 / 本月订单 / 本月利润) |
| 分类侧边栏 | 多级品类列表，含商品数量徽章，active 状态蓝色左边框 |
| 筛选栏 | 搜索框 + 排序按钮组 (默认/销量/利润率/价格) + 价格区间筛选(最低/最高) |
| 操作栏 | 结果计数 + 全选/批量加入采购车 + 网格/列表视图切换 + 清空购物车 |
| 商品卡片 | 含缩略图、名称、SKU、售价、利润率、库存状态，hover 放大微效，支持单选加入采购车 |
| 采购车抽屉 | 右侧滑出面板，显示商品种类/数量/合计金额，底部[去结算下单]按钮 |
| 采购车浮标 | 右下角固定浮标，红色数量徽章，点击打开抽屉 |

**交互**: 分类点击筛选 → 商品网格刷新，排序切换 → 重新排列，加入采购车 → 浮标数字递增 + toast 提示，[去结算下单] → 跳转 purchase-order.html

##### 2.2.2 采购订单 (purchase-order.html)

**文件**: `purchase-order.html`

###### 功能概述

**模块定位**: 分销商采购订单的全生命周期管理页面，支持订单筛选、批量操作及支付流程。

**核心职责**:
- 展示分销商所有采购订单，支持多状态Tab筛选
- 提供订单支付、取消等核心操作
- 支持批量支付与批量取消，提升操作效率
- 通过详情弹窗展示订单完整信息与物流追踪时间线

**关联页面**: `purchase-center.html` (来源)

###### 业务逻辑

**采购订单状态机**

```
                     ┌─ 超时未付(72h) ─→ [cancelled]
                     │
[创建订单] → [pending 待付款] ──支付──→ [paid 已支付] ──履约──→ [completed 已完成]
                │                            │
                └──取消──→ [cancelled 已取消]   └──异常──→ [已取消]
```

| 状态 | 值 | 颜色 | 可执行操作 | 触发条件 |
|------|-----|------|-----------|----------|
| 待付款 | pending | 🟠 橙色 | 支付 / 取消 | 订单创建后初始状态 |
| 已支付 | paid | 🔵 蓝色 | 查看详情 | 余额支付成功 |
| 已完成 | completed | 🟢 绿色 | 查看详情 | 平台履约完成 |
| 已取消 | cancelled | ⚪ 灰色 | - | 主动取消 / 超时取消 |

> **支付规则**: 仅支持余额支付，支付成功后实时扣减账户余额；取消后金额原路退回
>
> **超时规则**: 待付款订单72小时未支付自动取消

**批量操作逻辑**

| 操作 | 前置条件 | 处理流程 |
|------|----------|----------|
| 批量支付 | 仅选中 status='pending' 订单 | 校验余额 ≥ 合计金额 → 批量扣款 → 更新订单状态 |
| 批量取消 | 仅选中 status='pending' 订单 | 确认弹窗 → 逐单取消 → 金额退回 |

###### 字段概述

**筛选栏字段**

| 字段名 | 类型 | 约束 | 说明 |
|--------|------|------|------|
| orderNo | String | - | 订单号搜索（模糊匹配） |
| dateStart | Date | ≤dateEnd | 创建时间起始 |
| dateEnd | Date | ≥dateStart | 创建时间截止 |

**状态Tab字段**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| tabKey | Enum | all/pending/paid/completed/cancelled |
| tabLabel | String | 全部/待付款/已支付/已完成/已取消 |
| count | Number | 当前Tab下订单数量 |

**表格列字段**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| orderNo | String | 订单号（PO开头） |
| productCount | Number | 商品品类数 |
| totalAmount | Number(¥) | 总金额 |
| payMethod | String | 支付方式（余额支付 / - 未支付） |
| status | Enum | pending/paid/completed/cancelled |
| createTime | DateTime | 创建时间 |
| products | Array | 商品明细 [{name, qty, price}] |

**详情弹窗字段**

| 字段组 | 字段名 | 说明 |
|--------|--------|------|
| 基本信息 | orderNo | 订单号 |
| | status | 当前状态 |
| | totalAmount | 总金额 |
| | payMethod | 支付方式 |
| | createTime | 创建时间 |
| | paidTime | 支付时间 |
| | completedTime | 完成时间 |
| 商品明细 | products[] | 商品列表（名称/数量/单价/小计） |
| 物流追踪 | timeline[] | 状态流转时间线 [{title, time, color}] |

**原属性说明**

| 属性 | 说明 |
|------|------|
| 筛选栏 | 搜索订单号 + 日期范围 (开始~结束) |
| 状态 Tab | 全部 / 待付款 / 已支付 / 已完成 / 已取消，各带数量统计 |
| 操作栏 | [导出CSV] [批量支付] [批量取消] |
| 表格列 | 复选框 | 订单号 | 商品信息(多商品展开) | 商品数 | 总金额 | 支付方式 | 状态 | 创建时间 | 操作 |
| 详情弹窗 | 订单基本信息 + 商品明细表 + 操作按钮(支付/取消) |
| 状态体系 | 待付款(pending) → 已支付(paid) → 已完成(completed) / 已取消(cancelled) |

##### 2.2.3 商品中心 (authorized-products.html)

**文件**: `authorized-products.html`

###### 功能概述

**模块定位**: 分销商查看与管理已获授权商品的核心页面，是分销商经营选品与定价的决策面板。

**核心职责**:
- 展示平台已授权给当前分销商的全部商品
- 支持按授权状态(全部/已授权/即将到期/已到期)和库存状态(全部/可用/库存不足/不可用)双重筛选
- 允许分销商编辑商品市场价，支持单个和批量设置
- 提供库存预警提醒，即将到期授权高亮提示
- [同步商品]按钮拉取平台最新授权商品数据

**关联页面**: `purchase-center.html` (采购来源), `benefit-distribution.html` (通过发放平台使用商品)

###### 业务逻辑

**授权状态流转规则**

| 授权状态 | 判定条件 | 商品可用性 |
|----------|----------|-----------|
| 已授权(active) | 授权到期日 > 7天 | 可正常售卖 |
| 即将到期(expiring) | 0 < 授权到期日 ≤ 7天 | 可售卖但强提示 |
| 已到期(expired) | 授权到期日 < 当前日期 | 不可售卖，自动下架 |

**库存状态联动规则**

- 库存 > 预警阈值(默认10): `in_stock` 可用
- 0 < 库存 ≤ 预警阈值: `low_stock` 库存不足，橙色警告
- 库存 = 0: `out_of_stock` 不可用

**市场价编辑规则**

| 规则项 | 说明 |
|--------|------|
| 最低限价 | 市场价 ≥ 平台供货价（不可低于成本） |
| 定价建议 | 建议利润率 15%-30%，低于5%黄色警告 |
| 批量设价 | 选中多商品 → 统一输入利润率 → 批量计算市场价 |
| 价格调整幅度 | 变动>50%弹窗确认，需填写调价原因 |

###### 字段概述

**授权状态筛选字段**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| authStatus | Enum | all/active/expiring/expired |
| stockStatus | Enum | all/in_stock/low_stock/out_of_stock |

**商品卡片扩展字段（相较于采购中心）**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| authStatus | Enum | active/expiring/expired |
| authExpireDate | Date | 授权到期日 |
| marketPrice | Number | 市场价（可编辑） |
| profitRate | Number | 利润率（自动计算） |

#### 2.2.4 发放平台 (benefit-distribution.html)

**文件**: `benefit-distribution.html`

##### 功能概述

**模块定位**: 一站式权益发放入口，聚合7种发放工具供分销商选择。

**核心职责**:
- 提供多样化的权益发放方式（余额赠礼、邮箱发放、权益包、四种抽奖活动）
- 展示各工具的使用统计（累计人数、成功率）
- 引导分销商根据场景选择最优发放工具

**关联页面**: 7个工具配置页面 + `benefit-management.html` (发放结果追踪)

##### 业务逻辑

**工具选择决策矩阵**

| 场景 | 推荐工具 | 理由 |
|------|----------|------|
| 存量客户留存 | 余额赠礼 | 直接触达，转化率高 |
| 新客批量获客 | 邮箱发放 | 低成本批量触达 |
| 节日/活动营销 | 九宫格抽奖 | 互动性强，传播性好 |
| 高端客户运营 | 开盲盒抽奖 | 神秘感强，复购率高 |
| 大促活动 | 大转盘抽奖 | 经典玩法，接受度高 |
| 线下活动配合 | 砸金蛋抽奖 | 视觉冲击强，适合现场 |
| 多权益组合 | 权益包 | 灵活组合，客单价高 |

##### 字段概述

**工具卡片字段**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| toolId | String | 工具唯一标识 |
| toolName | String | 工具名称（余额赠礼/邮箱发放/权益包/…） |
| iconClass | CSS | 图标样式类 (.t-gift/.t-email/.t-pack/.t-grid/.t-blind/.t-wheel/.t-egg) |
| description | String | 功能说明 |
| totalUsers | Number | 累计使用人数 |
| successRate | Number(%) | 成功率 |
| targetPage | String | 跳转目标HTML文件名 |

**原属性说明**

| 工具 | 跳转页面 | 说明 | 使用统计 |
|------|----------|------|----------|
| 余额赠礼 | balance-gift.html | 向客户赠送账户余额，生成H5领取页面 | 累计 3,256 人，成功率 98.5% |
| 邮箱发放 | email-distribution.html | 通过邮件批量发送权益兑换码 | 累计 5,120 人，成功率 96.2% |
| 权益包 | benefit-pack.html | 组合多个权益为礼包，支持兑换码/赠送 | 累计 892 人，成功率 99.1% |
| 九宫格抽奖 | lottery-grid.html | 3×3 九宫格抽奖活动，支持拖拽调整奖品位置 | 累计 6,430 人，成功率 97.3% |
| 开盲盒抽奖 | lottery-blindbox.html | 3-6个盲盒，3种外观样式 | 累计 3,780 人，成功率 98.1% |
| 大转盘抽奖 | lottery-wheel.html | 6-8扇区转盘抽奖，可视化调整角度 | 累计 8,920 人，成功率 96.8% |
| 砸金蛋抽奖 | lottery-egg.html | 6-12个金蛋，多种敲击特效与粒子效果 | 累计 2,150 人，成功率 94.5% |

**交互**: 卡片 hover 上浮 + 阴影增强，点击工具卡片 → 跳转对应配置/发放页

#### 2.2.5 权益管理 (benefit-management.html)

**文件**: `benefit-management.html`

##### 功能概述

**模块定位**: 发放任务的跟踪与权益生命周期管理中心。

**核心职责**:
- 发放记录Tab：追踪所有发放任务的状态与效果数据
- 权益跟踪Tab：管理已发放权益的生命周期（使用状态查看、延期、回收）
- 概览卡片实时反映当日/本周/本月发放数据

**关联页面**: `benefit-distribution.html` (来源入口)

##### 业务逻辑

**发放任务状态流转（任务级）**

```
[待执行 pending] ──开始执行──→ [进行中 in_progress] ──全部完成──→ [已完成 completed]
                                    │
                                    ├──部分失败──→ [部分失败 partial_failed]
                                    ├──手动暂停──→ [已暂停 paused] ──恢复──→ [in_progress]
                                    └──手动取消──→ [已取消 cancelled]
```

| 状态 | 说明 | 允许操作 |
|------|------|----------|
| pending | 发放任务等待执行 | 查看 / 开始执行 / 编辑 / 删除 |
| in_progress | 发放任务正在执行 | 查看 / 暂停 / 取消 |
| completed | 发放任务全部完成 | 查看详情 |
| partial_failed | 发放任务部分失败 | 查看 / 重试失败项 |
| paused | 发放任务已暂停 | 查看 / 恢复 / 取消 |
| cancelled | 发放任务已取消 | 查看详情 |

**权益使用状态流转（单权益级）**

```
[未使用 unused] ──客户使用──→ [已使用 used]
       │
       ├──超过有效期──→ [已过期 expired]
       │
       └──分销商回收──→ [回收中 recovering] ──回收完成──→ [已回收 recovered]
```

| 状态 | 说明 | 允许操作 |
|------|------|----------|
| unused | 权益已发放，客户未使用 | 查看 / 延期 / 回收 |
| used | 客户已使用权益 | 查看详情 |
| expired | 超过权益有效期 | 查看 / 回收 |
| recovering | 分销商发起回收，处理中 | 查看 |
| recovered | 权益已回收，客户无法使用 | 查看详情 |

**权益延期规则**

- 延期入口：权益跟踪Tab → 选中权益 → [延期]
- 延期参数：新到期日（不得超过原到期日+90天）+ 延期原因
- 限制：单次延期不超过90天，每权益最多延期2次

##### 字段概述

**概览卡片字段**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| todayCount | Number | 今日发放次数 |
| weekCount | Number | 本周发放人数 |
| monthAmount | Number(¥) | 本月发放总额 |
| activeTasks | Number | 进行中任务数 |

**发放记录表格字段**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| taskNo | String | 任务编号 |
| taskType | Enum | 余额赠礼/邮箱发放/权益包/九宫格/盲盒/转盘/砸金蛋 |
| totalRecipients | Number | 发放人数 |
| totalAmount | Number(¥) | 发放金额 |
| status | Enum | pending/in_progress/completed/partial_failed/paused/cancelled |
| createTime | DateTime | 创建时间 |

#### 2.2.6 客户管理 (customers.html)

**文件**: `customers.html`

##### 功能概述

**模块定位**: 分销商的客户关系管理中枢，支持客户全生命周期管理与精细化运营。

**核心职责**:
- 维护客户基本信息档案（姓名、手机号、邮箱）
- 通过标签云实现客户分群（VIP/新客户/活跃/不活跃）
- 支持多维度筛选与搜索
- 手机号掩码保护客户隐私

**关联页面**: `customer-import.html` (批量导入入口)

##### 业务逻辑

**客户标签自动赋值**

```
定时任务（每日凌晨）：
  → 扫描全部客户
  → 累计消费 ≥ ¥5,000 → 打标 VIP (橙色)
  → 注册时间 ≤ 30天 → 打标 新客户 (绿色)
  → 最近消费 ≤ 30天 → 打标 活跃 (蓝色)
  → 最近消费 > 90天 → 打标 不活跃 (灰色)
  → 标签可叠加（如VIP+活跃）
```

**手机号隐私保护**

- 默认掩码显示：`138****1234`
- 点击眼睛图标 → 调用 `getFullPhone(id)` → 完整显示
- 完整显示状态仅持续当前会话，刷新后恢复掩码

##### 字段概述

**统计卡片字段**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| totalCustomers | Number | 总客户数 |
| newThisMonth | Number | 本月新增 |
| activeCustomers | Number | 活跃客户数（近30天有消费） |
| vipCustomers | Number | VIP客户数 |

**标签云字段**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| tagName | String | 标签名称 |
| tagColor | Hex | 标签背景色 |
| count | Number | 该标签下客户数量 |
| active | Boolean | 当前是否选中 |

**表格列字段**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| customerName | String | 客户姓名（带头像） |
| phone | String | 手机号（掩码，可切换显隐） |
| email | String | 邮箱 |
| level | Enum | normal/vip |
| tags | Array | 标签数组 |
| totalSpent | Number(¥) | 累计消费 |
| lastPurchase | Date | 最近消费时间 |
| registTime | DateTime | 注册时间 |

#### 2.2.7 客户导入 (customer-import.html)

**文件**: `customer-import.html`

##### 功能概述

**模块定位**: 批量导入客户数据的工具页面，通过分步向导降低操作门槛。

**核心职责**:
- 支持 .xlsx/.csv 文件批量上传
- 三步式导入向导：上传文件 → 校验预览 → 导入完成
- 提供导入模板下载，确保数据格式规范
- 导入校验：自动检测格式错误与重复冲突

**关联页面**: `customers.html` (导入完成后返回)

##### 业务逻辑

**导入三步流程**

```
Step 1: 上传文件
  → 拖拽或选择 .xlsx/.csv 文件
  → 文件大小限制: ≤10MB
  → 下载模板: 提供标准模板兜底

Step 2: 校验预览
  → 逐行校验: 手机号格式、邮箱格式、必填字段
  → 分四类: 总行数 / 成功(绿色) / 错误(红色+原因) / 跳过(黄色)
  → 重复策略: 跳过重复(保留旧数据) / 覆盖更新(替换旧数据)
  → 支持内联编辑修正错误行

Step 3: 导入完成
  → 进度条 + 实时计数
  → 完成后显示: 成功X条 / 失败Y条
  → [返回客户列表] 按钮
```

##### 字段概述

| 字段名 | 类型 | 说明 |
|--------|------|------|
| fileName | String | 上传文件名 |
| totalRows | Number | 总行数 |
| successRows | Number | 校验通过行数 |
| errorRows | Number | 校验失败行数（含错误原因） |
| skipRows | Number | 跳过行数（重复/其他） |
| duplicateStrategy | Enum | skip/overwrite |
| progress | Number(0-100) | 导入进度百分比 |

#### 2.2.8 邮件分发 (email-distribution.html)

**文件**: `email-distribution.html`

##### 功能概述

**模块定位**: 通过邮件渠道批量发送权益兑换码的专用工具。

**核心职责**:
- 选择收件人（客户列表多选 / 手动输入邮箱）
- 编辑邮件模板（主题 + 富文本正文 + 兑换码变量）
- 支持立即发送与定时发送两种模式
- 发送历史追踪与状态统计

**关联页面**: `benefit-distribution.html` (入口), `customers.html` (收件人来源)

##### 业务逻辑

**发送状态流转**

```
[创建发送任务] → [pending 待发送] → [sending 发送中] → [delivered 已送达]
                                            ↓
                                     [failed 发送失败]
```

**定时发送规则**

- 选择定时发送 → 弹出日期时间选择器 → 最小可选时间为当前时间+30分钟
- 到达预定时间 → 自动开始发送 → 状态更新为 sending
- 可提前取消定时任务

##### 字段概述

**发送统计字段**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| pendingCount | Number | 待发送数量 |
| sendingCount | Number | 发送中数量 |
| deliveredCount | Number | 已送达数量 |
| failedCount | Number | 发送失败数量 |

**邮件模板字段**

| 字段名 | 类型 | 约束 | 说明 |
|--------|------|------|------|
| subject | String | ≤100字 | 邮件主题 |
| body | RichText | - | 正文（支持富文本） |
| codeVariable | String | - | 兑换码变量占位符 `{{code}}` |

---

### 2.3 M2 分销资源库

#### 功能概述

**模块定位**: 分销商的营销活动管理中心，覆盖优惠券创建、限时抢购配置、抽奖活动运营及营销用户管理全链路。

**核心职责**:
- 分销平台：7 大营销工具入口（优惠券包 / 单张优惠券 / 秒杀促销 / 权益包 / 余额赠送 / 邮件兑换 / 抽奖类）
- 用户列表：管理营销活动产生的分销消费者，按来源与活跃度分群
- 活动管理：统一管理所有营销活动的生命周期（创建→进行→结束→复制）
- 营销活动矩阵：7种活动类型完整配置能力
- 权益/礼品管理：优惠券、权益包、余额礼品卡配置

**关联页面**: `benefit-distribution.html` (发放平台联动), `orders.html` (营销订单追踪)

#### 业务逻辑

**1. 营销活动类型 vs 发放工具对照**

| M2 营销活动 | M1 发放工具 | 区别 |
|------------|------------|------|
| 优惠券(单/包) | 权益包 | 优惠券侧重折扣激励，权益包侧重组合价值 |
| 限时秒杀 | 无 | M2独有，设定时间窗口产生紧迫感 |
| 大转盘/九宫格/砸金蛋/盲盒 | 抽奖类发放工具 | M2是配置端（活动参数设置），M1是发放端（面向客户执行） |
| 余额礼品卡 | 余额赠礼 | M2是卡券创建，M1是发放执行 |

**2. 活动状态机**

```
[新建(draft)] → [待开始(scheduled)] → [进行中(running)] → [已结束(ended)]
     ↑                                                          ↓
     └──────────────── [复制(copy)] ←────────────────────────────┘
```

| 状态 | 说明 | 允许操作 |
|------|------|----------|
| draft | 草稿，未发布 | 编辑 / 删除 |
| scheduled | 已设开始时间，未到 | 编辑 / 立即开始 / 删除 |
| running | 进行中 | 查看 / 结束 |
| ended | 已结束 | 查看 / 复制 |

**3. 优惠券规则类型**

| 类型 | 规则 | 示例 |
|------|------|------|
| 满减 | 满X减Y | 满200减50 |
| 折扣 | X%折扣 | 8折 |
| 直减 | 直接减Y元 | 减30元 |

---

#### 2.3.1 分销平台 (distribution-platform.html)

**文件**: `distribution-platform.html`

##### 功能概述

**模块定位**: 营销工具入口中心，提供 7 大营销工具的选择与引导。

**核心职责**:
- 优惠券包：创建多商品组合礼包，批量发放优惠券
- 单张优惠券：创建单品优惠券，支持满减/折扣/直减
- 秒杀促销：设置限时特价活动，制造紧迫感
- 权益包：组合多项权益打包发放，提升客单价
- 余额赠送：向客户赠送账户余额，激活复购
- 邮件兑换：通过邮件下发兑换码，客户凭码领取权益
- 抽奖类：包含大转盘/九宫格/砸金蛋/盲盒四种抽奖玩法

##### 业务逻辑

**工具选择策略**

- 优惠券包：适合多商品打包促销，提高客单价
- 单张优惠券：适合单品推广，降低客户决策门槛
- 秒杀促销：适合节日大促，利用时间压力促进转化
- 权益包：适合长期价值绑定与会员式营销，提升客户粘性
- 余额赠送：适合激活沉睡客户、复购激励、定向补偿
- 邮件兑换：适合邮件营销、定向邀约、B2B 渠道批量派发
- 抽奖类：适合拉新裂变、活动引流、社交传播，4 种玩法（大转盘/九宫格/砸金蛋/盲盒）可按场景选择

##### 字段概述

**工具卡片字段**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| toolName | String | 工具名称 |
| iconClass | CSS | 图标样式 |
| description | String | 功能描述 |
| targetPage | String | 跳转目标 |

#### 2.3.2 用户列表 (distribution-users.html)

**文件**: `distribution-users.html`

##### 功能概述

管理营销活动产生的分销消费者，按来源渠道与活跃度分群查看。

##### 业务逻辑

**用户来源分类**

| 来源 | 占比(参考) | 产生场景 |
|------|-----------|----------|
| 优惠券礼包 | 35% | 领取优惠券礼包的客户 |
| 优惠券 | 28% | 领取单品优惠券的客户 |
| 限时抢购 | 22% | 参与抢购活动的客户 |
| 直接购买 | 15% | 自然流量直接采购 |

**用户活跃度判定**

| 状态 | 判定条件 |
|------|----------|
| 活跃 | 最近活跃 ≤ 30天 |
| 沉默 | 30天 < 最近活跃 ≤ 90天 |
| 流失 | 最近活跃 > 90天 |

##### 字段概述

**表格列字段**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| userId | String | 用户ID |
| nickname | String | 昵称 |
| phone | String | 手机号（掩码） |
| sourceActivity | String | 来源活动名称 |
| sourceType | Enum | coupon-pack/coupon/flash-sale/direct |
| firstJoin | Date | 首次参与时间 |
| lastActive | Date | 最近活跃时间 |
| status | Enum | active/silent/churned |

#### 2.3.3 活动管理 (activity-management.html)

**文件**: `activity-management.html`

##### 功能概述

统一管理所有营销活动，提供创建、监控、结束、复制全生命周期操作。

##### 业务逻辑

**活动生命周期操作**

| 当前状态 | 可执行操作 | 结果状态 |
|----------|-----------|----------|
| 草稿(draft) | 编辑 / 删除 / 发布 | scheduled / deleted |
| 待开始(scheduled) | 编辑 / 立即开始 / 删除 | running / deleted |
| 进行中(running) | 查看 / 结束 | ended |
| 已结束(ended) | 查看 / 复制 | draft(新活动) |

##### 字段概述

**表格列字段**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| activityName | String | 活动名称 |
| activityType | Enum | pack(黄)/coupon(蓝)/flash(红)/lottery(紫) |
| status | Enum | running(绿)/scheduled(黄)/ended(灰) |
| participants | Number | 参与人数 |
| conversionRate | Number(%) | 转化率 |
| createTime | DateTime | 创建时间 |

#### 2.3.4 营销活动矩阵

| 活动类型 | 页面文件 | 功能描述 |
|----------|----------|----------|
| 限时秒杀 | flash-sale.html | 指定商品限时折扣配置，含时间设置、商品选择、价格设定、库存限制 |
| 大转盘 | lottery-wheel.html | 6-8扇区转盘抽奖配置，可视化角度调整与旋转动画预览 |
| 九宫格 | lottery-grid.html | 3×3 九宫格抽奖配置，支持拖拽调整奖品位置 |
| 砸金蛋 | lottery-egg.html | 6-12个金蛋配置，选择敲击特效与碎裂粒子效果 |
| 盲盒 | lottery-blindbox.html | 3-6个盲盒，3种外观样式选择 |
| H5模板 | lottery-h5-template.html | 抽奖活动H5模板页面 |
| 营销H5 | marketing-h5-template.html | 通用营销H5模板页面 |

#### 2.3.5 权益/礼品管理

| 页面 | 功能 |
|------|------|
| `benefit-pack.html` | 权益包组合配置，选择多个权益组合为礼包 |
| `coupon-single.html` | 单次优惠券创建，配置满减/折扣/直减规则 |
| `coupon-pack.html` | 优惠券包组合，配置多商品组合优惠券 |
| `balance-gift.html` | 余额礼品卡配置，向客户赠送账户余额 |

---

### 2.4 M3 财务与结算

#### 功能概述

**模块定位**: 分销商的资金管理中心，覆盖账户余额、充值、佣金明细及结算申请全流程。

**核心职责**:
- 我的钱包：查看账户余额/累计佣金/冻结金额，支持充值与结算申请
- 佣金明细：按订单维度追踪每笔佣金的产生、冻结、结算、退款
- 钱包充值：账户余额充值入口，支持多种支付方式

**关联页面**: `purchase-order.html` (采购支付), `orders.html` (分销订单佣金产生来源)

#### 业务逻辑

**1. 佣金生命周期**

```
分销订单完成 → 佣金产生(frozen 冻结中)
     ↓ T+7
佣金解冻(pending 待发放)
     ↓ 分销商主动申请
结算审核中(reviewing)
     ↓ 平台审核通过
已到账(settled) → 转入钱包余额
```

| 状态 | 说明 | 账户体现 |
|------|------|----------|
| 冻结中(frozen) | 订单完成后佣金锁定7天，防退款 | 计入"冻结金额" |
| 待发放(pending) | 冻结期满，可申请结算 | 计入"可结算佣金" |
| 已结算(settled) | 结算到账 | 计入"累计佣金"、"账户余额" |
| 已退款(refunded) | 对应订单退款，佣金扣回 | 从冻结/待发放中扣除 |

> **T+7 规则（2026-06-01 确认）**: 订单完成后佣金冻结 **7 个自然日（UTC+8）**，以订单完成时间所在 UTC+8 自然日为 Day 0，至 Day 7 后的第一个结算触发时刻（周结=每周一 00:00 UTC+8 / 日结=每日 00:00 UTC+8 / 月结=每月1日 00:00 UTC+8）自动解冻转为待发放。期间若订单退款则佣金自动扣回。T+7 冻结期内的汇率波动由平台承担，结算时以 Bloomberg BFIX 定盘价快照为准。

**2. 充值 → 支付 → 结算 资金闭环**

```
[支付宝/微信/银行卡] ──充值──→ [账户余额]
                                   ↓
                            [采购支付/活动发放]
                                   ↓
                            [平台/供应商收款]
                                   ↓
                            [佣金结算] ──→ [申请提现] ──→ [收款账户]
```

**3. 结算申请规则**

| 规则 | 说明 |
|------|------|
| 最低结算额 | ¥100起步 |
| 最高限额 | 不超过"可结算佣金"余额 |
| 到账周期 | T+7 工作日（平台审核处理） |
| 收款账户 | 需提前绑定银行卡/微信/支付宝收款方式 |

---

#### 2.4.1 我的钱包 (settlements.html)

**文件**: `settlements.html`

##### 功能概述

钱包总览页面，展示账户资金状况并提供充值、结算申请入口。

##### 业务逻辑

**结算审核状态机（闭环）**

```
[申请提交] → [received 已接收] → [auditing 财务审核] → [payable 待支付] → [paid 已支付]
                                       ↓
                                 [rejected 已驳回] → [重新申请]
```

| 状态 | 代码 | 说明 |
|------|------|------|
| 申请提交 | `submitted` | 分销商提交结算申请（含线上/线下两种结算方式） |
| 已接收 | `received` | 平台已接收申请，进入审核队列 |
| 财务审核 | `auditing` | 平台财务对申请金额、关联订单、收款账户进行核对 |
| 待支付 | `payable` | 审核通过，等待平台执行付款 |
| 已支付 | `paid` | 平台完成付款（线上原路退回/线下公对公到账），流程闭环 |
| 已驳回 | `rejected` | 审核未通过，分销商可修改后重新申请 |

**结算方式（2 种并列）**

| 结算方式 | 适用场景 | 资金流向 | 到账时效 |
|---------|---------|---------|---------|
| 线上结算 | 标准提现、小额结算 | 平台 → 分销商原路账户（支付宝/微信/银行转账） | T+1 ~ T+3 |
| 线下公对公打帐 | 大额结算、企业对公业务 | 分销商企业账户 ↔ 平台企业账户，线下银行电汇 | T+3 ~ T+7（以银行到账为准） |

> **线下公对公打帐说明**: 适用于企业资质的分销商大额结算场景。分销商在结算申请中需提供企业对公账户信息（户名/账号/开户行/统一社会信用代码），平台财务审核通过后通过银行对公电汇打款，到账时效以银行为准，结算单状态在确认到账后由"待支付"转为"已支付"。

##### 字段概述

**钱包概览字段**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| balance | Number(¥) | 账户余额（可用于支付） |
| totalCommission | Number(¥) | 累计佣金（历史总和） |
| frozenAmount | Number(¥) | 冻结金额（T+7期内佣金，以 UTC+8 自然日起算） |

**结算列表字段**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| settleNo | String | 结算单号 |
| applyAmount | Number(¥) | 申请金额 |
| settlementMethod | Enum | online(线上结算) / offline-b2b(线下公对公打帐) |
| receiveAccount | String | 收款账户（线上为原路账户摘要，线下为企业对公账户信息） |
| applyTime | DateTime | 申请时间 |
| auditStatus | Enum | submitted/received/auditing/payable/paid/rejected |

#### 2.4.2 佣金明细 (commission-details.html)

**文件**: `commission-details.html`

##### 功能概述

按订单维度追踪每笔佣金的完整生命周期（冻结→待发→结算→退款），支持按结算状态筛选与导出。

##### 业务逻辑

**佣金与订单的联动**

- 订单完成 → 佣金自动产生，进入"冻结中"
- 订单退款 → 对应佣金从冻结中扣除，进入"已退款"
- 冻结期满(T+7, UTC+8自然日) → 佣金从"冻结中"转入"待发放"（下一个结算触发时刻统一处理）

##### 字段概述

| 字段名 | 类型 | 说明 |
|--------|------|------|
| orderNo | String | 关联订单号 |
| productName | String | 商品名称 |
| commissionRate | Number(%) | 佣金比例 |
| commissionAmount | Number(¥) | 佣金金额（可排序） |
| settleStatus | Enum | frozen/pending/settled/refunded |
| createTime | DateTime | 产生时间（可排序） |

#### 2.4.3 钱包充值 (wallet-recharge.html)

**文件**: `wallet-recharge.html`

##### 功能概述

账户余额充值专用页面，提供多种金额选择与支付方式。

##### 业务逻辑

**充值规则**

| 规则 | 说明 |
|------|------|
| 最低充值额 | ¥100 |
| 步长 | ¥100（自定义输入必须为100的倍数） |
| 到账时间 | 即时到账 |
| 支付限额 | 单笔不超过 ¥50,000 |

##### 字段概述

| 字段名 | 类型 | 约束 | 说明 |
|--------|------|------|------|
| currentBalance | Number(¥) | - | 当前余额展示 |
| presetAmounts | Array<Number> | [100,500,1000,5000] | 预设金额按钮组 |
| customAmount | Number | ≥100, 步长100 | 自定义金额 |
| payMethod | Enum | wechat/alipay/bankcard | 支付方式 |
| selectedPreset | Number/null | - | 当前选中的预设金额 |

---

### 2.5 M4 通知管理

**文件**: `distributor/notification.html`

#### 功能概述

**模块定位**: 分销商的消息中心，聚合系统通知、业务通知与资金通知，支持已读未读状态管理。

**核心职责**:
- 分类展示三种通知类型（系统/业务/资金）
- 未读数量徽章实时提醒
- 支持单条删除、批量删除、全部标为已读

#### 业务逻辑

**通知类型分类**

| 类型 | 触发场景 | 示例 |
|------|----------|------|
| 系统通知 | 平台规则变更、维护公告 | "平台将于5月30日进行系统升级" |
| 业务通知 | 订单状态变更、结算审核结果、授权到期提醒 | "订单ORD001已完成，佣金¥14.95已冻结" |
| 资金通知 | 充值到账、结算到账、退款通知 | "账户充值¥1,000已到账" |

**已读/未读状态管理**

```
收到新通知 → 标题加粗+未读徽章
点击通知行 → 展开详情 → 标记为已读 → 标题恢复常规
点击[全部标为已读] → 所有未读 → 已读
```

#### 字段概述

| 字段名 | 类型 | 说明 |
|--------|------|------|
| id | String | 通知ID |
| title | String | 标题（粗体=未读） |
| content | String | 内容摘要（2行截断） |
| type | Enum | system/business/finance |
| isRead | Boolean | 是否已读 |
| createdAt | DateTime | 通知时间（显示相对时间） |

---

### 2.6 M5 账户管理

#### 功能概述

**模块定位**: 分销商的企业信息与账户安全设置中心。

**核心职责**:
- 企业信息：维护企业基本信息、联系信息、分销资质
- 账户安全：登录密码修改、绑定手机/邮箱验证
- 登录页面：分销商身份认证入口
- 操作日志：记录分销商账号的所有操作行为，支持按时间、操作类型筛选

---

#### 2.6.1 企业信息 (profile.html)

**文件**: `profile.html`

##### 功能概述

分销商企业资质与联系信息的管理维护页面。

##### 业务逻辑

**资质认证状态流转**

```
[未认证] → [提交审核] → [审核中] → [已认证]
              ↓
         [审核驳回] → [重新提交]
```

| 状态 | 说明 | 分销功能影响 |
|------|------|------------|
| 未认证 | 尚未提交资质 | 部分功能受限（不可结算） |
| 审核中 | 平台审核中 | 正常使用，结算待审核通过 |
| 已认证 | 审核通过 | 全部功能正常 |
| 已驳回 | 审核不通过 | 需重新提交，原功能限制 |

##### 字段概述

**企业基本信息字段**

| 字段名 | 类型 | 约束 | 说明 |
|--------|------|------|------|
| companyName | String | 必填 | 企业名称 |
| shortName | String | 选填 | 企业简称 |
| creditCode | String | 18位 | 统一社会信用代码 |
| companyType | Enum | - | 企业类型 |
| industry | String | - | 所属行业 |
| address | String | - | 经营地址 |
| businessLicense | File(URL) | - | 营业执照（缩略图+可放大） |

#### 2.6.2 登录 (login.html)

| 属性 | 值 |
|------|-----|
| 背景 | `linear-gradient(135deg, #667eea, #764ba2)` 紫色渐变 |
| 卡片 | 白色圆角 16px，420px 宽 |
| 动画 | slideUp 0.6s ease-out |
| 表单 | 邮箱/密码，输入框带左侧图标 |
| Logo | "FuloMax" 36px/700，主题色 #667eea |

#### 2.6.3 操作日志 (operation-log.html)

**文件**: `operation-log.html`

**功能概述**: 记录分销商账号的所有操作行为，支持按时间、操作类型筛选。

---

### 2.7 分销商端公共模块

**文件**: `distributor/common.js` (1,334 行)

#### 功能概述

**模块定位**: 分销商端全局 JavaScript 工具库，提供所有分销页面共用的 UI 组件、工具函数与表单验证能力。

**核心职责**:
- FY 全局命名空间：提供 toast 提示、确认框、模态框、页面跳转、格式化工具
- FormValidator：完整的表单验证框架，支持全量验证、实时验证、错误动画
- ModalManager：模态框管理与属性回填
- TabsManager：Tab 切换管理
- TableSort：表格排序
- EChartsManager：Chart.js/ECharts 图表管理
- InputModal：输入型弹窗

#### 2.7.1 FY 全局命名空间

```javascript
var FY = {
    toast: {
        show(message, type, duration) // 彩色Toast, 默认3000ms, fySlideIn/fySlideOut动画
    },
    confirm: {
        show(title, message, onConfirm, onCancel) // 白底确认框, btn-primary/btn-default
    },
    modal: {
        open(modalId),    // flex显示 + overflow:hidden
        close(modalId)    // 隐藏 + 恢复滚动
    },
    page: {
        goTo(url)         // 页面跳转
    },
    utils: {
        formatDate(date, fmt),  // YYYY-MM-DD HH:mm
        formatMoney(amount)     // ¥XX,XXX.XX (zh-CN locale)
    }
};
```

#### 2.7.2 FormValidator 表单验证模块 (178-533行)

| 方法 | 签名 | 说明 |
|------|------|------|
| validate | `validate(formId)` | 验证整个表单, 聚焦首个错误字段 |
| validateField | `validateField(input, form)` | 验证单个字段, 返回 {valid, message} |
| validateRealtime | `validateRealtime(input)` | 实时验证(带防抖300ms), 用于 input/blur 事件 |
| showError | `showError(input, message)` | 显示错误样式 + shake抖动动画 |
| clearError | `clearError(input)` | 清除单字段错误 |
| showSuccess | `showSuccess(input)` | 显示成功状态(绿色边框) |
| clearAllErrors | `clearAllErrors(form)` | 清除所有错误状态 |
| reset | `reset(formId)` | 重置表单 + 清除验证状态 |
| getFieldLabel | `getFieldLabel(input, form)` | 智能获取标签 (aria-label → label[for] → placeholder) |
| isValidEmail | `isValidEmail(email)` | 邮箱格式验证 |
| isValidPhone | `isValidPhone(phone)` | 手机号验证 `^1[3-9]\d{9}$` |
| applyCustomRule | `applyCustomRule(input, value)` | 自定义规则: amount/quantity/idcard/date-range/password-strength/url |

#### 2.7.3 增强型验证函数 (599-1304行)

| 函数 | 说明 |
|------|------|
| `validateForm(formId)` | 增强版全表单验证，支持 pattern/confirmPassword/maxLength |
| `showFieldError(input, message)` | 显示字段错误 + shake 0.5s |
| `clearFieldError(input)` | 清除字段错误 |
| `clearAllErrors(form)` | 清除全部错误 |
| `isValidEmail(email)` | 邮箱验证 |
| `isValidPhone(phone)` | 手机号验证 |
| `validateFieldOnInput(input)` | 输入实时验证 |

#### 2.7.4 增强型 Toast 系统 (831-929行)

| 特性 | 说明 |
|------|------|
| 自动适配 | 优先使用 FY.toast，否则创建自定义 |
| 样式 | 左边框着色，slideInRight 动画 |
| 图标 | Font Awesome (check-circle / times-circle / exclamation-triangle / info-circle) |

#### 2.7.5 增强型确认对话框 (931-1006行)

| 特性 | 说明 |
|------|------|
| 自动适配 | 优先使用 FY.confirm，否则创建自定义 |
| 样式 | 白色弹窗，360px 最小宽度，btn-danger 红色确定按钮 |

#### 2.7.6 业务场景专用验证

| 函数 | 说明 |
|------|------|
| `validateOrderData(orderData)` | 订单完整性验证 (客户/商品/数量/价格) |
| `validateCustomerData(customerData)` | 客户信息验证 (姓名≥2字/手机/邮箱/地址≥5字) |
| `validatePriceAdjustment(currentPrice, newPrice, onConfirm)` | 价格调整幅度验证 (>50% 弹框警告) |

#### 2.7.7 表单工具函数

| 函数 | 说明 |
|------|------|
| `batchValidateFields(fields)` | 批量验证多字段 (rules: required/email/phone/minLength/maxLength) |
| `resetForm(formId)` | 重置表单到初始状态 |
| `setLoadingState(formId, isLoading)` | 设置加载状态 (禁用输入+按钮文案变更) |
| `showInputModal(title, message, onConfirm, onCancel)` | 输入型弹窗 |
| `closeInputModal()` | 关闭输入弹窗 |

#### 2.7.8 表单验证事件初始化

```javascript
function initFormValidationListeners() {
    // 为所有 [required] 字段绑定:
    // - input: debounce 300ms → FormValidator.validateRealtime
    // - blur: FormValidator.validateRealtime
    // - focus: 移除 shake 动画
}
```

---

### 2.8 订单管理

**文件**: `orders.html`, `order-detail.html`

#### 功能概述

**模块定位**: 分销端核心订单管理中心，展示分销工具产生的全部客户订单及其履约、佣金状态。

**核心职责**:
- `orders.html`: 分销订单列表页，支持多状态Tab筛选（排队中/处理中/发货中/已完成/异常/已退款/已取消）、订单来源筛选、分页浏览
- `order-detail.html`: 订单详情页，展示订单完整信息、履约进度时间线、佣金明细

> **与采购订单的区别**: 采购订单（purchase-order.html）是分销商向平台采购商品的订单；分销订单（orders.html）是分销商的客户通过分销工具（优惠券礼包/限时抢购/优惠券/直接购买）产生的订单。分销订单由平台处理履约，分销商获得佣金。

#### 业务逻辑

**1. 分销订单状态机（7 态）**

```
客户下单 → [queuing 排队中] → [processing 处理中] → [shipping 发货中] → [completed 已完成]
              ↓                   ↓                       ↓                    ↓
         [cancelled 已取消]  [abnormal 异常]         [abnormal 异常]       [refunded 已退款]
                                 ↓                       ↓
                            [cancelled 已取消]       [cancelled 已取消]
```

| 状态 | 颜色 | 底层逻辑 | 佣金状态 |
|------|------|---------|---------|
| 排队中(queuing) | ⚪ 灰色 | 订单进入队列，等待平台匹配供应商与库存 | 不产生 |
| 处理中(processing) | 🔵 蓝色 | 平台匹配供应商，库存校验，锁定订单归属 | 待冻结 |
| 发货中(shipping) | 🟡 橙色 | 供应商执行履约，平台监控进度与超时预警 | 冻结中 |
| 已完成(completed) | 🟢 绿色 | 履约交付完成 → 触发佣金结算（冻结→可提现） | 可提现 |
| 异常(abnormal) | 🟠 橙红色 | 履约链路出现异常（库存不足/供应商失败/卡密缺失等），需平台介入 | 冻结中（不结算） |
| 已退款(refunded) | 🔴 红色 | 客户发起退款且退款完成 → 资金退回 → 佣金扣回 | 已扣回 |
| 已取消(cancelled) | ⚫ 深灰 | 客户主动取消 / 异常取消 → 资金退回 → 佣金扣回 | 已扣回 |

> **状态闭环说明**: queuing → processing → shipping → completed 为主线；abnormal 可由 processing/shipping 触发，经平台处理后可回退至 processing 或推进至 cancelled/refunded；refunded 由 completed 或 abnormal 转入。

**2. 订单来源分类**

| 来源 | source值 | CSS类 | 说明 |
|------|----------|-------|------|
| 直接购买 | direct | source-direct(蓝) | 客户通过分销商链接直接购买 |
| 优惠券礼包 | coupon-pack | source-coupon-pack(紫) | 通过优惠券礼包活动产生 |
| 优惠券 | coupon | source-coupon(橙) | 通过单品优惠券产生 |
| 限时抢购 | flash | source-flash(红) | 通过限时秒杀活动产生 |

> **拓扑约束**: 分销链路为二级结构（平台 → 分销商 → 终端用户），不存在"区域代理"中间节点，订单来源不包含"区域代理代下单"。

**3. 佣金与订单关联规则**

```
订单完成 → 按分销商佣金比例自动计算佣金 → 进入T+7冻结期
  ↓
T+7期满 → 佣金从"冻结中"转入"待发放" → 可申请提现
  ↓
若订单退款 → 佣金按比例扣回 → 状态标记为"已退款"
```

#### 字段概述

**筛选栏字段**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| orderNo | String | 订单号搜索 |
| status | Enum | queuing/processing/shipping/completed/abnormal/refunded/cancelled |
| source | Enum | all/direct/coupon-pack/coupon/flash |
| dateStart | Date | 下单时间起始 |
| dateEnd | Date | 下单时间截止 |
| buyerName | String | 买家姓名搜索 |
| buyerPhone | String | 买家手机号搜索 |

**订单Tab字段（7 态）**

| TabKey | 标签 | 说明 |
|--------|------|------|
| all | 全部 | 默认展示 |
| queuing | 排队中 | 订单已创建，等待平台匹配供应商 |
| processing | 处理中 | 平台匹配供应商，库存校验 |
| shipping | 发货中 | 供应商履约中 |
| completed | 已完成 | 履约完成，订单结束 |
| abnormal | 异常 | 履约链路异常，需平台介入 |
| refunded | 已退款 | 客户退款完成，资金已退回 |
| cancelled | 已取消 | 客户取消或异常取消，资金已回退 |

**表格列字段 (orders.html)**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| orderNo | String | 订单号（ORD开头） |
| buyer | String | 买家姓名 |
| buyerPhone | String | 买家手机号 |
| product | String | 商品名称 |
| amount | Number(¥) | 订单金额 |
| source | Enum | direct/coupon-pack/coupon/flash |
| sourceLabel | String | 来源中文标签 |
| status | Enum | queuing/processing/shipping/completed/abnormal/refunded/cancelled |
| statusSub | String | 状态副标题（如"分配订单-匹配供应商"） |
| commission | Number(¥) | 佣金金额 |
| commissionStatus | Enum | 待冻结/冻结中/可提现/已扣回 |
| campaign | String | 关联活动名称 |
| time | DateTime | 下单时间 |

**订单状态体系（分销订单）**

> 分销订单的支付、履约、售后均由平台处理，分销商无需介入底层流程。订单状态反映的是平台对订单的处理进度。具体状态与底层逻辑详见上方业务逻辑。

**标注位置**: `orders.html` 订单状态列标题 `<th>订单状态</th>`、`order-detail.html` 订单状态字段标签

---


## 3. 跨端交互与数据流


### 4.1 角色权限矩阵

| 功能 | 分销商 (Distributor) |
|------|:--:|
| 查看工作台 KPI | ✅ |
| 查看订单 | ✅ (管理) |
| 采购商品 | ✅ |
| 管理客户 | ✅ |
| 发放权益 | ✅ |
| 创建营销活动 | ✅ |
| 佣金结算 | ✅ |
| 提现 | ✅ |
| 管理账户信息 | ✅ (企业) |

### 4.2 数据供应链

```
FuloMax 平台(供应商)
  │  提供基础商品
  ▼
分销商 (Distributor)
  │  采购 → 定价 → 包装 → 分配
  │
  ├──→ 营销活动(优惠券包/单张优惠券/秒杀促销/权益包/余额赠送/邮件兑换/抽奖类) → 终端用户
  │
  └──→ 直接发放 → 终端用户（客户管理中导入的福利对象）
        │
        ▼
      终端消费者下单
        │
        ▼
      订单数据回流到分销商只读视图
      佣金按分销商等级比例自动结算
```

### 4.3 页面导航图

```
分销商登录 (login.html)
  │
  ├─ 工作台 (dashboard.html)
  │   ├─ 采购中心 (purchase-center.html) ─→ 采购订单 (purchase-order.html)
  │   ├─ 商品中心 (authorized-products.html)
│   ├─ 发放平台 (benefit-distribution.html)
│   │   ├─ 余额赠礼 (balance-gift.html)
│   │   ├─ 邮箱发放 (email-distribution.html)
│   │   ├─ 权益包 (benefit-pack.html)
│   │   ├─ 九宫格抽奖 (lottery-grid.html)
│   │   ├─ 开盲盒抽奖 (lottery-blindbox.html)
│   │   ├─ 大转盘抽奖 (lottery-wheel.html)
│   │   └─ 砸金蛋抽奖 (lottery-egg.html)
│   ├─ 权益管理 (benefit-management.html)
│   ├─ 客户管理 (customers.html) ─→ 客户导入 (customer-import.html)
│   ├─ 分销平台 (distribution-platform.html) ─→ 用户列表 (distribution-users.html)
│   ├─ 活动管理 (activity-management.html)
│   │   ├─ 限时秒杀 (flash-sale.html)
│   │   ├─ 优惠券 (coupon-single.html)
│   │   ├─ 优惠券礼包 (coupon-pack.html)
│   │   ├─ 大转盘 (lottery-wheel.html)
│   │   ├─ 九宫格 (lottery-grid.html)
│   │   ├─ 砸金蛋 (lottery-egg.html)
│   │   ├─ 盲盒 (lottery-blindbox.html)
│   │   ├─ 抽奖H5模板 (lottery-h5-template.html)
│   │   └─ 营销H5模板 (marketing-h5-template.html)
│   ├─ 我的钱包 (settlements.html)
│   │   ├─ 佣金明细 (commission-details.html)
│   │   └─ 钱包充值 (wallet-recharge.html)
│   ├─ 订单管理 (orders.html) ─→ 订单详情 (order-detail.html)
│   ├─ 通知管理 (notification.html)
│   └─ 企业信息 (profile.html)

分销商登录 ─→ 工作台 ─→ 订单 ─→ 钱包 ─→ 账号设置
```

---


## 4. 业务流程图

### 4.1 分销商端 M0 工作台业务流程图

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                    分销商端 M0 工作台业务流程                                    │
│                                                                              │
│  ┌──────────┐                                                               │
│  │ 分销商登录 │                                                               │
│  └────┬─────┘                                                               │
│       │                                                                      │
│       ▼                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐           │
│  │                   M0 工作台 (dashboard)                       │           │
│  │                                                              │           │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │           │
│  │  │  经营概览    │  │  快捷入口    │  │  待办事项    │      │           │
│  │  │              │  │              │  │              │      │           │
│  │  │ 今日订单数   │  │ 商品中心     │  │ 待处理订单  │      │           │
│  │  │ 今日营收    │  │ 分销平台     │  │ 待结算款项  │      │           │
│  │  │ 客户增长率   │  │ 客户管理     │  │ 待审核商品  │      │           │
│  │  │ 资金余额    │  │ 财务管理     │  │ 待处理争议  │      │           │
│  │  └──────────────┘  └──────────────┘  └──────────────┘      │           │
│  └──────────────────────────┬───────────────────────────────────┘           │
│                             │                                                │
│         ┌───────────────────┼───────────────────┐                           │
│         │                   │                   │                           │
│         ▼                   ▼                   ▼                           │
│  ┌──────────┐        ┌──────────┐        ┌──────────┐                      │
│  │ M1 商品  │        │ M2 分销  │        │ M3 客户  │                      │
│  │ 资源库   │        │ 资源库   │        │  管理    │                      │
│  └──────────┘        └──────────┘        └──────────┘                      │
│         │                   │                   │                           │
│         └───────────────────┼───────────────────┘                           │
│                             │                                                │
│                             ▼                                                │
│  ┌──────────────────────────────────────────────────────────────┐           │
│  │              M4 财务管理  +  M5 账户设置                       │           │
│  │                                                              │           │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐    │           │
│  │  │ 钱包/结算│  │ 佣金明细  │  │ 充值     │  │ 账户安全  │    │           │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘    │           │
│  └──────────────────────────────────────────────────────────────┘           │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 4.2 分销商端 M1 商品资源库业务流程图

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                    分销商端 M1 商品资源库业务流程                                 │
│                                                                              │
│  ┌──────────┐                                                               │
│  │ 平台商品库 │ (供应商已上架、平台审核通过的商品)                                  │
│  └────┬─────┘                                                               │
│       │                                                                      │
│       ▼                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐           │
│  │                    分销商商品中心                               │           │
│  │                                                              │           │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐    │           │
│  │  │ 全部商品  │  │ 授权商品  │  │ 分类筛选  │  │ 价格筛选  │    │           │
│  │  │ (All)   │  │(Authorized│  │ (Category│  │ (Price   │    │           │
│  │  │         │  │ Products) │  │  Filter) │  │  Range)  │    │           │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘    │           │
│  └──────────────────────────┬───────────────────────────────────┘           │
│                             │                                                │
│                             ▼                                                │
│  ┌──────────────────────────────────────────────────────────────┐           │
│  │                    采购选品决策                                 │           │
│  │                                                              │           │
│  │  ┌──────────┐    ┌──────────┐    ┌──────────┐               │           │
│  │  │ 查看详情  │───▶│ 采购价格  │───▶│ 创建采购单 │               │           │
│  │  │(SPU/SKU) │    │(分销价)  │    │(Purchase) │               │           │
│  │  └──────────┘    └──────────┘    └────┬─────┘               │           │
│  └───────────────────────────────────────┼───────────────────────┘           │
│                                          │                                   │
│                                          ▼                                   │
│  ┌──────────┐    ┌──────────┐    ┌──────────┐                             │
│  │ 采购订单  │───▶│ 供应商履约 │───▶│ 商品入库  │                             │
│  │(已创建)  │    │(发货)    │    │(到货确认) │                             │
│  └──────────┘    └──────────┘    └──────────┘                             │
│                                                                              │
│  关键决策要素：分销价利润率 + 供应商评级 + 履约时效 + 市场需求                      │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 4.3 分销商端 M2 分销资源库业务流程图

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                    分销商端 M2 分销资源库业务流程 (营销活动全矩阵)                  │
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────┐           │
│  │                    分销平台入口                                │           │
│  │                                                              │           │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐                  │           │
│  │  │ 优惠券礼包 │  │  优惠券  │  │ 限时抢购  │                  │           │
│  │  │(组合)    │  │ (单品)   │  │ (秒杀)   │                  │           │
│  │  └────┬─────┘  └────┬─────┘  └────┬─────┘                  │           │
│  └───────┼──────────────┼──────────────┼────────────────────────┘           │
│          │              │              │                                      │
│          ▼              ▼              ▼                                      │
│  ┌──────────────────────────────────────────────────────────────┐           │
│  │                    活动创建 → 审核 → 发布                       │           │
│  │                                                              │           │
│  │  ┌──────────┐    ┌──────────┐    ┌──────────┐               │           │
│  │  │ 活动配置  │───▶│ 平台审核  │───▶│ 活动发布  │               │           │
│  │  │设置规则   │    │(合规检查) │    │(生效)    │               │           │
│  │  └──────────┘    └──────────┘    └────┬─────┘               │           │
│  └───────────────────────────────────────┼───────────────────────┘           │
│                                          │                                   │
│                                          ▼                                   │
│  ┌──────────────────────────────────────────────────────────────┐           │
│  │                    营销活动执行                                 │           │
│  │                                                              │           │
│  │  ┌──────────┐    ┌──────────┐    ┌──────────┐               │           │
│  │  │ 分享投放  │───▶│ 客户参与  │───▶│ 带动销售  │               │           │
│  │  │(链接/码) │    │(领取/抢购)│    │(转化)    │               │           │
│  │  └──────────┘    └──────────┘    └──────────┘               │           │
│  └──────────────────────────────────────────────────────────────┘           │
│                                                                              │
│  营销工具：优惠券包 / 单张优惠券 / 秒杀促销 / 权益包 / 余额赠送 / 邮件兑换 / 抽奖类(大转盘·九宫格·砸金蛋·盲盒)  │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 4.4 分销商端 M3 客户管理业务流程图

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                    分销商端 M3 客户管理业务流程                                   │
│                                                                              │
│  ┌──────────┐    ┌──────────┐    ┌──────────┐                             │
│  │ 客户导入  │    │ 客户搜索  │    │ 客户注册  │                             │
│  │(批量/单个)│    │(分销商ID) │    │(自主注册) │                             │
│  └────┬─────┘    └────┬─────┘    └────┬─────┘                             │
│       │               │               │                                       │
│       └───────────────┼───────────────┘                                      │
│                       │                                                       │
│                       ▼                                                       │
│  ┌──────────────────────────────────────────────────────────────┐           │
│  │                    客户列表管理                                 │           │
│  │                                                              │           │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐    │           │
│  │  │ 客户信息  │  │ 消费记录  │  │ 权益管理  │  │ 标签分组  │    │           │
│  │  │(资料/备注)│  │(订单/金额)│  │(优惠券)  │  │(VIP/普通)│    │           │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘    │           │
│  └──────────────────────────┬───────────────────────────────────┘           │
│                             │                                                │
│                             ▼                                                │
│  ┌──────────────────────────────────────────────────────────────┐           │
│  │                    客户触达与转化                               │           │
│  │                                                              │           │
│  │  ┌──────────┐    ┌──────────┐    ┌──────────┐               │           │
│  │  │ 推送活动  │───▶│ 客户下单  │───▶│ 持续复购  │               │           │
│  │  │(精准营销) │    │(购买转化) │    │(留存)    │               │           │
│  │  └──────────┘    └──────────┘    └──────────┘               │           │
│  └──────────────────────────────────────────────────────────────┘           │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 4.5 分销商端 M4 财务管理业务流程图

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                    分销商端 M4 财务管理业务流程 (资金流转全景)                     │
│                                                                              │
│  ┌──────────┐                                                               │
│  │ 交易收入  │ (客户下单支付 → 平台代收)                                         │
│  └────┬─────┘                                                               │
│       │                                                                      │
│       ▼                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐           │
│  │                    资金处理流程                                 │           │
│  │                                                              │           │
│  │  ┌──────────┐    ┌──────────┐    ┌──────────┐               │           │
│  │  │ 交易扣费  │───▶│ 佣金计算  │───▶│ 余额更新  │               │           │
│  │  │(平台手续费)│    │(分销佣金) │    │(实时)    │               │           │
│  │  └──────────┘    └──────────┘    └────┬─────┘               │           │
│  └───────────────────────────────────────┼──────────────────────┘           │
│                                          │                                   │
│                                          ▼                                   │
│  ┌──────────────────────────────────────────────────────────────┐           │
│  │                    钱包管理                                     │           │
│  │                                                              │           │
│  │  ┌──────────┐    ┌──────────┐    ┌──────────┐               │           │
│  │  │ 余额查看  │    │ 充值     │    │ 提现     │               │           │
│  │  │(可用/冻结)│    │(在线充值) │    │(提现申请) │               │           │
│  │  └──────────┘    └──────────┘    └────┬─────┘               │           │
│  └───────────────────────────────────────┼──────────────────────┘           │
│                                          │                                   │
│                                          ▼                                   │
│  ┌──────────┐    ┌──────────┐    ┌──────────┐                             │
│  │ 提现申请  │───▶│ 平台审核  │───▶│ 到账完成  │                             │
│  │(提交)    │    │(财务复审) │    │(银行到账) │                             │
│  └──────────┘    └──────────┘    └──────────┘                             │
│                                                                              │
│  结算周期：T+N (N=7/15/30) / 佣金率：按商品品类差异化配置                         │
└──────────────────────────────────────────────────────────────────────────────┘
```

---


---

## 5. 版本历史

| 版本 | 日期 | 变更说明 |
|------|------|----------|
| v4.2 | 2026-07-01 | 全面清理冗余页面引用，按PRD页面模块功能模版复核所有独立PRD，统一状态枚举与业务逻辑描述：①订单来源统一为4类（直接购买/优惠券礼包/优惠券/限时抢购），佣金状态统一为refunded；②权益发放状态机重构为双维度（任务级：pending/in_progress/completed/partial_failed/paused/cancelled；权益级：unused/used/expired/recovering/recovered），与原型及独立PRD保持一致；③修正导航图中"代理登录"为"分销商登录"，补充订单管理分支，统一订单管理文件路径格式 |
| v4.1 | 2026-06-25 | 基于 prototype-v2026.06.25 一比一修正：①订单状态机统一为 7 态（queuing/processing/shipping/completed/abnormal/refunded/cancelled），同步订单Tab、筛选与表格字段枚举；②营销工具由"三大"修正为 7 工具（优惠券包/单张优惠券/秒杀促销/权益包/余额赠送/邮件兑换/抽奖类）；③结算状态机改为闭环（申请提交→已接收→财务审核→待支付→已支付），补充"线下公对公打帐"结算方式；④清理正文"区域代理""下级渠道"等冗余引用，分销链路明确为二级拓扑；⑤更新角色关系、数据供应链与营销工具流程图 |
| v4.0 | 2026-06-25 | 同步原型更新：删除区域代理端相关引用、修正发放平台章节标题、新增操作日志章节、删除冗余文档（分销商订单管理、分销商端采购订单、商品中心、结算查询） |
| v3.6 | 2026-06-01 | 从经营方端PRD拆分为独立文档 |
| v3.4 | 2026-05-24 | 基于 prototype-v2026.05.22 更新代理端 2.2 订单管理：筛选器重构为5维（搜索+日期+货币+支付+状态，移除国家/地区）；表格用「分销商」替换「时间」列；详情弹窗采用双栏布局移除充值信息；Mock数据扩展至15条；导出格式改为 Excel |
| v3.4 | 2026-05-21 | 新增模块功能-业务流程图：代理端核心流程、分销商 M0-M4 各模块业务流程共 6 张 |
| v3.3 | 2026-05-20 | 基于 prototype-v2026.05.11 原型全面复核：移除不存在的 products.html 页面引用；将 authorized-products.html 正名为"商品中心"并补充完整规格；新增 purchase-order.html(采购订单)、customer-import.html(客户导入)页面规格；更新 benefit-distribution 为 7 工具卡片模式；更新 settlements 为钱包卡片+结算Tab+弹窗模式；更新 commission-details 增加统计卡片+状态Tab；更新 wallet-recharge 为独立充值页面；更新 notification 类型Tab(系统/业务/资金)；更新 profile 增加分销资质/账户安全区 |
| v3.2 | 2026-05-18 | 基于 prototype-v2026.05.11 分析结果创建，覆盖代理端4页+分销商端31页完整描述，M0-M5六大模块结构化组织 |
| v3.1 | 2026-05-11 | 代理端订单管理重构v2.0（只读模式），钱包新增佣金管理整合 |
| v3.0 | 2026-04-15 | 分销商端 M0-M5 模块化重构 |
| v2.0 | 2026-03-01 | 代理端初版，分销商端功能规划 |
| v1.0 | 2026-01-15 | 初始版本 |