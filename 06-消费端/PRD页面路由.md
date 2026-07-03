# 消费端 PRD 页面路由

> 本文档汇总消费端（consumer）所有功能模块的页面路由映射关系，包含 PRD 文档路径、原型文件路径及对应的路由地址。
> 消费端为移动端 H5，无侧边栏菜单，采用底部导航 + 页面跳转的交互模式。

---

## 一、系统基础

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 1 | 首页 | 商城首页 | `/consumer/index` | `首页_功能概述.md` | `consumer/index.html` | C端默认入口 |
| 2 | 登录 | 消费者登录 | `/consumer/login` | `登录_功能概述.md` | `consumer/login.html` | 手机/微信快捷登录 |
| 3 | 客服中心 | 在线客服 | `/consumer/customer-service` | `客服中心_功能概述.md` | `consumer/customer-service.html` | 客服聊天页 |

---

## 二、商品与购物车

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 4 | 商品列表 | 商品分类 | `/consumer/products` | `商品列表_功能概述.md` | `consumer/products.html` | 分类/搜索/筛选 |
| 5 | 商品详情 | 商品详情 | `/consumer/product-detail` | `商品详情_功能概述.md` | `consumer/product-detail.html` | 含立即购买/加入购物车 |
| 6 | 购物车 | 购物车 | `/consumer/cart` | `购物车_功能概述.md` | `consumer/cart.html` | 含结算入口 |

---

## 三、订单与支付

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 7 | 订单确认 | 确认订单 | `/consumer/order-confirm` | `订单确认_功能概述.md` | `consumer/order-confirm.html` | 收货信息/支付方式 |
| 8 | 支付处理 | 支付中 | `/consumer/payment-processing` | `支付处理_功能概述.md` | `consumer/payment-processing.html` | 支付流程页 |
| 9 | 支付结果 | 支付结果 | `/consumer/payment-result` | `支付结果新版_功能概述.md` | `consumer/payment-result-new.html` | 成功/失败状态 |
| 10 | 订单列表 | 我的订单 | `/consumer/orders` | `订单列表_功能概述.md` | `consumer/orders.html` | 全部/待支付/已完成 |
| 11 | 订单详情 | 订单详情 | `/consumer/order-detail` | `订单详情_功能概述.md` | `consumer/order-detail.html` | 含再次购买/申请售后 |

---

## 四、个人中心

| 序号 | 功能模块 | 页面名称 | 路由路径 | PRD 文档 | 原型文件 | 备注 |
|:---:|:---|:---|:---|:---|:---|:---|
| 12 | 个人中心 | 个人中心 | `/consumer/profile` | `个人中心新版_功能概述.md` | `consumer/profile-new.html` | **约140个弹窗，P0重构** |
| 13 | 优惠券 | 我的优惠券 | `/consumer/coupons` | `优惠券_功能概述.md` | `consumer/coupons.html` | 可用/已用/已过期 |

---

## 路由汇总统计

| 统计项 | 数量 |
|:---|:---:|
| 功能模块数 | 4 |
| 页面总数 | 13 |
| 底部导航项 | 3（首页、订单、我的） |
| 核心交易链路 | 首页 → 商品详情 → 购物车 → 订单确认 → 支付 → 支付结果 → 订单列表 |
| 高弹窗风险页面 | 1（profile-new.html 约140个弹窗） |
| 待废弃页面 | 0 |

---

> 说明：
> 1. 路由路径以 `/consumer` 为前缀，代表 C 端消费端；
> 2. 消费端为移动端 H5，无侧边栏，采用底部导航 + 页面跳转模式；
> 3. 核心交易链路已完整覆盖浏览 → 下单 → 支付 → 履约全链路；
> 4. `profile-new.html` 弹窗数量约 140 个，为 P0 优先级重构项；
> 5. 个人中心已按项目约束移除冗余功能（积分、待评价、售后、收藏、交易记录、邀请好友等）。
