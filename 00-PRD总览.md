# FuloMax PRD 总览

---

## 文档信息

| 属性 | 内容 |
|------|------|
| **文档版本** | v4.0 |
| **创建日期** | 2026-05-18 |
| **最后更新** | 2026-06-25 |
| **基准原型版本** | prototype-v2026.06.25 |
| **适用范围** | FuloMax 全平台 (Platform / Supplier / Distributor / Consumer / Merchant) |
| **文档类型** | 产品需求文档总览 (PRD Overview) |
| **关联子文档** | 01-平台端PRD / 02-分销商端PRD / 04-供应商端PRD / 05-商户端PRD / 06-消费端PRD |

---

## 1. 产品概述

### 1.1 产品定位

FuloMax 是一个**全球化数字商品分发平台**，采用 **B2B2C** 商业模式，构建从上游供应商到下游消费者的完整数字商品流通链路。平台连接供应商（数字权益提供商）、平台运营方（Admin）、分销商（Distributor）与终端消费者（Consumer）四类核心角色，实现数字商品（游戏点卡、视频会员、音乐订阅、电子礼品卡等）的全球化采购、分销、交易与履约。

### 1.2 商业模式

```
┌──────────────────────────────────────────────────────────────────────┐
│                        FuloMax B2B2C 商业模型                         │
│                                                                      │
│  ┌──────────┐     ┌──────────────┐     ┌──────────────────────┐     │
│  │  供应商   │────▶│  FuloMax平台  │────▶│  分销商    │     │
│  │ Supplier  │     │   (Admin)    │     │ Distributor  │     │
│  └──────────┘     └──────┬───────┘     └──────────┬───────────┘     │
│                          │                        │                  │
│                          │     ┌──────────┐        │                  │
│                          └─────│  自营商城  │────────┘                  │
│                                │   Mall    │                           │
│                                └────┬─────┘                           │
│                                     │                                 │
│                                     ▼                                 │
│                            ┌────────────────┐                        │
│                            │   终端消费者     │                        │
│                            │   Consumer      │                        │
│                            └────────────────┘                        │
└──────────────────────────────────────────────────────────────────────┘
```

### 1.3 核心价值主张

| 维度 | 描述 |
|------|------|
| **全球化** | 覆盖 8+ 国家/地区（中国、美国、印尼、马来西亚、新加坡、泰国、菲律宾、巴西），多币种、多语言、多支付方式 |
| **全链路** | 从供应商准入 → 商品采购 → 分销网络 → 交易风控 → 履约交付 → 结算对账，全流程数字化管理 |
| **智能化** | 供应商健康度评分、智能支付路由、熔断自动保护、佣金自动分账计算 |
| **模块化** | 平台端 18 大功能模块，经营方端 M0-M5 六大模块，消费终端 4 条用户旅程 |
| **高可用** | 熔断机制（Circuit Breaker）、供应商联动（Linkage）、支付路由（Payment Routing）三层保障体系 |

---

## 2. 角色门户总览

### 2.1 门户规模统计

| 序号 | 角色门户 | 目录路径 | 页面数 | 模块数 | 核心职责 |
|------|---------|---------|--------|--------|---------|
| 1 | **平台管理员** | `admin/` | 88 | 19 | 全局运营管控、供应商管理、产品中心、订单分配、结算审核、广告投放管理、数字报表 |
| 2 | **供应商** | `supplier/` | 22 | 9 | 商品供应、库存管理、履约交付、结算对账、产品渠道熔断 |
| 3 | **分销商** | `distributor/` | 34 | 6 (M0-M5) | 采购商品、建立分销网络、营销活动、客户运营 |
| 4 | **消费者** | `consumer/` | 14 | 4 条用户旅程 | 商品浏览、下单购买、全球支付、售后服务 |
| 5 | **商户** | `merchant/` | 10 | 8 | API 商品采购、商品授权管理、订单处理、账户资金管理、对账结算、团队权限管理 |
| 6 | **登录** | `login/` | 5 | — | 各角色统一登录认证入口 |
| | **总计** | | **~172** | | |

### 2.2 平台管理员 (admin/)

| 属性 | 说明 |
|------|------|
| **页面总数** | 81 页 |
| **模块数量** | 18 个功能模块 |
| **核心框架** | common.js（2902行）、sidebar.js、transition.js |
| **CSS 架构** | base.css + shared-components.css + admin-common.css |
| **设计语言** | 浅色主题、左侧边栏导航、BEM 风格命名 |

**18 大功能模块：**

| 序号 | 模块名称 | 页面数 | 核心功能 |
|------|---------|--------|---------|
| 1 | 仪表盘 | 1 | KPI 概览、待办事项、快捷操作、商品销售 TOP10 |
| 2 | <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;margin-right:4px;">2</span> 供应商管理 | 7 | 供应商生命周期管理、健康度监控、熔断配置、绩效评估、评级配置 |
| 3 | <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;margin-right:4px;">3</span> 产品中心 | 10 | SPU/SKU 管理、分类管理、产品审核、API 管理、销售数据、属性字典 |
| 4 | <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;margin-right:4px;">4</span> API 产品 | 2 | API 化产品详情与编辑 |
| 5 | <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;margin-right:4px;">5</span> 订单管理 | 3 | 订单查询、分配状态、履约跟踪、实时监控 |
| 6 | <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;margin-right:4px;">6</span> 分销商管理 | 8 | 分销商准入审核、信息管理、等级设置、订单查看、采购订单、充值审核 |
| 7 | <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;margin-right:4px;">7</span> ~~代理商管理~~ | ~~已删除~~ | ~~区域代理端已从原型移除~~ |
| 8 | <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;margin-right:4px;">8</span> 佣金管理 | 1 | 佣金列表展示（规则/审核/日志/设置已合并至Tab） |
| 9 | <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;margin-right:4px;">9</span> 分配分发管理 | 4 | 订单分配规则、分发规则、操作日志 |
| 10 | <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;margin-right:4px;">10</span> 结算管理 | 4 | 供应商结算单生成、审核流、付款跟踪、经营方结算 |
| 11 | <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;margin-right:4px;">11</span> 支付管理 | 7 | 支付渠道管理、支付方式、支付路由、风控、促销 |
| 12 | <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;margin-right:4px;">12</span> 熔断管理 | 1 | 全局熔断规则配置、熔断记录、恢复记录 |
| 13 | <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;margin-right:4px;">13</span> 商城管理 | 6 | 自营商城订单、商品、促销、装修方案、趋势分析 |
| 14 | <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;margin-right:4px;">14</span> 商户管理 | 4 | 商户信息、API 接入、产品授权、订单管理 |
| 15 | <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;margin-right:4px;">15</span> 会员管理 | 2 | 会员信息查询、等级积分管理 |
| 16 | <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;margin-right:4px;">16</span> 用户权限 | 4 | RBAC 权限体系、用户/角色/权限/操作员管理 |
| 17 | <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;margin-right:4px;">17</span> 其他（通用） | 9 | 库存管理、履约监控、通知中心、操作日志、系统参数、对账管理、全球化配置、健康评分规则、客户管理、充值管理、退款管理、标签库、网站概况 |
| 18 | <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;margin-right:4px;">18</span> 数字报表 | 1 | 11 维度数据可视化分析中心 |
| 19 | <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;margin-right:4px;">19</span> 广告投放管理 | 6 | 投放概览、渠道管理、域名配置、追踪链接、模板管理、模板创建 |

### 2.3 供应商 (supplier/)

| 属性 | 说明 |
|------|------|
| **页面总数** | 21 页 |
| **模块数量** | 9 个功能模块 |
| **核心职责** | 商品供应、商品管理、订单履约、库存管理、售后处理、财务结算、产品渠道熔断 |

**9 大功能模块：**

| 序号 | 模块名称 | 核心功能 |
|------|---------|---------|
| 1 | M1 工作台 | 供应概览、KPI 展示、健康度监控、待办提醒 |
| 2 | M2 商品管理 | 商品上架/编辑、SPU/SKU 管理、供货模式配置 |
| 3 | M3 订单管理 | 订单接收、订单列表、状态流转 |
| 4 | M4 履约中心 | 手动/自动/API 履约、卡密/凭证交付、履约状态更新 |
| 5 | M5 库存管理 | 实时库存监控、库存预警、入库/出库记录 |
| 6 | M6 售后管理 | 争议处理、退款管理、售后申请处理 |
| 7 | M7 财务结算 | 结算单查看、对账确认、绩效评估、钱包管理 |
| 8 | M8 账户与通知 | 企业信息、API 回调配置、安全设置、通知偏好 |
| 9 | M9 产品渠道熔断 | 产品级渠道熔断规则配置、熔断记录与恢复 |

### 2.4 分销商 (distributor/)

| 属性 | 说明 |
|------|------|
| **页面总数** | 34 页 |
| **模块数量** | 6 个模块 (M0-M5) |
| **核心框架** | common.js（1334行）、FY 命名空间、FormValidator 验证模块 |
| **CSS** | dist-sup-common.css 公用样式 |

**M0-M5 六大模块：**

| 模块 | 模块名称 | 页面数 | 核心功能 |
|------|---------|--------|---------|
| **M0** | 工作台 | 1 | KPI 卡片（销售额/订单量/客户数/利润率）、销售趋势图、商品销量 TOP10、待办提醒、快速操作入口 |
| **M1** | 商品资源库 | 6 | 采购中心、我的商品、发放平台、权益管理、客户管理、邮件分发 |
| **M2** | 分销资源库 | 16 | 授权商品、分销平台、活动管理、秒杀/大转盘/九宫格/砸金蛋/盲盒/H5模板、权益包/优惠券/余额卡、邮件兑换H5 |
| **M3** | 财务与结算 | 3 | 我的钱包（账户总览/收支明细/提现管理）、佣金明细、钱包充值 |
| **M4** | 通知管理 | 1 | 系统通知/订单通知/营销通知、已读/未读状态、一键已读 |
| **M5** | 账户管理 | 2 | 企业信息（双列网格、营业执照、资质认证）、登录 |
| | 订单管理 | 2 | 分销商订单列表、订单详情 |
| | 登录 | 1 | 分销商登录页 |

### 2.5 消费者 (consumer/)

| 属性 | 说明 |
|------|------|
| **页面总数** | 13 页 |
| **设计基调** | 深色主题 (#0a0a0f) + 金色品牌色 (#ffd700) + 毛玻璃卡片 |
| **核心框架** | common.js、FY 命名空间、购物车系统 (localStorage) |

**4 条用户旅程：**

| 旅程 | 涉及页面 | 核心路径 |
|------|---------|---------|
| **新用户首购** | index → products → product-detail → cart → order-confirm → payment-processing → payment-result | 发现 → 决策 → 下单 → 支付 → 结果 |
| **老用户复购** | orders → product-detail → order-confirm → payment-processing → payment-result | 快速复购 → 下单 → 支付 → 完成 |
| **售后问题** | order-detail → customer-service | 发现问题 → 客服沟通 → 等待处理 |
| **权益使用** | profile → coupons → products | 发现权益 → 选择使用 → 优惠购买 |

**13 个页面清单：**

| 序号 | 文件 | 名称 | 类型 |
|------|------|------|------|
| 1 | index.html | 商城首页 | 营销展示 |
| 2 | login.html | 用户登录 | 账户认证 |
| 3 | products.html | 商品列表 | 商品浏览 |
| 4 | product-detail.html | 商品详情 | 商品购买 |
| 5 | cart.html | 购物车 | 购物流程 |
| 6 | order-confirm.html | 确认订单 | 交易下单 |
| 7 | payment-processing.html | 安全支付 | 支付处理 |
| 8 | payment-result-new.html | 支付结果 | 结果反馈 |
| 9 | orders.html | 我的订单 | 订单管理 |
| 10 | order-detail.html | 订单详情 | 详情查看 |
| 11 | profile-new.html | 个人中心(新版) | 账户管理 |
| 12 | coupons.html | 优惠券 | 营销工具 |
| 13 | customer-service.html | 在线客服 | 客户服务 |

### 2.6 登录 (login/)

| 序号 | 文件 | 适用角色 | 视觉特征 |
|------|------|---------|---------|
| 1 | admin/login.html | 平台管理员 | 浅色主题、标准企业后台登录 |
| 2 | supplier/login.html | 供应商 | 供应商专属登录 |
| 3 | distributor/login.html | 分销商 | 紫色渐变背景 (#667eea → #764ba2)、白色圆角卡片 420px |
| 4 | consumer/login.html | 消费者 | 深色主题、毛玻璃卡片 (max-width:400px)、金色渐变按钮、粘贴板检测 |
| 5 | merchant/login.html | 商户 | 商户专属登录 |

---

## 3. 业务环路架构 (J1-J6)

### <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;">1</span> 3.1 环路总览

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                         FuloMax J1-J6 业务环路架构                             │
│                                                                              │
│   ┌─────────┐      ┌─────────┐      ┌─────────┐      ┌─────────┐            │
│   │   J1    │      │   J2    │      │   J3    │      │   J4    │            │
│   │ 供应系统 │─────▶│ 商城运营 │─────▶│ 分销系统 │─────▶│风控与交易│            │
│   │ SUPPLY  │      │  MALL   │      │ DISTRIB. │      │  RISK   │            │
│   └─────────┘      └─────────┘      └─────────┘      └────┬────┘            │
│        ▲                                                  │                  │
│        │                                                  ▼                  │
│   ┌─────────┐                                        ┌─────────┐            │
│   │   J6    │◀───────────────────────────────────────│   J5    │            │
│   │ 结算系统 │                                        │ 履约系统 │            │
│   │SETTLEMNT│                                        │FULFILL  │            │
│   └─────────┘                                        └─────────┘            │
└──────────────────────────────────────────────────────────────────────────────┘
```

### <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;">1</span> 3.2 各环节详细说明

#### <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;">1</span> J1 — 供应系统 (Supply System)

| 维度 | 说明 |
|------|------|
| **核心角色** | 供应商 (Supplier)、平台管理员 (Admin) |
| **涉及模块** | 供应商管理、产品中心、库存管理 |
| **关键能力** | 供应商准入审核、等级评级 (S/A/B/C/D)、健康度评分、熔断保护、供应商联动（主选/备选切换） |
| **状态机** | 待审核 → 正常 → 预警 → 熔断 → 恢复 / 暂停 / 终止 |
| **数据流** | 供应商接入 → 商品上架 → SKU 同步 → 库存管理 → 履约能力监控 |

#### 

| 维度 | 说明 |
|------|------|
| **核心角色** | 平台管理员 (Admin) |
| **涉及模块** | 商城管理、商户管理、会员管理 |
| **关键能力** | 商城商品上架/下架、首页 Banner 与推荐配置、促销活动（满减/秒杀/优惠券）、会员等级与积分体系 |
| **订单来源** | 商城用户直接购买、商户 API 接入下单 |
| **数据流** | 产品中心选品 → 商城上架 → 用户/商户下单 → 订单进入 J4 风控与交易环节 |

#### <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;">1</span> J3 — 分销系统 (Distribution System)

| 维度 | 说明 |
|------|------|
| **核心角色** | 分销商 (Distributor)、平台管理员 (Admin) |
| **涉及模块** | 分销商管理、分销商管理、佣金管理、分配分发管理、M1 商品资源库、M2 分销资源库 |
| **关键能力** | 分销商准入审核、商品采购与定价、分销网络搭建、营销活动矩阵（秒杀/大转盘/九宫格/砸金蛋/盲盒）、佣金规则配置 |
| **佣金体系** | 分销商：**固定佣金 10%**（所有等级统一，按订单 agent_region_code 区域匹配。早期阶梯制 10%/15%/20% 已废止） |
| **数据流** | 分销商采购 → 商品定价 → 营销活动投放 → 客户下单 → 订单回流平台 → 佣金计算 |

#### <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;">1</span> J4 — 风控与交易 (Risk Control & Trading)

| 维度 | 说明 |
|------|------|
| **核心角色** | 平台管理员 (Admin)、消费者 (Consumer) |
| **涉及模块** | 支付管理、熔断管理、订单管理 |
| **关键能力** | 多渠道支付接入（8+国家本地支付方式）、智能支付路由（按金额/费率/成功率/地域）、支付风控（单笔限额/日累计/黑名单）、全局/按供应商熔断保护 |
| **熔断机制** | 四种指标类型：失败率 / 延迟 / 错误率 / 库存不足 → 熔断 → 半开探测 → 自动恢复 |
| **数据流** | 订单到达 → 分配规则匹配 → 支付路由选择 → 风控校验 → 进入 J5 履约 |

###

| 维度 | 说明 |
|------|------|
| **核心角色** | 供应商 (Supplier)、平台管理员 (Admin) |
| **涉及模块** | 订单管理、履约监控 |
| **关键能力** | 订单分配（规则匹配 → 供应商分配）、履约时效监控、卡密/凭证交付、异常订单告警、履约成功率统计 |
| **订单状态机** | 未分配 → 已分配 → 已发货 → 待完成 → 已完成 / 异常 / 已取消 |
| **数据流** | 订单分配 → 供应商履约 → 交付确认 → 状态更新 → 进入 J6 结算 |

#### J6 — 结算系统 (Settlement System) J6 — 结算系统 (Settlement System)

| 维度 | 说明 |
|------|------|
| **核心角色** | 平台管理员 (Admin)、供应商 (Supplier)、分销商 (Distributor) |
| **涉及模块** | 结算管理、佣金管理、对账管理、M3 财务与结算 |
| **关键能力** | 供应商结算（T+0/T+7/T+15/T+30 周期）、佣金计算与发放、对账差异处理、财务报表 |
| **结算状态机** | 待提交申请 → 已接收 → 财务审核中 → 待付款 → 已付款 |
| **数据流** | 交易数据汇总 → 结算单生成 → 审核流程 → 付款 → 闭环 |

### <span style="display:inline-block;background:rgb(255,173,20);color:#fff;font-size:10px;font-weight:700;line-height:14px;padding:0 4px;border-radius:2px;vertical-align:middle;">1</span> 3.3 全链路数据流

```
供应商 (J1)
  │ 商品上架、库存同步
  ▼
平台管理中心 (J2/J4)
  │ 审核 → 上架 → 定价
  │
  ├──→ 自营商城 (J2) ──→ 消费者下单 (J4)
  │
  └──→ 分销网络 (J3)
        │
        ├──→ 分销商采购 → 营销活动 → 终端用户下单 (J4)
        │
        └──→ 分销商流量 → 终端用户下单 (J4)
              │
              ▼
         订单分配 (J5)
              │
              ▼
         供应商履约 (J5)
              │
              ▼
         结算对账 (J6)
              │
              ├──→ 供应商收款
              ├──→ 分销商佣金
              └──→ 分销商佣金
```

---

## 4. 角色权限矩阵

### 4.1 功能权限矩阵

| 功能域 | 平台管理员 | 供应商 | 分销商 | 分销商 | 消费者 |
|--------|:--:|:--:|:--:|:--:|:--:|
| **仪表盘/KPI 概览** | ✅ | ✅ | ✅ | ✅ | — |
| **供应商管理** | ✅ (全部) | ✅ (自身) | — | — | — |
| **产品管理** | ✅ (全部) | ✅ (自身) | ✅ (采购) | — | — |
| **商品浏览与搜索** | ✅ | — | ✅ | — | ✅ |
| **商品下单购买** | ✅ | — | ✅ | — | ✅ |
| **订单管理** | ✅ (全部) | ✅ (自身) | ✅ (自身) | ✅ (只读) | ✅ (自身) |
| **订单分配** | ✅ | — | — | — | — |
| **履约交付** | ✅ (监控) | ✅ (执行) | — | — | — |
| **客户管理** | — | — | ✅ | — | — |
| **权益发放** | — | — | ✅ | — | — |
| **营销活动** | ✅ (商城) | — | ✅ (全矩阵) | — | — |
| **支付管理** | ✅ (全局配置) | — | — | — | ✅ (使用) |
| **支付路由** | ✅ | — | — | — | — |
| **熔断管理** | ✅ | ✅ (自身) | — | — | — |
| **佣金管理** | ✅ (全局) | — | ✅ (查看) | ✅ (查看) | — |
| **结算管理** | ✅ (审核) | ✅ (对账) | ✅ (提现) | ✅ (提现) | — |
| **会员管理** | ✅ | — | — | — | ✅ (自身) |
| **用户权限管理** | ✅ | — | — | — | — |
| **商城首页配置** | ✅ | — | — | — | — |
| **商户管理** | ✅ | — | — | — | — |
| **在线客服** | — | — | — | — | ✅ |
| **争议处理** | ✅ | — | — | — | ✅ |
| **账户设置** | ✅ | ✅ | ✅ (企业) | ✅ (个人) | ✅ (个人) |
| **系统配置** | ✅ | — | — | — | — |
| **数据报表** | ✅ (全维度) | ✅ (自身) | ✅ (自身) | ✅ (自身) | — |

### 4.2 数据可见性矩阵

| 数据类型 | 平台管理员 | 供应商 | 分销商 | 分销商 | 消费者 |
|---------|:--:|:--:|:--:|:--:|:--:|
| 全部供应商数据 | ✅ | — | — | — | — |
| 自身供应数据 | — | ✅ | — | — | — |
| 全部产品数据 | ✅ | — | — | — | — |
| 自身产品数据 | — | ✅ | — | — | — |
| 采购/分销产品 | — | — | ✅ | — | — |
| 全部订单数据 | ✅ | — | — | — | — |
| 自身履约订单 | — | ✅ | — | — | — |
| 自身交易订单 | — | — | ✅ | ✅ (只读) | ✅ |
| 下游客户数据 | — | — | ✅ | — | — |
| 消费者隐私信息 | ✅ | — | ✅ | — | ✅ |

---

## 5. 跨角色交互流程

### 5.1 核心交互链路

```
┌──────────┐     商品上架      ┌──────────────┐     商品分发      ┌──────────┐
│  供应商   │ ────────────────▶ │  平台管理员   │ ────────────────▶ │  分销商   │
│ Supplier │                   │    Admin     │                   │Distributor│
└──────────┘                   └──────┬───────┘                   └────┬─────┘
                                      │                                │
                                      │ 商城选品                        │ 营销活动
                                      │                                │
                                      ▼                                ▼
                                ┌──────────┐                    ┌──────────┐
                                │  消费者   │◀──────────────────│  分销商   │
                                │ Consumer │   订单回流          │Distributor│
                                └────┬─────┘                    └──────────┘
                                     │
                                     │ 下单
                                     ▼
                               ┌──────────┐
                               │  支付网关  │
                               │ Payment  │
                               └────┬─────┘
                                    │
                                    ▼
                               ┌──────────┐    履约交付     ┌──────────┐
                               │  订单分配  │──────────────▶│  供应商   │
                               │Allocation│                │ Supplier │
                               └────┬─────┘                └────┬─────┘
                                    │                           │
                                    ▼                           │
                               ┌──────────┐                     │
                               │  结算系统  │◀──────────────────┘
                               │Settlement│
                               └────┬─────┘
                                    │
                    ┌───────────────┼───────────────┐
                    ▼               ▼               ▼
              ┌──────────┐   ┌──────────┐   ┌──────────┐
              │ 供应商结算 │   │ 分销商佣金 │
              │Supplier  │   │Distributor│
              └──────────┘   └──────────┘   └──────────┘
```

### 5.2 具体交互场景

#### 场景一：分销商采购与销售全流程

```
1. 供应商 ──商品上架──▶ 平台产品中心
2. 平台管理员 ──审核通过──▶ 商品进入采购池
3. 分销商 ──采购商品──▶ 我的商品库
4. 分销商 ──定价/包装──▶ 营销活动（秒杀/抽奖/H5）
5. 终端用户 ──参与活动/下单──▶ 订单生成
6. 平台 ──分配规则匹配──▶ 指定供应商履约
7. 供应商 ──卡密交付──▶ 履约完成
8. 平台 ──佣金计算──▶ 分销商/分销商获得佣金
```

#### 场景二：商城用户直购流程

```
1. 消费者 ──浏览商城──▶ 选择商品
2. 消费者 ──下单支付──▶ 订单生成（来源：商城用户）
3. 平台 ──分配规则匹配──▶ 指定供应商
4. 供应商 ──履约交付──▶ 卡密/凭证发放
5. 消费者 ──查收权益──▶ 订单完成
6. 平台 ──结算对账──▶ 供应商收款
```

#### 场景三：分销商订单回流

```
1. 终端用户 ──通过分销商渠道下单──▶ 订单标记代理来源
2. 平台 ──订单分配履约──▶ 供应商交付
3. 分销商 ──只读查看订单──▶ 监控交易流水
4. 平台 ──佣金计算──▶ 按固定10%比例分配佣金（按区域匹配代理）
5. 分销商 ──提现佣金──▶ 银行账户到账
```

#### 场景四：售后争议处理

```
1. 消费者 ──发现充值未到账──▶ 进入订单详情
2. 消费者 ──选择处理方式──▶ 
   ├── 路径 A: 在线客服 IM 沟通
   └── 路径 B: 发起争议（3步表单：选订单 → 填信息 → 提交证据）
3. 平台管理员 ──审核争议──▶ 协调供应商处理
4. 供应商 ──补发/退款──▶ 争议解决
5. 消费者 ──接收结果──▶ 闭环
```

---

## 6. 模块索引

### 6.1 全平台模块一览

| 模块编号 | 模块名称 | 所属角色 | 页面数 | 关键页面 |
|---------|---------|---------|--------|---------|
| **A01** | 仪表盘 | Admin | 1 | dashboard.html |
| **A02** | 供应商管理 | Admin | 7 | suppliers.html, supplier-detail.html, supplier-form.html, supplier-circuit-breaker.html, supplier-linkage.html, supplier-performance.html, supplier-rating-config.html |
| **A03** | 产品中心 | Admin | 10 | product-list.html, product-detail.html, product-form.html, product-audit.html, product-category.html, product-api.html, product-sales.html, product-supplier-link.html, product-auth-overview.html, attribute-dictionary.html |
| **A04** | API 产品 | Admin | 2 | api-product-detail.html, api-product-edit.html |
| **A05** | 订单管理 | Admin | 3 | order-management.html, order-detail.html, order-monitor.html |
| **A06** | 分销商管理 | Admin | 6 | distributor-management.html, distributor-detail.html, distributor-form.html, distributor-audit.html, distributor-orders.html, distributor-recharge.html |
| **A07** | ~~代理商管理~~ | Admin | ~~已删除~~ | ~~区域代理端已从原型移除~~ |
| **A08** | 佣金管理 | Admin | 5 | commission-management.html, commission-rules.html, commission-audit.html, commission-log.html, commission-settings.html |
| **A09** | 分配分发管理 | Admin | 4 | allocation-rule-list.html, allocation-log.html, distribution-rules.html, distribution-log.html |
| **A10** | 结算管理 | Admin | 4 | settlements.html, settlement-rules.html, settlement-audit.html, operator-settlements.html |
| **A11** | 支付管理 | Admin | 7 | payment-channels.html, payment-channel-detail.html, payment-methods.html, payment-promotions.html, payment-risk.html, payment-routing.html, routing-monitor.html |
| **A12** | 熔断管理 | Admin | 1 | circuit-breaker.html |
| **A13** | 商城管理 | Admin | 6 | mall-orders.html, mall-order-detail.html, mall-products.html, mall-promotion.html, mall-decoration.html, mall-trend-overview.html |
| **A14** | 商户管理 | Admin | 4 | merchant-management.html, merchant-orders.html, merchant-order-detail.html, merchant-product-auth.html |
| **A15** | 会员管理 | Admin | 2 | member-list.html, member-levels.html |
| **A16** | 用户权限 | Admin | 4 | user-management.html, roles.html, permissions.html, operators.html |
| **A17** | 其他（通用） | Admin | 10 | inventory-management.html, fulfillment-monitor.html, notification.html, operation-log.html, params.html, reconciliation.html, globalization-config.html, health-score-rules.html, customer-management.html, recharge-management.html |
| **A18** | 数字报表 | Admin | 1 | digital-report.html |
| **S01** | 工作台 | Supplier | 1 | dashboard.html |
| **S02** | 商品管理 | Supplier | ~3 | products.html, product-form.html, product-detail.html |
| **S03** | 订单履约 | Supplier | ~3 | orders.html, order-detail.html, fulfillment.html |
| **S04** | 库存管理 | Supplier | ~2 | inventory.html, inventory-log.html |
| **S05** | 结算管理 | Supplier | ~2 | settlements.html, settlement-detail.html |
| **S06** | API 接入 | Supplier | ~2 | api-settings.html, api-logs.html |
| **S07** | 数据分析 | Supplier | ~3 | reports.html, sales-analysis.html, performance.html |
| **S08** | 账户设置 | Supplier | ~2 | profile-settings.html, notification.html |
| **S09** | 产品渠道熔断 | Supplier | 1 | circuit-breaker.html |
| **D-M0** | 工作台 | Distributor | 1 | dashboard.html |
| **D-M1** | 商品资源库 | Distributor | 6 | purchase-center.html, products.html, benefit-distribution.html, benefit-management.html, customers.html, email-distribution.html |
| **D-M2** | 分销资源库 | Distributor | 16 | authorized-products.html, distribution-platform.html, distribution-users.html, activity-management.html, flash-sale.html, lottery-wheel.html, lottery-grid.html, lottery-egg.html, lottery-blindbox.html, lottery-h5-template.html, marketing-h5-template.html, benefit-pack.html, coupon-single.html, coupon-pack.html, balance-gift.html, h5-templates/email-redemption.html |
| **D-M3** | 财务与结算 | Distributor | 3 | settlements.html, commission-details.html, wallet-recharge.html |
| **D-M4** | 通知管理 | Distributor | 1 | notification.html |
| **D-M5** | 账户管理 | Distributor | 2 | profile.html |
| **D-ORD** | 订单管理 | Distributor | 2 | orders.html, order-detail.html |
| **D-LOG** | 登录 | Distributor | 1 | login.html |
| **C01** | 商城首页 | Consumer | 1 | index.html |
| **C02** | 用户登录 | Consumer | 1 | login.html |
| **C03** | 商品列表 | Consumer | 1 | products.html |
| **C04** | 商品详情 | Consumer | 1 | product-detail.html |
| **C05** | 购物车 | Consumer | 1 | cart.html |
| **C06** | 确认订单 | Consumer | 1 | order-confirm.html |
| **C07** | 安全支付 | Consumer | 1 | payment-processing.html |
| **C08** | 支付结果 | Consumer | 1 | payment-result-new.html |
| **C09** | 我的订单 | Consumer | 1 | orders.html |
| **C10** | 订单详情 | Consumer | 1 | order-detail.html |
| **C11** | 个人中心 | Consumer | 1 | profile-new.html |
| **C12** | 优惠券 | Consumer | 1 | coupons.html |
| **C13** | 在线客服 | Consumer | 1 | customer-service.html |
| **M01** | 登录与安全 | Merchant | 1 | login.html |
| **M02** | 工作台 | Merchant | 1 | dashboard.html |
| **M03** | 商品管理 | Merchant | 1 | products.html |
| **M04** | 订单管理 | Merchant | 1 | orders.html |
| **M05** | 账号管理 | Merchant | 1 | account.html |
| **M06** | 对账单 | Merchant | 1 | reconciliation.html |
| **M07** | 权限管理 | Merchant | 3 | roles.html, operators.html, permissions.html |
| **M08** | 操作日志 | Merchant | 1 | operations-log.html |
| **L01** | 管理员登录 | Login | 1 | admin/login.html |
| **L02** | 供应商登录 | Login | 1 | supplier/login.html |
| **L03** | 分销商登录 | Login | 1 | distributor/login.html |
| **L04** | 消费者登录 | Login | 1 | consumer/login.html |
| **L05** | 商户登录 | Login | 1 | merchant/login.html |
| **L05** | 商户登录 | Login | 1 | merchant/login.html |

### 6.2 模块统计汇总

| 角色 | 模块数 | 页面数 | 占比 |
|------|--------|--------|------|
| 平台管理员 (Admin) | 18 | 81 | 47.9% |
| 供应商 (Supplier) | 9 | 22 | 12.4% |
| 分销商 (Distributor) | 6 | 34 | 19.5% |
| ~~代理商 (Agent)~~ | ~~已删除~~ | ~~0~~ | ~~已从原型移除~~ |
| 消费者 (Consumer) | — | 13 | 7.7% |
| 商户 (Merchant) | 8 | 10 | 5.9% |
| 登录 (Login) | — | 6 | 3.6% |
| **总计** | **41** | **~172** | **100%** |

> **注**：平台管理员页面数已确认为 88（含新增 mall-list.html、health-score-rules.html，删除 financial-reports.html、mall-home-config.html，重新统计后实际为 88 页）。

---

## 7. 技术规格摘要

### 7.1 原型技术栈

| 维度 | 说明 |
|------|------|
| **原型类型** | HTML/CSS/JS 静态原型（无框架依赖） |
| **前端架构** | 多页面应用 (MPA)，每个角色独立目录，共享布局层与公共 JS |
| **图表库** | Chart.js 4.4.1 (CDN) — 用于工作台 Dashboard 图表渲染 |
| **图标库** | Font Awesome 6.x (CDN) — 全局图标系统 |
| **字体** | Google Fonts — Noto Sans SC（中文） |
| **浏览器兼容** | Chrome 90+ / Edge 90+ / Firefox 88+ / Safari 14+ |

### 7.2 Design Tokens 设计令牌

| 层级 | 角色 | 主色调 | 背景色 | 卡片风格 |
|------|------|--------|--------|---------|
| **平台端** | Admin | 蓝色系 (#2563EB) | 浅色 #f5f7fa | 白色卡片 + 阴影 |
| ~~代理端~~ | ~~已删除~~ | — | — | ~~已从原型移除~~ |
| **分销商端** | Distributor | 紫色渐变 #667eea→#764ba2 | 浅色 | KPI 卡片左边框着色 |
| **消费端** | Consumer | 金色 #ffd700 | 深色 #0a0a0f | 毛玻璃 rgba(255,255,255,0.03) |

### 7.3 共享组件库

| 组件 | 适用范围 | 说明 |
|------|---------|------|
| **Modal 弹窗** | Admin / Distributor | 统一 modal-overlay + modal 结构，支持 sm/md/lg 尺寸 |
| **Toast 通知** | 全平台 | success/error/warning/info 四级，自动消失，右上角定位 |
| **Confirm 确认框** | 全平台 | 二次确认弹窗，支持 onConfirm/onCancel 回调 |
| **Pagination 分页** | Admin | Pagination 类，默认每页 10 条，页码导航 |
| **TableSort 排序** | Admin | 点击表头切换升序/降序 |
| **FilterBar 筛选栏** | 全平台 | 搜索框 + 下拉筛选 + 重置/查询按钮 |
| **FormValidator 表单验证** | Distributor | 必填校验、实时验证(300ms防抖)、shake 抖动动画、字段级错误提示 |
| **Data-Action 事件委托** | Admin | 通过 data-action 属性声明式绑定交互行为 |
| **购物车系统** | Consumer | localStorage 持久化，addToCart/removeFromCart/clearCart API |
| **Skeleton 骨架屏** | Consumer | 加载占位，渐入动画过渡 |

### 7.4 国际化 (i18n)

| 维度 | 说明 |
|------|------|
| **支持语言** | 中文（默认）、英文，可扩展 |
| **语言切换** | Header 区域全局语言切换下拉 |
| **多币种** | CNY / USD / IDR / MYR / SGD / THB / PHP / BRL |
| **多地区** | 中国大陆 / 美国 / 印尼 / 马来西亚 / 新加坡 / 泰国 / 菲律宾 / 巴西 |
| **全球化配置** | 语言包管理、币种汇率、地区化参数（Admin 全球化配置模块） |

### 7.5 CSS 架构分层

```
┌──────────────────────────────────────────────┐
│              页面内联 <style>               │  ← 页面特有样式
├──────────────────────────────────────────────┤
│  admin-common.css / dist-sup-common.css     │  ← 角色专属样式
├──────────────────────────────────────────────┤
│         shared-components.css               │  ← 通用组件样式（按钮/表单/表格/弹窗/分页）
├──────────────────────────────────────────────┤
│              base.css                        │  ← CSS 变量 + 重置样式
└──────────────────────────────────────────────┘
```

### 7.6 JavaScript 架构分层

```
┌──────────────────────────────────────────────┐
│              页面内联 <script>              │  ← 页面特有逻辑 + Mock 数据
├──────────────────────────────────────────────┤
│  admin/common.js (2902行)                    │  ← Admin 核心框架
│  distributor/common.js (1334行)             │  ← Distributor 核心框架 + FY 命名空间
│  ~~agent/common.js~~                        │  ← ~~已删除~~
│  consumer/common.js                         │  ← Consumer 核心框架 + FY 命名空间
├──────────────────────────────────────────────┤
│  layout/sidebar.js / transition.js          │  ← 布局层（侧边栏/过渡动画）
│  layout/header-enhanced.js                  │
│  layout/shared-components.js               │
└──────────────────────────────────────────────┘
```

### 7.7 命名空间

| 命名空间 | 适用范围 | 说明 |
|---------|---------|------|
| **FuloMax** | Admin | FuloMax.toast / FuloMax.confirm / FuloMax.modal / FuloMax.pagination |
| **FY** | Distributor / Consumer | FY.toast / FY.confirm / FY.modal / FY.page / FY.utils |

### 7.8 代码规范

| 维度 | 规范 |
|------|------|
| **HTML** | 语义化标签，`data-action` 属性驱动交互，避免内联事件绑定 |
| **CSS** | CSS 变量统一管理主题色和间距，BEM 风格命名 |
| **JavaScript** | 命名空间封装全局 API，DataAction 事件委托框架，页面内 `xxxData` 数组模拟后端数据 |
| **数据渲染** | `renderXxxList(data)` 函数动态生成表格 HTML，客户端筛选/分页 |
| **分页** | 统一 Pagination 类，默认每页 10 条 |

---

## 8. 模块功能 — 业务流程图

### 8.1 全平台端到端业务流程

```
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│                           FuloMax 全平台端到端业务流程                                      │
│                                                                                          │
│  ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐ │
│  │ 供应商   │    │ 平台端   │    │ 分销商   │    │ 分销商   │    │ 消费者   │    │ 履约/结算│ │
│  │Supplier │    │ Admin   │    │Distributor│   │Consumer │    │Fulfill  │ │
│  └────┬────┘    └────┬────┘    └────┬────┘    └────┬────┘    └────┬────┘    └────┬────┘ │
│       │              │              │              │              │              │       │
│       │  ①提交入驻    │              │              │              │              │       │
│       │──────────────▶│              │              │              │              │       │
│       │              │              │              │              │              │       │
│       │  ②审核准入    │              │              │              │              │       │
│       │◀──────────────│              │              │              │              │       │
│       │              │              │              │              │              │       │
│       │  ③上架商品    │  ④审核商品   │              │              │              │       │
│       │──────────────▶│──────────────│              │              │              │       │
│       │              │              │              │              │              │       │
│       │              │  ⑤分发商品到商城/分销   │              │              │       │
│       │              │─────────────────────────▶│              │              │       │
│       │              │              │              │              │              │       │
│       │              │              │  ⑥采购选品   │              │              │       │
│       │              │◀──────────────────────────│              │              │       │
│       │              │              │              │              │              │       │
│       │              │              │  ⑦营销投放   │  ⑧引流      │              │       │
│       │              │              │──────────────────────────▶│              │       │
│       │              │              │              │              │              │       │
│       │              │              │              │  ⑨下单支付   │              │       │
│       │              │◀─────────────────────────────────────────│              │       │
│       │              │              │              │              │              │       │
│       │              │  ⑩订单分配   │              │              │              │       │
│       │◀─────────────────────────────│              │              │              │       │
│       │              │              │              │              │              │       │
│       │  ⑪履约交付   │              │              │              │              │       │
│       │─────────────────────────────────────────────────────────────────────▶│       │
│       │              │              │              │              │              │       │
│       │  ⑫结算对账   │  ⑬佣金发放   │  ⑭佣金提现   │  ⑮佣金提现   │              │       │
│       │◀─────────────│──────────────▶│◀─────────────│◀─────────────│              │       │
│       │              │              │              │              │              │       │
└──────────────────────────────────────────────────────────────────────────────────────────┘
```

### 8.2 供应链路业务流程图 (J1 → J2 → J3)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                         供应链路业务流程图 (Supply Chain Flow)                  │
│                                                                              │
│  ┌──────────┐                                                               │
│  │ 供应商注册 │                                                               │
│  └────┬─────┘                                                               │
│       │                                                                      │
│       ▼                                                                      │
│  ┌──────────┐    审核不通过     ┌──────────┐                                │
│  │ 资质审核  │ ───────────────▶ │ 驳回修改  │                                │
│  └────┬─────┘                  └──────────┘                                │
│       │ 审核通过                                                            │
│       ▼                                                                      │
│  ┌──────────┐                                                               │
│  │ 供应商激活 │                                                               │
│  └────┬─────┘                                                               │
│       │                                                                      │
│       ▼                                                                      │
│  ┌──────────┐    审核不通过     ┌──────────┐                                │
│  │ 商品上架  │ ───────────────▶ │ 驳回修改  │                                │
│  │ (SPU+SKU)│                  └──────────┘                                │
│  └────┬─────┘                                                               │
│       │ 审核通过                                                            │
│       ▼                                                                      │
│  ┌──────────────────────────────────────┐                                   │
│  │           商品分发决策                │                                   │
│  │   ┌─────────┐    ┌─────────┐        │                                   │
│  │   │ 自营商城  │    │ 分销渠道 │        │                                   │
│  │   │ (B2C)   │    │ (B2B2C) │        │                                   │
│  │   └────┬────┘    └────┬────┘        │                                   │
│  └────────┼──────────────┼──────────────┘                                   │
│           │              │                                                   │
│           ▼              ▼                                                   │
│  ┌──────────┐    ┌──────────┐                                              │
│  │ 商城上架  │    │ 分销商选品 │                                              │
│  │ (定价/活动)│    │ (采购/定价)│                                              │
│  └────┬─────┘    └────┬─────┘                                              │
│       │              │                                                       │
│       ▼              ▼                                                       │
│  ┌──────────┐    ┌──────────┐                                              │
│  │ 消费者下单 │    │ 营销投放  │                                              │
│  │ (直接购买) │    │ (秒杀/抽奖│                                              │
│  │           │    │ /优惠券) │                                              │
│  └──────────┘    └──────────┘                                              │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 8.3 交易履约与结算业务流程图 (J4 → J5 → J6)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                       交易履约与结算业务流程图 (Transaction Flow)               │
│                                                                              │
│  ┌──────────┐                                                               │
│  │ 订单到达  │ (来源：商城/分销商/商户API)                                     │
│  └────┬─────┘                                                               │
│       │                                                                      │
│       ▼                                                                      │
│  ┌──────────────────────────────────────┐                                   │
│  │          J4: 风控与交易                │                                   │
│  │                                       │                                   │
│  │  ┌──────────┐    ┌──────────┐        │                                   │
│  │  │ 支付路由  │───▶│ 风控校验  │        │                                   │
│  │  │(渠道选择) │    │(限额/黑名单│        │                                   │
│  │  │          │    │ /熔断)    │        │                                   │
│  │  └──────────┘    └────┬─────┘        │                                   │
│  └───────────────────────┼───────────────┘                                   │
│                          │                                                   │
│              风控通过    │    风控拒绝                                        │
│                  │       │       │                                            │
│                  ▼       │       ▼                                            │
│  ┌───────────────────────┼──────────────────┐                               │
│  │          J5: 履约系统                     │                               │
│  │                                          │                               │
│  │  ┌──────────┐                            │                               │
│  │  │ 分配规则匹配│   ┌─────────────────┐    │   ┌──────────┐               │
│  │  │(按商品/地区 │──▶│ 供应商履约       │    │   │ 订单取消  │               │
│  │  │ /优先级)   │   │(手动/自动/API)   │    │   │ (退款)   │               │
│  │  └──────────┘    └───────┬─────────┘    │   └──────────┘               │
│  └──────────────────────────┼───────────────┘                               │
│                             │                                                │
│                 履约成功     │     履约失败                                    │
│                     │        │        │                                       │
│                     ▼        │        ▼                                       │
│  ┌──────────────────────────┼──────────────────┐                            │
│  │          J6: 结算系统                        │                            │
│  │                                             │                            │
│  │  ┌──────────┐    ┌──────────┐    ┌───────┐ │   ┌──────────┐            │
│  │  │ 交易汇总  │───▶│ 结算单生成 │───▶│ 审核  │ │   │ 异常处理  │            │
│  │  │          │    │(按周期)   │    │ 流程  │ │   │(争议/申诉)│            │
│  │  └──────────┘    └──────────┘    └───┬───┘ │   └──────────┘            │
│  └──────────────────────────────────────┼─────┘                            │
│                                         │                                    │
│                             审核通过    │     审核驳回                        │
│                                 │        │        │                           │
│                                 ▼        │        ▼                           │
│  ┌──────────┐                           │   ┌──────────┐                    │
│  │ 财务付款  │                           │   │ 退回修改  │                    │
│  │(供应商结算)│                           │   └──────────┘                    │
│  └────┬─────┘                           │                                    │
│       │                                  │                                    │
│       ▼                                  │                                    │
│  ┌──────────┐                           │                                    │
│  │ 佣金分配  │                           │                                    │
│  │(分销商/代理)│                          │                                    │
│  └──────────┘                           │                                    │
│                                          │                                    │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 8.4 跨角色交互业务流程图

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                          跨角色交互业务流程图                                    │
│                                                                              │
│                         ┌──────────────┐                                     │
│                         │  平台管理员   │                                     │
│                         │   (Admin)    │                                     │
│                         └──┬───┬───┬──┘                                     │
│                            │   │   │                                         │
│               ┌────────────┘   │   └────────────┐                           │
│               │                │                │                           │
│               ▼                ▼                ▼                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                      │
│  │   供应商      │  │   分销商      │  │   分销商      │                      │
│  │  (Supplier)  │  │(Distributor) │                                  │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘                      │
│         │                 │                 │                               │
│         │   ①商品供应      │                 │                               │
│         ├────────────────▶│                 │                               │
│         │                 │                 │                               │
│         │   ②履约交付      │                 │                               │
│         │◀────────────────┤                 │                               │
│         │                 │                 │                               │
│         │                 │   ③营销引流     │                                │
│         │                 ├────────────────▶│                                │
│         │                 │                 │                                │
│         │                 │   ④订单回流     │                                │
│         │                 │◀────────────────┤                                │
│         │                 │                 │                                │
│         │                 │                 │   ⑤消费者下单                   │
│         │                 │                 ├──────────┐                     │
│         │                 │                 │          │                     │
│         │                 │                 │          ▼                     │
│         │                 │                 │  ┌──────────────┐             │
│         │                 │                 │  │   消费者      │             │
│         │                 │                 │  │  (Consumer)  │             │
│         │                 │                 │  └──────────────┘             │
│         │                 │                 │                               │
│  ┌──────┴─────────────────┴─────────────────┴──────┐                        │
│  │                  资金流                          │                        │
│  │  消费者 → 平台 → 供应商（结算款）                  │                        │
│  │  消费者 → 平台 → 分销商（佣金）                    │                        │
│  │  消费者 → 平台 → 分销商（佣金差）                  │                        │
│  └─────────────────────────────────────────────────┘                        │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 9. 文档版本历史

| 版本 | 日期 | 变更说明 |
|------|------|----------|
| v4.0 | 2026-06-25 | **原型全面同步更新**：1. 删除区域代理端（原型中无对应页面）；2. 新增广告投放管理模块（6页）；3. 分销商管理从5页→8页；4. 佣金管理从5页→1页（子功能合并为Tab）；5. 商城管理从5页→7页（新增装修和装修方案管理）；6. 删除冗余文档：经营方商品授权、整体趋势、分销商订单管理、分销商端采购订单、商品中心、结算查询；7. 分销端发放管理→权益管理重命名；8. 适用范围从5端→4端（移除Agent） |
| v3.5 | 2026-06-10 | 1. 统一原型基准版本为 prototype-v2026.06.08；2. 修正适用范围声明（5端→6端，补充商户端）| product-team |
| v3.4 | 2026-06-01 | **供应商模块对齐**：修正供应商端模块列表与 04-供应商端PRD 一致（M1-M9），补充 M6 售后管理模块；同步更新业务文档跨文档引用版本号 |
| v3.3 | 2026-06-01 | **原型同步更新**：对齐 prototype-v2026.05.27；平台端页面数 73→81，模块数 17→18（新增数字报表中心、客户管理、分销商充值审核、商城趋势分析、经营方结算、商户充值管理）；供应商端页面数 20→21，模块数 8→9（新增产品渠道熔断）；代理端页面数 4→5（新增订单报表）；消费端页面数 14→13（删除 dispute-submit、rights-center，新增 cart）；登录端页面数 4→6（新增商户登录、代理登录） |
| v3.2 | 2026-05-21 | 新增模块功能-业务流程图：全平台端到端流程、供应链路流程、交易履约结算流程、跨角色交互流程 |
| v3.2 | 2026-05-18 | 创建 PRD 总览文档，整合平台端、经营方端、消费终端三份子文档；新增 J1-J6 业务环路架构、角色权限矩阵、跨角色交互流程、全平台模块索引、技术规格摘要 |
| v3.1 | 2026-05-11 | 代理端订单管理重构 v2.0（只读模式），代理端钱包新增佣金管理整合 |
| v3.0 | 2026-04-15 | 分销商端 M0-M5 模块化重构；消费端深色主题设计体系确立 |
| v2.0 | 2026-03-01 | 代理端初版，分销商端功能规划，消费端 14 页设计 |
| v1.0 | 2026-01-15 | 平台端初始版本，供应商管理、产品中心、订单管理核心模块 |

---

## 9. 子文档索引

| 文档编号 | 文档名称 | 文件路径 | 适用范围 |
|---------|---------|---------|---------|
| 00 | PRD 总览 | `00-PRD总览.md` | 全平台总览（本文档） |
| 01 | 平台端 PRD | `01-平台端/PRD.md` | 平台管理员 (Admin) — 88 页 / 19 模块 |
| 02 | 分销商端 PRD | `02-分销商端/PRD.md` | 分销商 (Distributor) — 34 页 |
| 04 | 供应商端 PRD | `04-供应商端/PRD.md` | 供应商 (Supplier) — 22 页 / 9 模块 |
| 05 | 商户端 PRD | `05-商户端/PRD.md` | 商户 (Merchant) — 10 页 / 8 模块 |
| 06 | 消费端 PRD | `06-消费端/PRD.md` | 消费者 (Consumer) — 14 页 / 4 条用户旅程 |

---

> **文档版本**: v4.0
> **生成日期**: 2026-06-25
> **原型版本**: prototype-v2026.06.25
> **全平台页面总数: ~172 页
> **全平台模块总数**: 41 个