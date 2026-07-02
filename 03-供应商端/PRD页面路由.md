# 供应商端 PRD 页面路由

> 本文档汇总供应商端（supplier）所有功能模块的页面路由映射关系，包含 PRD 文档路径、原型文件路径及对应的路由地址。

---

## 一、系统基础

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 1 | 登录 | 供应商登录 | `/supplier/login` | `登录_功能概述.md` | `supplier/login.html` | 账号密码登录 |
| 2 | 工作台 | 首页工作台 | `/supplier/dashboard` | `工作台_功能概述.md` | `supplier/dashboard.html` | 登录后默认页 |
| 3 | 基本信息 | 企业信息 | `/supplier/profile-settings` | `基本信息_功能概述.md` | `supplier/profile-settings.html` | 含编辑功能 |
| 4 | 通知管理 | 通知中心 | `/supplier/notification` | `通知管理_功能概述.md` | `supplier/notification.html` | 站内信/公告 |
| 5 | 操作日志 | 操作日志 | `/supplier/operation-log` | `操作日志_功能概述.md` | `supplier/operation-log.html` | 操作审计 |

---

## 二、商品中心

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 6 | 商品中心 | 商品列表 | `/supplier/products` | `商品中心_功能概述.md` | `supplier/products.html` | 含新建/编辑/详情弹窗，**约268个弹窗，P0重构** |
| 7 | 商品新建/编辑 | 商品表单 | `/supplier/product-form` | `商品中心_功能概述.md` | `supplier/product-form.html` | 独立页面 |
| 8 | 商品详情 | 商品详情 | `/supplier/product-detail` | `商品中心_功能概述.md` | `supplier/product-detail.html` | 独立页面 |
| 9 | 库存管理 | 库存列表 | `/supplier/inventory` | `库存管理_功能概述.md` | `supplier/inventory.html` | 含卡密管理/API码管理/批量导入等弹窗 |

---

## 三、订单与履约

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 10 | 订单管理 | 订单列表 | `/supplier/orders` | `订单管理_功能概述.md` | `supplier/orders.html` | 含详情弹窗 |
| 11 | 订单详情 | 订单详情 | `/supplier/order-detail` | `订单管理_功能概述.md` | `supplier/order-detail.html` | 独立页面 |
| 12 | 履约管理 | 待履约订单 | `/supplier/fulfillment` | `履约管理_功能概述.md` | `supplier/fulfillment.html` | 含履约操作弹窗 |
| 13 | 自动履约规则 | 自动规则 | `/supplier/auto-fulfillment-rules` | `自动履约规则_功能概述.md` | `supplier/auto-fulfillment-rules.html` | 含新建/编辑弹窗 |
| 14 | 待处理订单 | 处理中订单 | `/supplier/processing-orders` | `履约管理_功能概述.md` | `supplier/processing-orders.html` | 独立页面 |
| 15 | 已完成订单 | 已完成 | `/supplier/completed-orders` | `履约管理_功能概述.md` | `supplier/completed-orders.html` | 独立页面 |

---

## 四、售后与退款

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 16 | 售后申请 | 售后列表 | `/supplier/after-sales` | `售后申请_功能概述.md` | `supplier/after-sales.html` | 含处理弹窗 |
| 17 | 退款处理 | 退款列表 | `/supplier/refund-management` | `退款处理_功能概述.md` | `supplier/refund-management.html` | 含审核弹窗 |
| 18 | 纠纷单 | 纠纷管理 | `/supplier/dispute-list` | `退款处理_功能概述.md` | `supplier/dispute-list.html` | 争议订单处理 |

---

## 五、结算管理

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 19 | 结算管理 | 结算记录 | `/supplier/settlements` | `结算管理_功能概述.md` | `supplier/settlements.html` | 含详情弹窗 |
| 20 | 我的钱包 | 钱包首页 | `/supplier/wallet` | `我的钱包_功能概述.md` | `supplier/wallet.html` | 余额/提现 |

---

## 六、配置与监控

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 21 | API回调配置 | 回调配置 | `/supplier/api-callback-config` | `API回调配置_功能概述.md` | `supplier/api-callback-config.html` | 含新建/编辑弹窗 |
| 22 | 熔断机制 | 熔断规则 | `/supplier/circuit-breaker` | `熔断机制_功能概述.md` | `supplier/circuit-breaker.html` | 含规则编辑弹窗 |
| 23 | 绩效评估 | 绩效看板 | `/supplier/performance-evaluation` | `绩效评估_功能概述.md` | `supplier/performance-evaluation.html` | 数据报表 |

---

## 路由汇总统计

| 统计项 | 数量 |
|:---|:---:|
| 功能模块数 | 6 |
| 页面总数 | 23 |
| 独立页面 | 约 11 |
| 含弹窗页面 | 约 11 |
| 高弹窗风险页面 | 1（products.html 约268个弹窗，全系统最高） |
| 待废弃页面 | 0 |

---

> 说明：
> 1. 路由路径以 `/supplier` 为前缀，代表供应商端；
> 2. `products.html` 弹窗数量约 268 个，为全系统最高，P0 优先级重构为独立页面；
> 3. 供应商端整体页面结构清晰，除商品中心外弹窗数量可控。
