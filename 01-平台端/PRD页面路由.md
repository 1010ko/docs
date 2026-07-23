# 平台端 PRD 页面路由

> 本文档汇总平台端（admin）所有功能模块的页面路由映射关系，包含 PRD 文档路径、原型文件路径及对应备注说明。
> 分组结构与平台端目录结构（14 个模块）及原型侧边栏菜单保持一致。

| 项目 | 内容 |
|:---|:---|
| 文档版本 | v4.2 |
| 更新日期 | 2026-07-10 |
| 适用范围 | 平台端（admin）全量页面路由 |
| 模块总数 | 14 |
| 页面总数 | 67 |

---

## 一、工作台

| 页面名称 | 原型文件 | PRD 文档 | 备注 |
|:---|:---|:---|:---|
| 工作台 | `admin/dashboard.html` | `01-工作台/工作台_功能概述.md` | 登录后默认首页 |

---

## 二、供应商管理

| 页面名称 | 原型文件 | PRD 文档 | 备注 |
|:---|:---|:---|:---|
| 供应商管理 | `admin/suppliers.html` | `02-供应商管理/供应商管理_功能概述.md` | 供应商列表，含新建/编辑/详情 |
| 供应商表单 | `admin/supplier-form.html` | `02-供应商管理/供应商表单_功能概述.md` | 独立页面，供应商新建/编辑 |
| 供应商详情 | `admin/supplier-detail.html` | `02-供应商管理/供应商详情_功能概述.md` | 独立页面 |
| 供应商关联 | `admin/product-supplier-link.html` | `02-供应商管理/供应商关联_功能概述.md` | 商品-供应商关联配置 |
| 供应商履约监控 | `admin/fulfillment-monitor.html` | `02-供应商管理/供应商履约监控_功能概述.md` | 含详情弹窗 |
| 供应商熔断机制 | `admin/supplier-circuit-breaker.html` | `02-供应商管理/供应商熔断机制_功能概述.md` | 含规则编辑弹窗 |

---

## 三、商品管理

| 页面名称 | 原型文件 | PRD 文档 | 备注 |
|:---|:---|:---|:---|
| 商品列表 | `admin/product-list.html` | `03-商品管理/商品列表_功能概述.md` | 含新建/编辑/详情弹窗 |
| 商品表单 | `admin/product-form.html` | `03-商品管理/商品表单_功能概述.md` | 独立页面，含多规格配置 |
| 供货变更审核 | `admin/product-audit.html` | `02-供应商管理/供货变更审核_功能概述.md` | 审供应商发起的供货项变更；含审核详情弹窗（原「商品审核」，2026-07-18 归位供应商管理） |
| 商品销售 | `admin/product-sales.html` | `03-商品管理/商品销售_功能概述.md` | 含编辑弹窗 |
| 分类管理 | `admin/product-category.html` | `03-商品管理/分类管理_功能概述.md` | 树形分类，含编辑弹窗 |
| 全球化配置 | `admin/globalization-config.html` | `14-系统管理/全球化配置_功能概述.md` | 多语言/多时区（2026-07-18 归位系统管理） |
| 商品库存管理 | `admin/inventory-management.html` | `03-商品管理/商品库存管理_功能概述.md` | 原型待新建 |
| **供货映射** | `admin/supply-mapping.html` | `03-商品管理/供货映射_功能概述.md` | 2026-07-22 终拍 #4 从「供应商管理」组挪入本组（页面主体不动）；商品列表行操作可直达 |
| **游戏管理** | `admin/games.html` | `03-商品管理/游戏管理_功能概述.md` | 2026-07-22 新增：游戏条目 = 服列表锚（下单要素模型唯一新增菜单） |

---

## 四、上游管理

| 页面名称 | 原型文件 | PRD 文档 | 备注 |
|:---|:---|:---|:---|
| 上游商品列表 | `admin/product-api.html` | `04-上游管理/上游商品列表_功能概述.md` | 含编辑/详情弹窗 |
| SKU映射列表 | `admin/sku-mapping.html` | `04-上游管理/SKU映射列表_功能概述.md` | 含新建/详情弹窗 |
| 上游供应商 | `admin/upstream-suppliers.html` | `04-上游管理/上游供应商_功能概述.md` | 含关联商品/连接配置弹窗 |

---

## 五、商城运营

| 页面名称 | 原型文件 | PRD 文档 | 备注 |
|:---|:---|:---|:---|
| 商城商品管理 | `admin/mall-list.html` | `05-商城运营/商城商品管理_功能概述.md` | 商品列表，含编辑/查看/上下架弹窗 |
| 商城订单管理 | `admin/mall-orders.html` | `05-商城运营/商城订单管理_功能概述.md` | 含详情弹窗 |
| 商城充值订单 | `admin/mall-orders.html` | `05-商城运营/商城充值订单_功能概述.md` | 原型待独立页面 |
| 商城售后订单 | `admin/refund-management.html` | `05-商城运营/商城售后订单_功能概述.md` | 含审核弹窗 |
| 用户管理 | `admin/user-management.html` | `05-商城运营/用户管理_功能概述.md` | 平台账号管理 |
| 优惠券 | `admin/payment-promotions.html` | `05-商城运营/优惠券_功能概述.md` | 如已有 mall-promotion.html 则沿用 |
| 首页配置 | `admin/mall-decoration.html` | `05-商城运营/首页配置_功能概述.md` | 原型待独立页面 |

> ⛔ **「商城装修」与「装修方案管理」两页已删除**（PRD 于 `00849c8` 删除两份文档共 926 行）：
> 可视化装修能力由**首页配置**承接（两者原型页同为 `admin/mall-decoration.html`）。
> 本表原第 74/75 行指向的 `商城装修_功能概述.md` / `装修方案管理_功能概述.md` 均不存在，属残留引用，2026-07-22 清理。
> **后端 `mall_decoration` 的 11 个 Route 20 接口随之作废，应一并删除**（前端路由早已注释）。
| 网站概览 | `admin/website-overview.html` | `05-商城运营/网站概览_功能概述.md` | 流量/转化数据 |

---

## 六、商户管理

| 页面名称 | 原型文件 | PRD 文档 | 备注 |
|:---|:---|:---|:---|
| 商户列表 | `admin/merchant-management.html` | `06-商户管理/商户列表_功能概述.md` | 含新建/编辑/详情弹窗 |
| 商品授权 | `admin/merchant-product-auth.html` | `06-商户管理/商品授权_功能概述.md` | 含编辑授权弹窗 |
| 商户订单 | `admin/merchant-orders.html` | `06-商户管理/商户订单_功能概述.md` | 含订单详情弹窗 |
| 充值管理 | `admin/recharge-management.html` | `06-商户管理/充值管理_功能概述.md` | 含审核弹窗 |

---

## 七、企业用户管理

| 页面名称 | 原型文件 | PRD 文档 | 备注 |
|:---|:---|:---|:---|
| 企业用户列表 | `admin/distributor-management.html` | `07-企业用户管理/企业用户列表_功能概述.md` | 原型待改名为 enterprise-management.html |
| 企业用户表单 | `admin/distributor-form.html` | `07-企业用户管理/企业用户表单_功能概述.md` | 原型待改名为 enterprise-form.html，独立页面 |
| 企业用户充值管理 | `admin/distributor-recharge.html` | `07-企业用户管理/企业用户充值管理_功能概述.md` | 原型待改名为 enterprise-recharge.html，含审核弹窗 |
| 企业用户采购订单 | `admin/distributor-purchase-orders.html` | `07-企业用户管理/企业用户采购订单_功能概述.md` | 原型待改名为 enterprise-purchase-orders.html，含详情弹窗 |
| 商品采购授权 | `admin/product-auth-overview.html` | `07-企业用户管理/商品采购授权_功能概述.md` | 全局授权视图 |
| 客户管理 | `admin/customer-management.html` | `07-企业用户管理/客户管理_功能概述.md` | 企业用户导入的福利对象 |

---

## 八、支付管理

| 页面名称 | 原型文件 | PRD 文档 | 备注 |
|:---|:---|:---|:---|
| 路由总台 | `admin/payment-routing.html` | `08-支付管理/路由总台_功能概述.md` | 含新建/编辑弹窗 |
| 路由监控 | `admin/routing-monitor.html` | `08-支付管理/路由监控_功能概述.md` | 实时监控视图 |
| 支付方式 | `admin/payment-methods.html` | `08-支付管理/支付方式_功能概述.md` | 含新建/编辑弹窗 |
| 支付渠道 | `admin/payment-channels.html` | `08-支付管理/支付渠道_功能概述.md` | 含新建/编辑/详情弹窗 |
| 支付渠道对账 | `admin/payment-reconciliation.html` | `08-支付管理/支付渠道对账_功能概述.md` | 含详情弹窗 |
| 支付活动 | `admin/payment-promotions.html` | `08-支付管理/支付活动_功能概述.md` | 含新建/编辑弹窗 |
| 支付风控 | `admin/payment-risk.html` | `08-支付管理/支付风控_功能概述.md` | 含规则编辑弹窗 |

---

## 九、订单风控

| 页面名称 | 原型文件 | PRD 文档 | 备注 |
|:---|:---|:---|:---|
| 订单管理 | `admin/order-management.html` | `09-订单风控/订单管理_功能概述.md` | 订单监控视图，含详情弹窗 |
| 分配日志 | `admin/allocation-log.html` | `09-订单风控/分配日志_功能概述.md` | 仅查看 |
| 分配规则管理 | `admin/allocation-rule-list.html` | `09-订单风控/分配规则管理_功能概述.md` | 含新建/编辑弹窗 |
| 供应商分配订单 | `admin/supplier-allocation.html` | `09-订单风控/供应商分配订单_功能概述.md` | 手动/批量分配供应商，含分配弹窗 |
| 退款监控 | `admin/refund-management.html` | `09-订单风控/退款监控_功能概述.md` | 风控视角，实时监控+状态流转跟踪，待独立为refund-monitor.html |

---

## 十、财务管理

| 页面名称 | 原型文件 | PRD 文档 | 备注 |
|:---|:---|:---|:---|
| 供应商结算对账 | `admin/reconciliation.html` | `10-财务管理/供应商结算对账_功能概述.md` | 含详情弹窗 |
| 供应商结算 | `admin/settlements.html` | `10-财务管理/供应商结算_功能概述.md` | 含详情/审核弹窗 |
| 结算审核 | `admin/settlement-audit.html` | `10-财务管理/结算审核_功能概述.md` | 财务审核节点 |
| 结算规则 | `admin/settlement-rules.html` | `10-财务管理/结算规则_功能概述.md` | 含新建/编辑弹窗 |

---

## 十一、统计

| 页面名称 | 原型文件 | PRD 文档 | 备注 |
|:---|:---|:---|:---|
| 数字报表 | `admin/digital-report.html` | `11-统计/数字报表_功能概述.md` | 数据大盘 |

---

## 十二、投放管理

| 页面名称 | 原型文件 | PRD 文档 | 备注 |
|:---|:---|:---|:---|
| 投放概览 | `admin/ads-overview-new.html` | `12-投放管理/投放概览_功能概述.md` | 投放数据总览，含趋势图，待恢复原型 |
| 投放链接 | `admin/ads-tracking-links-new.html` | `12-投放管理/投放链接_功能概述.md` | 追踪链接管理，含UTM参数配置，待恢复原型 |
| 渠道管理 | `admin/ads-channels-new.html` | `12-投放管理/渠道管理_功能概述.md` | 广告投放渠道管理，待恢复原型 |
| 域名配置 | `admin/ads-domains.html` | `12-投放管理/域名配置_功能概述.md` | 落地域名+SSL证书管理，待恢复原型 |

---

## 十三、权限管理

| 页面名称 | 原型文件 | PRD 文档 | 备注 |
|:---|:---|:---|:---|
| 角色管理 | `admin/roles.html` | `13-权限管理/角色管理_功能概述.md` | 含新建/编辑角色弹窗 |
| 操作员列表 | `admin/user-management.html` | `13-权限管理/操作员列表_功能概述.md` | 与用户管理共用原型，需区分场景 |
| 权限配置 | `admin/permissions.html` | `13-权限管理/权限配置_功能概述.md` | 菜单/按钮级权限 |

---

## 十四、系统管理

| 页面名称 | 原型文件 | PRD 文档 | 备注 |
|:---|:---|:---|:---|
| 通知管理 | `admin/notification.html` | `14-系统管理/通知管理_功能概述.md` | 站内信/公告管理 |
| 操作日志 | `admin/operation-log.html` | `14-系统管理/操作日志_功能概述.md` | 全链路操作审计 |
| 系统参数 | `admin/params.html` | `14-系统管理/系统参数_功能概述.md` | 全局配置项 |
| 标签库 | `admin/tag-library.html` | `14-系统管理/标签库_功能概述.md` | 含新建/编辑弹窗（通用标签池，原「商城运营」，2026-07-20 归位系统管理） |
| 素材库管理 | `admin/material-library.html` | `14-系统管理/素材库管理_功能概述.md` | 图片/视频素材 |

---

## 路由汇总统计

| 统计项 | 数量 |
|:---|:---:|
| 模块总数 | 14 |
| 页面总数 | 67 |
| 待新建原型 | 1（商品库存管理） |
| 待恢复原型 | 4（投放概览、投放链接、渠道管理、域名配置） |
| 待独立页面 | 3（上游供应商、商城充值订单、首页配置） |
| 待改名原型 | 4（企业用户列表/表单/充值管理/采购订单） |
| 共用原型需区分 | 2（操作员列表与用户管理、优惠券与支付活动） |

---

> 说明：
> 1. 原型文件路径以 `prototype/` 为根目录，PRD 文档路径以 `01-平台端/` 为根目录；
> 2. 模块分组与平台端目录结构（14 个模块）及原型侧边栏菜单完全对应，便于对照查阅；
> 3. 标注「待新建」「待独立页面」「待改名」的页面需在原型侧同步推进，落地后回填本表；
> 4. 操作员列表与商城运营-用户管理共用 `user-management.html`，优惠券与支付管理-支付活动共用 `payment-promotions.html`，实际开发中需通过菜单参数区分场景；
> 5. 详情页/表单页等二级页面不显示在侧边栏中，从列表页点击进入。
