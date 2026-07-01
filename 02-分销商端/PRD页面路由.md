# 分销商端 PRD 页面路由

> 本文档汇总分销商端（distributor）所有功能模块的页面路由映射关系，包含 PRD 文档路径、原型文件路径及对应的路由地址。

---

## 一、系统基础

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 1 | 登录 | 分销商登录 | `/distributor/login` | `登录_功能概述.md` | `distributor/login.html` | 账号密码登录 |
| 2 | 工作台 | 首页工作台 | `/distributor/dashboard` | `工作台_功能概述.md` | `distributor/dashboard.html` | 登录后默认页 |
| 3 | 企业信息 | 企业信息 | `/distributor/profile` | `企业信息_功能概述.md` | `distributor/profile.html` | 含编辑功能 |
| 4 | 通知管理 | 通知中心 | `/distributor/notification` | `通知管理_功能概述.md` | `distributor/notification.html` | 站内信/公告 |
| 5 | 操作日志 | 操作日志 | `/distributor/operation-log` | `操作日志_功能概述.md` | `distributor/operation-log.html` | 操作审计 |

---

## 二、我的钱包

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 6 | 我的钱包 | 钱包首页 | `/distributor/wallet` | `我的钱包_功能概述.md` | `distributor/wallet-recharge.html` | 余额/充值/提现 |
| 7 | 钱包充值 | 充值页面 | `/distributor/wallet-recharge` | `钱包充值_功能概述.md` | `distributor/wallet-recharge.html` | 充值入口，与钱包共用原型 |
| 8 | 佣金明细 | 佣金记录 | `/distributor/commission-details` | `佣金明细_功能概述.md` | `distributor/commission-details.html` | 含详情弹窗 |
| 9 | 余额赠送 | 余额赠送 | `/distributor/balance-gift` | `余额赠送_功能概述.md` | `distributor/balance-gift.html` | 含赠送弹窗 |

---

## 三、采购中心

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 10 | 采购中心 | 商品采购 | `/distributor/purchase-center` | `采购中心_功能概述.md` | `distributor/purchase-center.html` | 授权商品采购 |
| 11 | 采购订单 | 采购订单 | `/distributor/purchase-order` | `采购订单_功能概述.md` | `distributor/purchase-order.html` | 含详情弹窗 |
| 12 | 授权商品 | 授权商品库 | `/distributor/authorized-products` | `授权商品_功能概述.md` | `distributor/authorized-products.html` | 可售商品列表 |

---

## 四、客户管理

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 13 | 客户管理 | 客户列表 | `/distributor/customers` | `客户管理_功能概述.md` | `distributor/customers.html` | 福利对象管理 |
| 14 | 客户导入 | 批量导入 | `/distributor/customer-import` | `客户导入_功能概述.md` | `distributor/customer-import.html` | Excel 导入客户 |
| 15 | 用户列表 | C端用户 | `/distributor/distribution-users` | `用户列表_功能概述.md` | `distributor/distribution-users.html` | 活动产生的消费者 |

---

## 五、权益与发放

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 16 | 权益管理 | 权益配置 | `/distributor/benefit-management` | `权益管理_功能概述.md` | `distributor/benefit-management.html` | 含新建/编辑弹窗 |
| 17 | 权益包 | 权益包列表 | `/distributor/benefit-pack` | `权益包_功能概述.md` | `distributor/benefit-pack.html` | 含新建/编辑弹窗 |
| 18 | 单张优惠券 | 优惠券 | `/distributor/coupon-single` | `单张优惠券_功能概述.md` | `distributor/coupon-single.html` | 含新建/编辑弹窗 |
| 19 | 优惠券包 | 优惠券包 | `/distributor/coupon-pack` | `优惠券包_功能概述.md` | `distributor/coupon-pack.html` | 含新建/编辑弹窗 |
| 20 | 发放平台 | 发放首页 | `/distributor/benefit-distribution` | `发放平台_功能概述.md` | `distributor/benefit-distribution.html` | 权益发放入口 |
| 21 | 邮件分发 | 邮件发放 | `/distributor/email-distribution` | `邮件分发_功能概述.md` | `distributor/email-distribution.html` | 邮件批量发放 |
| 22 | 邮件兑换H5 | 兑换页面 | `/h5/email-redemption` | `邮件兑换H5_功能概述.md` | `distributor/h5-templates/email-redemption.html` | C端兑换页 |

---

## 六、活动与营销

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 23 | 活动管理 | 活动列表 | `/distributor/activity-management` | `活动管理_功能概述.md` | `distributor/activity-management.html` | 含新建/编辑/详情弹窗 |
| 24 | 分销平台 | 分销工具 | `/distributor/distribution-platform` | `分销平台_功能概述.md` | `distributor/distribution-platform.html` | 分销链接生成 |
| 25 | 限时促销 | 限时活动 | `/distributor/flash-sale` | `限时促销_功能概述.md` | `distributor/flash-sale.html` | 含新建/编辑弹窗 |

---

## 七、H5 活动模板

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 26 | H5活动模板 | 营销模板 | `/distributor/marketing-h5-template` | `H5活动模板_功能概述.md` | `distributor/marketing-h5-template.html` | 模板管理 |
| 27 | 抽奖H5模板 | 抽奖模板 | `/distributor/lottery-h5-template` | `抽奖H5模板_功能概述.md` | `distributor/lottery-h5-template.html` | 抽奖模板管理 |
| 28 | 抽奖转盘 | 大转盘 | `/h5/lottery-wheel` | `抽奖转盘_功能概述.md` | `distributor/lottery-wheel.html` | C端抽奖页 |
| 29 | 抽奖九宫格 | 九宫格 | `/h5/lottery-grid` | `抽奖九宫格_功能概述.md` | `distributor/lottery-grid.html` | C端抽奖页 |
| 30 | 抽奖盲盒 | 盲盒抽奖 | `/h5/lottery-blindbox` | `抽奖盲盒_功能概述.md` | `distributor/lottery-blindbox.html` | C端抽奖页 |
| 31 | 抽奖砸金蛋 | 砸金蛋 | `/h5/lottery-egg` | `抽奖砸金蛋_功能概述.md` | `distributor/lottery-egg.html` | C端抽奖页 |
| 32 | H5模板-余额赠送 | 余额赠送页 | `/h5/balance-gift` | `H5活动模板_功能概述.md` | `distributor/h5-templates/balance-gift.html` | C端H5页面 |
| 33 | H5模板-权益包 | 权益包页 | `/h5/benefit-pack` | `H5活动模板_功能概述.md` | `distributor/h5-templates/benefit-pack.html` | C端H5页面 |
| 34 | H5模板-优惠券包 | 优惠券包页 | `/h5/coupon-pack` | `H5活动模板_功能概述.md` | `distributor/h5-templates/coupon-pack.html` | C端H5页面 |
| 35 | H5模板-单张优惠券 | 优惠券页 | `/h5/coupon-single` | `H5活动模板_功能概述.md` | `distributor/h5-templates/coupon-single.html` | C端H5页面 |
| 36 | H5模板-限时促销 | 促销页 | `/h5/flash-sale` | `H5活动模板_功能概述.md` | `distributor/h5-templates/flash-sale.html` | C端H5页面 |

---

## 八、订单管理

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 37 | 订单列表 | 分销订单 | `/distributor/orders` | `订单列表_功能概述.md` | `distributor/orders.html` | 含详情弹窗 |
| 38 | 订单详情 | 订单详情 | `/distributor/order-detail` | `订单列表_功能概述.md` | `distributor/order-detail.html` | 独立页面 |

---

## 九、结算管理

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 39 | 结算管理 | 结算记录 | `/distributor/settlements` | `佣金明细_功能概述.md` | `distributor/settlements.html` | 含详情弹窗，约60个弹窗待重构 |

---

## 路由汇总统计

| 统计项 | 数量 |
|:---|:---:|
| 功能模块数 | 9 |
| 页面总数 | 39 |
| 分销商端后台页面 | 约 28 |
| C端H5页面 | 约 11 |
| 含新建/编辑弹窗 | 约 12 |
| 含详情弹窗 | 约 8 |
| 高弹窗风险页面 | 1（settlements.html 约60个弹窗） |

---

> 说明：
> 1. 路由路径以 `/distributor` 为前缀代表分销商后台，以 `/h5` 为前缀代表 C 端 H5 活动页；
> 2. H5 活动模板下所有子页面均为 C 端消费者直接访问的营销活动页面；
> 3.  settlements.html 弹窗数量约 60 个，为 P0 优先级重构项。
