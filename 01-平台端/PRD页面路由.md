# 平台端 PRD 页面路由

> 本文档汇总平台端（admin）所有功能模块的页面路由映射关系，包含 PRD 文档路径、原型文件路径及对应的路由地址。

---

## 一、系统基础

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 1 | 系统登录 | 平台登录 | `/admin/login` | `00-登录功能概述.md` | `admin/login.html` | 通用登录页 |
| 2 | 工作台 | 首页工作台 | `/admin/dashboard` | `工作台_功能概述.md` | `admin/dashboard.html` | 登录后默认页 |
| 3 | 通知管理 | 通知中心 | `/admin/notification` | `通知管理_功能概述.md` | `admin/notification.html` | 站内信/公告管理 |
| 4 | 操作日志 | 操作日志 | `/admin/operation-log` | `操作日志_功能概述.md` | `admin/operation-log.html` | 全链路操作审计 |
| 5 | 参数管理 | 系统参数 | `/admin/params` | `参数管理_功能概述.md` | `admin/params.html` | 全局配置项 |
| 6 | 全球化配置 | 国际化配置 | `/admin/globalization-config` | `全球化配置_功能概述.md` | `admin/globalization-config.html` | 多语言/多时区 |

---

## 二、用户与权限

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 7 | 用户管理 | 用户列表 | `/admin/user-management` | `用户管理_功能概述.md` | `admin/user-management.html` | 平台账号管理 |
| 8 | 角色管理 | 角色列表 | `/admin/roles` | `角色管理_功能概述.md` | `admin/roles.html` | 含新建/编辑角色弹窗 |
| 9 | 权限配置 | 权限配置 | `/admin/permissions` | `权限配置_功能概述.md` | `admin/permissions.html` | 菜单/按钮级权限 |
| 10 | 操作员列表 | 操作员管理 | `/admin/operators` | `操作员列表_功能概述.md` | `admin/operators.html` | 含新建/编辑操作员弹窗 |

---

## 三、商品管理

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 11 | 商品列表 | 商品列表 | `/admin/product-list` | `商品列表_功能概述.md` | `admin/product-list.html` | 含新建/编辑/详情弹窗 |
| 12 | 商品表单 | 商品新建/编辑 | `/admin/product-form` | `商品表单_功能概述.md` | `admin/product-form.html` | 独立页面，含多规格配置 |
| 13 | 商品审核 | 商品审核 | `/admin/product-audit` | `商品审核_功能概述.md` | `admin/product-audit.html` | 含审核详情弹窗 |
| 14 | 商品销售 | 商品销售配置 | `/admin/product-sales` | `商品销售_功能概述.md` | `admin/product-sales.html` | 含编辑弹窗 |
| 15 | 分类管理 | 商品分类 | `/admin/product-category` | `分类管理_功能概述.md` | `admin/product-category.html` | 树形分类，含编辑弹窗 |
| 16 | 属性字典 | 商品属性 | `/admin/attribute-dictionary` | `属性字典_功能概述.md` | `admin/attribute-dictionary.html` | 含新建/编辑弹窗 |
| 17 | 标签库 | 商品标签 | `/admin/tag-library` | `标签库_功能概述.md` | `admin/tag-library.html` | 含新建/编辑弹窗 |
| 18 | API商品 | API商品列表 | `/admin/product-api` | `API商品_功能概述.md` | `admin/product-api.html` | 含编辑/详情弹窗 |
| 19 | API商品 | API商品详情 | `/admin/api-product-detail` | `API商品_功能概述.md` | `admin/api-product-detail.html` | 独立页面 |
| 20 | API商品 | API商品编辑 | `/admin/api-product-edit` | `API商品_功能概述.md` | `admin/api-product-edit.html` | 独立页面 |
| 21 | 商品供应商关联 | 商品供应商关联 | `/admin/product-supplier-link` | `商品供应商关联_功能概述.md` | `admin/product-supplier-link.html` | 独立页面 |
| 22 | 素材库管理 | 素材库 | `/admin/material-library` | `素材库管理_功能概述.md` | `admin/material-library.html` | 图片/视频素材 |

---

## 四、商城管理

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 23 | 商城装修 | 商城装修 | `/admin/mall-decoration` | `商城装修_功能概述.md` | `admin/mall-decoration.html` | 可视化装修，含多模板弹窗 |
| 24 | 商城商品管理 | 商城商品 | `/admin/mall-products` | `商城商品管理_功能概述.md` | `admin/mall-products.html` | 含编辑/详情弹窗 |
| 25 | 装修方案管理 | 装修方案 | `/admin/mall-list` | `装修方案管理_功能概述.md` | `admin/mall-list.html` | 含新建/编辑弹窗 |
| 26 | 限时促销 | 促销活动 | `/admin/mall-promotion` | `支付活动_功能概述.md` | `admin/mall-promotion.html` | 含新建/编辑弹窗 |

---

## 五、商户管理

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 27 | 商户列表 | 商户管理 | `/admin/merchant-management` | `商户列表_功能概述.md` | `admin/merchant-management.html` | 含新建/编辑/详情弹窗 |
| 28 | 商户商品授权 | 商品授权 | `/admin/merchant-product-auth` | `商户商品授权_功能概述.md` | `admin/merchant-product-auth.html` | 含编辑授权弹窗 |
| 29 | 商户订单 | 商户订单 | `/admin/merchant-orders` | `商户订单_功能概述.md` | `admin/merchant-orders.html` | 含订单详情弹窗 |
| 30 | 商品授权总览 | 授权总览 | `/admin/product-auth-overview` | `商品授权总览_功能概述.md` | `admin/product-auth-overview.html` | 全局授权视图 |

---

## 六、分销商管理

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 31 | 分销商管理 | 分销商列表 | `/admin/distributor-management` | `分销商管理_功能概述.md` | `admin/distributor-management.html` | 含新建/编辑/详情弹窗 |
| 32 | 分销商表单 | 分销商新建/编辑 | `/admin/distributor-form` | `分销商表单_功能概述.md` | `admin/distributor-form.html` | 独立页面 |
| 33 | 分销商详情 | 分销商详情 | `/admin/distributor-detail` | `分销商详情_功能概述.md` | `admin/distributor-detail.html` | 独立页面 |
| 34 | 分销商等级设置 | 等级配置 | `/admin/distributor-levels` | `分销商等级设置_功能概述.md` | `admin/distributor-levels.html` | 含新建/编辑弹窗 |
| 35 | 分销商充值管理 | 充值记录 | `/admin/distributor-recharge` | `分销商充值管理_功能概述.md` | `admin/distributor-recharge.html` | 含审核弹窗 |
| 36 | 分销订单管理 | 分销订单 | `/admin/distributor-order-management` | `分销订单管理_功能概述.md` | `admin/distributor-order-management.html` | 含详情弹窗 |
| 37 | 分销商采购订单 | 采购订单 | `/admin/distributor-purchase-orders` | `分销商采购订单_功能概述.md` | `admin/distributor-purchase-orders.html` | 含详情弹窗 |
| 38 | 佣金管理 | 佣金配置 | `/admin/commission-management` | `佣金管理_功能概述.md` | `admin/commission-management.html` | 含新建/编辑弹窗 |
| 39 | 分销规则管理 | 分销规则 | `/admin/distribution-rules` | `分销规则管理_功能概述.md` | `admin/distribution-rules.html` | 含新建/编辑弹窗 |
| 40 | 分销日志 | 分销记录 | `/admin/distribution-log` | `分销日志_功能概述.md` | `admin/distribution-log.html` | 仅查看 |
| 41 | 客户管理 | 客户列表 | `/admin/customer-management` | `客户管理_功能概述.md` | `admin/customer-management.html` | 分销商导入的福利对象 |

---

## 七、供应商管理

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 42 | 供应商管理 | 供应商列表 | `/admin/suppliers` | `供应商管理_功能概述.md` | `admin/suppliers.html` | 含新建/编辑/详情弹窗 |
| 43 | 供应商表单 | 供应商新建/编辑 | `/admin/supplier-form` | `供应商表单_功能概述.md` | `admin/supplier-form.html` | 独立页面 |
| 44 | 供应商详情 | 供应商详情 | `/admin/supplier-detail` | `供应商详情_功能概述.md` | `admin/supplier-detail.html` | 独立页面 |
| 45 | 供应商熔断机制 | 熔断配置 | `/admin/supplier-circuit-breaker` | `供应商熔断机制_功能概述.md` | `admin/supplier-circuit-breaker.html` | 含规则编辑弹窗 |

---

## 八、订单与履约

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 46 | 订单管理 | 交易订单 | `/admin/order-management` | `交易订单管理_功能概述.md` | `admin/order-management.html` | 含详情弹窗 |
| 47 | 订单详情 | 订单详情 | `/admin/order-detail` | `订单管理_功能概述.md` | `admin/order-detail.html` | 独立页面（订单+商城） |
| 48 | 商城订单管理 | 商城订单 | `/admin/mall-orders` | `商城订单管理_功能概述.md` | `admin/mall-orders.html` | 含详情弹窗 |
| 49 | 商城订单详情 | 商城订单详情 | `/admin/mall-order-detail` | `商城订单管理_功能概述.md` | `admin/mall-order-detail.html` | 独立页面 |
| 50 | 退款管理 | 退款处理 | `/admin/refund-management` | `退款管理_功能概述.md` | `admin/refund-management.html` | 含审核弹窗 |
| 51 | 履约监控 | 履约监控台 | `/admin/fulfillment-monitor` | `履约监控_功能概述.md` | `admin/fulfillment-monitor.html` | 含详情弹窗 |
| 52 | 库存管理 | 库存查询 | `/admin/inventory-management` | `库存管理_功能概述.md` | `admin/inventory-management.html` | **已废弃，待删除** |
| 53 | 订单熔断机制 | 熔断规则 | `/admin/circuit-breaker` | `订单熔断机制_功能概述.md` | `admin/circuit-breaker.html` | 含规则编辑弹窗 |

---

## 九、支付与结算

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 54 | 支付方式 | 支付方式 | `/admin/payment-methods` | `支付方式_功能概述.md` | `admin/payment-methods.html` | 含新建/编辑弹窗 |
| 55 | 支付渠道 | 渠道管理 | `/admin/payment-channels` | `支付渠道_功能概述.md` | `admin/payment-channels.html` | 含新建/编辑/详情弹窗 |
| 56 | 支付渠道详情 | 渠道详情 | `/admin/payment-channel-detail` | `支付渠道_功能概述.md` | `admin/payment-channel-detail.html` | 独立页面 |
| 57 | 支付活动 | 支付优惠 | `/admin/payment-promotions` | `支付活动_功能概述.md` | `admin/payment-promotions.html` | 含新建/编辑弹窗 |
| 58 | 支付风控 | 风控规则 | `/admin/payment-risk` | `支付风控_功能概述.md` | `admin/payment-risk.html` | 含规则编辑弹窗 |
| 59 | 支付渠道对账 | 渠道对账 | `/admin/payment-reconciliation` | `支付渠道对账_功能概述.md` | `admin/payment-reconciliation.html` | 含详情弹窗 |
| 60 | 路由总台 | 路由配置 | `/admin/payment-routing` | `路由总台_功能概述.md` | `admin/payment-routing.html` | 含新建/编辑弹窗 |
| 61 | 路由监控 | 路由监控 | `/admin/routing-monitor` | `路由监控_功能概述.md` | `admin/routing-monitor.html` | 实时监控视图 |
| 62 | 结算管理 | 结算单 | `/admin/settlements` | `结算管理_功能概述.md` | `admin/settlements.html` | 含详情/审核弹窗 |
| 63 | 结算审核 | 结算审核 | `/admin/settlement-audit` | `结算审核_功能概述.md` | `admin/settlement-audit.html` | 财务审核节点 |
| 64 | 结算规则 | 结算规则 | `/admin/settlement-rules` | `结算规则_功能概述.md` | `admin/settlement-rules.html` | 含新建/编辑弹窗 |
| 65 | 经营方结算管理 | 经营方结算 | `/admin/operator-settlements` | `经营方结算管理_功能概述.md` | `admin/operator-settlements.html` | 含详情弹窗 |
| 66 | 对账管理 | 对账中心 | `/admin/reconciliation` | `对账管理_功能概述.md` | `admin/reconciliation.html` | 含详情弹窗 |
| 67 | 充值管理 | 充值记录 | `/admin/recharge-management` | `充值管理_功能概述.md` | `admin/recharge-management.html` | 含审核弹窗 |

---

## 十、会员与营销

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 68 | 会员管理 | 会员列表 | `/admin/member-list` | `会员管理_功能概述.md` | `admin/member-list.html` | 含详情弹窗 |
| 69 | 会员等级 | 等级配置 | `/admin/member-levels` | `会员等级_功能概述.md` | `admin/member-levels.html` | 含新建/编辑弹窗 |
| 70 | 优惠券 | 优惠券管理 | `/admin/coupons` | `优惠券_功能概述.md` | — | 原型待补充 |

---

## 十一、投放与数据

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 71 | 投放概览 | 投放数据概览 | `/admin/ads-overview` | `投放概览_功能概述.md` | `admin/ads-overview-new.html` | 数据大盘 |
| 72 | 投放链接 | 链接管理 | `/admin/ads-tracking-links` | `投放链接_功能概述.md` | `admin/ads-tracking-links-new.html` | 含新建/编辑弹窗 |
| 73 | 渠道管理 | 渠道配置 | `/admin/ads-channels` | `渠道管理_功能概述.md` | `admin/ads-channels-new.html` | 含新建/编辑弹窗 |
| 74 | 域名配置 | 域名管理 | `/admin/ads-domains` | `域名配置_功能概述.md` | `admin/ads-domains.html` | 含新建/编辑弹窗 |
| 75 | 数字报表 | 数据报表 | `/admin/digital-report` | `数字报表_功能概述.md` | `admin/digital-report.html` | **已废弃，待删除** |
| 76 | 网站概况 | 站点概览 | `/admin/website-overview` | `网站概况_功能概述.md` | `admin/website-overview.html` | 流量/转化数据 |

---

## 十二、分配与权益

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 77 | 分配规则管理 | 分配规则 | `/admin/allocation-rule-list` | `分配规则管理_功能概述.md` | `admin/allocation-rule-list.html` | 含新建/编辑弹窗 |
| 78 | 分配日志 | 分配记录 | `/admin/allocation-log` | `分配日志_功能概述.md` | `admin/allocation-log.html` | 仅查看 |

---

## 路由汇总统计

| 统计项 | 数量 |
|:---|:---:|
| 功能模块数 | 12 |
| 页面总数 | 78 |
| 独立页面（非弹窗） | 约 25 |
| 弹窗内操作 | 约 44 |
| 含详情弹窗 | 约 20 |
| 含编辑弹窗 | 约 25 |
| 含新建弹窗 | 约 15 |

---

> 说明：
> 1. 路由路径以 `/admin` 为前缀，代表平台端；
> 2. 标注 **已废弃** 的页面按项目约束需从原型和 PRD 中清理删除；
> 3. 弹窗类操作如需改造为独立页面，请参考项目计划中的「弹窗转页面」专项。
