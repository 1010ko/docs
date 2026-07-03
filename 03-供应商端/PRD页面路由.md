# 供应商端 PRD 页面路由

> 本文档汇总供应商端（supplier）所有功能模块的页面路由映射关系，包含 PRD 文档路径、原型文件路径及对应的路由地址。
> 分组结构与原型侧边栏菜单保持一致（J1-J5 业务闭环 + 账户设置）。

---

## 一、工作台

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 1 | 登录 | 供应商登录 | `/supplier/login` | `01-工作台/登录_功能概述.md` | `supplier/login.html` | 账号密码登录 |
| 2 | 工作台 | 首页工作台 | `/supplier/dashboard` | `01-工作台/工作台_功能概述.md` | `supplier/dashboard.html` | 登录后默认页 |

---

## 二、商品与库存（J1）

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 3 | 商品中心 | 商品列表 | `/supplier/products` | `02-商品与库存/商品中心_功能概述.md` | `supplier/products.html` | 含新建/编辑/详情弹窗，**约268个弹窗，P0重构** |
| 4 | 商品中心 | 商品表单 | `/supplier/product-form` | `02-商品与库存/商品中心_功能概述.md` | `supplier/product-form.html` | 独立页面 |
| 5 | 商品中心 | 商品详情 | `/supplier/product-detail` | `02-商品与库存/商品中心_功能概述.md` | `supplier/product-detail.html` | 独立页面 |
| 6 | 库存管理 | 库存列表 | `/supplier/inventory` | `02-商品与库存/库存管理_功能概述.md` | `supplier/inventory.html` | 含卡密管理/API码管理/批量导入等弹窗 |

---

## 三、订单管理（J2）

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 7 | 订单管理 | 订单列表 | `/supplier/orders` | `03-订单管理/订单管理_功能概述.md` | `supplier/orders.html` | 含详情弹窗 |
| 8 | 订单详情 | 订单详情 | `/supplier/order-detail` | `03-订单管理/订单管理_功能概述.md` | `supplier/order-detail.html` | 独立页面 |

---

## 四、履约管理（J3）

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 9 | 履约管理 | 待履约订单 | `/supplier/fulfillment` | `04-履约管理/履约管理_功能概述.md` | `supplier/fulfillment.html` | 含履约操作弹窗 |
| 10 | 待处理订单 | 处理中订单 | `/supplier/processing-orders` | `04-履约管理/履约管理_功能概述.md` | `supplier/processing-orders.html` | 独立页面 |
| 11 | 已完成订单 | 已完成 | `/supplier/completed-orders` | `04-履约管理/履约管理_功能概述.md` | `supplier/completed-orders.html` | 独立页面 |
| 12 | 自动履约规则 | 自动规则 | `/supplier/auto-fulfillment-rules` | `04-履约管理/自动履约规则_功能概述.md` | `supplier/auto-fulfillment-rules.html` | 含新建/编辑弹窗 |
| 13 | 熔断机制 | 熔断状态 | `/supplier/circuit-breaker` | `04-履约管理/熔断机制_功能概述.md` | `supplier/circuit-breaker.html` | 含规则编辑弹窗 |

---

## 五、财务管理（J4）

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 14 | 我的钱包 | 钱包首页 | `/supplier/wallet` | `05-财务管理/我的钱包_功能概述.md` | `supplier/wallet.html` | 余额/提现 |
| 15 | 结算管理 | 结算记录 | `/supplier/settlements` | `05-财务管理/结算管理_功能概述.md` | `supplier/settlements.html` | 含详情弹窗 |
| 16 | 绩效评估 | 绩效看板 | `/supplier/performance-evaluation` | `05-财务管理/绩效评估_功能概述.md` | `supplier/performance-evaluation.html` | 数据报表 |

---

## 六、售后与风控（J5）

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 17 | 售后申请 | 售后列表 | `/supplier/after-sales` | `06-售后与风控/售后申请_功能概述.md` | `supplier/after-sales.html` | 含处理弹窗 |
| 18 | 退款处理 | 退款列表 | `/supplier/refund-management` | `06-售后与风控/退款处理_功能概述.md` | `supplier/refund-management.html` | 含审核弹窗 |
| 19 | 纠纷单 | 纠纷管理 | `/supplier/dispute-list` | `06-售后与风控/退款处理_功能概述.md` | `supplier/dispute-list.html` | 争议订单处理 |

---

## 七、账户设置

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 20 | 基本信息 | 企业信息 | `/supplier/profile-settings` | `07-账户设置/基本信息_功能概述.md` | `supplier/profile-settings.html` | 含编辑功能 |
| 21 | API回调配置 | 回调配置 | `/supplier/api-callback-config` | `07-账户设置/API回调配置_功能概述.md` | `supplier/api-callback-config.html` | 含新建/编辑弹窗 |
| 22 | 通知管理 | 通知中心 | `/supplier/notification` | `07-账户设置/通知管理_功能概述.md` | `supplier/notification.html` | 站内信/公告 |
| 23 | 操作日志 | 操作日志 | `/supplier/operation-log` | `07-账户设置/操作日志_功能概述.md` | `supplier/operation-log.html` | 操作审计 |

---

## 路由汇总统计

| 统计项 | 数量 |
|:---|:---:|
| 菜单分组数 | 7 |
| 页面总数 | 23 |
| 侧边栏菜单项 | 约 12 |
| 独立页面 | 约 11 |
| 含弹窗页面 | 约 11 |
| 高弹窗风险页面 | 1（products.html 约268个弹窗，全系统最高） |
| 待废弃页面 | 0 |

---

> 说明：
> 1. 路由路径以 `/supplier` 为前缀，代表供应商端；
> 2. 分组结构与原型侧边栏菜单（J1-J5 闭环 + 账户设置）完全对应，便于对照查阅；
> 3. `products.html` 弹窗数量约 268 个，为全系统最高，P0 优先级重构为独立页面；
> 4. 详情页/表单页等二级页面不显示在侧边栏中，从列表页点击进入。
