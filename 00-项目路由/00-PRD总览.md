# PRD总览.md — 功能概述

---
## 文档信息

| 属性         | 内容                                                                    |
| ---------- | --------------------------------------------------------------------- |
| **文档版本**   | v7.7                                                                  |
| **创建日期**   | 2026-05-18                                                            |
| **最后更新**   | 2026-11-09                                                            |
| **基准原型版本** | prototype-v2026.11.09（商户编号统一 + 结算周期/观察期拆分）                                     |
| **适用范围**   | FuloMax 全平台 (Platform / Supplier / Enterprise / Consumer / Merchant) |
| **文档类型**   | 产品需求文档总览 (PRD Overview)                                               |
| **关联子文档**  | 01-平台端PRD / 02-企业端PRD / 03-供应商端PRD / 04-商户端PRD / 05-消费端PRD           |

---
## 1. 产品概述

### 1.1 产品定位

FuloMax 是一个**全球化数字商品分发平台**，采用 **B2B2C** 商业模式，构建从上游供应商到下游消费者的完整数字商品流通链路。平台连接供应商（数字权益提供商）、平台运营方（Admin）、企业用户（Enterprise）与终端消费者（Consumer）四类核心角色，实现数字商品（游戏点卡、视频会员、音乐订阅、电子礼品卡等）的全球化采购、交易与履约。

### 1.2 商业模式

```
┌──────────────────────────────────────────────────────────────────────┐
│                        FuloMax B2B2C 商业模型                         │
│                                                                      │
│  ┌──────────┐     ┌──────────────┐     ┌──────────────────────┐     │
│  │  供应商   │────▶│  FuloMax平台  │────▶│  企业用户   │     │
│  │ Supplier  │     │   (Admin)    │     │ Enterprise   │     │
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

| 维度      | 描述                                                               |
| ------- | ---------------------------------------------------------------- |
| **全球化** | 覆盖 8+ 国家/地区（中国香港、美国、印尼、马来西亚、新加坡、泰国、菲律宾、巴西），多币种、多语言、多支付方式           |
| **全链路** | 从供应商准入 → 商品采购 → 企业用户采购 → 交易风控 → 履约交付 → 结算对账，全流程数字化管理               |
| **智能化** | 供应商健康度评分、智能支付路由、熔断自动保护                                  |
| **模块化** | 平台端 11 大功能模块，经营方端 M0-M5 六大模块，消费终端 4 条用户旅程                        |
| **高可用** | 熔断机制（Circuit Breaker）、供应商联动（Linkage）、支付路由（Payment Routing）三层保障体系 |

---
## 2. 角色门户总览

### 2.1 门户规模统计

| 序号     | 角色门户      | 目录路径           | 页面数       | 模块数       | 核心职责                                    |
| ------ | --------- | -------------- | --------- | --------- | --------------------------------------- |
| 1      | **平台管理员** | `admin/`       | 56        | 12        | 全局运营管控、供应商管理、商品与审核、商户/企业/用户监管、支付路由、订单风控、财务结算、权限与系统 |
| 2      | **供应商**   | `supplier/`    | 22        | 8         | 商品供应、库存管理、履约交付、结算对账、产品渠道熔断              |
| 3      | **企业用户**   | `enterprise/`  | 18        | 8         | 采购商品、客户运营、福利发放、钱包充值、权限管理                  |
| 4      | **消费者**   | `consumer/`    | 35        | 7         | 商品浏览、下单购买、全球支付、售后服务、代理推广、个人中心、站点内容 |
| 5      | **商户**    | `merchant/`    | 59        | 18        | 商城/API 双模式：商品采购与上架、商城装修与站点、企业客户与核销、订单中心、代理与分销、财务提现、权限系统 |
| 6      | **门户首页**    | `index.html`     | 1         | —         | 品牌展示、合作介绍、各角色登录入口                       |
| <br /> | **总计**    | <br />         | **191**   | <br />    | <br />                                  |

> **注**：页面数按原型 HTML 文件统计（2026-11-07 重新盘查，与 `02-原型文件/prototype/` 实际文件数一致：admin 56 / supplier 22 / enterprise 18 / consumer 35 / merchant 59 / index 1，共 191）。2026-11-06 四项功能需求变更新增 `admin/platform-info-settings.html`、`admin/supplier-detail.html` 两页；2026-11-07 新增 `consumer/blog.html`、`consumer/sitemap.html` 两页，消费端功能组新增「06-站点内容」；模块数按 `01-PRD/` 各端功能组目录数（不含 00-登陆/登录注册）。各模块页面明细以《FuloMa目录路由.md》为权威源。

### 2.2 平台管理员 (admin/)

| 属性         | 说明                                                  |
| ---------- | --------------------------------------------------- |
| **页面总数**   | 74 页（原型 HTML 文件数，2026-09-22 新增 agent-management.html）              |
| **模块数量**   | 14 个功能模块                                            |
| **核心框架**   | common.js（2902行）、sidebar.js、transition.js           |
| **CSS 架构** | base.css + shared-components.css + admin-common.css |
| **设计语言**   | 浅色主题、左侧边栏导航、BEM 风格命名                                |

**14 大功能模块：**

| 序号 | 模块名称      | 页面数     | 核心功能                                                               |
| -- | --------- | ------- | ------------------------------------------------------------------ |
| 1  | 工作台       | 1       | KPI 概览、待办事项、快捷操作                                                  |
| 2  | 供应商管理     | 6       | 供应商列表（下挂新建表单/编辑表单/详情，2026-07-30 四层拆分）、供货目录、供货变更审核、供应商履约监控、供应商熔断机制；**创建无审核环节** |
| 3  | 商品管理      | 9       | 商品列表、商品表单、商品审核、商品销售、分类管理、全球化配置、商品库存管理、**供货映射**（2026-07-22 挪入本组）、**下拉字典**（2026-07-23 更名，原「游戏管理」） |
| 4  | 商城运营      | 8      | 商城商品管理、商城订单管理、商城充值订单、商城售后订单、用户管理、优惠券、首页配置、网站概览       |
| 5  | 商户管理      | 4       | 商户列表、商品授权、商户订单、充值管理                                                |
| 6  | 企业用户管理    | 6       | 企业用户列表（原型已更名为 enterprise-user-management.html）、企业用户表单、企业用户充值管理、企业用户采购订单、商品采购授权、客户管理                        |
| 7  | 支付管理      | 7       | 路由总台、路由监控、支付方式、支付渠道、支付渠道对账、支付活动、支付风控                               |
| 8  | 订单风控      | 8       | 订单管理、分配日志、分配规则管理、退款监控（原型已独立为 refund-monitor.html）；2026-10-14 新增分销订单、代理订单、核销订单三页跨商户监管；2026-10-29 分销订单拆出「分销活动监控」（活动有效态监控＋强制终止），分销订单收敛为纯只读订单/佣金视角 |
| 9  | 财务结算      | 2       | 供应商结算、商户结算（结算审核与对账已并入各自结算页，2026-10-13）                  |
| 10 | 统计        | 1       | 数字报表                                                               |
| 11 | 投放管理      | 4       | 投放概览、投放链接、渠道管理、域名配置（2026-07-31 原型已恢复） |
| 12 | 权限管理      | 2       | 角色管理、操作员列表                                                    |
| 13 | 系统管理      | 6       | 全球化配置（2026-07-18 归位）、通知管理、通知模版（2026-11-06 拆独立页）、通知中台与跨端触达契约（2026-11-06 新增文档级 PRD，无独立原型页）、操作日志、系统配置（标签库已删除——属性字典、素材库管理模块已删除，图片统一走资源服务 file_id，枚举汇总见第11章） |
| 14 | 代理管理      | 1       | 代理列表（单页只读监管；2026-09-22 新增，2026-11-09 按裁决 D-03 修订：代理**不设等级，只有推荐层级**（不限层数）；佣金 = 直接佣金（基数 × 站点直接比例）+ 间距佣金（基数 × 站点间距比例，仅直接上级一层），比例在商户端「代理配置」按站点设置；审核在商户端完成，通过后向推荐人一次性发放发展奖励）。现已并入「06 用户管理」 |

### 2.3 供应商 (supplier/)

| 属性       | 说明                                   |
| -------- | ------------------------------------ |
| **页面总数** | 23 页                                 |
| **模块数量** | 7 个功能模块                              |
| **核心职责** | 商品供应、商品管理、订单履约、库存管理、售后处理、财务结算、产品渠道熔断 |

**7 大功能模块：**

| 序号 | 模块名称      | 核心功能                        |
| -- | --------- | --------------------------- |
| 1  | 工作台       | 供应概览、KPI 展示、健康度监控、待办提醒      |
| 2  | 商品与库存    | 商品上架/编辑、SPU/SKU 管理、供货模式配置、库存管理   |
| 3  | 订单管理     | 订单接收、订单列表、状态流转              |
| 4  | 履约管理     | 手动/自动/API 履约、卡密/凭证交付、履约状态更新、熔断机制 |
| 5  | 财务管理     | 钱包首页、结算记录、绩效评估        |
| 6  | 售后与风控    | 售后申请、退款处理、纠纷管理            |
| 7  | 账户设置     | 企业信息、API 回调配置、通知管理、操作日志     |

### 2.4 企业用户 (enterprise/)

| 属性       | 说明                                          |
| -------- | ------------------------------------------- |
| **页面总数** | 18 页                                        |
| **模块数量** | 7 个模块                               |
| **核心框架** | common.js（1334行）、FY 命名空间、FormValidator 验证模块 |
| **CSS**  | dist-sup-common.css 公用样式                    |

**七模块架构：**

| 模块     | 模块名称  | 页面数 | 核心功能                                                     |
| ------ | ----- | --- | -------------------------------------------------------- |
| 1  | 采购管理   | 2   | 采购中心、采购订单     |
| 2  | 客户管理 | 1   | 福利对象管理                          |
| 3  | 发放工具 | 7   | 余额发放、商品发放、邮箱发放、盲盒抽奖、大转盘抽奖、砸金蛋抽奖、九宫格抽奖 |
| 4  | 财务管理 | 1   | 充值订单（余额充值入口）                                |
| 5  | 通知管理  | 1   | 通知列表（站内信/公告）                              |
| 6  | 账号管理  | 2   | 企业信息（含编辑）、登录                                  |
| 7  | 权限管理  | 2   | 操作员管理、角色管理（2026-07-31 原型已存在）                                  |

### 2.5 消费者 (consumer/)

| 属性       | 说明                                       |
| -------- | ---------------------------------------- |
| **页面总数** | 25 页（2026-09-22 重新盘查）       |
| **设计基调** | 深色主题 (#0a0a0f) + 金色品牌色 (#ffd700) + 毛玻璃卡片 |
| **核心框架** | common.js、FY 命名空间   |

**5 条用户旅程：**

| 旅程        | 涉及页面                                                                                           | 核心路径                   |
| --------- | ---------------------------------------------------------------------------------------------- | ---------------------- |
| **新用户首购** | index → products → product-detail → order-confirm → payment-processing → payment-result | 发现 → 决策 → 下单 → 支付 → 结果 |
| **老用户复购** | orders → product-detail → order-confirm → payment-processing → payment-result                  | 快速复购 → 下单 → 支付 → 完成    |
| **售后问题**  | order-detail → aftersale → customer-service                                                    | 发现问题 → 提交售后 → 客服沟通     |
| **权益使用**  | profile → coupons → products                                                                   | 发现权益 → 选择使用 → 优惠购买     |
| **代理推广**  | agent-apply → agent-center → agent-promote / agent-referral → agent-orders → agent-commission  | 申请 → 审核生效 → 推广商品/推荐代理 → 收益台账 |

**25 个页面清单：**

| 序号 | 文件                       | 名称       | 类型   |
| -- | ------------------------ | -------- | ---- |
| 1  | index.html               | 商城首页     | 营销展示 |
| 2  | login.html               | 用户登录     | 账户认证 |
| 3  | register.html            | 用户注册     | 账户认证 |
| 4  | products.html            | 商品列表     | 商品浏览 |
| 5  | product-detail.html      | 商品详情     | 商品购买 |
| 6  | order-confirm.html       | 确认订单     | 交易下单 |
| 7  | payment-processing.html  | 安全支付     | 支付处理 |
| 8  | payment-result.html      | 支付结果     | 结果反馈 |
| 9  | orders.html              | 我的订单     | 订单管理 |
| 10 | order-detail.html        | 订单详情     | 详情查看 |
| 11 | aftersale.html           | 申请售后     | 售后服务 |
| 12 | profile.html             | 个人中心     | 账户管理 |
| 13 | balance.html             | 我的余额     | 资金管理 |
| 14 | coupons.html             | 优惠券      | 营销工具 |
| 15 | invite.html              | 邀请有礼     | 营销工具 |
| 16 | customer-service.html    | 在线客服     | 客户服务 |
| 17 | agent-apply.html         | 代理申请     | 代理中心 |
| 18 | agent-center.html        | 代理中心首页   | 代理中心 |
| 19 | agent-promote.html       | 推广商品     | 代理中心 |
| 20 | agent-referral.html      | 推荐代理     | 代理中心 |
| 21 | agent-orders.html        | 推广订单     | 代理中心 |
| 22 | agent-commission.html    | 佣金明细     | 代理中心 |
| 23 | agent-profile.html       | 代理权益     | 代理中心 |
| 24 | agreement.html           | 用户协议     | 法律文档 |
| 25 | privacy.html             | 隐私政策     | 法律文档 |

### 2.6 登录 (login/)

| 序号 | 文件                     | 适用角色  | 视觉特征                                      |
| -- | ---------------------- | ----- | ----------------------------------------- |
| 1  | admin/login.html       | 平台管理员 | 浅色主题、标准企业后台登录                             |
| 2  | supplier/login.html    | 供应商   | 供应商专属登录                                   |
| 3  | enterprise/login.html | 企业用户  | 紫色渐变背景 (#667eea → #764ba2)、白色圆角卡片 420px   |
| 4  | consumer/login.html    | 消费者   | 深色主题、毛玻璃卡片 (max-width:400px)、金色渐变按钮、粘贴板检测 |
| 5  | merchant/login.html    | 商户    | 商户专属登录                                    |

---
## 3. 业务环路架构 (J1-J6)

### 3.1 环路总览

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                         FuloMax J1-J6 业务环路架构                             │
│                                                                              │
│   ┌─────────┐      ┌─────────┐      ┌─────────┐      ┌─────────┐            │
│   │   J1    │      │   J2    │      │   J3    │      │   J4    │            │
│   │ 供应系统 │─────▶│ 商城运营 │─────▶│企业采购  │─────▶│风控与交易│            │
│   │ SUPPLY  │      │  MALL   │      │ENTERPRISE│      │  RISK   │            │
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

### 3.2 各环节详细说明

#### J1 — 供应系统 (Supply System)

| 维度       | 说明                                                 |
| -------- | -------------------------------------------------- |
| **核心角色** | 供应商 (Supplier)、平台管理员 (Admin)                       |
| **涉及模块** | 供应商管理、产品中心、库存管理                                    |
| **关键能力** | 供应商准入创建（**无审核环节，创建即正常**，2026-07-30 起）、等级评级 (S/A/B/C/D)、健康度评分、熔断保护、供应商联动（主选/备选切换） |
| **状态机**  | 正常（创建即为此态）→ 预警 → 熔断 → 恢复 / 暂停 / 终止                  |
| **数据流**  | 供应商接入 → 商品上架 → SKU 同步 → 库存管理 → 履约能力监控              |

#### J2 — 商城运营 (Mall Operation)

| 维度       | 说明                                                    |
| -------- | ----------------------------------------------------- |
| **核心角色** | 平台管理员 (Admin)                                         |
| **涉及模块** | 商城运营、商户管理、会员管理                                        |
| **关键能力** | 商城商品上架/下架、首页 Banner 与推荐配置、促销活动（满减/秒杀/优惠券）、会员等级与消费金额体系 |
| **订单来源** | 商城用户直接购买、商户 API 接入下单                                  |
| **数据流**  | 产品中心选品 → 商城上架 → 用户/商户下单 → 订单进入 J4 风控与交易环节             |

#### J3 — 企业用户采购系统 (Enterprise Purchasing System)

| 维度       | 说明                                                                          |
| -------- | --------------------------------------------------------------------------- |
| **核心角色** | 企业用户 (Enterprise)、平台管理员 (Admin)                                             |
| **涉及模块** | 企业用户管理、商品采购授权、M1 商品资源库                                   |
| **关键能力** | 企业用户准入审核、商品采购与定价、福利发放                     |
| **数据流**  | 企业用户采购 → 商品定价 → 客户下单 → 订单回流平台                              |

#### J4 — 风控与交易 (Risk Control & Trading)

| 维度       | 说明                                                                       |
| -------- | ------------------------------------------------------------------------ |
| **核心角色** | 平台管理员 (Admin)、消费者 (Consumer)                                             |
| **涉及模块** | 支付管理、熔断管理、订单管理                                                           |
| **关键能力** | 多渠道支付接入（8+国家本地支付方式）、智能支付路由（按金额/费率/成功率/地域）、支付风控（单笔限额/日累计/黑名单）、全局/按供应商熔断保护 |
| **熔断机制** | 四种指标类型：失败率 / 延迟 / 错误率 / 库存不足 → 熔断 → 半开探测 → 自动恢复                          |
| **数据流**  | 订单到达 → 分配规则匹配 → 支付路由选择 → 风控校验 → 进入 J5 履约                                 |

#### J5 — 履约系统 (Fulfillment System)

| 维度        | 说明                                               |
| --------- | ------------------------------------------------ |
| **核心角色**  | 供应商 (Supplier)、平台管理员 (Admin)                     |
| **涉及模块**  | 订单管理、履约监控                                        |
| **关键能力**  | 订单分配（规则匹配 → 供应商分配）、履约时效监控、卡密/凭证交付、异常订单告警、履约成功率统计 |
| **订单状态机** | 未分配 → 已分配 → 已发货 → 待完成 → 已完成 / 异常 / 已取消           |
| **数据流**   | 订单分配 → 供应商履约 → 交付确认 → 状态更新 → 进入 J6 结算            |

#### J6 — 结算系统 (Settlement System)

| 维度        | 说明                                              |
| --------- | ----------------------------------------------- |
| **核心角色**  | 平台管理员 (Admin)、供应商 (Supplier)  |
| **涉及模块**  | 结算管理、对账管理、M3 财务与结算                         |
| **关键能力**  | 供应商结算（按供应商协议出账，账期/观察期 T+0/T+7/T+15/T+30）、商户结算（结算周期 prepaid 预付不出账 / monthly 月结 / quarterly 季结 + 冻结池观察期 T+30，两个独立概念：结算周期决定出账节奏，观察期决定款项何时释放为可结算）、对账差异处理、财务报表 |
| **结算状态机** | 待提交申请 → 已接收 → 财务审核中 → 待付款 → 已付款                 |
| **数据流**   | 交易数据汇总 → 结算单生成 → 审核流程 → 付款 → 闭环                 |

### 3.3 全链路数据流

```
供应商 (J1)
  │ 商品上架、库存同步
  ▼
平台管理中心 (J2/J4)
  │ 审核 → 上架 → 定价
  │
  ├──→ 自营商城 (J2) ──→ 消费者下单 (J4)
  │
  └──→ 企业用户采购 (J3)
        │
        ├──→ 企业用户采购 → 福利发放 → 终端用户下单 (J4)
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
              └──→ 供应商收款
```

---
## 4. 角色权限矩阵

### 4.1 功能权限矩阵

| 功能域            |   平台管理员  |   供应商  |   企业用户   |   消费者  |
| -------------- | :------: | :----: | :-----: | :----: |
| **仪表盘/KPI 概览** |     ✅    |    ✅   |    ✅    |    —   |
| **供应商管理**      |  ✅ (全部)  | ✅ (自身) |    —    |    —   |
| **产品管理**       |  ✅ (全部)  | ✅ (自身) |  ✅ (采购) |    —   |
| **商品浏览与搜索**    |     ✅    |    —   |    ✅    |    ✅   |
| **商品下单购买**     |     ✅    |    —   |    ✅    |    ✅   |
| **订单管理**       |  ✅ (全部)  | ✅ (自身) |  ✅ (自身) | ✅ (自身) |
| **订单分配**       |     ✅    |    —   |    —    |    —   |
| **履约交付**       |  ✅ (监控)  | ✅ (执行) |    —    |    —   |
| **客户管理**       |     —    |    —   |    ✅    |    —   |
| **权益发放**       |     —    |    —   |    ✅    |    —   |
| **营销活动**       |  ✅ (商城)  |    —   | ✅ (全矩阵) |    —   |
| **支付管理**       | ✅ (全局配置) |    —   |    —    | ✅ (使用) |
| **支付路由**       |     ✅    |    —   |    —    |    —   |
| **熔断管理**       |     ✅    | ✅ (自身) |    —    |    —   |
| **结算管理**       |  ✅ (审核)  | ✅ (对账) |  ✅ (提现) |    —   |
| **会员管理**       |     ✅    |    —   |    —    | ✅ (自身) |
| **用户权限管理**     |     ✅    |    —   |    —    |    —   |
| **商城首页配置**     |     ✅    |    —   |    —    |    —   |
| **商户管理**       |     ✅    |    —   |    —    |    —   |
| **在线客服**       |     —    |    —   |    —    |    ✅   |
| **争议处理**       |     ✅    |    —   |    —    |    ✅   |
| **账户设置**       |     ✅    |    ✅   |  ✅ (企业) | ✅ (个人) |
| **系统配置**       |     ✅    |    —   |    —    |    —   |
| **数据报表**       |  ✅ (全维度) | ✅ (自身) |  ✅ (自身) |    —   |

### 4.2 数据可见性矩阵

| 数据类型    | 平台管理员 | 供应商 | 企业用户 | 消费者 |
| ------- | :---: | :-: | :-: | :-: |
| 全部供应商数据 |   ✅   |  —  |  —  |  —  |
| 自身供应数据  |   —   |  ✅  |  —  |  —  |
| 全部产品数据  |   ✅   |  —  |  —  |  —  |
| 自身产品数据  |   —   |  ✅  |  —  |  —  |
| 采购产品 |   —   |  —  |  ✅  |  —  |
| 全部订单数据  |   ✅   |  —  |  —  |  —  |
| 自身履约订单  |   —   |  ✅  |  —  |  —  |
| 自身交易订单  |   —   |  —  |  ✅  |  ✅  |
| 下游客户数据  |   —   |  —  |  ✅  |  —  |
| 消费者隐私信息 |   ✅   |  —  |  ✅  |  ✅  |

---
## 5. 跨角色交互流程

### 5.1 核心交互链路

```
┌──────────┐     商品上架      ┌──────────────┐     商品分发      ┌──────────┐
│  供应商   │ ────────────────▶ │  平台管理员   │ ────────────────▶ │ 企业用户  │
│ Supplier │                   │    Admin     │                   │Enterprise│
└──────────┘                   └──────┬───────┘                   └────┬─────┘
                                      │                                │
                                      │ 商城选品                        │ 营销活动
                                      │                                │
                                      ▼                                ▼
                                ┌──────────┐                    ┌──────────┐
                                │  消费者   │◀──────────────────│ 企业用户  │
                                │ Consumer │   订单回流          │Enterprise│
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
                    ┌───────────────┐
                    ▼               ▼
              ┌──────────┐
              │ 供应商结算 │
              │Supplier  │
              └──────────┘
```

### 5.2 具体交互场景

#### 场景一：企业用户采购流程

```
1. 供应商 ──商品上架──▶ 平台产品中心
2. 平台管理员 ──审核通过──▶ 商品进入采购池
3. 企业用户 ──采购商品──▶ 我的商品库
4. 企业用户 ──定价/包装──▶ 福利发放
5. 终端用户 ──参与活动/下单──▶ 订单生成
6. 平台 ──分配规则匹配──▶ 指定供应商履约
7. 供应商 ──卡密交付──▶ 履约完成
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

#### 场景三：企业用户订单回流

```
1. 终端用户 ──通过企业用户渠道下单──▶ 订单标记企业用户来源
2. 平台 ──订单分配履约──▶ 供应商交付
3. 企业用户 ──只读查看订单──▶ 监控交易流水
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

| 模块编号      | 模块名称      | 所属角色        | 页面数     | 关键页面                                                                                                                                                                                                                                                                                                                                                                           |
| --------- | --------- | ----------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **A01**   | 工作台       | Admin       | 1       | dashboard.html
| **A02**   | 商品管理      | Admin       | 6       | product-list.html, product-category.html, product-review.html, product-sales.html, supply-mapping.html, games.html
| **A03**   | 供应商管理     | Admin       | 6       | suppliers.html, supply-catalog.html, product-audit.html, supplier-allocation.html, fulfillment-monitor.html, supplier-circuit-breaker.html
| **A04**   | 商户管理      | Admin       | 9       | merchant-management.html, merchant-plan.html, merchant-product-auth.html, merchant-orders.html, recharge-management.html, mall-sites.html, mall-templates.html, merchant-payment-auth.html, merchant-user-recharge-orders.html
| **A05**   | 企业管理      | Admin       | 5       | enterprise-user-management.html, product-auth-overview.html, enterprise-user-recharge.html, customer-management.html
| **A06**   | 用户管理      | Admin       | 3       | user-management.html, visitor-management.html, agent-management.html
| **A07**   | 支付管理      | Admin       | 7       | payment-routing.html, routing-monitor.html, payment-methods.html, payment-channels.html, payment-reconciliation.html, payment-promotions.html, payment-risk.html
| **A08**   | 订单风控      | Admin       | 8       | order-management.html, refund-monitor.html, allocation-rule-list.html, allocation-log.html, distribution-activities.html, distribution-orders.html, agent-orders.html, verify-orders.html
| **A09**   | 财务结算      | Admin       | 4       | settlements.html, merchant-settlements.html, withdraw-management.html（拒付管理无独立原型页，明细在商户结算详情抽屉）
| **A10**   | 权限管理      | Admin       | 2       | roles.html, operators.html
| **A11**   | 系统管理      | Admin       | 5       | globalization-config.html, notification.html, operation-log.html, params.html
| **S01**   | 工作台       | Supplier    | 1       | dashboard.html                                                                                                                                                                                                                                                                                                                                                                 |
| **S02**   | 商品管理      | Supplier    | \~3     | products.html, product-form.html, product-detail.html                                                                                                                                                                                                                                                                                                                          |
| **S03**   | 订单履约      | Supplier    | \~3     | orders.html, order-detail.html, fulfillment.html                                                                                                                                                                                                                                                                                                                               |
| **S04**   | 库存管理      | Supplier    | 1       | inventory.html                                                                                                                                                                                                                                                                                                                                             |
| **S05**   | 结算管理      | Supplier    | 1       | settlements.html                                                                                                                                                                                                                                                                                                                                       |
| ~~**S06**~~ | ~~API 接入~~  | ~~Supplier~~  | ~~已删除~~  | ~~api-settings.html, api-logs.html 已合并至 api-product-detail.html / api-product-edit.html~~                                                                                                                                                                                                                                                                                                                                               |
| ~~**S07**~~ | ~~数据分析~~  | ~~Supplier~~  | ~~已删除~~  | ~~reports.html, sales-analysis.html 已合并至 digital-report.html；performance.html 对应 performance-evaluation.html~~                                                                                                                                                                                                                                                                                                                            |
| **S08**   | 账户设置      | Supplier    | \~2     | profile-settings.html, notification.html                                                                                                                                                                                                                                                                                                                                       |
| **S09**   | 产品渠道熔断    | Supplier    | 1       | circuit-breaker.html                                                                                                                                                                                                                                                                                                                                                           |
| **D-M0**  | 工作台       | Enterprise  | 1       | dashboard.html                                                                                                                                                                                                                                                                                                                                                                 |
| **D-M1**  | 商品资源库     | Enterprise  | 6       | purchase-center.html, products.html, benefit-distribution.html, benefit-management.html, customers.html, email-distribution.html                                                                                                                                                                                                                                               |
| **D-M3**  | 财务与结算     | Enterprise  | 2       | settlements.html, wallet-recharge.html                                                                                                                                                                                                                                                                                                                                         |
| **D-M4**  | 通知管理      | Enterprise  | 1       | notification.html                                                                                                                                                                                                                                                                                                                                                              |
| **D-M5**  | 账户管理      | Enterprise  | 2       | profile.html                                                                                                                                                                                                                                                                                                                                                                   |
| **D-LOG** | 登录        | Enterprise  | 1       | login.html                                                                                                                                                                                                                                                                                                                                                                     |
| **C01**   | 首页        | Consumer    | 1       | index.html
| **C02**   | 登录注册      | Consumer    | 2       | login.html, register.html
| **C03**   | 全部商品      | Consumer    | 2       | products.html, product-detail.html
| **C04**   | 我的订单      | Consumer    | 6       | orders.html, order-confirm.html, order-detail.html, payment-processing.html, payment-result.html, aftersale.html
| **C05**   | 个人中心      | Consumer    | 15      | profile.html, balance.html, customer-service.html, coupons.html, agreement.html, privacy.html, agent-apply.html, agent-center.html, agent-promote.html, agent-referral.html, agent-orders.html, agent-commission.html, agent-profile.html, invite.html, distribution.html
| **C06**   | 侧边栏       | Consumer    | 1       | common.js
| **M01**   | 登录        | Merchant    | 1       | login.html
| **M02**   | 工作台       | Merchant    | 1       | dashboard.html
| **M03**   | 商品管理      | Merchant    | 3       | products.html, mall-product-edit.html, auth-products.html
| **M04**   | 商城管理      | Merchant    | 9       | mall-list.html, mall-custom-pages.html, mall-decorate.html, page-config.html, mall-templates.html, site-mall.html, mall-workspace.html, mall-products.html, mall-settings.html
| **M05**   | 企业管理      | Merchant    | 7       | enterprise-customers.html, enterprise-customer-detail.html, enterprise-product-auth.html, enterprise-purchase-orders.html, enterprise-verify-orders.html, enterprise-recharge.html, customer-management.html
| **M06**   | 订单中心      | Merchant    | 6       | mall-orders.html, mall-order-detail.html, mall-recharge-orders.html, after-sales-review.html, distribution-orders.html, api-orders.html
| **M07**   | 用户中心      | Merchant    | 4       | user-management.html, guest-management.html, member-management.html, user-tags.html（会员等级原型待新建）
| **M08**   | 投放管理      | Merchant    | 3       | ads-channels.html, ads-links.html, ads-conversion.html
| **M09**   | 数据中心      | Merchant    | 2       | website-overview.html, digital-report.html
| **M10**   | 营销中心      | Merchant    | 3       | mall-promotion.html, mall-invite.html, mall-distribution.html
| **M11**   | 代理管理      | Merchant    | 5       | agent-list.html, agent-level.html, agent-review.html, agent-orders.html, agent-commission.html
| **M12**   | 商务合作      | Merchant    | 1       | business-list.html
| **M13**   | 帮助中心      | Merchant    | 1       | help-center.html（文章列表与分类管理共用原型）
| **M14**   | TG BOT     | Merchant    | 1       | tg-bot-list.html
| **M15**   | 账号管理      | Merchant    | 2       | account-overview.html, account-info.html
| **M16**   | 财务管理      | Merchant    | 3       | reconciliation.html, fund-account.html, withdraw-review.html
| **M17**   | 系统管理      | Merchant    | 4       | customer-service.html, payment-settings.html, system-config.html, notification.html
| **M18**   | 权限管理      | Merchant    | 3       | roles.html, operators.html, operation-log.html |
| **L01**   | 管理员登录     | Login       | 1       | admin/login.html                                                                                                                                                                                                                                                                                                                                                               |
| **L02**   | 供应商登录     | Login       | 1       | supplier/login.html                                                                                                                                                                                                                                                                                                                                                            |
| **L03**   | 企业用户登录     | Login       | 1       | enterprise/login.html                                                                                                                                                                                                                                                                                                                                                          |
| **L04**   | 消费者登录     | Login       | 1       | consumer/login.html                                                                                                                                                                                                                                                                                                                                                            |
| **L05**   | 商户登录      | Login       | 1       | merchant/login.html                                                                                                                                                                                                                                                                                                                                                            |

### 6.2 模块统计汇总

| 角色                | 模块数     | 页面数       | 占比         |
| ----------------- | ------- | --------- | ---------- |
| 平台管理员 (Admin)     | 11      | 53        | 28.6%      |
| 供应商 (Supplier)    | 7       | 22        | 11.9%      |
| 企业用户 (Enterprise) | 8       | 18        | 9.7%       |
| 消费者 (Consumer)    | 5       | 32        | 17.3%      |
| 商户 (Merchant)     | 17      | 59        | 31.9%      |
| 门户首页 (Portal)      | 1       | 1         | 0.5%       |
| **总计**            | **49**  | **185**   | **100%**   |

> **注**：页面数按原型 HTML 文件统计（2026-11-03 重新盘查）；模块数为功能组目录数（不含 00-登陆/登录注册；企业端含 00-工作台）；明细以《FuloMa目录路由.md》为权威源。

---
## 7. 技术规格摘要

### 7.1 原型技术栈

| 维度        | 说明                                               |
| --------- | ------------------------------------------------ |
| **原型类型**  | HTML/CSS/JS 静态原型（无框架依赖）                          |
| **前端架构**  | 多页面应用 (MPA)，每个角色独立目录，共享布局层与公共 JS                 |
| **图表库**   | Chart.js 4.4.1 (CDN) — 用于工作台 Dashboard 图表渲染      |
| **图标库**   | Font Awesome 6.x (CDN) — 全局图标系统                  |
| **字体**    | Google Fonts — Noto Sans SC（中文）                  |
| **浏览器兼容** | Chrome 90+ / Edge 90+ / Firefox 88+ / Safari 14+ |

### 7.2 Design Tokens 设计令牌

| 层级       | 角色          | 主色调                  | 背景色        | 卡片风格                       |
| -------- | ----------- | -------------------- | ---------- | -------------------------- |
| **平台端**  | Admin       | 蓝色系 (#2563EB)        | 浅色 #f5f7fa | 白色卡片 + 阴影                  |
| **企业用户端** | Enterprise | 紫色渐变 #667eea→#764ba2 | 浅色         | KPI 卡片左边框着色                |
| **消费端**  | Consumer    | 金色 #ffd700           | 深色 #0a0a0f | 毛玻璃 rgba(255,255,255,0.03) |

### 7.3 共享组件库

| 组件                     | 适用范围                | 说明                                                      |
| ---------------------- | ------------------- | ------------------------------------------------------- |
| **Modal 弹窗**           | Admin / Enterprise | 统一 modal-overlay + modal 结构，支持 sm/md/lg 尺寸              |
| **Toast 通知**           | 全平台                 | success/error/warning/info 四级，自动消失，右上角定位                |
| **Confirm 确认框**        | 全平台                 | 二次确认弹窗，支持 onConfirm/onCancel 回调                         |
| **Pagination 分页**      | Admin               | Pagination 类，默认每页 10 条，页码导航                             |
| **TableSort 排序**       | Admin               | 点击表头切换升序/降序                                             |
| **FilterBar 筛选栏**      | 全平台                 | 搜索框 + 下拉筛选 + 重置/查询按钮                                    |
| **FormValidator 表单验证** | Enterprise          | 必填校验、实时验证(300ms防抖)、shake 抖动动画、字段级错误提示                   |
| **Data-Action 事件委托**   | Admin               | 通过 data-action 属性声明式绑定交互行为                              |
| **Skeleton 骨架屏**       | Consumer            | 加载占位，渐入动画过渡                                             |

### 7.4 国际化 (i18n)

| 维度        | 说明                                            |
| --------- | --------------------------------------------- |
| **支持语言**  | 中文（默认）、英文，可扩展                                 |
| **语言切换**  | Header 区域全局语言切换下拉                             |
| **多币种**   | CNY / USD / IDR / MYR / SGD / THB / PHP / BRL |
| **多地区**   | 中国香港 / 美国 / 印尼 / 马来西亚 / 新加坡 / 泰国 / 菲律宾 / 巴西   |
| **全球化配置** | 语言包管理、币种汇率、地区化参数（Admin 全球化配置模块）               |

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
│  enterprise/common.js (1334行)              │  ← Enterprise 核心框架 + FY 命名空间
│  consumer/common.js                         │  ← Consumer 核心框架 + FY 命名空间
├──────────────────────────────────────────────┤
│  layout/sidebar.js / transition.js          │  ← 布局层（侧边栏/过渡动画）
│  layout/header-enhanced.js                  │
│  layout/shared-components.js               │
└──────────────────────────────────────────────┘
```

### 7.7 命名空间

| 命名空间        | 适用范围                   | 说明                                                                   |
| ----------- | ---------------------- | -------------------------------------------------------------------- |
| **FuloMax** | Admin                  | FuloMax.toast / FuloMax.confirm / FuloMax.modal / FuloMax.pagination |
| **FY**      | Enterprise / Consumer | FY.toast / FY.confirm / FY.modal / FY.page / FY.utils                |

### 7.8 代码规范

| 维度             | 规范                                                    |
| -------------- | ----------------------------------------------------- |
| **HTML**       | 语义化标签，`data-action` 属性驱动交互，避免内联事件绑定                   |
| **CSS**        | CSS 变量统一管理主题色和间距，BEM 风格命名                             |
| **JavaScript** | 命名空间封装全局 API，DataAction 事件委托框架，页面内 `xxxData` 数组模拟后端数据 |
| **数据渲染**       | `renderXxxList(data)` 函数动态生成表格 HTML，客户端筛选/分页          |
| **分页**         | 统一 Pagination 类，默认每页 10 条                             |

### 7.9 术语规范

| 术语 | 说明 | 备注 |
|------|------|------|
| **秒杀** | 限时特价抢购营销活动 | 与"秒杀促销"为同义词，PRD 统一使用"秒杀" |
| **秒杀促销** | 秒杀的旧称/同义词 | 仅在历史文件名/旧引用中保留，新文档统一使用"秒杀" |

---
## 8. 模块功能 — 业务流程图

### 8.1 全平台端到端业务流程

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                           FuloMax 全平台端到端业务流程                          │
│                                                                              │
│  ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐   │
│  │ 供应商   │    │ 平台端   │    │ 企业用户 │    │ 消费者   │    │ 履约/结算│   │
│  │Supplier │    │ Admin   │    │Enterprise│   │Consumer │    │Fulfill  │   │
│  └────┬────┘    └────┬────┘    └────┬────┘    └────┬────┘    └────┬────┘   │
│       │              │              │              │              │         │
│       │  ①提交入驻    │              │              │              │         │
│       │──────────────▶│              │              │              │         │
│       │              │              │              │              │         │
│       │  ②审核准入    │              │              │              │         │
│       │◀──────────────│              │              │              │         │
│       │              │              │              │              │         │
│       │  ③上架商品    │  ④审核商品   │              │              │         │
│       │──────────────▶│──────────────│              │              │         │
│       │              │              │              │              │         │
│       │              │  ⑤分发商品到商城/企业用户      │              │         │
│       │              │─────────────────────────▶│              │         │
│       │              │              │              │              │         │
│       │              │              │  ⑥采购选品   │              │         │
│       │              │◀──────────────────────────│              │         │
│       │              │              │              │              │         │
│       │              │              │  ⑦营销投放   │  ⑧引流      │         │
│       │              │              │──────────────────────────▶│         │
│       │              │              │              │              │         │
│       │              │              │              │  ⑨下单支付   │         │
│       │              │◀─────────────────────────────────────────│         │
│       │              │              │              │              │         │
│       │              │  ⑩订单分配   │              │              │         │
│       │◀─────────────────────────────│              │              │         │
│       │              │              │              │              │         │
│       │  ⑪履约交付   │              │              │              │         │
│       │─────────────────────────────────────────────────────────────▶│      │
│       │              │              │              │              │         │
│       │  ⑫结算对账   │              │              │              │         │
│       │◀─────────────│              │              │              │         │
│       │              │              │              │              │         │
└──────────────────────────────────────────────────────────────────────────────┘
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
│  │   │ 自营商城  │    │企业用户渠道│        │                                   │
│  │   │ (B2C)   │    │ (B2B2C) │        │                                   │
│  │   └────┬────┘    └────┬────┘        │                                   │
│  └────────┼──────────────┼──────────────┘                                   │
│           │              │                                                   │
│           ▼              ▼                                                   │
│  ┌──────────┐    ┌──────────┐                                              │
│  │ 商城上架  │    │企业用户选品│                                              │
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
│  │ 订单到达  │ (来源：商城/企业用户/商户API)                                   │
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
│                         └──┬───────┬──┘                                     │
│                            │       │                                         │
│               ┌────────────┘       └────────────┐                           │
│               │                                 │                           │
│               ▼                                 ▼                           │
│  ┌──────────────┐                   ┌──────────────┐                      │
│  │   供应商      │                   │   企业用户    │                      │
│  │  (Supplier)  │                   │ (Enterprise) │                      │
│  └──────┬───────┘                   └──────┬───────┘                      │
│         │                                  │                               │
│         │   ①商品供应                       │                               │
│         ├─────────────────────────────────▶│                               │
│         │                                  │                               │
│         │   ②履约交付                       │                               │
│         │◀─────────────────────────────────┤                               │
│         │                                  │                               │
│         │                                  │   ③营销引流                    │
│         │                                  ├──────────┐                     │
│         │                                  │          │                     │
│         │                                  │          ▼                     │
│         │                                  │  ┌──────────────┐             │
│         │                                  │  │   消费者      │             │
│         │                                  │  │  (Consumer)  │             │
│         │                                  │  └──────┬───────┘             │
│         │                                  │         │                     │
│         │                                  │   ④下单  │                     │
│         │                                  │◀────────┘                     │
│         │                                  │                               │
│  ┌──────┴──────────────────────────────────┴──────┐                        │
│  │                  资金流                          │                        │
│  │  消费者 → 平台 → 供应商（结算款）                  │
│  └─────────────────────────────────────────────────┘                        │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

---
## 9. 文档版本历史

| 版本   | 日期         | 变更说明                                                                                                                                                                                                                                   | <br />       |
| ---- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------- |
| v7.7 | 2026-11-09 | **商户结算周期与观察期拆分**：J6 关键能力将商户「结算周期」（prepaid/monthly/quarterly，与 `TDB.merchants.settlementCycle` 一致）与「冻结池观察期 T+30」区分为两个独立概念；同步系统配置参数（`merchant.settlement.cycles` + `merchant.settlement.freeze.days`，替代原「商户结算周期 T+30/T+60/T+90」）与各端 `settle-cycle`/`settle-observe` 字典；《04-系统配置.md》v2.0→v2.1。 |
| v7.6 | 2026-11-07 | **站点内容新增与基础配置职责收敛**：以 2026-11-07 原型提交及工作区最终态为事实源，新建《05-消费端/06-站点内容/01-博客.md》《02-网站地图.md》两份 13 章 PRD（5 分类 6 篇三语文章手风琴；五组 30 条静态链接矩阵），消费端原型页 33→35、全平台 189→191、消费端功能组 6→7；《06-平台信息设置.md》升 v3.0（四分区 21 可写字段→两分区 10 可写字段，11 键降级为平台级静态默认值，维护权归商户端商城工作台），《01-侧边栏.md》升 v4.0（页脚六列、新增博客与网站地图入口、35 页共享渲染），商户端《01-客服配置.md》v3.1、《08-商城基础配置.md》v1.1 承接商户级维护职责并修关联文档旧路径；目录路由 v5.9 新增「六、站点内容」两行，总览 v7.6 统计同步 | <br /> |
| v7.5 | 2026-11-06 | **下午原型功能 PRD 同步（第二批）**：以 2026-11-06 14:01 原型基线之后的工作区改动为事实源，就地更新 17 篇 13 章单文件 PRD。①分销域 3 篇：消费端《15-分销活动.md》重写为营销落地页 v4.0（二维码卡片/双 Tab 只读佣金/详情弹窗），商户端《03-分销活动.md》《04-分销订单.md》升 v3.1，分销佣金统一为「不可提现、不可转赠、不可跨站点，仅结算所属站点商城消费」，与代理佣金可提现口径互斥；②基础配置下游 7 篇：6 篇消费页 PRD 补 `window.FuloMaPlatformInfo` 的来源/去向与上游依赖，《06-平台信息设置.md》v2.1 消费方清单按原型实际引用对齐；③通知中台与展示层 7 篇（系统配置订阅矩阵、客服/协议/侧边栏、下拉字典三组通知枚举、商户登录基础配置引用、个人中心未读与推送订阅）：商户端系统配置事件订阅矩阵、消费端客服/协议/侧边栏的铃铛与页脚只读引用。页面与原型映射未变化，目录路由沿用 v5.7；全库自检 13 章、字段溯源、版本脚注与编码均通过 | <br /> |
| v7.5 | 2026-11-06 | **基础配置消费方 PRD 来源归属闭环**：10 份消费方 PRD 补齐头部「关联文档」指向《06-平台信息设置.md》，与既有 §7 只读引用字段表（来源/去向）、§12.1 上游依赖形成正反双向可溯；主文档 v2.1 收敛 §7.6 消费方清单为逐 PRD 映射（充值管理/供应商结算/商户结算/企业端采购中心/余额发放/商户端账户总览/商户端登录/消费端客服中心/用户协议/侧边栏），BR-01 去掉写死的「9 类消费方」，明确数据契约 22 个配置键 + `updatedAt` = `window` 对象 23 个 key；修商户端登录 PRD 重复 §7.5 标题；平台端路由 v5.8、系统管理段 v5.5 同步 | <br />       |
| v7.4 | 2026-11-06 | **基础配置改造**：系统管理「平台信息设置」显示名改为「基础配置」（原型/PRD 文件路径保持不变），《06-平台信息设置.md》v1.0→**v2.0**：去掉页内更新记录与权限说明，表单由 4 字段扩展为四分区 21 个可配置字段 + 1 个只读收款币种（平台身份与品牌 5 / 联系与客服 8 / 对公收款账户 5 / 平台服务链接 3），§7 四张字段表全部带「来源/去向」列；`data/platform-info.js` 契约 5 键→22 键并作为唯一权威源，消费方收敛至商户登录页、消费端客服页、33 个消费端页面页脚（`common.js` 的 `FY.pf`）与协议页；配置边界明确：运行参数归系统配置、语言/币种/区域时区归全球化配置、SMTP 归通知管理、消息模板归通知模版、变更留痕归操作日志、租户级商城信息归商户端商城设置 |
| v7.3 | 2026-11-06 | **四项功能需求变更**：①企业端「采购管理」菜单组收敛为 3 项（采购中心/采购订单/已采购份额），`procurement.html` 挂「已采购份额」并修正高亮链；②平台端新增《01-平台端/11-系统管理/06-平台信息设置.md》v1.0 与 `admin/platform-info-settings.html`，作为平台对公账户/联系邮箱**唯一权威源**，`data/platform-info.js` 提供 `window.FuloMaPlatformInfo`，5 个消费页改为只读引用（结算页按「平台付款账户」口径，不替换收款方字段）；③商户列表补只读详情 Drawer，四分区对齐商户端账号信息；④供应商详情弹窗改独立页 `admin/supplier-detail.html`，三区块=基本信息/供货项列表/映射对象，映射对象口径为供货项 N:1 映射平台 SKU。修订《04-商户管理/01-商户列表.md》v3.1、《03-供应商管理/01-供应商管理.md》v2.1；路由 v5.6、变更轨迹与统计同步回写；验收 AC-1…AC-11 全通过（P0=0/P1=0/P2=5） | <br />       |
| v7.2 | 2026-11-06 | **通知域审查与改造**：新增文档级契约 PRD《01-平台端/11-系统管理/07-通知中台与跨端触达契约.md》（v1.0，13 章：5 端 scope/5 渠道含 webhook 剔除/inapp 兜底必达/5 主类+端子映射/两层状态机/22 event_code 封闭清单/统一 schema 含来源去向/幂等与死信/模版白名单强校验/跨端权限/免打扰与保留期/异常降级；§12 五端依赖矩阵明确供应商端在接收端范围内；登记 6 条新增 ⚠️ 待业务确认，与既有 11 条分立台账、累计 17 条）；就地更新 6 份通知类 PRD（02-通知模版 v2.2、03-通知管理 v2.2、企业端 01-通知列表 v3.1、供应商端 03-消息通知 v3.1、商户端 04-消息通知 v1.1、消费端 16-消息通知 v3.1）；§11.8 渠道字典重定基（notice_channel 作废，统一 5 渠道）、§11.17 通知分类重定基（5 主类+端子映射）；路由修正供应商「消息通知」误指与消费端通知页指向 `consumer/notification.html`；平台端 13 章单文档总数 178→179。原型基准升级 prototype-v2026.11.06-notify | <br />       |
| v7.1 | 2026-11-03 | **原型对齐补全 PRD**：全量比对原型 185 页与 PRD 单文件库，补全 18 个缺口——新建 15 份 13 章 PRD（平台端：02-商品管理/06-商品审核、04-商户管理/07-商城模版管理、08-商户支付授权、09-用户充值订单、09-财务结算/04-提现管理；商户端：03-商城管理/05-自定义页面、06-商城装修（含装修配置＋页面装修两页）、07-商城商品（含编辑页）、08-商城基础配置、05-订单中心/05-API订单、04-企业管理/06-核销订单、15-财务管理/03-提现审核、16-系统管理/04-消息通知）；并入 2 份（01-商城订单.md 增订单详情页章节、01-企业列表.md 增企业客户详情页 §13.3）；更新 1 份（02-游客列表.md 改指独立原型页 visitor-management.html）；全部新文档落实字段「来源/去向」溯源列、数据校验规则表、状态机可达路径＋唯一终态＋异常分支＋筛选覆盖；目录路由与总览统计按 2026-11-03 盘查校准（修正商户端 10→59 页等历史漂移），并修正 4 处旧路由归属（API订单、核销订单、企业客户详情归位、系统配置）与 TG BOT 旧双文件名引用 |
| v7.0 | 2026-11-03 | **全库 13 章单文件收敛**：321 份双文件 PRD（_业务逻辑+_页面实现）合并重写为 178 份 13 章单文档《NN-功能名.md》（平台端 98/商户端 101 对应/消费端 37/供应商端 23/企业端 19+跨端 1，含 32 份遗漏补录），旧双文件全部移入各模块 `99-归档-已收敛/` 并登记 README；页面类型收敛为 5 大类；进度台账 179/179 收口；三处 skills 同步单文件规范 |
| v6.1 | 2026-10-29 | **分销订单按"活动维度 vs 订单维度"拆分**：1. 平台端订单风控新增 `admin/distribution-activities.html`「分销活动监控」页＋成对 PRD（05-分销活动监控_业务逻辑 v1.0 / _页面实现 v1.0），承接活动有效态监控、在途敞口聚合（按 activityId 从 14 条 distributionOrders 聚合 6 个活动）、违规活动强制终止（原 BR-D04~D06 → BR-A04~A07、原 §4.2 活动监管子状态机 → §4.1 主状态机、原 AC-12/AC-13 → AC-A5/AC-A6）；2. `distribution-orders.html` 收敛为纯只读订单/佣金视角（移除终止弹窗与终止入口、操作列仅"详情"、新增 `?activityId=` 预筛下钻），PRD 回写至 v1.2 并新增 AC-D15~D17；3. 订单风控目录严格重编号：05-分销订单→06、06-代理订单→07、07-核销订单→08（菜单顺序＝文档顺序），同步修正 07/08 四份文档的关联 PRD 互链与 FuloMa目录路由.md（订单风控 7→8 页、平台端页面总数 43→44、v5.3→v5.4）；4. §2.2/§6.1 订单风控模块页数 4→8（补齐 2026-10-14 遗漏的三页＋本次新增一页） | <br />       |
| v6.0 | 2026-10-14 | **当日原型改动 as-built 回写 PRD**：1. 平台端新增 4 个监管页成对 PRD（04-商户管理/06-商城站点管理；08-订单风控/05-分销订单、06-代理订单、07-核销订单），固化 12 项 OQ 裁决（站点三态、invalid 口径、代理五态含 closed、2 级层级清洗、雷蛇不可退派生、活动平台终止、核销三态与发放渠道）；2. 消费端新增供应商店铺、消息通知 2 组成对 PRD，同步商品详情供应商链路、订单/订单详情供应商展示、推广商品供应商筛选、代理申请/中心审核闸门、邀请海报配置、登录注册邮箱口径、FY.img.src 共享图片解析；3. 商户端会员等级改商户全局共用（在册人数）、游客管理、页面装修单页（商品楼层扁平配置、page-decoration 移除）；4. 目录路由同步至 28 组消费端双文档 | <br />       |
| v5.9 | 2026-10-06 | **平台端归档收敛同步**：结算规则、权限配置两页按用户裁决①收敛移除，§2.2 模块清单去项（财务管理 4→3、权限管理 3→2）、§6.1 模块索引（A09 5→4、A10 3→2）；同步架构 PRD v1.1（平台端页数 49→47、熔断口径对齐 §11.15 四档） | <br />       |
| v5.6 | 2026-09-22 | **架构重组（三端迁移）**：1. 平台端 15→11 模块（新建 06-用户管理吸收原代理管理+商城用户，解散 05-商城运营/04-代理管理，06-商城管理/07-统计/08-投放管理迁入商户端）；2. 商户端重组为 16 模块（00-登陆 + 01-工作台 ~ 16-权限管理），去重旧式目录，接入平台端迁入的商城管理/投放管理/数据中心；3. 消费端重组为 5 模块 + 侧边栏（合并客服/优惠券/政策/代理中心/邀请/分销入个人中心）；4. 路由文档 v4.6→v5.0 按新架构重写平台/商户/消费三端；5. 企业端、供应商端、官网保持不变 | <br />       |
| v5.7 | 2026-09-27 | **三端原型侧边栏集中化改造**：1. 平台端 56 页内联侧边栏替换为占位符，由 fuloma-design.js 的 FULOMA_SIDEBAR_MENU 配置+fulomaRenderSidebar 统一注入（11 分组）；2. 商户端 29 页同方案集中化（16 分组，待建模块用 href:'#' 占位）；3. 消费端 common.js 侧边栏更新为 5 模块结构（首页/全部商品/我的/帮助中心/客服服务），"我的"组补齐我的收藏+足迹历史（占位 href:'#'，对应 PRD OQ-18 待确认），移除售后记录入口；4. 消费端移动端 tabbar 从 5 项改为 4 项（首页/全部商品/我的订单/个人中心），钱包归入个人中心；5. 侧边栏页面实现 PRD 同步补齐收藏/足迹子项与 4-Tab 描述 | <br />       |
| v5.5 | 2026-09-22 | **平台端侧边栏 PRD 对齐治理**：1. 侧边栏 15 组按 PRD 目录 01-15 重排（工作台→供应商→商品→代理→商城运营→商城管理→统计→投放→商户→企业用户→财务→订单风控→支付→权限→系统）；2. 删除 16 个 PRD 无支撑/路由未收录冗余页面（business-cooperation/customer-service/dispute-orders/aftersale-order-detail/channel-stats/merchant-agent-level/supplier-withdraw-review/platform-account/notification-template/upload-policy/storage-provider/supply-category/biz-dictionary/sys-dictionary/agreement-library/circuit-breaker）；3. 挪组 3 项（库存管理→商品、域名配置→商城管理、站点统计→统计）、改名 2 项（games→下拉字典、website-overview→站点统计）、补菜单 2 项（refund-management/ads-conversion）；4. 门户统计更新：admin 74→75、总计 151→152、模块 34→35；5. 路由文档 v4.5→v4.6 同步重组 | <br />       |
| v5.4 | 2026-09-22 | **代理体系（平级模型）上线同步**：1. 平台端新增「14 代理管理」模块（agent-management.html：代理列表/代理等级配置/代理审核三 Tab；等级权益=推广分佣比例+购买折扣+发展奖励金额（一次性）+升级累计销售额，无间接佣金与层级；审核通过创建代理并向推荐人发放一次性发展奖励）；2. 消费端新增「代理中心」7 页（agent-apply/agent-center/agent-promote/agent-referral/agent-orders/agent-commission/agent-profile），agent-referral.html 替代已删除的 agent-team.html；3. 消费端页面清单重新盘查 16→25（补 aftersale、invite、代理中心 7 页，修正 payment-result.html 文件名）；4. 门户统计更新：admin 73→74、consumer 16→25、总计 141→151、模块 33→34 | <br />       |
| v5.3 | 2026-07-31 | **全量PRD标题与文档信息格式统一**：1. 148个文档全部统一为「## 文档信息」表格格式（替换原引用块格式）；2. 一级标题统一为「# 名称 — 功能概述/功能文档」格式；3. 文档信息字段标准化（文档版本/创建日期/最后更新/基准原型版本/原型页面/适用范围/文档类型/文档来源）；4. 修复双分隔符和重复章节标题；5. 删除各端独立的PRD页面路由.md文件（统一走FuloMa目录路由.md） |
| v5.0 | 2026-07-31 | **PRD全量去引用重构**：1. 删除所有跨文档Markdown链接和「关联文档」引用区，文档自包含可独立阅读；2. 原 `_公共/` 两个基线（订单体系建模基线、下单要素与供货体系建模基线）核心内容内联到 §11.21-11.22 全局字典与各端权威源文档；3. §11.2 订单状态字典改为引用双状态字段模型；4. 全库文档重新梳理逻辑，保证业务闭环与跨端一致性 |
| v4.5 | 2026-07-13 | **消费端页面数更新 + 购物车移除 + 路由对齐**：1. 消费端页面数从 13→16（新增 register.html、balance.html、agreement.html、privacy.html）；2. 移除购物车功能（cart.html 已删除，用户旅程简化为商品详情直购）；3. 消费端个人中心从 profile-new.html 更正为 profile.html；4. 全平台页面总数从 139→142；5. 移除共享组件库中「购物车系统」条目 | <br />       |
| v4.2 | 2026-07-02 | **页面数重算 + 代理商清理 + 新增价格体系**：1. 重新统计各角色页面数（admin 79、supplier 23、distributor 42、consumer 13、merchant 10、website 1，总计 168）；2. 删除所有代理商相关表格行、ASCII 图、文字引用；3. 新增 10.12 价格体系字典（价格层级定义、价格类型、定价规则、佣金费率、精度规范）；4. 修正 admin 模块数 19→18（移除代理商模块）；5. 修正章节编号（修复重复的 9.） | <br />       |
| v4.1 | 2026-07-01 | **新增文档同步**：1. 新增供应商详情_功能概述.md（供应商详情页完整需求文档）；2. 平台端功能概述文档现有67个；3. 页面数核对修正（原型实际79个HTML文件）；4. 全平台页面总数从\~172调整为\~166；5. 同步更新文档版本信息与基准原型版本                                                   | <br />       |
| v4.0 | 2026-06-25 | **原型全面同步更新**：1. 删除区域代理端（原型中无对应页面）；2. 新增广告投放管理模块（6页）；3. 分销商管理从5页→8页；4. 佣金管理从5页→1页（子功能合并为Tab）；5. 商城管理从5页→7页（新增装修和装修方案管理）；6. 删除冗余文档：经营方商品授权、整体趋势、分销商订单管理、分销商端采购订单、商品中心、结算查询；7. 分销端发放管理→权益管理重命名；8. 适用范围从5端→4端（移除Agent）                     | <br />       |
| v3.5 | 2026-06-10 | 1. 统一原型基准版本为 prototype-v2026.06.08；2. 修正适用范围声明（5端→6端，补充商户端）                                                                                                                                                                            | product-team |
| v3.4 | 2026-06-01 | **供应商模块对齐**：修正供应商端模块列表与 03-供应商端PRD 一致（M1-M9），补充 M6 售后管理模块；同步更新业务文档跨文档引用版本号                                                                                                                                                             | <br />       |
| v3.3 | 2026-06-01 | **原型同步更新**：对齐 prototype-v2026.05.27；平台端页面数 73→81，模块数 17→18（新增数字报表中心、客户管理、分销商充值审核、商城趋势分析、经营方结算、商户充值管理）；供应商端页面数 20→21，模块数 8→9（新增产品渠道熔断）；消费端页面数 14→13（删除 dispute-submit、rights-center，新增 cart）；登录端页面数 4→6（新增商户登录） | <br />       |
| v3.2 | 2026-05-21 | 新增模块功能-业务流程图：全平台端到端流程、供应链路流程、交易履约结算流程、跨角色交互流程                                                                                                                                                                                          | <br />       |
| v3.2 | 2026-05-18 | 创建 PRD 总览文档，整合平台端、经营方端、消费终端三份子文档；新增 J1-J6 业务环路架构、角色权限矩阵、跨角色交互流程、全平台模块索引、技术规格摘要                                                                                                                                                         | <br />       |
| v3.1 | 2026-05-11 | 分销商端订单管理重构 v2.0（只读模式），钱包新增佣金管理整合                                                                                                                                                                                                     | <br />       |
| v3.0 | 2026-04-15 | 分销商端 M0-M5 模块化重构；消费端深色主题设计体系确立                                                                                                                                                                                                         | <br />       |
| v2.0 | 2026-03-01 | 分销商端功能规划，消费端 14 页设计                                                                                                                                                                                                              | <br />       |
| v1.0 | 2026-01-15 | 平台端初始版本，供应商管理、产品中心、订单管理核心模块                                                                                                                                                                                                            | <br />       |

---
## 10. 子文档索引

| 文档编号 | 文档名称     | 文件路径             | 适用范围                            |
| ---- | -------- | ---------------- | ------------------------------- |
| 00   | PRD 总览   | `00-PRD总览.md`    | 全平台总览（本文档）                      |
| 01   | 平台端 PRD  | `01-平台端/`  | 平台管理员 (Admin) — 75 页 / 15 模块    |
| 02   | 企业端 PRD  | `02-企业端/PRD页面路由.md`  | 企业用户 (Enterprise) — 13 页 / 4 模块 |
| 04   | 供应商端 PRD | `03-供应商端/PRD页面路由.md` | 供应商 (Supplier) — 23 页 / 9 模块    |
| 05   | 商户端 PRD  | `04-商户端/PRD页面路由.md`  | 商户 (Merchant) — 16 模块 / 41 篇双类型 PRD（2026-10-06 三处合并后收敛）     |
| 06   | 消费端 PRD  | `05-消费端/PRD页面路由.md`  | 消费者 (Consumer) — 25 页 / 5 条用户旅程（含代理中心 7 页） |

---
## 11. 全局字典与枚举定义

> 以下为全平台共用的业务字典与状态枚举，各端 PRD 引用时以此为准。
>
> **字典来源说明**（2026-07-16 裁决：属性字典管理模块已删除——平台不自维护静态枚举清单，本章为文档级枚举汇总唯一落点）：
> - **11.1-11.8**：业务字典，以本章定义为准（原属性字典管理页 `attribute-dictionary.html` 待下线）；实际由外部能力决定的清单（如银行列表=出款通道支持能力）不入字典，由对应机制动态提供
> - **11.9-11.19**：系统枚举，由代码定义
> - **11.20**：价格体系字典，以原型 `admin/product-form.html`、`admin/product-auth-overview.html` 为准

### 11.1 会员等级字典（member_level）

| 排序 | 项值 | 名称 | 状态 | 说明 |
|------|------|------|------|------|
| 1 | `NORMAL` | 普通会员 | 启用 | 注册即成为普通会员 |
| 2 | `SILVER` | 白银会员 | 启用 | 累计积分达到3,000 |
| 3 | `GOLD` | 黄金会员 | 启用 | 累计积分达到8,000 |
| 4 | `DIAMOND` | 钻石会员 | 禁用 | 累计积分达到20,000 |
| 5 | `PLATINUM` | 至尊会员 | 启用 | 累计消费达到100,000 |

### 11.2 订单状态字典（order_status）

| 排序 | 项值 | 名称 | 状态 | 说明 |
|------|------|------|------|------|
| 1 | `PENDING_PAY` | 待支付 | 启用 | 订单已创建等待支付 |
| 2 | `PENDING_SHIP` | 待发货 | 启用 | 已支付等待发货 |
| 3 | `SHIPPED` | 已发货 | 启用 | 商品已出库配送中 |
| 4 | `COMPLETED` | 已完成 | 启用 | 订单已完成确认收货 |
| 5 | `CANCELED` | 已取消 | 禁用 | 订单已取消 |
| 6 | `REFUNDING` | 退款中 | 启用 | 用户申请退款处理中 |
| 7 | `REFUNDED` | 已退款 | 启用 | 退款已完成 |
| 8 | `PENDING_REVIEW` | 待评价 | 禁用 | 交易完成等待评价 |

> 注：本字典为面向前台展示的简化订单状态。订单状态采用双状态字段设计（order_status 交易主线 + fulfillment_status 履约主线），详见 §11.21。

### 11.3 会员来源字典（member_source）

| 排序 | 项值 | 名称 | 状态 | 说明 |
|------|------|------|------|------|
| 1 | `APP` | APP注册 | 启用 | 通过手机APP注册 |
| 2 | `WECHAT` | 小程序注册 | 启用 | 通过微信小程序注册 |
| 3 | `IMPORT` | 后台导入 | 禁用 | 管理人员后台批量导入 |
| 4 | `INVITE` | 邀请注册 | 启用 | 通过邀请链接注册 |

### 11.4 供应商类型字典（supplier_type）

| 排序 | 项值 | 名称 | 状态 | 说明 |
|------|------|------|------|------|
| 1 | `MANUFACTURER` | 生产商 | 启用 | 产品生产制造企业 |
| 2 | `PERSONAL` | 个人供应商 | 禁用 | 个人经营者 |

### 11.5 商品分类字典（product_category）

| 排序 | 项值 | 名称 | 状态 | 说明 |
|------|------|------|------|------|
| 1 | `ELECTRONICS` | 电子产品 | 启用 | 数码3C及配件 |
| 2 | `FASHION` | 服装配饰 | 启用 | 服饰鞋帽箱包 |
| 3 | `FOOD` | 食品饮料 | 启用 | 生鲜零食饮品 |
| 4 | `HOME` | 家居生活 | 启用 | 家居家装日用 |
| 5 | `BEAUTY` | 美妆护肤 | 启用 | 彩妆护肤个护 |
| 6 | `BOOKS` | 图书文具 | 禁用 | 书籍文具办公 |

### 11.6 风险等级字典（risk_level）

| 排序 | 项值 | 名称 | 状态 | 说明 |
|------|------|------|------|------|
| 1 | `LOW` | 低风险 | 启用 | 正常交易无风险特征 |
| 2 | `MEDIUM` | 中风险 | 启用 | 存在可疑交易特征 |
| 3 | `HIGH` | 高风险 | 启用 | 触发风控规则预警 |

### 11.7 支付方式字典（payment_method）

| 排序 | 项值 | 名称 | 状态 | 说明 |
|------|------|------|------|------|
| 1 | `WECHAT_PAY` | 微信支付 | 启用 | 微信支付渠道 |
| 2 | `ALIPAY` | 支付宝 | 启用 | 支付宝支付渠道 |
| 3 | `UNION_PAY` | 银联支付 | 禁用 | 银联云闪付渠道 |
| 4 | `BALANCE` | 余额支付 | 启用 | 平台账户余额支付 |

### 11.8 通知渠道字典（notify_channel）— 2026-11-06 重定基（原 notice_channel 已停用作废）

| 排序 | 项值 | 名称 | 适用端 | 说明 |
|------|------|------|------|------|
| 1 | `inapp` | 站内信 | 5 端全量 | **兜底必达渠道**：任何事件至少投递 inapp |
| 2 | `email` | 邮件 | 5 端 | SMTP 投递 |
| 3 | `sms` | 短信 | 5 端 | 服务商与配额 ⚠️ 待业务确认 |
| 4 | `push` | APP/WEB 推送 | consumer（其余端预留） | 服务商 ⚠️ 待业务确认 |
| 5 | `tg` | Telegram | platform/merchant/enterprise/supplier | 消费端不使用；服务商 ⚠️ 待业务确认 |

> **变更说明（2026-11-06）**：原 `notice_channel`（SMS/EMAIL/INBOX 三值、EMAIL=禁用）已停用作废；统一渠道口径以《01-平台端/11-系统管理/07-通知中台与跨端触达契约.md》§3.2 为唯一基准。`webhook` 属**系统间回调**（商户 API 对接），不生成站内消息，已从用户触达渠道剔除，仅在商户端订阅矩阵保留「系统对接」列。

---

### 11.9 商品类型字典（系统枚举）

| 编码 | 名称 | 标识 | 说明 |
|------|------|------|------|
| PHYSICAL | 实物商品 | `physical` | 需物流配送的实体商品（本平台暂不涉及） |
| VIRTUAL_CARD | 虚拟卡密 | `virtual_card` | 卡密/兑换码类商品，交付后消费者自行兑换 |
| VIRTUAL_DIRECT | 直充商品 | `virtual_direct` | 直接为消费者账号充值/开通服务 |
| VIRTUAL_API | API商品 | `virtual_api` | 通过供应商API接口自动履约的商品 |
| SERVICE | 服务类商品 | `service` | 人工处理类服务商品 |

### 11.11 订单类型字典（系统枚举）

| 编码 | 名称 | 标识 | 付款方 | 履约对象 |
|------|------|------|--------|---------|
| MALL_ORDER | 商城订单 | `mall` | 消费者 | 消费者本人 |
| ENTERPRISE_ORDER | 企业用户采购订单 | `enterprise` | 企业用户 | 企业用户客户 |
| MERCHANT_ORDER | 商户订单 | `merchant` | 商户余额 | 消费者 |

### 11.12 售后类型字典（系统枚举）

| 编码 | 名称 | 标识 | 说明 |
|------|------|------|------|
| REFUND | 仅退款 | `refund` | 消费者申请退回支付金额 |
| REISSUE | 补发卡密 | `reissue` | 原卡密无效，重新发放有效卡密 |
| EXCHANGE | 换卡 | `exchange` | 更换为等值的其他商品 |
| COMPLAINT | 投诉 | `complaint` | 服务质量投诉，需人工介入 |

### 11.13 发放方式字典（系统枚举）

| 编码 | 名称 | 标识 | 说明 |
|------|------|------|------|
| LINK | 链接发放 | `link` | 生成领取链接，消费者点击领取 |
| EMAIL | 邮件发放 | `email` | 直接发送至消费者邮箱 |
| SMS | 短信发放 | `sms` | 通过短信发送卡密/链接 |
| MANUAL | 手动发放 | `manual` | 运营人员手动录入发放 |

### 11.14 支付方式分类字典（系统枚举）

| 编码 | 名称 | 标识 | 说明 |
|------|------|------|------|
| THIRD_PARTY | 第三方支付 | `third_party` | 支付宝/微信等国内第三方支付 |
| INTERNATIONAL | 国际支付 | `international` | PayPal/Stripe等国际支付 |
| BANK_TRANSFER | 银行转账 | `bank_transfer` | 线下公对公打款 |
| DIGITAL_WALLET | 数字钱包 | `digital_wallet` | 平台内部钱包余额支付 |
| CRYPTO | 数字货币 | `crypto` | USDT等数字货币支付 |

### 11.15 熔断等级字典（系统枚举）

| 编码 | 名称 | 触发条件 | 处置策略 |
|------|------|---------|---------|
| WARNING | 预警 | 履约失败率 ≥5% 或 平均响应 ≥3s | 仅告警，继续分配 |
| LEVEL_1 | 一级熔断 | 履约失败率 ≥10% 或 平均响应 ≥5s | 降权分配（权重降至50%） |
| LEVEL_2 | 二级熔断 | 履约失败率 ≥20% 或 连续失败 ≥5次 | 暂停分配，已分配订单不召回 |
| LEVEL_3 | 三级熔断 | 履约失败率 ≥30% 或 严重违规 | 完全熔断，已分配订单自动召回重分配 |

### 11.16 风控等级字典（系统枚举）

| 编码 | 名称 | 触发条件 | 处置策略 |
|------|------|---------|---------|
| LOW | 低风险 | 风控评分 0-30 | 正常放行 |
| MEDIUM | 中风险 | 风控评分 31-70 | 人工审核后放行 |
| HIGH | 高风险 | 风控评分 71-100 | 自动拦截，人工复审 |

### 11.17 通知分类字典（notify_category，2026-11-06 重定基：5 主类 + 端子映射）

**主类 `category`（5 值，跨端统一筛选维度）**：

| 编码 | 名称 | 标识 | 说明 |
|------|------|------|------|
| ORDER | 订单与履约 | `order` | 订单支付、履约、退款、发放送达等交易履约类消息 |
| FUND | 资金与结算 | `fund` | 结算、提现、余额预警等财务类消息 |
| AFTERSALE | 售后与工单 | `aftersale` | 售后申请、驳回、超期等工单类消息 |
| SYSTEM | 系统与公告 | `system` | 系统公告、会员/代理、认证安全等系统级消息 |
| RISK | 风控与预警 | `risk` | 渠道降级、供应商熔断、库存预警等风控预警类消息 |

**端子标签 `subType` → 主类映射**（各端原子类保留为 subType，契约 §3.3）：

| 端 scope | 端子 → 主类 |
|---|---|
| platform | 系统通知（含风控告警）→ system/risk；订单通知→order；营销通知→system；结算通知→fund |
| merchant | order→order；fund→fund；aftersale→aftersale；system→system |
| enterprise | system→system；business→order；finance→fund |
| supplier | order/inventory→order；payment→fund；alert→aftersale/risk；system→system |
| consumer | order/pay/refund→order；reward/invite/system→system |

> 原 11.17 四值（SYSTEM/ORDER/MARKETING/SETTLEMENT）仅保留 platform 端子语义，已并入上表映射；**2026-11-06 起通知分类/渠道/状态机/事件编码唯一基准为《01-平台端/11-系统管理/07-通知中台与跨端触达契约.md》**（22 个 event_code 封闭清单见其 §7.2）。

### 11.19 结算方式字典（系统枚举）

| 编码 | 名称 | 标识 | 说明 |
|------|------|------|------|
| ONLINE | 线上结算 | `online` | 通过平台线上支付渠道结算 |
| OFFLINE_B2B | 线下公对公 | `offline_b2b` | 线下银行转账，财务手动确认 |

### 11.20 价格体系字典

> 价格体系是 FuloMax 平台的核心定价模型，定义了商品从供应商供货到终端销售的全链路价格结构。本节字段以原型 `admin/product-form.html`（商品创建）、`admin/product-auth-overview.html`（商品授权）为准。

#### 11.20.1 价格层级定义

> 本节为全平台价格体系统一权威源，4 价档模型定义如下，所有商品/订单文档以此为准。

**平台 SKU 4 价档（权威 = 订单体系建模基线 §4）**

| 档 | 说明 | 面向买方（order_type） | 是否用作成交价 |
|---|---|---|---|
| 成本 | 平台采购成本，仅平台内部核算 | —（不对外） | ❌ |
| 零售价（商城售价 / 含税） | 消费端零售价 | 消费者 `mall` | ✅ |
| 采购价格 | 企业采购价 | 企业用户 `enterprise` | ✅ |
| 渠道价 | 渠道价 | 商户 / API `merchant` | ✅ |

**价格关系校验**：`成本 ≤ 渠道价 ≤ 采购价格 ≤ 零售价`

**与旧四级链的差异（勿再按旧链实现）**：

- ⛔ **市场价(底价) `market_price` 已移除** —— 它的语义是「企业用户自主定价的下限」，前提是企业买了再转售；实际业务是**企业采购后分配给自己的用户（发放）**，不转售就没有售价下限可约束（2026-07-22 lin 裁决）。同名字段在供货项上（供应商端商品中心 3.5）也已一并删除。
- ⛔ **「平台建议零售价 `suggest_price`」已移除** —— 同上，基于转售假设。
- ⚠️ **旧「渠道价 = 平台对经营方（企业用户/商户）的出货价」把两类买方合并成一档，已废** —— 4 价档里企业用户走**采购价格**、商户走**渠道价**，两档分开。
- ⚠️ **旧「采购价 `purchase_price`（商品授权时设置）」** = 现「采购价格」档，不再是授权环节的独立字段。

#### 11.20.3 定价规则字典

| 编码 | 名称 | 标识 | 说明 |
|------|------|------|------|
| FIXED_MARKUP | 固定加价 | `fixed_markup` | 在成本价基础上加固定金额（如 +5.00 CNY） |
| PERCENTAGE_MARKUP | 百分比加价 | `percentage_markup` | 在成本价基础上按百分比加价（如 +15%） |
| TIERED_MARKUP | 阶梯加价 | `tiered_markup` | 按数量/金额阶梯设置不同加价率 |
| REGIONAL_MARKUP | 区域加价 | `regional_markup` | 按目标国家/地区设置不同加价率 |
| DYNAMIC_MARKUP | 动态加价 | `dynamic_markup` | 根据汇率、供需自动调整加价率 |
| CUSTOM_MARKUP | 自定义加价 | `custom_markup` | 针对特定企业用户单独设置加价 |

#### 11.20.4 佣金费率字典

| 编码 | 名称 | 标识 | 默认值 | 原型字段 | 说明 |
|------|------|------|--------|---------|------|
| — | — | — | — | — | （平台佣金已移除，平台通过供货价−成本价差价盈利） |

#### 11.20.5 授权类型字典

> 来自原型 `admin/product-auth-overview.html`，定义商品授权给企业用户时的权限类型。

| 编码 | 名称 | 标识 | 可编辑价格 | 说明 |
|------|------|------|----------|------|
| PURCHASE | 采购授权 | `purchase` | 采购价 | 企业用户向平台采购商品 |

#### 11.20.6 价格精度规范

| 维度 | 规范 | 说明 |
|------|------|------|
| 价格精度 | 小数点后 2 位 | 所有价格存储和计算精确到分（0.01） |
| 汇率精度 | 小数点后 6 位 | 汇率转换中间值保留 6 位小数 |
| 舍入规则 | 四舍五入（ROUND_HALF_UP） | 最终价格统一四舍五入到分 |
| 币种单位 | 按 ISO 4217 标准 | CNY/USD/IDR/MYR/SGD/THB/PHP/BRL |
| 最小交易额 | 0.01（各币种最小单位） | 低于最小单位的交易拒绝处理 |

### 11.21 订单体系统一模型

> 全平台订单体系采用统一订单模型 B：orders 主表 + order_items 统一明细 + order_type 区分类型 + 延伸表装差异。商品统计/商品销售走 order_items 统一取数，一句 SQL 覆盖所有订单类型。

#### 11.21.1 统一数据模型

**orders（统一订单主表）**：

| 字段 | 说明 |
|------|------|
| id | 雪花主键 |
| order_no | 对外订单号，端内连续序列 |
| order_type | `mall`（商城/消费者）/ `enterprise`（企业采购）/ `merchant`（商户），可扩展 |
| source | `web`（后台/商城页面）/ `api`（接口接入），入口渠道 |
| buyer_type / buyer_id | 买方（消费者/企业用户/商户） |
| amount + currency | 订单金额，双列 |
| order_status | 交易主线状态，按 order_type 取子集 |
| fulfillment_status | 履约主线状态，全类型共用 |
| created_at / updated_at | UTC |

**order_items（统一订单明细表，商品统计/销售唯一取数源）**：

| 字段 | 说明 |
|------|------|
| id / order_id | 归属订单 |
| product_id / sku_id | 商品/SKU |
| qty | 数量 |
| unit_price + currency | 本单成交单价，按买方 order_type 取对应定价档 |
| amount | 行小计 |
| element_values | 下单要素值快照（JSON），买家下单时实际填的每个要素值 |

**各类型延伸表**（装差异，共性不进这）：

| 延伸 | 装什么 |
|------|--------|
| mall_ext | 基本无专有，消费者标准购买 |
| enterprise_ext | 库存池入库、发放对象（商城用户）、发放工具关联 |
| merchant_ext | API鉴权信息/回调/请求流水、佣金、结算账户 |

#### 11.21.2 双状态字段（订单状态 + 履约状态，两条独立线）

旧 13 态将交易线和履约线混为一条链，现拆为两个独立字段。

**order_status（交易主线，按 order_type 子集）**：

| order_type | 状态子集 | 说明 |
|------------|---------|------|
| mall 消费者 | 待支付→已支付→（履约）→已完成/已取消/退款中→已退款 | 走支付渠道或USD余额 |
| enterprise 企业采购 | 下单→扣企业销售账户余额→（履约入库存池）→已完成/取消/退款 | web后台批量买，source=web |
| merchant 商户 | API下单→扣商户账户余额→（履约）→已完成/失败/退款 | 无支付方式，余额扣款即成交；消费者侧支付在商户自己网站 |

**fulfillment_status（履约主线，全类型共用，含上游供应商）**：

`待履约 → 取货/供应商分配中 → 发放完成/失败`

所有订单类型收单后都要履约：平台按供货映射向上游/供应商取货→交付。商户订单同样走上游履约。

**核销/使用**（独立，不进上面两条状态机）：发放完成=交付+收款，到此与上游无关。之后用户核销/使用卡密属独立使用记录，不掺进订单/履约状态。

#### 11.21.3 商品统计取数口径

一律 `group by order_items.product_id`（可带 order_type 维度），跨全订单类型。加新订单类型只需新订单写入 order_items，统计 SQL 零改动。

#### 11.21.4 历史残留纠正

| 项 | 原表述 | 纠正 |
|----|-------|------|
| 采购订单来源 | 标 API | 企业采购是企业后台 web 批量买，source=web；只有商户是 api |
| 商户订单支付 | 有支付方式/支付/重试 | 商户无支付方式，余额扣款即成交 |
| 商户端商品 | 有编辑 | 商户商品是平台授权的 API 商品、只读 |
| 订单状态 | 一条 13 态链 | 拆为 order_status(按type) + fulfillment_status(共用含上游) 两字段 |
| 分销商 | 代码有 distributionorder 表 | 无分销商业务，订单买方仅 mall/enterprise/merchant 三类 |

### 11.22 下单要素体系

> 买家表单 = 交付层（平台按交付形态自动加）+ 履约层（上游渠道声明的组合）。组合由 7 个原子字段拼成，全集就 8 种系统内置；下拉字典只当锚（管选项列表）；前端按描述符渲染，全动态零发版。

#### 11.22.1 原子字段（7 个，内置）

| 原子 | 控件 | 内置校验/依赖 |
|------|------|-------------|
| 账号 | 文本 | 可配纯数字 |
| 区服 | 单选 | 选项←绑定的下拉字典 |
| 角色 | 单选（运行时查） | 依赖账号+区服 |
| 邮箱 | 文本 | 邮箱格式 |
| 手机号 | 文本 | 可配地区格式 |
| 收件人姓名 | 文本 | ≥2词 |
| 留言 | 文本域 | ≤300，选填 |

字段措辞归前端语言包按「字段语义+品类」渲染，后台不配置 label。原子恒 7 个，增长的只有字典选项内容和前端文案。扩展口仅平台留存，真出新业务原子走配置级加一行。

#### 11.22.2 组合模板（8 种，内置）

| # | 组合（履约层） | 典型场景 |
|---|-------------|---------|
| 1 | 零字段 | 全部卡密/key类 |
| 2 | 邮箱 | 自家充值 |
| 3 | 账号 | 无服游戏直充 |
| 4 | 账号+区服 | 有服游戏直充主力 |
| 5 | 账号+角色 | 无服带角色游戏 |
| 6 | 账号+区服+角色 | 有服带角色游戏 |
| 7 | 手机号 | 电信直充 |
| 8 | 收件人套装（姓名+手机+邮箱+留言） | eGift类 |

组合是形状不是游戏；新游戏 99% 落进 #3/#4/#6，不产生新组合。建商品选定组合后必有买家表单预览（含交付层）。

#### 11.22.3 交付层（3 种形态，系统自动加，运营不配）

| 交付形态 | 平台自动加的字段 | 适用 |
|---------|---------------|------|
| 发码到邮箱 | 收件邮箱必填（已登录预填可改，未登录必填） | 全部卡密/key/PIN |
| 上游代送 | =上游收件人套装本身（与履约层重合不重复出现） | eGift类 |
| 充进账号 | 无交付字段；未登录时+联系邮箱必填 | 全部直充/话费 |

交付形态由组合派生只读：组合#1→发码到邮箱、#8→上游代送、#2~#7→充进账号。

#### 11.22.4 定死规则

建商品时组合 8 选 1 卡片式，分类明确时系统预选，选定即「第一个定死」。后续货源：要得一样或更少→直接挂；要得更多→挂不上，需显式升级商品表单（加字段只影响新单老单照快照）。减字段前校验所有已绑货源声明仍⊆表单，缺料拒删列名。允许无货源先建商品，上架另卡≥1条active映射前置。

#### 11.22.5 下拉字典模型

下拉字典=一组命名选项，绑定到一个下单字段语义（区服/角色等）。存储：字典名（多语言）/绑定下单字段语义/选项列表/标签。选项=平台码+多语言名，支持分组属性（大区层级渲染成分组下拉/级联）。选项来源：上游源定期同步→diff→待确认（人工点）；无货源覆盖的选项消费端不展示。字典不定各家字段需求——需求声明在供应商侧。区服选项不按商品地区过滤。

#### 11.22.6 履约层声明

声明粒度=供应商×品类，挂在适配器配置里（数据，对接时定，运营只读）。三档来源：单模板供应商整家默认自动挂（只读展示）/多模板家认亲表自动挂/待归类手工建档。待归类硬拦：不可映射不可售，归类=选游戏带出组合（一分钟）。声明/认亲/归类不加审核流，高权限直接生效+留痕。供货项=上游SKU面额级，一档面额一条。

#### 11.22.7 供货映射与挂载校验

供货映射 v1.0：单表（平台SKU←N供货项）+通用优先级（数字越小越优先，同级按供货价）+审核流（pending→active/rejected）。可分配性判据：审核生效/供货项上架/供应商active/健康≠熔断/接口类连接normal/日限量/优先级顺延。挂载自动校验：该家声明⊆商品表单（缺料拒绝）/游戏标签一致/价差预警（阻断级）。对码=供应商×下拉字典，入口在供货项行上抽屉。订单级路由：买家所选选项该家对码未覆盖→路由跳过该家。上架前置≥1条active映射，不满足置灰拒绝。

#### 11.22.8 前端描述符

商品接口把交付层+履约层拼好下发字段描述符：字段语义+品类上下文（label由前端语言包渲染）/校验/options.mode三档（内联·列表·lookup）/depends_on。前端是解释器：依赖门控、lookup走统一端点。presence:provider仅运行时查类字段（如角色）按预路由动态出现。加游戏/加字段/换供应商零发版。

#### 11.22.9 硬保证/软保证

**硬保证**（机器拦死）：缺料挂不上、游戏标签不符挂不上、待归类不可售、服码未覆盖路由跳过+消费端不展示、无active映射上不了架。**软保证**（强提示+人审）：具体面额挑错→两边并排核对+价差阻断警告+映射审核流。

#### 11.22.10 已废弃清单

以下概念全部废弃，任何PRD/原型/代码不得以肯定语境出现：发货方式、双实体模型、字段集一致、参数化游戏、主数据字典、对码工作台（对码入口在供货目录抽屉不在供货映射页）、翻译挂映射、按游戏建字段实体、模板挂下拉字典、运营自建模板库与字段库、详情页模板/关联模板、业务条目、label后台配置、数据模板实体。

### 11.23 文件上传统一规范

| 场景 | 允许格式 | 最大尺寸 | 分辨率/数量要求 | 存储路径 |
|------|---------|---------|-------------|---------|
| 商品图片 | JPG/PNG/WebP | 2MB | 建议 800×800px，最少1张最多9张 | `/product/{spu_id}/images/` |
| 资质文件 | PDF/JPG/PNG | 5MB | 营业执照、ICP等，每种1-3份 | `/supplier/{supplier_id}/qualifications/` |
| 导入文件 | XLSX/CSV | 10MB | 首行表头，UTF-8编码，≤10000行 | 临时文件，处理完成后删除 |
| 富文本图片 | JPG/PNG/GIF | 2MB | 宽度≤750px | `/richtext/{module}/{filename}` |

> 素材库（material）模块已删除，其图片/视频上传场景一并移除；各类上传统一走资源服务（resource）签发 file_id，场景上限权威见资源服务 UploadPolicy。

---
> **文档版本**: v7.7（商户结算周期与观察期拆分）
> **生成日期**: 2026-11-09
> **原型版本**: prototype-v2026.11.09
> **全平台页面总数**: 141 页
> **全平台模块总数**: 33 个

