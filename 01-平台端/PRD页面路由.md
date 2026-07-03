# 平台端 PRD 页面路由

> 本文档汇总平台端（admin）所有功能模块的页面路由映射关系，包含 PRD 文档路径、原型文件路径及对应的路由地址。
> 分组结构与原型侧边栏菜单保持一致。

---

## 一、工作台

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 1 | 系统登录 | 平台登录 | `/admin/login` | `00-登录功能概述.md` | `admin/login.html` | 通用登录页 |
| 2 | 工作台 | 首页工作台 | `/admin/dashboard` | `01-工作台/工作台_功能概述.md` | `admin/dashboard.html` | 登录后默认页 |

---

## 二、供应链管理

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 3 | 供应商管理 | 供应商列表 | `/admin/suppliers` | `02-供应链管理/供应商管理_功能概述.md` | `admin/suppliers.html` | 含新建/编辑/详情弹窗 |
| 4 | 供应商表单 | 供应商新建/编辑 | `/admin/supplier-form` | `02-供应链管理/供应商表单_功能概述.md` | `admin/supplier-form.html` | 独立页面 |
| 5 | 供应商详情 | 供应商详情 | `/admin/supplier-detail` | `02-供应链管理/供应商详情_功能概述.md` | `admin/supplier-detail.html` | 独立页面 |
| 6 | 商品列表 | 商品列表 | `/admin/product-list` | `02-供应链管理/商品列表_功能概述.md` | `admin/product-list.html` | 含新建/编辑/详情弹窗 |
| 7 | 商品表单 | 商品新建/编辑 | `/admin/product-form` | `02-供应链管理/商品表单_功能概述.md` | `admin/product-form.html` | 独立页面，含多规格配置 |
| 8 | API商品 | API商品列表 | `/admin/product-api` | `02-供应链管理/API商品_功能概述.md` | `admin/product-api.html` | 含编辑/详情弹窗 |
| 9 | API商品 | API商品详情 | `/admin/api-product-detail` | `02-供应链管理/API商品_功能概述.md` | `admin/api-product-detail.html` | 独立页面 |
| 10 | API商品 | API商品编辑 | `/admin/api-product-edit` | `02-供应链管理/API商品_功能概述.md` | `admin/api-product-edit.html` | 独立页面 |
| 11 | 商品审核 | 商品审核 | `/admin/product-audit` | `02-供应链管理/商品审核_功能概述.md` | `admin/product-audit.html` | 含审核详情弹窗 |
| 12 | 商品销售 | 商品销售配置 | `/admin/product-sales` | `02-供应链管理/商品销售_功能概述.md` | `admin/product-sales.html` | 含编辑弹窗 |
| 13 | 商品供应商关联 | 供应商关联 | `/admin/product-supplier-link` | `02-供应链管理/商品供应商关联_功能概述.md` | `admin/product-supplier-link.html` | 独立页面 |
| 14 | 交易订单管理 | 订单管理 | `/admin/order-management` | `02-供应链管理/交易订单管理_功能概述.md` | `admin/order-management.html` | 含详情弹窗 |
| 15 | 分类管理 | 分类管理 | `/admin/product-category` | `02-供应链管理/分类管理_功能概述.md` | `admin/product-category.html` | 树形分类，含编辑弹窗 |
| 16 | 全球化配置 | 全球化配置 | `/admin/globalization-config` | `02-供应链管理/全球化配置_功能概述.md` | `admin/globalization-config.html` | 多语言/多时区 |
| 17 | 供应商熔断机制 | 供应商熔断机制 | `/admin/supplier-circuit-breaker` | `02-供应链管理/供应商熔断机制_功能概述.md` | `admin/supplier-circuit-breaker.html` | 含规则编辑弹窗 |

---

## 三、商城运营

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 18 | 商城商品管理 | 商品管理 | `/admin/mall-products` | `03-商城运营/商城商品管理_功能概述.md` | `admin/mall-products.html` | 含编辑/详情弹窗 |
| 19 | 商城订单管理 | 订单管理 | `/admin/mall-orders` | `03-商城运营/商城订单管理_功能概述.md` | `admin/mall-orders.html` | 含详情弹窗 |
| 20 | 商城订单详情 | 商城订单详情 | `/admin/mall-order-detail` | `03-商城运营/商城订单管理_功能概述.md` | `admin/mall-order-detail.html` | 独立页面 |
| 21 | 用户管理 | 用户管理 | `/admin/user-management` | `03-商城运营/用户管理_功能概述.md` | `admin/user-management.html` | 平台账号管理 |
| 22 | 装修方案管理 | 商城装修 | `/admin/mall-list` | `03-商城运营/装修方案管理_功能概述.md` | `admin/mall-list.html` | 含新建/编辑弹窗 |
| 23 | 商城装修 | 商城装修编辑 | `/admin/mall-decoration` | `03-商城运营/商城装修_功能概述.md` | `admin/mall-decoration.html` | 可视化装修，含多模板弹窗 |
| 24 | 优惠券 | 优惠券 | `/admin/mall-promotion` | `03-商城运营/优惠券_功能概述.md` | `admin/mall-promotion.html` | 含新建/编辑弹窗 |
| 25 | 网站概况 | 网站概况 | `/admin/website-overview` | `03-商城运营/网站概况_功能概述.md` | `admin/website-overview.html` | 流量/转化数据 |

---

## 四、投放管理

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 26 | 投放概览 | 投放概览 | `/admin/ads-overview` | `04-投放管理/投放概览_功能概述.md` | `admin/ads-overview-new.html` | 数据大盘 |
| 27 | 渠道管理 | 渠道管理 | `/admin/ads-channels` | `04-投放管理/渠道管理_功能概述.md` | `admin/ads-channels-new.html` | 含新建/编辑弹窗 |
| 28 | 域名配置 | 域名配置 | `/admin/ads-domains` | `04-投放管理/域名配置_功能概述.md` | `admin/ads-domains.html` | 含新建/编辑弹窗 |
| 29 | 投放链接 | 投放链接 | `/admin/ads-tracking-links` | `04-投放管理/投放链接_功能概述.md` | `admin/ads-tracking-links-new.html` | 含新建/编辑弹窗 |

---

## 五、商户管理

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 30 | 商户列表 | 商户列表 | `/admin/merchant-management` | `05-商户管理/商户列表_功能概述.md` | `admin/merchant-management.html` | 含新建/编辑/详情弹窗 |
| 31 | 商户商品授权 | 商品授权 | `/admin/merchant-product-auth` | `05-商户管理/商户商品授权_功能概述.md` | `admin/merchant-product-auth.html` | 含编辑授权弹窗 |
| 32 | 商户订单 | 商户订单 | `/admin/merchant-orders` | `05-商户管理/商户订单_功能概述.md` | `admin/merchant-orders.html` | 含订单详情弹窗 |
| 33 | 商户订单详情 | 商户订单详情 | `/admin/merchant-order-detail` | `05-商户管理/商户订单_功能概述.md` | `admin/merchant-order-detail.html` | 独立页面 |
| 34 | 充值管理 | 充值管理 | `/admin/recharge-management` | `05-商户管理/充值管理_功能概述.md` | `admin/recharge-management.html` | 含审核弹窗 |

---

## 六、分销商管理

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 35 | 商品授权总览 | 商品授权 | `/admin/product-auth-overview` | `06-分销商管理/商品授权总览_功能概述.md` | `admin/product-auth-overview.html` | 全局授权视图 |
| 36 | 分销商管理 | 分销商列表 | `/admin/distributor-management` | `06-分销商管理/分销商管理_功能概述.md` | `admin/distributor-management.html` | 含新建/编辑/详情弹窗 |
| 37 | 分销商表单 | 分销商新建/编辑 | `/admin/distributor-form` | `06-分销商管理/分销商表单_功能概述.md` | `admin/distributor-form.html` | 独立页面 |
| 38 | 分销商详情 | 分销商详情 | `/admin/distributor-detail` | `分销商详情_功能概述.md` | `admin/distributor-detail.html` | 独立页面 |
| 39 | 分销订单管理 | 分销订单管理 | `/admin/distributor-order-management` | `06-分销商管理/分销订单管理_功能概述.md` | `admin/distributor-order-management.html` | 含详情弹窗 |
| 40 | 分销商充值管理 | 分销商充值管理 | `/admin/distributor-recharge` | `06-分销商管理/分销商充值管理_功能概述.md` | `admin/distributor-recharge.html` | 含审核弹窗 |
| 41 | 分销商采购订单 | 分销商采购订单 | `/admin/distributor-purchase-orders` | `06-分销商管理/分销商采购订单_功能概述.md` | `admin/distributor-purchase-orders.html` | 含详情弹窗 |
| 42 | 经营方结算管理 | 分销商结算管理 | `/admin/operator-settlements` | `06-分销商管理/经营方结算管理_功能概述.md` | `admin/operator-settlements.html` | 含详情弹窗 |
| 43 | 分销商等级设置 | 分销商等级设置 | `/admin/distributor-levels` | `06-分销商管理/分销商等级设置_功能概述.md` | `admin/distributor-levels.html` | 含新建/编辑弹窗 |
| 44 | 客户管理 | 客户管理 | `/admin/customer-management` | `06-分销商管理/客户管理_功能概述.md` | `admin/customer-management.html` | 分销商导入的福利对象 |
| 45 | 佣金管理 | 佣金管理 | `/admin/commission-management` | `06-分销商管理/佣金管理_功能概述.md` | `admin/commission-management.html` | 含新建/编辑弹窗 |

---

## 七、支付管理

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 46 | 路由总台 | 路由总台 | `/admin/payment-routing` | `07-支付管理/路由总台_功能概述.md` | `admin/payment-routing.html` | 含新建/编辑弹窗 |
| 47 | 支付方式 | 支付方式 | `/admin/payment-methods` | `07-支付管理/支付方式_功能概述.md` | `admin/payment-methods.html` | 含新建/编辑弹窗 |
| 48 | 支付渠道 | 支付渠道 | `/admin/payment-channels` | `07-支付管理/支付渠道_功能概述.md` | `admin/payment-channels.html` | 含新建/编辑/详情弹窗 |
| 49 | 支付渠道详情 | 渠道详情 | `/admin/payment-channel-detail` | `07-支付管理/支付渠道_功能概述.md` | `admin/payment-channel-detail.html` | 独立页面 |
| 50 | 支付活动 | 支付活动 | `/admin/payment-promotions` | `07-支付管理/支付活动_功能概述.md` | `admin/payment-promotions.html` | 含新建/编辑弹窗 |
| 51 | 支付风控 | 支付风控 | `/admin/payment-risk` | `07-支付管理/支付风控_功能概述.md` | `admin/payment-risk.html` | 含规则编辑弹窗 |
| 52 | 路由监控 | 路由监控 | `/admin/routing-monitor` | `07-支付管理/路由监控_功能概述.md` | `admin/routing-monitor.html` | 实时监控视图 |
| 53 | 支付渠道对账 | 支付渠道对账 | `/admin/payment-reconciliation` | `07-支付管理/支付渠道对账_功能概述.md` | `admin/payment-reconciliation.html` | 含详情弹窗 |

---

## 八、交易与订单

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 54 | 订单管理 | 订单管理 | `/admin/order-monitor` | `08-交易与订单/订单管理_功能概述.md` | `admin/order-monitor.html` | 订单监控视图 |
| 55 | 订单详情 | 订单详情 | `/admin/order-detail` | `08-交易与订单/订单管理_功能概述.md` | `admin/order-detail.html` | 独立页面（订单+商城） |
| 56 | 分配日志 | 分配日志 | `/admin/allocation-log` | `08-交易与订单/分配日志_功能概述.md` | `admin/allocation-log.html` | 仅查看 |
| 57 | 分销日志 | 分销日志 | `/admin/distribution-log` | `08-交易与订单/分销日志_功能概述.md` | `admin/distribution-log.html` | 仅查看 |
| 58 | 分配规则管理 | 分配规则管理 | `/admin/allocation-rule-list` | `08-交易与订单/分配规则管理_功能概述.md` | `admin/allocation-rule-list.html` | 含新建/编辑弹窗 |
| 59 | 分销规则管理 | 分销规则管理 | `/admin/distribution-rules` | `08-交易与订单/分销规则管理_功能概述.md` | `admin/distribution-rules.html` | 含新建/编辑弹窗 |
| 60 | 库存管理 | 库存管理 | `/admin/inventory-management` | `08-交易与订单/库存管理_功能概述.md` | `admin/inventory-management.html` | **已废弃，待删除** |
| 61 | 履约监控 | 履约监控 | `/admin/fulfillment-monitor` | `08-交易与订单/履约监控_功能概述.md` | `admin/fulfillment-monitor.html` | 含详情弹窗 |
| 62 | 订单熔断机制 | 订单熔断机制 | `/admin/circuit-breaker` | `08-交易与订单/订单熔断机制_功能概述.md` | `admin/circuit-breaker.html` | 含规则编辑弹窗 |
| 63 | 退款管理 | 退款管理 | `/admin/refund-management` | `08-交易与订单/退款管理_功能概述.md` | `admin/refund-management.html` | 含审核弹窗 |

---

## 九、结算与财务

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 64 | 对账管理 | 对账管理 | `/admin/reconciliation` | `09-结算与财务/对账管理_功能概述.md` | `admin/reconciliation.html` | 含详情弹窗 |
| 65 | 结算管理 | 结算管理 | `/admin/settlements` | `09-结算与财务/结算管理_功能概述.md` | `admin/settlements.html` | 含详情/审核弹窗 |
| 66 | 结算审核 | 结算审核 | `/admin/settlement-audit` | `09-结算与财务/结算审核_功能概述.md` | `admin/settlement-audit.html` | 财务审核节点 |
| 67 | 结算规则 | 结算规则 | `/admin/settlement-rules` | `09-结算与财务/结算规则_功能概述.md` | `admin/settlement-rules.html` | 含新建/编辑弹窗 |
| 68 | 数字报表 | 数字报表 | `/admin/digital-report` | `09-结算与财务/数字报表_功能概述.md` | `admin/digital-report.html` | **已废弃，待删除** |

---

## 十、权限管理

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 69 | 角色管理 | 角色管理 | `/admin/roles` | `10-权限管理/角色管理_功能概述.md` | `admin/roles.html` | 含新建/编辑角色弹窗 |
| 70 | 操作员列表 | 操作员列表 | `/admin/operators` | `10-权限管理/操作员列表_功能概述.md` | `admin/operators.html` | 含新建/编辑操作员弹窗 |
| 71 | 权限配置 | 权限配置 | `/admin/permissions` | `10-权限管理/权限配置_功能概述.md` | `admin/permissions.html` | 菜单/按钮级权限 |

---

## 十一、系统管理

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 72 | 通知管理 | 通知管理 | `/admin/notification` | `11-系统管理/通知管理_功能概述.md` | `admin/notification.html` | 站内信/公告管理 |
| 73 | 参数管理 | 参数管理 | `/admin/params` | `11-系统管理/参数管理_功能概述.md` | `admin/params.html` | 全局配置项 |
| 74 | 属性字典 | 属性字典 | `/admin/attribute-dictionary` | `11-系统管理/属性字典_功能概述.md` | `admin/attribute-dictionary.html` | 含新建/编辑弹窗 |
| 75 | 标签库 | 标签库 | `/admin/tag-library` | `11-系统管理/标签库_功能概述.md` | `admin/tag-library.html` | 含新建/编辑弹窗 |
| 76 | 素材库管理 | 素材库 | `/admin/material-library` | `11-系统管理/素材库管理_功能概述.md` | `admin/material-library.html` | 图片/视频素材 |
| 77 | 操作日志 | 操作日志 | `/admin/operation-log` | `11-系统管理/操作日志_功能概述.md` | `admin/operation-log.html` | 全链路操作审计 |

---

## 路由汇总统计

| 统计项 | 数量 |
|:---|:---:|
| 菜单分组数 | 11 |
| 页面总数 | 77 |
| 侧边栏菜单项 | 约 48 |
| 独立页面（非弹窗） | 约 25 |
| 含详情弹窗 | 约 20 |
| 含编辑弹窗 | 约 25 |
| 含新建弹窗 | 约 15 |
| 待废弃页面 | 2（库存管理、数字报表） |

---

> 说明：
> 1. 路由路径以 `/admin` 为前缀，代表平台端；
> 2. 分组结构与原型侧边栏菜单完全对应，便于对照查阅；
> 3. 详情页/表单页等二级页面不显示在侧边栏中，从列表页点击进入；
> 4. 标注 **已废弃** 的页面按项目约束需从原型和 PRD 中清理删除；
> 5. 弹窗类操作如需改造为独立页面，请参考项目计划中的「弹窗转页面」专项。
