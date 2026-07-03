# 分销商端 PRD 页面路由

> 本文档汇总分销商端（distributor）所有功能模块的页面路由映射关系，包含 PRD 文档路径、原型文件路径及对应的路由地址。
> 分组结构与原型侧边栏菜单保持一致（v2.0 六模块架构）。

---

## 一、工作台

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 1 | 登录 | 分销商登录 | `/distributor/login` | `06-账户管理/登录_功能概述.md` | `distributor/login.html` | 账号密码登录 |
| 2 | 工作台 | 首页工作台 | `/distributor/dashboard` | `01-工作台/工作台_功能概述.md` | `distributor/dashboard.html` | 登录后默认页 |

---

## 二、商品资源库

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 3 | 采购中心 | 采购中心 | `/distributor/purchase-center` | `02-商品资源库/采购中心_功能概述.md` | `distributor/purchase-center.html` | 授权商品采购 |
| 4 | 采购订单 | 采购订单 | `/distributor/purchase-order` | `02-商品资源库/采购订单_功能概述.md` | `distributor/purchase-order.html` | 含详情弹窗 |
| 5 | 发放平台 | 发放平台 | `/distributor/benefit-distribution` | `02-商品资源库/发放平台_功能概述.md` | `distributor/benefit-distribution.html` | 权益发放入口 |
| 6 | 发放管理 | 权益管理 | `/distributor/benefit-management` | `02-商品资源库/权益管理_功能概述.md` | `distributor/benefit-management.html` | 含新建/编辑弹窗 |
| 7 | 发放管理 | 权益包列表 | `/distributor/benefit-pack` | `03-分销资源库/权益包_功能概述.md` | `distributor/benefit-pack.html` | 含新建/编辑弹窗 |
| 8 | 发放管理 | 单张优惠券 | `/distributor/coupon-single` | `03-分销资源库/单张优惠券_功能概述.md` | `distributor/coupon-single.html` | 含新建/编辑弹窗 |
| 9 | 发放管理 | 优惠券包 | `/distributor/coupon-pack` | `03-分销资源库/优惠券包_功能概述.md` | `distributor/coupon-pack.html` | 含新建/编辑弹窗 |
| 10 | 客户管理 | 客户列表 | `/distributor/customers` | `02-商品资源库/客户管理_功能概述.md` | `distributor/customers.html` | 福利对象管理 |
| 11 | 客户导入 | 批量导入 | `/distributor/customer-import` | `02-商品资源库/客户导入_功能概述.md` | `distributor/customer-import.html` | Excel 导入客户 |
| 12 | 邮件分发 | 邮件发放 | `/distributor/email-distribution` | `02-商品资源库/邮件分发_功能概述.md` | `distributor/email-distribution.html` | 邮件批量发放 |
| 13 | 邮件兑换H5 | 兑换页面 | `/h5/email-redemption` | `03-分销资源库/邮件兑换H5_功能概述.md` | `distributor/h5-templates/email-redemption.html` | C端兑换页 |

---

## 三、分销资源库

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 14 | 授权商品 | 商品中心 | `/distributor/authorized-products` | `03-分销资源库/授权商品_功能概述.md` | `distributor/authorized-products.html` | 可售商品列表 |
| 15 | 分销平台 | 分销工具 | `/distributor/distribution-platform` | `03-分销资源库/分销平台_功能概述.md` | `distributor/distribution-platform.html` | 分销链接生成 |
| 16 | 活动管理 | 活动列表 | `/distributor/activity-management` | `03-分销资源库/活动管理_功能概述.md` | `distributor/activity-management.html` | 含新建/编辑/详情弹窗 |
| 17 | H5活动模板 | 营销模板 | `/distributor/marketing-h5-template` | `03-分销资源库/H5活动模板_功能概述.md` | `distributor/marketing-h5-template.html` | 模板管理 |
| 18 | 抽奖H5模板 | 抽奖模板 | `/distributor/lottery-h5-template` | `03-分销资源库/抽奖H5模板_功能概述.md` | `distributor/lottery-h5-template.html` | 抽奖模板管理 |
| 19 | 限时促销 | 限时活动 | `/distributor/flash-sale` | `03-分销资源库/限时促销_功能概述.md` | `distributor/flash-sale.html` | 含新建/编辑弹窗 |
| 20 | 订单列表 | 分销订单 | `/distributor/orders` | `03-分销资源库/订单列表_功能概述.md` | `distributor/orders.html` | 含详情弹窗 |
| 21 | 订单详情 | 订单详情 | `/distributor/order-detail` | `03-分销资源库/订单列表_功能概述.md` | `distributor/order-detail.html` | 独立页面 |
| 22 | 用户列表 | C端用户 | `/distributor/distribution-users` | `03-分销资源库/用户列表_功能概述.md` | `distributor/distribution-users.html` | 活动产生的消费者 |

### H5 活动子页面

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 23 | 抽奖转盘 | 大转盘 | `/h5/lottery-wheel` | `03-分销资源库/抽奖转盘_功能概述.md` | `distributor/lottery-wheel.html` | C端抽奖页 |
| 24 | 抽奖九宫格 | 九宫格 | `/h5/lottery-grid` | `03-分销资源库/抽奖九宫格_功能概述.md` | `distributor/lottery-grid.html` | C端抽奖页 |
| 25 | 抽奖盲盒 | 盲盒抽奖 | `/h5/lottery-blindbox` | `03-分销资源库/抽奖盲盒_功能概述.md` | `distributor/lottery-blindbox.html` | C端抽奖页 |
| 26 | 抽奖砸金蛋 | 砸金蛋 | `/h5/lottery-egg` | `03-分销资源库/抽奖砸金蛋_功能概述.md` | `distributor/lottery-egg.html` | C端抽奖页 |
| 27 | H5模板-余额赠送 | 余额赠送页 | `/h5/balance-gift` | `03-分销资源库/H5活动模板_功能概述.md` | `distributor/h5-templates/balance-gift.html` | C端H5页面 |
| 28 | H5模板-权益包 | 权益包页 | `/h5/benefit-pack` | `03-分销资源库/H5活动模板_功能概述.md` | `distributor/h5-templates/benefit-pack.html` | C端H5页面 |
| 29 | H5模板-优惠券包 | 优惠券包页 | `/h5/coupon-pack` | `03-分销资源库/H5活动模板_功能概述.md` | `distributor/h5-templates/coupon-pack.html` | C端H5页面 |
| 30 | H5模板-单张优惠券 | 优惠券页 | `/h5/coupon-single` | `03-分销资源库/H5活动模板_功能概述.md` | `distributor/h5-templates/coupon-single.html` | C端H5页面 |
| 31 | H5模板-限时促销 | 促销页 | `/h5/flash-sale` | `03-分销资源库/H5活动模板_功能概述.md` | `distributor/h5-templates/flash-sale.html` | C端H5页面 |

---

## 四、财务与结算

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 32 | 我的钱包 | 钱包首页 | `/distributor/wallet` | `04-财务与结算/我的钱包_功能概述.md` | `distributor/wallet-recharge.html` | 余额/充值/提现 |
| 33 | 钱包充值 | 充值页面 | `/distributor/wallet-recharge` | `04-财务与结算/钱包充值_功能概述.md` | `distributor/wallet-recharge.html` | 充值入口，与钱包共用原型 |
| 34 | 余额赠送 | 余额赠送 | `/distributor/balance-gift` | `03-分销资源库/余额赠送_功能概述.md` | `distributor/balance-gift.html` | 含赠送弹窗 |
| 35 | 佣金明细 | 佣金记录 | `/distributor/commission-details` | `04-财务与结算/佣金明细_功能概述.md` | `distributor/commission-details.html` | 含详情弹窗 |
| 36 | 结算管理 | 结算记录 | `/distributor/settlements` | `04-财务与结算/佣金明细_功能概述.md` | `distributor/settlements.html` | 含详情弹窗，约60个弹窗待重构 |

---

## 五、通知管理

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 37 | 通知管理 | 通知列表 | `/distributor/notification` | `05-通知管理/通知管理_功能概述.md` | `distributor/notification.html` | 站内信/公告 |

---

## 六、账户管理

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 38 | 企业信息 | 企业信息 | `/distributor/profile` | `06-账户管理/企业信息_功能概述.md` | `distributor/profile.html` | 含编辑功能 |
| 39 | 操作日志 | 操作日志 | `/distributor/operation-log` | `06-账户管理/操作日志_功能概述.md` | `distributor/operation-log.html` | 操作审计 |

---

## 路由汇总统计

| 统计项 | 数量 |
|:---|:---:|
| 菜单分组数 | 6 |
| 页面总数 | 39 |
| 分销商端后台页面 | 约 28 |
| C端H5页面 | 约 11 |
| 侧边栏菜单项 | 约 15 |
| 含新建/编辑弹窗 | 约 12 |
| 含详情弹窗 | 约 8 |
| 高弹窗风险页面 | 1（settlements.html 约60个弹窗） |

---

> 说明：
> 1. 路由路径以 `/distributor` 为前缀代表分销商后台，以 `/h5` 为前缀代表 C 端 H5 活动页；
> 2. 分组结构与原型侧边栏菜单（v2.0 六模块）完全对应，便于对照查阅；
> 3. H5 活动模板下所有子页面均为 C 端消费者直接访问的营销活动页面；
> 4. settlements.html 弹窗数量约 60 个，为 P0 优先级重构项。
