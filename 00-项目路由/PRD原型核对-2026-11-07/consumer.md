# FuloMax 消费端 PRD × 原型一致性核对报告

- 核对日期：2026-11-07
- 事实源：`D:\fml\prototype-master\prototype\consumer\`（35 个 html + common.js），原型为准
- PRD：`D:\fml\docs-master\docs\05-消费端\`（41 份单文档，本次排除 `04-个人中心/16-消息通知.md` 与 `notification.html`）
- 路由权威表：`D:\fml\docs-master\docs\00-项目路由\FuloMa目录路由.md`「消费端（Consumer）」段
- 方法：逐页读取原型 DOM/脚本（区块、Tab、字段校验、按钮可见条件、状态枚举/迁移表、toast 文案、跳转），对照 PRD §1.2 功能清单、§3.1 业务规则、§7 功能需求、§9 状态机。只记录实质差异。

## 一、汇总表

| 页面 | 原型文件 | PRD 文件 | 一致性 | 差异条数 |
|---|---|---|---|---|
| 登录 | login.html | 00-登录注册/01-登录.md | 严重 | 7 |
| 注册 | register.html | 00-登录注册/02-注册.md | 轻微 | 3 |
| 首页 | index.html | 01-首页/01-首页.md | 严重 | 8 |
| 全部商品 | products.html | 02-全部商品/01-全部商品.md | 严重 | 8 |
| 商品详情 | product-detail.html | 02-全部商品/02-商品详情.md | 严重 | 8 |
| 供应商店铺 | supplier-shop.html | 02-全部商品/03-供应商店铺.md | 轻微 | 3 |
| 我的订单 | orders.html | 03-我的订单/01-我的订单.md | 严重 | 8 |
| 订单确认 | order-confirm.html | 03-我的订单/02-订单确认.md | 严重 | 8 |
| 支付处理 | payment-processing.html | 03-我的订单/04-支付处理.md | 严重 | 6 |
| 支付结果 | payment-result.html | 03-我的订单/05-支付结果.md | 轻微 | 4 |
| 订单详情 | order-detail.html | 03-我的订单/03-订单详情.md | 严重 | 8 |
| 售后服务 | aftersale.html | 03-我的订单/06-售后服务.md | 严重 | 7 |
| 个人中心 | profile.html | 04-个人中心/01-个人中心.md | 严重 | 9 |
| 我的余额 | balance.html | 04-个人中心/02-我的余额.md | 严重 | 6 |
| 客服中心 | customer-service.html | 04-个人中心/03-客服中心.md | 轻微 | 3 |
| 优惠券 | coupons.html | 04-个人中心/04-优惠券.md | 严重 | 6 |
| 用户协议 | agreement.html | 04-个人中心/05-用户协议.md | 轻微 | 1 |
| 隐私政策 | privacy.html | 04-个人中心/06-隐私政策.md | 轻微 | 1 |
| 代理申请 | agent-apply.html | 04-个人中心/07-代理申请.md | 严重 | 6 |
| 代理中心 | agent-center.html | 04-个人中心/08-代理中心.md | 严重 | 7 |
| 推广商品 | agent-promote.html | 04-个人中心/09-推广商品.md | 轻微 | 3 |
| 推荐代理 | agent-referral.html | 04-个人中心/10-推荐代理.md | 轻微 | 3 |
| 推广订单 | agent-orders.html | 04-个人中心/11-推广订单.md | 轻微 | 3 |
| 佣金明细 | agent-commission.html | 04-个人中心/12-佣金明细.md | 严重 | 6 |
| 代理权益 | agent-profile.html | 04-个人中心/13-代理权益.md | 轻微 | 2 |
| 邀请有礼 | invite.html | 04-个人中心/14-邀请有礼.md | 轻微 | 2 |
| 分销活动 | distribution.html | 04-个人中心/15-分销活动.md | 一致 | 0 |
| 权益核销单详情 | entitlement-detail.html | 04-个人中心/17-权益核销单详情.md（路由表误指 01-个人中心） | 轻微 | 4 |
| 我的收藏 | favorites.html | 04-个人中心/18-我的收藏.md（路由表误指 05-侧边栏） | 轻微 | 4 |
| 足迹历史 | footprint.html | 04-个人中心/19-足迹历史.md（路由表误指 05-侧边栏） | 轻微 | 4 |
| 使用管理 | use-management.html | 04-个人中心/20-使用管理.md（路由表误指 01-个人中心） | 轻微 | 3 |
| 帮助中心 | help.html | 04-个人中心/21-帮助中心.md（路由表误指 05-侧边栏） | 严重 | 4 |
| 侧边栏/TabBar/页脚 | common.js | 05-侧边栏/01-侧边栏.md | 严重 | 10 |
| 博客 | blog.html | 06-站点内容/01-博客.md | 严重 | 5 |
| 网站地图 | sitemap.html | 06-站点内容/02-网站地图.md | 严重 | 4 |
| （跳过）消息通知 | notification.html | 04-个人中心/16-消息通知.md | — | — |

**统计**：35 项（34 页 + 侧边栏组件）中 严重 19、轻微 15、一致 1、缺失 0；页面级差异合计 174 条，另有映射层问题 8 条（见第二节）。

## 二、映射层问题（路由表 / 文件存在性）

| # | 类型 | 描述 | 证据 | 建议修改 |
|---|---|---|---|---|
| M1 | 核对结果 | 原型目录实有 html **35 个**，全部在路由表登记，**没有未登记的 html**；路由表登记的 35 个原型文件与 41 份 PRD 文件均存在；34 份 PRD 文内 `原型页面` 字段写 `prototype/consumer/<file>.html`，文件名全部正确 | `ls consumer/*.html`；各 PRD 第 15 行 | 无需修改 |
| M2 | 统计不符 | 「路由汇总统计」页面总数 = 36，实际 html = 35；36 是把 `common.js` 侧边栏组件也计为一页，表内未说明（“已建原型页面 35”与实际一致） | 路由汇总统计表 | 改为“页面总数 35（另含 1 个共享导航组件 common.js）” |
| M3 | 统计过时 | “PRD 文档数 56（28 组 Type-1+Type-2 双文档）”与段首“双类型 PRD 拆分 `_业务逻辑.md`+`_页面实现.md`”说明已过时：2026-11-03 已收敛为单文档，实际为 **41 份**单文档 | `find 05-消费端 -name '*.md'` 共 41 份；同文件末尾“单文件收敛”注记 | 改为“PRD 文档数 41（单文档）”，删除双类型拆分说明 |
| M4 | 统计自相矛盾 | 段首写“5 个业务模块 + 侧边栏”，汇总写“7（6 个业务模块 + 侧边栏）”；实际目录 00~06 共 7 个（登录注册/首页/全部商品/我的订单/个人中心/侧边栏/站点内容） | 段首说明 vs 汇总统计 | 统一为“6 个业务模块 + 侧边栏组件 = 7” |
| M5 | 映射错误 | 我的收藏/足迹历史/帮助中心 映射到 `05-侧边栏/01-侧边栏.md`，使用管理/权益核销单详情 映射到 `04-个人中心/01-个人中心.md`；实际已有独立 PRD 18/19/21/20/17 | 路由表“四、个人中心”最后 5 行 | 改指 `04-个人中心/18-我的收藏.md`、`19-足迹历史.md`、`21-帮助中心.md`、`20-使用管理.md`、`17-权益核销单详情.md` |
| M6 | 备注与原型不符 | 登录“手机/微信快捷登录”（实为邮箱+密码）；我的订单“全部/待支付/已完成”（实为全部/待付款/已支付/已完成+归档恢复）；代理申请“申请表单+FAQ”（无 FAQ）；推荐代理“发展奖励记录”（无此区）；代理权益“等级权益/推荐人/升级进度”（无等级与升级）；博客“5 分类筛选/6 篇三语/手风琴/空态”（静态 6 卡）；网站地图“五组…法务”（实为 6 组）；博客/网站地图“页尾支持列”（实为页脚底栏） | 各页详见第三节 | 按第三节原型实况更新备注 |
| M7 | 用户旅程断点 | 推广商品/推荐代理/推广订单/佣金明细/代理权益 5 个子页在代理中心、个人中心、侧边栏均**无入口**，只能从网站地图进入；代理中心把推广商品/订单做成页内 Tab；个人中心“代理”菜单无论状态一律进 agent-center | agent-center.html 页内 href 仅 product-detail；profile.html `act==='agent-apply'` → agent-center.html | PRD 08 明确子页入口；建议原型补链 |
| M8 | 范围描述不准 | 侧边栏 PRD 1.2/7.3 “35 个消费端页面经 common.js 六列栅格统一渲染页脚”；login/register 为 `data-standalone`，不渲染侧边栏/顶栏/页脚，实际 33 页 | login.html/register.html `<body data-standalone>`；common.js `boot()` | 改为“除登录/注册外 33 页” |

## 三、逐页差异清单

### 登录（login.html ↔ 00-登录注册/01-登录.md）
一致性：严重 ｜ 差异 7 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | 缺失 | 原型拦截两类账号：已注销（`acc.anonymized===true`，提示“该账号已注销…原邮箱可重新注册为全新账号”）与已封禁（`acc.banned===true`，提示“账号已被限制…请联系客服”），均保持未登录；PRD 无此规则，9.1 状态枚举也无 banned/closed | login.html 提交回调 `if (acc && acc.anonymized === true)` / `if (acc && acc.banned === true)`；PAGE_TEXT.closed/banned | 3.1 业务规则；9.1 状态枚举 | 新增 BR「注销账号拦截」「封禁账号拦截」及提示文案；9.1 增补 banned/closed 前置判定（或注明来源 TDB.accounts） |
| 2 | PRD多写 | PRD BR-05「连续失败 5 次锁定 30 秒」及 9.1 `locked` 状态，原型无失败计数/锁定 | login.html 提交回调无计数逻辑（任意密码即成功） | 3.1 BR-05；7.5；9.1 `locked` | 原型无此能力：标注为“后端规则/原型未实现”，或删除 locked 态 |
| 3 | PRD多写 | PRD BR-02 密码 6-20 位、禁单一重复字符；原型仅校验必填（`pwd_required`） | login.html `if (!pwd) setFieldError(... 'pwd_required')` | 3.1 BR-02；7.1 密码行 | 改为“前端仅必填校验；长度/复杂度由服务端认证”或标注原型未实现 |
| 4 | 冲突 | PRD BR-06 登录成功回跳来源页；原型成功后固定跳 `index.html` | login.html `setTimeout(... 'index.html', 600)` | 3.1 BR-06；7.5 | 按原型：成功统一跳首页；来源回跳列为待建 |
| 5 | 冲突 | PRD BR-11「忘记密码跳转找回流程」；原型点击仅 toast“请通过『邮箱重置密码』找回账号：我们会向注册邮箱发送重置指引”，无跳转页 | login.html `#forgotLink` click → `FY.toast.show(pt('forgot'))` | 1.2 忘记密码；3.1 BR-11 | 改为“toast 提示邮件重置流程，无独立找回页” |
| 6 | PRD多写 | BR-07 游客订单归并，原型无任何游客标识/归并逻辑 | login.html 全文无 | 3.1 BR-07；7.5 | 标注后端规则/原型未体现 |
| 7 | 冲突（路由表） | 路由表备注“手机/微信快捷登录”，原型与 PRD 均为邮箱+密码登录 | login.html `#emailInput`/`#pwdInput` | FuloMa目录路由.md 消费端一、登录行 | 路由备注改为“邮箱+密码登录、记住我、忘记密码(toast)、三语切换” |

### 注册（register.html ↔ 00-登录注册/02-注册.md）
一致性：轻微 ｜ 差异 3 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | 冲突 | PRD BR-07 “注册成功后引导登录”；原型注册成功直接 `FY.auth.login()` 自动登录，toast“注册成功，欢迎加入 FuloMax！”后跳 `index.html` | register.html 提交回调 `FY.auth.login({...}); ... 'index.html'` | 1.2 登录衔接；3.1 BR-07；7.5；9.1 `created` 说明 | 改为“注册成功即自动登录并跳首页”，9.1 created→logged_in |
| 2 | PRD落后 | PRD 仅写“长度+组合规则”；原型明确：8-20 位且同时含字母与数字（`pwd_invalid`），强度三档=长度≥8/含字母/含数字计分 | register.html `pwd.length < 8 \|\| pwd.length > 20 \|\| !/[A-Za-z]/ \|\| !/\d/`；`strengthScore()` | 3.1 BR-04；7.1 密码行 | 写明 8-20 位、字母+数字必含；强度计分口径；未勾协议时按钮置灰 `is-off` 且 toast |
| 3 | 缺失（跨页） | 注册页无邀请码字段、不解析 `?ref=`/邀请参数，邀请有礼的“被邀请人注册绑定”在原型中无落点 | register.html 元素 id 仅 email/pwd/confirm/agree；全文无 invite/ref | 3.1（无邀请绑定规则）；与 04-个人中心/14-邀请有礼 关联 | 在 PRD 中明确邀请关系如何绑定（链接参数自动绑定 or 不支持），与 14-邀请有礼 口径一致 |

### 首页（index.html ↔ 01-首页/01-首页.md）
一致性：严重 ｜ 差异 8 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | PRD多写 | 原型无“卖点条”（秒到账/电子卡密/安全支付/限时开领） | index.html `<main>` 仅 `#fxHero`、`#homeCatChips`、`#homeSections` | 1.2 卖点条；7.1；7.8 | 删除卖点条，或标注未实现 |
| 2 | 冲突 | PRD“Hero 四 CTA（去购物/玩游戏/礼品/钱包）”；原型为 4 帧轮播（5s 自动+指示点），每帧 2 个按钮：①立即选购/游戏充值 ②立即选购(giftcard)/查看礼品卡(epin) ③前往钱包/立即选购 ④优惠券礼包帧：立即领取（打开领券弹窗）/查看全部（coupons.html） | index.html `heroFrames()`、`startHeroTimer()` 5000ms | 1.2 Hero；7.2；7.8 | 按原型改为 4 帧轮播及各帧 CTA 与目标 |
| 3 | PRD多写 | 原型无运营 Banner 区（BR-06） | index.html 全文无 banner 区块 | 1.2；3.1 BR-06；7.3 | 删除或合并到 Hero 轮播描述 |
| 4 | 缺失 | 分类 chips（全部商品/游戏充值/礼品卡/会员订阅，带数量徽标，跳 products.html?cat=）PRD 未写 | index.html `renderChips()` CHIP_META | 7（无此区） | 新增“分类导航 chips”小节，含三级数据源回退 |
| 5 | 冲突 | 商品区块取数：原型三级回退——①站点商品 `FY.db.siteProducts()` 分 3 组（游戏充值/礼品卡/会员订阅）②平台端「页面配置」`fy_home_page_cfg`（分区名称/来源 cat\|manual/displayCount）③地区目录 6 区：新品上架/热门精选/游戏充值/礼品卡/电子卡密/直充；PRD 写死 6 区“新品上市/游戏充值/热门游戏/充值卡/代金券/礼品卡”及 phone/voucher 分类 | index.html `renderSections()`、`SECTION_META`、`siteProductPool()` | 1.2 商品区块；3.1 BR-02；7.4 | 按原型重写 BR-02：三级数据源与各自分区，删除 phone/voucher；空分区隐藏、全空显示 `empty_products_title` |
| 6 | 冲突 | 下架商品：原型站点商品 status=off/platformOff 仍展示并打“已下架”标签；PRD BR-08 “仅 on-sale 展示” | index.html `siteProductPool()` `tag: off ? FY.t('off_shelf')` | 3.1 BR-08 | 改为“下架商品保留展示+已下架标签，详情不可购买” |
| 7 | 冲突/PRD落后 | 领券：原型为“首页弹窗(popup)+悬浮礼包(float)+轮播帧(carousel)”三入口，券有 `limit` 每人限领/`total`/`left`；状态含“已达限领”；弹窗有“一键领取全部/暂不需要(当日不再弹)/查看我的优惠券”；弹窗频率由平台配置 `fy_home_entry_cfg`（popupEnabled、frequency=every/daily/once、giftEnabled）；**领取不校验登录**。PRD 仅写 grab/claimed/soldout 且“未登录领取引导登录” | index.html `CLAIM_SEED`、`doClaim()`（无 isLogin）、`entryCfg()`、`closeCpm(true)` popupClosedOn、`claimAllCpm()` | 1.2 领券浮层；3.1 BR-09；7.5；9.1 | 重写领券章节：三入口、限领规则、弹窗频率配置、一键全领；登录要求按原型（不校验）或明确为待定 |
| 8 | PRD多写 | 首页无“客服弹窗（Twitter/X、WhatsApp、Email 复制）”，index.html/common.js 均无 WhatsApp | grep WhatsApp 仅命中 agent-promote/agent-referral/invite | 1.2 客服弹窗；3.1 BR-07；7.6 | 删除，客服入口改指侧边栏“客服服务”页 |

### 全部商品（products.html ↔ 02-全部商品/01-全部商品.md）
一致性：严重 ｜ 差异 8 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | 冲突 | 排序：原型 4 种（综合/销量/价格从低到高/价格从高到低），无“最新上架” | products.html `renderChips()` sorts 数组 | 1.2 排序 5 种；3.1 BR-03；7.1 | 改为 4 种，删除最新上架 |
| 2 | PRD多写 | 无“交付形态”筛选与卡片交付标签（即时发码/直充到账/代送礼品） | products.html `productCard()` 仅图/名称/品牌/价格/标签/收藏 | 1.2；3.1 BR-04；7.1 交付形态行；7.2 | 删除或标注未实现 |
| 3 | 冲突 | 卡片无“立即购买”按钮，点击整卡进入商品详情（`product-detail.html?id=`）；PRD BR-01“商品卡立即购买直连订单确认页” | products.html click 委托 `[data-product-id]` → product-detail | 3.1 BR-01；7.2 操作列；7.5 | 改为“点卡进详情，详情页购买” |
| 4 | PRD多写 | 无网格/列表视图切换、无优惠券 Banner（?coupon= 8 秒）、无售罄遮罩、无库存展示 | products.html 全文无 view/coupon/stock | 1.2 视图切换/优惠券 Banner/售罄遮罩；BR-05/06/08；7.3 | 删除或标注未实现 |
| 5 | 缺失 | 卡片收藏心形按钮（`FY.favorite.toggle`，写 `fulomax_favorites`，不校验登录，toast 已收藏/已取消收藏） | products.html `[data-fav]` 处理；common.js `FY.favorite` | 7.2 收藏标识（标“待业务确认”） | 写明收藏交互、存储与登录要求（原型游客可收藏） |
| 6 | 冲突 | 搜索匹配：原型对 name+brand+desc 小写包含、250ms 防抖；PRD 为 nameZh/nameEn/categoryZh/categoryEn | products.html `filtered()` | 3.1 BR-07；7.1 | 按原型改匹配字段 |
| 7 | 缺失 | URL 参数：`?cat=`（仅 game/giftcard/epin/topup）、`?ids=`（首页配置分区指定商品集合）、`?q=`、`?focus=search`；分页每页 12；数据源“站点商品优先→地区目录回退”，站点模式分类 chip 仅显示有货分类；点卡时记录搜索历史 | products.html DOMContentLoaded、`PAGE_SIZE=12`、`loadItems()`、`FY.search.addHistory` | 7.1/7.2（未写） | 补充参数协议、分页大小、数据源回退与搜索历史 |
| 8 | 缺失 | 下架商品展示“已下架”标签；页面守卫 `guardConsumer(true)`：游客可浏览，闭店/封禁账号整页拦截（“商城已关闭”“账号受限”） | products.html `siteProductPool()`；common.js `FY.tenant.guardConsumer` | 3.1 BR-02“on-sale”；8 异常 | 补充下架展示、闭店/封禁拦截 |

### 商品详情（product-detail.html ↔ 02-全部商品/02-商品详情.md）
一致性：严重 ｜ 差异 8 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | PRD多写 | 详情页无“下单要素表单”（收件邮箱/账号/区服/角色/手机号/收件人套装、depends_on、presence、联系邮箱），页面仅规格+数量+合计+立即购买 | product-detail.html 购买卡 `.fx-buy` 仅 `#skuGrid`、`#qtyVal`、`#buyNowBtn`；脚本无 field/element 渲染 | 1.2 下单要素表单；3.1 BR-02~BR-07、BR-11；7.3；9.1 ready 条件 | 将要素表单章节移至实际承载页（见订单确认）或标注“原型未实现”；BR-07 校验改为仅 SKU 可用+闭店/下架/封禁 |
| 2 | 冲突 | 价格优惠：原型为站点统一促销 `PROMO_RATE=0.15`，展示促销价+划线原价+“限时 15% OFF”标签，规格卡同样按 15% 折算；PRD 为“每规格独立算最优券、券标签悬浮券码” | product-detail.html `PROMO_RATE`、`applyPromo()`、`renderBuy()` `dtl_promo_tag` | 1.2 规格网格；3.1 BR-15；7.2 | 改为“站点促销折扣（演示 15%，生产读 promotions）”，删除最优券/券标签 |
| 3 | 冲突 | 手续费：原型“支付手续费（预估 3%）”= 折后金额×3%；PRD 为 Stripe 2.9%+$0.30 | `PAY_FEE_RATE = 0.03`、`calcPayFee()`、`dtl_pay_fee` | 1.2 合计区；3.1 BR-16；7.4 | 改为预估 3%（生产读 paymentChannels），注记改为“商品金额/优惠减免/支付手续费/合计”四行明细 |
| 4 | 冲突 | checkout 暂存结构：原型写 `fulomax_checkout`={productId,name,spec,price(促销价),originalPrice,qty,image,promoRate,items[],totalAmount,totalQuantity}，无 sku_id/element_values | `writeCheckoutAndGo()` | 3.1 BR-08 | 按原型字段改写 BR-08 |
| 5 | 缺失 | 购买卡“平台商品字段”行：商品编号/地区·币种/上架状态/支持语言；“当前地区定价 · 旗帜+地区码” | `renderBuy()` `#platformMeta`、`#buyRegion` | 7.1 | 补充展示字段 |
| 6 | 缺失 | 购买拦截：闭店（按钮文案变“本站点已闭店，暂不可下单”并禁用）、商品下架（按钮变“已下架”）、规格 off（toast“该规格暂不可购买”）、封禁账号；游客可购买（`guardConsumer(true)`）；商品不存在 toast 后 800ms 回列表；进入即写足迹 `FY.history.add` | `renderBuy()` closed/itemOff；`#buyNowBtn` handler；`loadFromURL()` | 8 异常；7.4 | 补充上述异常分支与足迹写入 |
| 7 | 冲突 | 匿名供应商名称原型固定显示英文 `Marketplace Seller`（三语不切换），副标“平台卖家 · 由商城统一履约”；档案弹窗只要 `s.code` 有值就展示编码（匿名也显示），PRD 要求“编码仅实名展示”“三语平台卖家” | `resolveSupplier()` name='Marketplace Seller'；`openSupplierModal()` `if (s.code) rows.push` | 3.1 BR-13、BR-14 | 二选一：原型修正，或 PRD 记录当前行为；建议在 PRD 标注差异并提原型缺陷 |
| 8 | 冲突 | 1.2 描述“数量 1-99、减按钮≤1 禁用”与原型一致；但“相关推荐”原型为横滑+分页器，空态文案“暂无相关推荐/该站点暂未上架同品类商品”，无“去逛全部商品”按钮（仅头部“更多”） | `renderRelated()`、`renderRelatedPage()`、`dtl_related_empty` | 7.6 | 空态文案与按钮按原型修正 |

### 供应商店铺（supplier-shop.html ↔ 02-全部商品/03-供应商店铺.md）
一致性：轻微 ｜ 差异 3 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | PRD落后 | 统计区原型 3 项：在售商品/商品总数/服务评分；PRD 写 2 项 | supplier-shop.html `#statOnSale`、`#statTotal`、`#statRating` | 1.2 统计 2 项 | 改为 3 项 |
| 2 | 冲突 | 匿名供应商原型同时隐藏“履约方式(supplyMode)”、编码、入驻时间；PRD 仅写编码与入驻时间隐藏，7.1 供给模式无匿名条件 | `renderHero()` `if (!isAnon() && supplier.supplyMode)` | 3.1 BR-09；7.1 供给模式行 | BR-09 增补“供给模式匿名隐藏” |
| 3 | PRD落后 | 排序原型为下拉 4 项：综合排序(默认)/价格从低到高/价格从高到低/销量优先；PRD 写“3 种”；空态带“全部商品”按钮，404 文案“未找到该供应商店铺，可能已退出平台。” | `#sortSelect` options；`#shopEmpty` | 1.2 排序 3 种；7.2；7.3 | 改为 4 种（含综合默认）；补空态按钮与文案 |

### 我的订单（orders.html ↔ 03-我的订单/01-我的订单.md）
一致性：严重 ｜ 差异 8 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | 冲突 | 订单 8 态枚举不一致：原型 `pending(待支付)/paid/fulfilling(履约中)/fulfilled(已履约)/completed/refunding(退款中)/refunded/closed(已关闭)`；PRD 为 `pending_payment/paid/delivered/completed/cancelled/disputing/refunding/refunded`（无履约中，有争议中，取消叫 cancelled） | orders.html `var F1`、`LEGACY`；common.js `FY.orders.STATUS`/`_normalize` | 9.1；9.2；9.3 | 9.1 改为原型 8 态并列出旧值映射（pending_payment→pending、delivered→fulfilled、cancelled→closed、dispute→refunding） |
| 2 | 冲突 | 状态流转：原型 `NEXT` = pending→paid/closed；paid→fulfilling；fulfilling→fulfilled；fulfilled→completed；completed→refunding（申请售后）；refunding→refunded。售后只能从 completed 发起；撤销售后回到 completed（common.js `withdrawDispute`）。PRD 写 paid/delivered 均可发起争议、撤销争议回 paid、争议→退款中两段 | orders.html `var NEXT`；common.js `openDispute()` 要求 `status==='completed'`、`withdrawDispute()` → completed | 9.2 状态流转图；9.3 | 按原型重画状态图 |
| 3 | 冲突 | Tab 归集：原型 已支付=paid+fulfilling+fulfilled；已完成=completed+refunding+refunded+closed（售后态归入已完成 Tab，非“仅全部”）；归档 Tab 仅在有归档单时出现，名“恢复订单” | orders.html `TAB_GROUPS`、`renderTabs()` | 3.1 BR-02、BR-08；9.1 归集列 | 改 BR-02/BR-08 |
| 4 | 冲突 | 操作按钮映射：pending→去支付(弹窗)/取消订单(二次确认)；paid→开始履约*；fulfilling→履约成功*；fulfilled→确认收货/再次购买；completed→申请售后(跳 `aftersale.html?order=`)/再次购买；refunding→退款完成*；所有→查看详情；终态(completed/refunded/closed)→删除订单(=归档，可恢复)。（*为演示用状态推进按钮）PRD 写“已支付→联系客服；争议中→撤销争议”，原型列表无联系客服/撤销争议按钮 | orders.html `actionsHtml()`、`handleAction()` | 1.2 状态动作；3.1 BR-07；7.3 操作区 | 按原型改映射；注明演示按钮生产由系统驱动；删除订单=归档语义写入 BR-14 |
| 5 | 缺失 | 列表内支付弹窗：订单号/支付金额/币种、支付方式 Stripe/PayPal/Visa/Mastercard、“仅支持 USD 国际支付”、模拟支付失败勾选 | orders.html `PAY_METHODS`、`openPay()` | 7（无） | 新增“列表支付弹窗”小节 |
| 6 | 冲突 | 详情跳转：原型 `order-detail.html?id=` URL 传参，仅“查看详情”按钮跳转（非点卡头/商品区），不写 `fulomax_view_order`；再次购买跳 `product-detail.html?id=` | `handleAction` case 'detail'/'rebuy' | 3.1 BR-10；7.5 | 改为 URL 参数，入口为“查看详情”按钮 |
| 7 | 缺失 | 订单范围：仅商城单（`MALL_TYPES=['mall']`），0 USD 企业权益核销单走“使用管理”；每页 5 条；搜索框提示“订单号/商品名称”（无规格） | orders.html `MALL_TYPES`、`PAGE_SIZE = 5`、`#fySearch` placeholder | 3.1 BR-01、BR-04 | 补充订单类型过滤、分页大小，BR-04 去掉规格 |
| 8 | PRD落后 | 卡片终态显示锁图标；加载骨架屏（300ms）→ 失败态“订单加载失败/请检查网络后重试/重试” | `renderList()` fa-lock；`loadData()`、`#fySkeleton` | 7.3 | 补充骨架屏与终态锁标识 |

### 订单确认（order-confirm.html ↔ 03-我的订单/02-订单确认.md）
一致性：严重 ｜ 差异 8 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | 冲突 | 接收信息：原型“收货邮箱*”必填（格式校验）、“手机号（选填）”仅格式 `^\+?[0-9 \-]{6,15}$`；PRD 写“邮箱与手机号至少一项”“手机号按地区规则校验” | order-confirm.html `validateForm()`；`#fyEmail` 标 `*`、`oc_optional` | 1.2；3.1 BR-03、BR-04；7.1 | 改为邮箱必填、手机号选填（通用格式，用于订单通知） |
| 2 | 冲突 | 支付国家：原型 10 个（HK/MO/JP/KR/ID/MY/PH/TH/VN/SG），默认取站点地区，未知回退 HK；PRD 写 17 国（美/加/英/德/中国大陆/…/巴西/其他） | `COUNTRY_LIST`、`selectedCountry` 初始化 | 3.1 BR-15；7.4 | 按原型改为 10 个 APAC 国家/地区 |
| 3 | 冲突 | 渠道与费率：原型按国映射，费率为纯百分比无固定费：Wallet Balance 0、Stripe Card 3%~3.5%、Alipay HK/WeChat Pay HK 2.5%、PayPay 3.5%、LINE Pay 3%、Kakao/Naver 3%、GoPay/OVO 4%、Touch n Go 3%、Boost 3.5%、GCash 4%、PayMaya 3.5%、PromptPay 3%、TrueMoney 3.5%、MoMo 4%、ZaloPay 3.5%、PayNow 2.5%；无 PayPal/Visa/MC。PRD：Stripe/Visa/MC 2.9%+$0.30、PayPal 3.4%+$0.39、本地钱包 0.5%~2.5% | `COUNTRY_PAY_MAP`、`calcPayFee()`、`formatFee()` | 3.1 BR-17；7.5 | 按原型渠道×费率表重写 BR-17（手续费=(原价小计−促销−券)×费率） |
| 4 | 冲突 | 游客与余额：原型未区分登录态，余额支付始终展示（默认选中 `payMethod='balance'`），余额不足置灰+“余额不足，请选择其他支付方式”并回退首个可用渠道；PRD BR-18“游客不展示余额支付” | `renderPayOptions()` mapDisabled；全文无 isLogin | 3.1 BR-10、BR-18；7.4 | 记录原型行为（或标原型缺陷）；默认渠道=余额 写入 |
| 5 | 缺失 | 价格明细原型 5 行：商品金额（原价）/商品促销（来自详情 15% 促销）/优惠券折扣/支付手续费（金额+费率%）/应付金额；PRD 无“商品促销”行 | `renderPrice()` `oc_row_promo` | 7.5 | 补“商品促销”行及计算链 |
| 6 | 冲突 | 优惠券：原型为页内固定 4 张（FMWELCOME10 10%封顶$5 / FM5OFF50 / FM15OFF120 / FMGAME3 游戏专享），不满足门槛/范围置灰“未达使用门槛，不可用”，与用户券包 coupons.html 不联动；无“未使用+有效期”判断 | `var COUPONS`、`couponDiscount()`、`renderCouponOptions()` | 3.1 BR-08 | 写明原型券源与判定（门槛+范围），券包联动列为待建 |
| 7 | 冲突 | 提交：原型无库存二次校验/可售校验/余额二次校验；校验闭店（“当前商城已闭店，暂不可下单”）、封禁（“账号受限，暂不可下单”）、无商品（toast 后 800ms 回 products）；提交后新建 pending 订单（含 originalAmount/promoDiscount/couponDiscount/payFee/payMethod/country/shippingEmail/shippingPhone），写 `fulomax_pending_order`/`fulomax_pay_channel`，跳 `payment-processing.html?id=` | `submitOrder()`、`createPendingOrder()` | 3.1 BR-06、BR-07、BR-10、BR-14；7.6 | 按原型改提交校验清单；BR-06/07 标为后端 |
| 8 | 缺失 | 页面结构：顶部三步条（确认订单→安全支付→完成）；商品清单支持删除单项（“已移除：{name}”）与分页；“返回修改/继续添加”均跳 products.html；下单要素字段也未在本页出现（与商品详情 PRD 描述的要素表单均无落点） | `renderSteps()`、`deleteItem()`、`#fyGoodsPager` | 7.2 | 补充三步条、删除与分页；明确下单要素表单承载页 |

### 支付处理（payment-processing.html ↔ 03-我的订单/04-支付处理.md）
一致性：严重 ｜ 差异 6 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | 冲突 | 取消/超时出口：原型取消（二次确认“取消后订单将被关闭”）与超时均置 `closed`，toast 后跳 `orders.html?tab=closed`，**不进支付结果页**；PRD BR-10 回退“已取消”、BR-11/12 跳支付结果（失败） | payment-processing.html `doCancel()`、`startCountdown()` → `closeOrder('closed')` + `orders.html?tab=closed` | 3.1 BR-10、BR-11、BR-12；7.2；7.5；9.1 failed | 改为“取消/超时 → 订单 closed → 回我的订单”；仅支付成功跳结果页 |
| 2 | PRD落后 | 支付时限原型 15 分钟（`COUNTDOWN_SECONDS = 15*60`），文案“请在 {time} 内完成支付，超时订单将自动关闭”；PRD 未给出时长 | `COUNTDOWN_SECONDS` | 3.1 BR-04 | 写明 15 分钟 |
| 3 | 冲突 | 支付密码：原型无论余额还是在线渠道都要求输入 6 位密码（`otpValue().length !== 6` 即拦截）；PRD 写“仅余额支付需密码、在线支付以渠道侧验证” | `doPay()` | 3.1 BR-07、BR-08；7.2 | 按原型：所有方式均 6 位密码（或标原型缺陷） |
| 4 | 缺失 | 支付方式确定顺序：`fulomax_pay_channel` 透传 > 订单 payMethod > 余额是否充足；非余额方式需“三重过滤”（paymentRouting 国家+币种 active → merchantPaymentSettings 商户开关 → payChannels 主/备渠道健康度），不通过回退余额或首个可用渠道 | `getAvailablePayMethods()`；DOMContentLoaded 支付方式决定逻辑 | 3.1 BR-05；7.1 支付方式行 | 新增“支付渠道三重过滤与回退”规则，注明数据源 |
| 5 | 冲突 | 无订单：原型 toast“No pending order found/未找到待支付订单”后 900ms 自动跳 orders.html；状态非 pending 同样 toast“订单状态已变化”后跳 orders.html；闭店则禁用确认/取消按钮并提示 | DOMContentLoaded 分支 | 3.1 BR-02、BR-03；7.3 | 补充自动跳转与闭店禁用 |
| 6 | PRD落后 | 成功写 `fulomax_payment_result={orderId,status:'paid'}` 后跳 `payment-result.html`（不带 URL 参数）；余额不足在提交时 toast 拦截 | `doPay()` | 3.1 BR-06、BR-12 | 补充结果传递方式 |

### 支付结果（payment-result.html ↔ 03-我的订单/05-支付结果.md）
一致性：轻微 ｜ 差异 4 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | 冲突 | 第二态含义：原型 `pending`=“待付款”（时钟图标，提示“订单尚未完成支付，可前往订单详情继续支付”），**无处理中轮询**；PRD 为“处理中（渠道回调延迟）自动轮询至终态、无操作按钮” | payment-result.html `isPending`、`hint_pending`；全文无 setInterval | 1.2 轮询刷新；3.1 BR-05、BR-11；7.1；7.3 处理中态；9.1 pending | 改为“待付款”态（有查看订单/继续购物按钮），删除轮询 |
| 2 | 冲突 | 结果来源：原型读取 `fulomax_payment_result`（读取即清除，防刷新残留），结果状态优先取该记录，缺省回落订单状态；PRD BR-05“以服务端订单状态为准”、BR-10“重复进入结果一致”——原型刷新后即变为“没有可展示的支付结果” | 脚本顶部 `FY.store.remove('fulomax_payment_result')`；`paidStatus` | 3.1 BR-01、BR-05、BR-10 | 按原型描述“一次性结果记录”，或标注生产改为按订单号反查 |
| 3 | 冲突 | 失败判定：原型仅 `closed` → “支付失败”，提示“订单已关闭，如已扣款请联系客服”；PRD 写“待付款/已取消/渠道失败→失败” | `closed_fail`、`hint_closed` | 3.1 BR-03；9.1 failed | 失败=closed；待付款单独成态 |
| 4 | 冲突 | 无结果态：原型显示“没有可展示的支付结果”，隐藏“查看订单”，仅“继续购物”；PRD BR-04“引导返回订单列表” | `if (!result \|\| !orderId)` 分支 | 3.1 BR-04 | 改为仅“继续购物” |

### 订单详情（order-detail.html ↔ 03-我的订单/03-订单详情.md）
一致性：严重 ｜ 差异 8 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | 冲突 | 详情页使用 **F1 10 态**：PENDING_PAY 待支付/PENDING_ALLOC 待分配/PENDING_DELIVERY 待交付/DELIVERING 交付中/COMPLETED/ALLOC_FAILED 分配失败/FAILED 交付失败/REFUNDING/REFUNDED/CANCELLED；PRD 9.1 为 8 态（pending_payment/paid/delivered/completed/cancelled/disputing/refunding/refunded）。且与列表页 8 态（pending/paid/fulfilling/fulfilled/…/closed）也不同，经 LEGACY 映射 paid→PENDING_ALLOC、fulfilling→PENDING_DELIVERY、fulfilled→DELIVERING、closed→CANCELLED | order-detail.html `var F1`、`LEGACY`；orders.html `var F1` | 9.1；3.1 BR-03 | PRD 需定义“列表 8 态 ↔ 详情 10 态”映射，或推动原型统一；最少在 9.1 列出详情 10 态 |
| 2 | 冲突 | 详情状态流转 `NEXT`：PENDING_PAY→PENDING_ALLOC/CANCELLED；PENDING_ALLOC→PENDING_DELIVERY/ALLOC_FAILED；ALLOC_FAILED→PENDING_ALLOC(重试)/REFUNDING(申请退款)；PENDING_DELIVERY→DELIVERING；DELIVERING→COMPLETED/FAILED；FAILED→REFUNDING；COMPLETED→REFUNDING(申请售后)；REFUNDING→REFUNDED。无“确认收货”“撤销争议” | `var NEXT`、`actionsHtml()` | 3.1 BR-10；7.4 动作栏 | 按原型改动作映射：待支付→去支付/取消订单；分配失败→重试分配/申请退款（确认“1-3 个工作日退回原支付渠道”）；交付失败→申请退款；已完成→申请售后/再次购买；（其余为演示按钮） |
| 3 | 冲突 | 卡密保护：原型三级 L0 隐藏→“查看卡密”L1 脱敏（首尾段保留、不可复制）→“二次验证查看”输入**账户密码**→L2 明文 60 秒后自动回落 L1（toast“查看超时，卡密已自动隐藏”）；PRD 写“支付密码验证” | `maskCode()`、`startL2()` `L2_TTL=60`、`code_verify_tip` | 3.1 BR-06；7.3 | 改为账户密码二次验证、明文 60 秒 TTL、L1 不可复制 |
| 4 | 冲突 | 卡密可见态：原型 `CODED=['DELIVERING','COMPLETED','REFUNDING','REFUNDED']`；PRD 9.1 写 paid 否、delivered/completed 是、退款态“—” | `var CODED` | 3.1 BR-05；9.1 可见卡密列 | 按原型修正（退款中/已退款仍可见） |
| 5 | PRD多写 | 原型无支付倒计时、无核销有效期/逾期提示、无售后会话（追加留言/平台自动回执）、无确认收货/撤销争议按钮；时间线已隐藏 | order-detail.html 全文无 countdown/核销/message | 1.2 支付倒计时、售后会话；3.1 BR-08、BR-09、BR-12；7.3 核销期 | 删除或移至售后页（售后会话在 aftersale.html） |
| 6 | 缺失 | “售后详情”卡：有关联售后单时展示售后单号/类型（退款/换货）/金额/申请时间/原因/描述 + 售后状态徽标（审核中/待补材料/审核通过/退款中/已退款/已驳回）+ 跳 `aftersale.html?order=` | `renderAfterSale()`、`AS_STATUS` | 7（无此区） | 新增售后详情卡章节与售后 6 态展示 |
| 7 | 冲突 | 订单定位：原型 `?id=` 优先，兼容 `?no=` 与 `fulomax_view_order`；空态“未找到该订单/订单可能已被删除或不属于当前商城”。订单信息区：订单号/状态/创建/更新时间/金额/币种/支付方式（“国际支付（USD）”/“待支付”） | `loadOrder()` `FY.utils.qs('id') \|\| qs('no')`；`renderSummary()` kv 行 | 3.1 BR-02；7.5 | BR-02 改为 id 参数；补订单信息区字段 |
| 8 | 冲突 | 匿名供应商文案原型“平台合作供应商（匿名展示）”，与商品详情“平台卖家/Marketplace Seller”口径不同；实名仅展示 code（有值）+“本商品由供应商提供”，未展示 supplyMode | `renderSupplier()` | 3.1 BR-15 | PRD 记录本页实际文案，并在 02-商品详情 BR-13 注明跨页文案不一致 |

> 附注（原型内部风险）：orders.html 状态叠加层 `fuloma_order_v2` 与 order-detail.html `fuloma_order_f1_v1` 不共享，列表中推进的状态在详情页不可见，建议原型侧统一。

### 售后服务（aftersale.html ↔ 03-我的订单/06-售后服务.md）
一致性：严重 ｜ 差异 7 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | 冲突 | 售后单状态机：原型按类型分两套——**协商类**（type=dispute“售后申请（协商类）”）：pending 待受理→negotiating 协商中→reported 已上报平台→refunding 平台退款中→resolved 已解决/closed 已关闭；**退款类**（卡密问题/退款申请/其他）：pending 待审核→approved 已通过/rejected 已拒绝→reported 已上报→refunding 退款中→completed 已退款/failed 退款失败；另有 withdrawn 已撤销。PRD 9.1 仅 disputing/refunding/refunded/archived 4 态 | aftersale.html `AS_STATUS_LABEL`、`AS_DP_STATUS_LABEL`、`renderRecords()` | 9.1；9.2；9.3；3.1 BR-11 | 按原型重写售后单双状态机（协商类/退款类），终态与徽标色写清 |
| 2 | 冲突 | 撤销：原型仅 `status==='pending'`（待审核/待受理）可“撤销申请”，撤销后工单 `withdrawn`、订单恢复已完成（toast“售后申请已撤销，订单恢复为已完成”）；PRD 为“仅争议中可撤销”、撤销→archived | `if (t.status === 'pending')` 撤销按钮；`data-withdraw` 处理 | 3.1 BR-13、BR-15；9.1 archived | 改为“仅待审核/待受理可撤销”，状态名 withdrawn |
| 3 | 冲突 | 提交后订单联动：原型订单 completed→`refunding`（列表显示“退款中”，common.js 文案“售后服务中”），工单初始 `pending`（待商户审核）；PRD BR-08 “订单已完成→争议中” | 提交回调 `orderOvSetStatus(o.id, 'refunding')`、`status: 'pending'` | 3.1 BR-08；1.2 状态联动 | 改为 completed→refunding，工单 pending |
| 4 | 冲突 | 记录区：原型展示本人所有未撤销工单（任何状态），行内：订单号+状态徽标/商品·原因/审核备注（有值）/金额；操作“撤销申请”（仅 pending）+“查看详情”（跳 `order-detail.html?id=`）；PRD 写“仅争议中/退款中/已退款三类”、单号优先售后单号 | `renderRecords()` | 3.1 BR-11、BR-12；7.2 | 按原型改记录范围与字段（展示订单号） |
| 5 | PRD多写 | 原型无“售后时效”校验，订单下拉仅过滤 completed 且无活跃工单；PRD BR-16 时效内 | `renderOrderOptions()` 过滤条件 | 3.1 BR-16；7.1 订单行 | 删除时效或标注后端 |
| 6 | 缺失 | 去重：已有未撤销工单的订单不出现在下拉；工单写共享存储 `fuloma_aftersale_tickets`（消费端↔商户端↔平台端共用，含 userId/siteId/merchantId/type/reason/desc/evidence/amount/timeline），单号 `AS+时间戳`；副标题承诺“客服 1-3 个工作日内响应” | `asTicketOfOrder()`、ticket 结构、`af_sub` | 3.1 BR-09；12 依赖 | 补充去重规则、工单字段、跨端共享与响应时效；BR-09 单号规则改为原型 |
| 7 | 冲突（跨页） | 订单详情页“售后详情卡”读取另一存储 `fuloma_aftersales_v1` 且状态为 REVIEWING/PENDING_MATERIAL/APPROVED/REFUNDING/REFUNDED/REJECTED，与本页工单状态不一致 | order-detail.html `AS_KEY`、`AS_STATUS` vs aftersale.html `AS_TICKETS_KEY` | 03-订单详情（无）/06-售后服务 9.1 | PRD 统一售后状态口径并要求原型统一存储 |

### 个人中心（profile.html ↔ 04-个人中心/01-个人中心.md）
一致性：严重 ｜ 差异 9 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | PRD多写 | 个人中心无“余额概览（多币种+USD 折算）”区块，仅菜单无钱包卡（钱包在顶栏/侧边栏） | profile.html 主体无 balance 区；仅 `act === 'wallet'` 分支 | 1.2 余额概览；3.1 BR-03、BR-04；7.2 | 删除或迁移至 02-我的余额 |
| 2 | 缺失 | 用户卡：头像（点击打开“编辑资料”弹窗：昵称≥2 字、邮箱）、昵称、等级徽标、邮箱、**会员等级进度条**（按商城订单累计消费对比 `FY.db.memberLevels()` 门槛，显示“距 {n} 还差 {p} 积分/已达最高等级”）；封禁账号顶部红色提示条 | `#pAvatar`→`openEdit()`；`#lvBar`/`#lvPoints`/`#lvNext`；`#bannedNotice` | 7.1 | 补编辑资料、等级进度规则、封禁提示 |
| 3 | 冲突 | 订单快捷四卡：待付款/已支付(待领取)/已完成/退款售后；“退款售后”跳 `aftersale.html`，其余跳 `orders.html?tab=pending_payment\|paid\|completed`；PRD 为“全部/待付款/进行中/已完成” | `#orderGrid` data-tab；点击处理 | 1.2；3.1 BR-12；7.3 | 改四卡定义；另注意 orders.html 仅识别新 8 态 key（`pending_payment` 不被识别，原型缺陷） |
| 4 | 冲突 | 收货管理：原型为单个“收货邮箱”弹窗 + “手机号绑定”弹窗；无多个/默认标记 | `#addrEmailModal`、`#phoneBindModal` | 3.1 BR-05；7.4 | 改为单邮箱+手机号绑定 |
| 5 | 冲突 | 账号安全：原型有“登录密码”（当前/新≥6/确认）与“支付密码”（6 位数字，设置/修改）两项；PRD 写“充值验证：短信/支付密码+免验窗口” | `#loginPwModal`、`#payPwModal` | 1.2 充值验证；3.1 BR-09；7.4 | 用“账号安全”替换“充值验证”，BR-09 移出或标后端 |
| 6 | 冲突 | 设置开关：原型仅“推送通知”一个开关；无短信/深色模式开关 | `#pushToggle` | 1.2 账号设置三开关；3.1 BR-10；7.5 | 改为仅推送开关（与 7.6 通知中台一致） |
| 7 | 冲突 | 退出登录：原型 `FY.auth.logout()` 二次确认“确定退出登录吗？”后清 `fulomax_isLoggedIn`/`fulomax_user`，toast“Bye”，**400ms 跳 login.html**；PRD 1.5 秒跳首页、清 `fulomax_current_user` | common.js `FY.auth.logout` | 3.1 BR-11；7.5 | 改为 400ms 跳登录页、键名 fulomax_user |
| 8 | 冲突 | 菜单结构：账号安全（登录密码/支付密码）→我的服务（使用管理/收货邮箱/手机号绑定/我的收藏/足迹历史/我的优惠券/邀请有礼/分销活动/代理入口）→其他（消息通知/推送通知/关于 FuloMax/退出）。代理入口文案按 `fm_agent_application.status` 显示“代理中心/审核中/重新申请/成为代理”，但**点击一律跳 agent-center.html**；“关于”弹窗含 Version 2.0.0 (20260909)+协议/隐私链接（非页尾） | `#securityMenu`/`#servicesMenu`/`#miscMenu`；`renderAgentEntry()`；`act === 'agent-apply'` → agent-center.html；`#aboutModal` | 1.2；3.1 BR-13、BR-14；7.1 成为代理 | 按原型补菜单清单；BR-14 改为跳代理中心（由代理中心按状态分流）；版本在关于弹窗 |
| 9 | PRD多写/映射 | PRD 9.1“使用码核销态”与 BR-06~08 使用码（8-20 位）：原型个人中心仅有未被调用的 `useCodeModal`（最少 4 位，只 toast），使用管理/核销已拆到 use-management.html / entitlement-detail.html，并有独立 PRD 20/17 | `openUseCode()` 无调用方；`err_code_short` | 1.2 使用管理；3.1 BR-06~08；9.1 | 从本 PRD 删除使用码状态机，改为引用 20-使用管理 / 17-权益核销单详情 |

### 我的余额（balance.html ↔ 04-个人中心/02-我的余额.md）
一致性：严重 ｜ 差异 6 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | 冲突 | 余额区：原型为单张“余额总览”大卡，主值=可用余额+佣金余额，下方三值“可用余额｜佣金余额｜待结算”，眼睛切换脱敏；PRD 为“储值/佣金/待结算三卡并列” | balance.html `.fx-wallet-card`、`renderBalance()` `avail + comm` | 1.2 三卡；3.1 BR-15；7.1 | 改为“总览=可用+佣金(settled)”单卡三值结构 |
| 2 | 冲突 | 统计区：原型 4 项“本月支出/本月收入/冻结金额/累计消费”，冻结金额=待结算佣金（`balanceBreakdown().pending`）；PRD 3 项“累计收入/累计支出/冻结（争议中/处理中资金）” | `renderStats()` | 1.2 统计区；3.1 BR-03、BR-12；7.2 | 按原型改为 4 项及冻结口径 |
| 3 | 冲突 | 充值流程：原型确认后模拟 1.2s **直接入账**（累加 TDB.balances + 写 recharge 流水 status=success，toast“+金额”，同步顶栏余额），无待支付充值订单、无超时关闭；PRD 9.1 pending_pay/credited/closed、BR-09/11 | `doRecharge()` | 3.1 BR-09、BR-10、BR-11；9.1 | 9.1 改为“模拟即时到账”，或标注生产走充值订单（并与平台端 09-用户充值订单 对齐） |
| 4 | 冲突 | 充值参数：快捷档 50/100/200/500/1000/2000；金额>0、单笔上限 20000（“单笔充值金额超出上限”），无最小充值额；支付方式固定两项：信用卡/借记卡（Visa·Mastercard）、PayPal，不随地区变化 | `#quickAmounts`、`parseAmount()`、`amt > 20000`、`#payMethods` | 3.1 BR-04、BR-06、BR-07、BR-08；7.3 | 写明档位、上限 20000、两种固定渠道 |
| 5 | 冲突 | 明细筛选：原型 6 类 chips 全部/充值/消费/佣金/提现/退款，状态仅 processing(处理中)/success(成功)；PRD 为收入/支出两类 | `#txnFilter`、`renderTxns()` | 3.1 BR-13；7.4 | 按原型改筛选与流水状态 |
| 6 | 冲突 | 储值无有效期说明：原型以明细区说明文案“展示本站点储值钱包的充值/消费明细（储值余额无有效期）”呈现，非常驻横幅；空态按钮跳全部商品；未登录显示登录引导卡 | `.fx-txn-note`；`#txnEmpty`；`#loginNotice` | 7.1 口径横幅；3.1 BR-16 | 改描述位置 |

### 客服中心（customer-service.html ↔ 04-个人中心/03-客服中心.md）
一致性：轻微 ｜ 差异 3 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | 冲突 | FAQ 手风琴原型为**单项展开**（展开一项先收起其他所有项）；PRD BR-07 “多项可同时展开” | customer-service.html `bindAcc()` `querySelectorAll('.fx-acc-item.is-open')...remove` | 3.1 BR-07；7.1 | 改为单项展开 |
| 2 | 冲突 | 在线客服：原型不判断工作时间，打开抽屉即发欢迎语+快捷提问 chips（`quickQuestions` 可配），用户发送后 1s 机器人固定答复，再追加“人工客服将于每日 09:00-23:00 跟进，处理结果会发送至您的邮箱”；无 online/bot/offline 三态切换；标题为“{站点名} 在线客服” | `openChat()`、`renderQuick()`、`sendChat()` | 3.1 BR-10、BR-11；7.3；9.1 | 按原型改为“机器人 7×24 + 人工时段说明”，补快捷提问；9.1 标注未实现 |
| 3 | 缺失 | FAQ 搜索无结果空态带“联系在线客服”按钮；未登录显示登录提示条；工作时间文案“人工客服：每日 09:00 - 23:00（时区）；机器人 7×24”取自 platform-info 兜底 | `#faqEmpty [data-open-chat]`、`#loginNotice`、`whZh` | 7.1；7.2 | 补充 |

### 优惠券（coupons.html ↔ 04-个人中心/04-优惠券.md）
一致性：严重 ｜ 差异 6 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | 冲突 | 状态枚举：原型用户券 `unused/used/expired` + 券模板 `terminated`（活动已终止：留在“可使用”Tab 但盖“活动已终止”章、不可用，提示“该券所属活动已终止，不可使用”）；PRD 为 available/used/expired/returned，无 terminated | coupons.html `couponHtml()` `terminated`、`stamp_terminated` | 9.1；3.1 BR-05 | 9.1 改为 unused/used/expired，增补 terminated 叠加态；returned 标为后端规则 |
| 2 | 冲突 | “立即使用”原型直接跳 `products.html`（不携券参数，商品列表亦无券 Banner）；PRD BR-16 “携券 Banner” | `href="products.html"` | 3.1 BR-16；7.2 操作 | 改为直接跳商品列表 |
| 3 | PRD多写 | 原型无“核销规则区”（范围/单券/支付成功核销/退款返还）展示 | coupons.html 全文无规则区 | 1.2 核销规则；7.3 | 删除展示区，规则保留为业务规则（非页面区块） |
| 4 | 冲突 | 数据源：原型券包读 `FY.db.userCoupons()` JOIN `FY.db.coupons()`（站点券），与首页领券 localStorage `fy_claims_v1`、订单确认页内置 4 张券三处互不联动；首页注释“coupons.html 只做券包展示” | coupons.html `myCoupons()`；index.html `CLAIM_STORE_KEY`；order-confirm.html `var COUPONS` | 12 依赖；3.1 BR-06、BR-12 | PRD 明确三处券源关系并标注原型未联动 |
| 5 | 冲突 | 未登录：原型无登录守卫（无 guardConsumer/isLogin），游客进入只看到空券包；PRD BR-01 引导登录 | coupons.html 全文无 guard | 3.1 BR-01 | 记录原型现状或提原型缺陷 |
| 6 | 缺失 | Tab 文案“可使用/已使用/已过期”，支持 `#used`/`?tab=used` 直达；时间行按态显示“有效期至/使用时间/已过期”；空态三套文案（如“可在首页领取福利券，下单后也可能获得新券”）+全部商品按钮 | DOMContentLoaded hash/qs；`timeLine()`；`empty_*` | 7.1；7.2 | 补充 |

### 用户协议（agreement.html ↔ 04-个人中心/05-用户协议.md）
一致性：轻微 ｜ 差异 1 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | 冲突 | PRD BR-02“注册/**登录**页未勾选协议不可提交”；原型登录页无协议勾选框，仅底部链接；只有注册页有勾选前置 | login.html `.fx-auth-legal` 仅链接；register.html `#agreeCb` | 1.2 勾选联动；3.1 BR-02 | 改为“仅注册页勾选前置；登录页仅提供查阅链接” |

（正文九章、版本 v2.0/生效 2026-09-01 与原型一致；“按站点地区展示语言版本”原型实为随全站语言切换三语，属轻微措辞，不计）

### 隐私政策（privacy.html ↔ 04-个人中心/06-隐私政策.md）
一致性：轻微 ｜ 差异 1 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | 冲突 | 同用户协议：BR-02 含“登录页勾选前置”，原型登录页无勾选 | 同上 | 1.2 勾选联动；3.1 BR-02 | 同上 |

### 使用管理（use-management.html ↔ 04-个人中心/20-使用管理.md）
一致性：轻微 ｜ 差异 3 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | PRD落后 | 权益类型原型两种：`goods` 商品权益（0 元权益）与 `balance` **储值余额权益**（金额=储值额，名称“储值余额权益”）；PRD 只写“0 元权益” | use-management.html `productName()`、`amountText()` | 3.1 BR-02、BR-08；7.2 权益金额 | 增补储值余额权益类型与金额口径 |
| 2 | PRD落后 | 副信息 sub 原型已定义：“商品权益/储值余额权益 · 发放活动 {grant.title}”（取 `FY.db.benefits()`）；卡片时间取 claimedAt/completedAt，无则“待领取”；PRD 标“待业务确认” | `renderList()` sub 拼接 | 7.2 副信息（待确认） | 消除待确认，写明规则 |
| 3 | 冲突 | 空态：原型不区分未登录与无数据，均显示同一空态+“去登录”按钮（已登录无数据也显示“去登录”） | `if (!all.length)` 分支 | 3.1 BR-05；7.3 | 记录为两段空态（全局空/状态空），或提原型缺陷 |

> 路由表把本页映射到 `01-个人中心.md`，实际已有独立 PRD `20-使用管理.md`（文内原型引用 `prototype/consumer/use-management.html` 正确），见映射层问题。

### 权益核销单详情（entitlement-detail.html ↔ 04-个人中心/17-权益核销单详情.md）
一致性：轻微 ｜ 差异 4 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | 冲突 | 失败态：原型“失败为终止态”，按钮“重新尝试”置灰并提示“该核销单已失败，不可再操作”；PRD 9.1 failed“否（可重试）”、9.2 failed→using | entitlement-detail.html 注释“失败为终止态”、`ACT['失败'].ok=false` | 9.1；9.2；9.3 | 改 failed 为终态，删除 failed→using |
| 2 | 冲突 | 操作按钮：原型按态 待领取→“立即领取”、已领取→“去使用 / 核销”、使用中→“确认完成”（均 toast“操作已提交（演示环境）”），已完成/失败禁用；PRD BR-07 只有“去使用（已领取）/返回使用管理” | `var ACT`；`#edAction` | 3.1 BR-07；7.4 | 按原型补三态动作 |
| 3 | PRD落后 | 关联信息原型字段：关联订单（含订单状态标签，无则“无关联订单”）/发放活动/领取时间/使用时间/完成时间；无“接收账号” | `cell('关联订单'...)` 等 | 3.1 BR-05；7.3 | 按原型列字段 |
| 4 | 缺失 | 无 `?id=` 时默认展示本人第一张核销单；状态值原型直接使用中文枚举（待领取/已领取/使用中/已完成/失败），PRD 用英文 key；同时储值余额权益（type=balance）不适用“0 元权益”徽标 | `start()`；`STEPS` | 3.1 BR-01、BR-02；9.1 | 补默认行为与中英状态映射；BR-02 增加 balance 类型例外 |

### 我的收藏（favorites.html ↔ 04-个人中心/18-我的收藏.md）
一致性：轻微 ｜ 差异 4 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | 冲突 | 排序：原型按 `fulomax_favorites` 数组原序渲染（toggle 时 push，即收藏时间**正序**）；PRD BR-08 倒序 | favorites.html `render()` `ids.map`；common.js `FY.favorite.toggle` push | 3.1 BR-08 | 按原型写正序，或提原型缺陷 |
| 2 | 冲突 | 下架/无法解析商品：原型直接**跳过不展示**（注释“已下架：跳过，避免裂图”）；PRD BR-06“保留收藏项但标注” | `if (!p) return ''` | 3.1 BR-06 | 按原型改为隐藏 |
| 3 | 缺失 | 页头计数+“清空”按钮（二次确认“确定要清空全部收藏吗？此操作不可撤销。”）；空态“去逛逛”跳 products；地区徽标仅在商品地区≠当前地区时显示 | `#clearBtn`、`confirm_clear_msg`、`regionBadge` 条件 | 1.2；7.1 | 增补清空与徽标显示条件 |
| 4 | 冲突 | 登录与隔离：原型未登录仅显示提示条，列表照常读取本地收藏；`fulomax_favorites` 为全局键，未按账号隔离；PRD BR-01“引导登录”、BR-02“按账号隔离” | `#loginNotice`；common.js `FY.favorite._key` | 3.1 BR-01、BR-02 | 按原型描述，账号隔离列为待建 |

> 路由表把本页映射到 `05-侧边栏/01-侧边栏.md`，实际有独立 PRD 18（文内原型引用正确）。

### 足迹历史（footprint.html ↔ 04-个人中心/19-足迹历史.md）
一致性：轻微 ｜ 差异 4 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | PRD落后 | 上限原型已定：最多 50 条（`FY.history._max=50`），去重时移到最前；PRD 标“上限条数待确认 OQ-18” | common.js `FY.history.add` | 3.1 BR-02 | 写明 50 条上限 |
| 2 | PRD多写 | 原型卡片无“访问来源标签（label）”，时间只显示 HH:mm | footprint.html `footprintCard()` | 1.2；3.1 BR-03；7.1 访问来源 | 删除来源标签 |
| 3 | 缺失 | 按“今天/昨天/具体日期”分组展示，组间日期倒序；单条删除（垃圾桶图标）+清空（二次确认） | `groupKey()`、`render()` 分组排序；`#clearBtn` | 7（无分组） | 增补分组规则 |
| 4 | 冲突 | 下架/无法解析商品原型跳过不展示（同收藏），未登录仍读本地；PRD BR-07 保留标注、BR-01 引导登录 | `FY.product.resolve` 无结果跳过；`#loginNotice` | 3.1 BR-01、BR-07 | 同收藏 |

### 帮助中心（help.html ↔ 04-个人中心/21-帮助中心.md）
一致性：严重 ｜ 差异 4 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | PRD多写 | 原型**无“政策条款区”**（用户协议/隐私政策入口），help.html 全文无 agreement/privacy 链接；侧边栏 PRD BR-04“协议/隐私归集到帮助中心”同样不成立（协议入口在页脚法务列与个人中心“关于”弹窗） | help.html 全文 grep 无 agreement/privacy | 1.2 政策归集；3.1 BR-04；7.2；05-侧边栏 BR-04 | 删除政策区，或提原型补齐 |
| 2 | 冲突 | FAQ 内容源：原型为页内静态 `HELP_ARTICLES` 12 篇（h1-h12，带更新日期）+ `CATS` 7 个分类（全部/新手入门/购买支付/卡密充值/退款售后/账户安全/代理分销），不读商户配置；PRD BR-02“随商户端配置下发” | help.html `CATS`、`HELP_ARTICLES` | 3.1 BR-02；7.1 | 改为原型静态数据，商户下发列为待建 |
| 3 | 缺失 | 搜索框（200ms 防抖）、单项展开手风琴、无结果空态“没有找到相关文章/换个关键词，或联系在线客服”+按钮、底部“联系在线客服”CTA | `#helpSearch`、`bind()`、`#helpEmpty` | 1.2；7.1 | 增补搜索与空态 |
| 4 | PRD落后 | 站点提示条：已建站显示“当前站点…（币种）· 仅展示本站点数据”，未建站显示“当前商户尚未创建商城站点 · 数据展示为空” | `renderSiteNote()` | 3.1 BR-06 | 一致部分保留，补已建站提示 |

> 路由表把本页映射到 `05-侧边栏/01-侧边栏.md`，实际有独立 PRD 21。

### 代理申请（agent-apply.html ↔ 04-个人中心/07-代理申请.md）
一致性：严重 ｜ 差异 6 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | PRD多写 | 推荐人绑定：原型无任何推荐参数解析/绑定（无 ref/inviter），申请单只存 email/phone/remark/status/applyAt/reviewedAt/reason | agent-apply.html `submit()` `setApp({...})`；全文无 ref | 1.2 推荐绑定；3.1 BR-09；7.7 | 标注原型未实现推荐绑定（与 10-推荐代理 联动处一致说明） |
| 2 | 冲突 | 权益区：原型为静态三卡“直推佣金（按站点佣金率）/间接佣金（下级成交获等级差价）/发展奖励（一次性）”说明文字，**非**“各等级分佣比例/购买折扣/发展奖励金额”表 | “代理专属权益” `.aa-benefits` | 1.2 等级权益；3.1 BR-16；7.4 | 按原型改为三类收益说明；分等级数据移至 13-代理权益 |
| 3 | 冲突 | 进度：原型 4 步流程“提交申请→商户审核（1-3 个工作日）→审核通过（自动开通代理身份）→推广赚佣”，状态卡时间线同为 4 节点；PRD 为 3 节点 | “四步开启推广” `.aa-flow`；`timeline()` steps 4 个 | 1.2；3.1 BR-18；7.3 | 改为 4 节点，写明审核方=商户、时效 1-3 工作日 |
| 4 | PRD多写 | 通过态原型仅显示通过标题/说明+时间线+“进入代理中心”，**不显示代理编号** | `renderStatus()` approved 分支 | 3.1 BR-14；7.3 结果态 | 删除“代理编号” |
| 5 | 缺失 | 驳回态：展示驳回原因（演示文案“推广资料不完整，请补充真实联系方式后重新申请。”）+“重新提交申请”（清空状态回表单）；待审核态有演示“模拟通过/模拟驳回”按钮；申请单存 `fm_agent_application`（单键，未按站点/账号区分），个人中心与代理中心读取该键 | `renderStatus()` rejected/pending；`STORE_KEY` | 3.1 BR-15、BR-17；12 依赖 | 补充存储与跨页读取口径 |
| 6 | 冲突（路由表） | 路由表备注“申请表单+ FAQ”，原型无 FAQ 区块（区块为：海报 Hero+地区/代理专属权益/四步开启推广/申请表单或状态卡） | agent-apply.html 全文无 FAQ | FuloMa目录路由.md 代理申请行 | 备注改为“海报/权益/四步流程/申请表单与状态卡” |

### 代理中心（agent-center.html ↔ 04-个人中心/08-代理中心.md）
一致性：严重 ｜ 差异 7 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | 冲突 | 层级模型：原型含“间接佣金（下级代理成交按等级差价结算）”统计/明细/权益说明，与 10-推荐代理、13-代理权益“不限级层级 parentId”一致；PRD 08 BR-09 写“平级模型，代理间无上下级、无团队与下级概念” | agent-center.html `b_indirect_d`、`#stIndirect`、`normType()` gap→indirect | 3.1 BR-09 | 删除平级模型，改为引用 10/13 的不限级层级口径 |
| 2 | 冲突 | 统计区：原型“佣金概览”= 累计佣金总额/直推佣金/间接佣金/发展奖励 4 项 + 顶部“可提现佣金”与“佣金提现”按钮；PRD 5 卡“累计销售额/订单数/佣金总额/可提现/发展代理数” | `#stTotal/#stDirect/#stIndirect/#stReferral`、`#acWdTop` | 1.2 统计区；3.1 BR-04；7.1；7.8 | 按原型改统计口径 |
| 3 | PRD多写 | 原型无近 7 天佣金趋势图、无平台公告、无待办提示、无“代理权益面板” | agent-center.html 全文无 trend/公告/待办 | 1.2 佣金趋势、公告/待办；3.1 BR-06、BR-08；7.2；7.3 | 删除或标注未实现 |
| 4 | 冲突 | 快捷入口：原型**没有**跳转 agent-promote/agent-referral/agent-orders/agent-commission/agent-profile 的入口（页内仅有跳 product-detail 的链接），推广商品/推广订单以页内 Tab“推广中心”呈现，权益以“我的代理权益”弹窗呈现；子页仅能经网站地图到达 | grep 页内 href 仅 `product-detail.html?id=`；`#acTabs`、`#acBenefitModal` | 3.1 BR-07；7.3 快捷 | 按原型改为页内 Tab+弹窗；并提原型补子页入口（否则 09~13 页面成孤岛） |
| 5 | 缺失 | 身份区：头像/昵称/状态徽标“已生效”/代理 ID/所属站点 + **邀请码与二维码**（复制邀请码/复制邀请链接） | `#acAgentNo`、`#acSite`、`#acQrPic`、`#acInviteCode`、`#acCopyCode`、`#acCopyLink` | 3.1 BR-03；7.1 | 补邀请码/二维码/所属站点 |
| 6 | 缺失 | 佣金提现弹窗（代理中心内）：可提现=本站点本人 settled 合计；金额≤可提现（“提现金额超出可提现佣金余额”），“全部提现”；收款方式仅“银行卡 Visa·Mastercard 1-3 个工作日到账”；提交后 settled 佣金按时间先进先出冻结为 `withdraw_pending`，生成提现单 `status=merchant_review`，并写一条 processing 的 withdraw 钱包流水；文案“由商户审核，商户审核通过后直接打款，平台仅监测记录” | `doWithdraw()`、`withdrawableCommissions()`、`wd_ok` | 08 全文无提现 | 补提现入口与规则，并与 12-佣金明细统一（见该页差异 #3） |
| 7 | 冲突 | 佣金明细状态：原型 `pending 待结算/settled 已结算/withdraw_pending 提现冻结中/withdrawn 已提现/refunded·cancelled 已取消`，按类型分段（直推/间接/发展奖励） | `st_*` 词条、`#acCommSeg` | 7（未写） | 补充 |

### 推广商品（agent-promote.html ↔ 04-个人中心/09-推广商品.md）
一致性：轻微 ｜ 差异 3 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | PRD多写 | 原型筛选仅“关键字（商品或供应商）+供应商下拉+排序（默认/售价从低到高/预估佣金从高到低）”，**无分类筛选** | agent-promote.html `#apKeyword`、`#apSupplier`、sort options | 1.2 筛选区 4 控件；3.1 BR-03 | 删除分类筛选 |
| 2 | PRD多写 | 原型无二维码生成（全文无 QR），推广素材为链接 `https://{domain}/p/{productId}?site=&via={agentId}` + 渠道（WhatsApp/Telegram/Messenger）+文案，可创建/详情/修改/删除/复制链接 | `promoUrl()`、`apModal` 渠道 options | 1.2 素材生成；3.1 BR-09 | 删除二维码或标注未实现 |
| 3 | 冲突 | 身份校验：原型仅 `guardConsumer()` 登录/闭店/封禁守卫，**不校验代理身份**、不跳代理申请页；代理禁用（status=disabled）时创建素材报错“代理已禁用，暂不可创建推广素材”；可推广商品过滤 `status==='on' && !platformOff && !locked`；每页 2 条 | DOMContentLoaded `guardConsumer()`；`savePlan()`；`products()`；`SIZE=2` | 3.1 BR-01、BR-06 | BR-01 改为登录守卫+禁用拦截；补 locked 过滤 |

### 推荐代理（agent-referral.html ↔ 04-个人中心/10-推荐代理.md）
一致性：轻微 ｜ 差异 3 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | PRD多写 | 原型无“发展奖励记录”列表（BR-12），只有发展奖励统计 4 卡与下级列表、推荐邀约 | agent-referral.html 区块：hero/rules/link/stats/children/invites | 3.1 BR-12；路由表备注“发展奖励记录” | 删除或标注未实现；同步路由备注 |
| 2 | PRD落后 | 规则卡原型 3 项（不限级层级/三类佣金/审核通过触发），PRD 写“四项口径（含地区）”；推荐链接格式 `https://{domain}/agent/apply?site=&parentId=&ref=` | `.ar-rule` ×3；`referralUrl()` | 1.2 规则卡 | 改为 3 项，补链接格式 |
| 3 | 冲突（跨页） | 推荐链接指向 `/agent/apply?parentId=&ref=`，但 agent-apply.html 不解析任何推荐参数，推荐关系在原型中无法建立 | `referralUrl()` vs agent-apply.html 无 ref 解析 | 3.1 BR-05、BR-07 | PRD 标注原型断链 |

### 推广订单（agent-orders.html ↔ 04-个人中心/11-推广订单.md）
一致性：轻微 ｜ 差异 3 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | 冲突 | 佣金状态：原型仅 `pending 待结算` / `paid 已结算` 两值（筛选同），无 cancelled；PRD 9.1 pending/settled/cancelled | agent-orders.html `var STATUS`、`#aoStatus` | 3.1 BR-03；9.1 | 9.1 按原型（键 paid=已结算），cancelled 标为后端 |
| 2 | PRD多写 | 无时间范围筛选（BR-04），仅状态下拉+关键字 | `filtered()` | 3.1 BR-04 | 删除 |
| 3 | PRD落后 | 统计 3 卡“订单总数/推广销售额/预估佣金”；每页 20 条；有加载失败重试态 | 页头统计、`PAGE_SIZE = 20`、错误态 | 3.1 BR-06、BR-12 | 写明 |

### 佣金明细（agent-commission.html ↔ 04-个人中心/12-佣金明细.md）
一致性：严重 ｜ 差异 6 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | 冲突 | 佣金类型：原型三类 直推佣金/间接佣金(gap)/发展奖励；PRD BR-02 两类（直接佣金+发展奖励） | agent-commission.html `#ccTypeTabs`、`ccDirect/ccIndirect/ccReferral` | 1.2；3.1 BR-02、BR-03 | 增加间接佣金 |
| 2 | 冲突 | 佣金状态：原型 5 值 待结算/已结算(可提现)/提现冻结中(withdraw_pending)/已提现/已回退(refunded)；PRD 三态 待结算/已结算/已取消 | `#ccStatusTabs`、`st_*` | 3.1 BR-04；9.1 佣金状态 | 按原型改 5 值 |
| 3 | 冲突 | 提现单状态：原型 merchant_review 待商户初审 → platform_review 待平台复审 → payout_pending 待打款 → paid 已到账 / rejected 已驳回 / failed 打款失败；说明“佣金由平台统一出款，经商户初审与平台复审，1-3 个工作日到账”。PRD 9.1 applied/paid/rejected 且“商户线下打款至 PayPal”。另：代理中心提现文案为“商户审核通过后直接打款，平台仅监测记录”，与本页“平台统一出款+双审”互相矛盾 | `WD_STATUS` 映射（merchant_review…failed）；页内说明；agent-center.html `wd_ok` | 3.1 BR-15、BR-16；9.1 提现单；9.2 | 按本页重写提现状态机；PRD 指出两页出款主体矛盾待产品确认 |
| 4 | 冲突 | 收款方式：原型提现弹窗为“银行卡（Visa·Mastercard）/PayPal”二选一；PRD BR-15 仅 PayPal | `#ccWdPayMethods` | 3.1 BR-15 | 改为两种 |
| 5 | PRD多写 | 原型无最低提现额（只校验 >0 且 ≤可提现）、不校验“已设置收款账户”（代理权益页收款账户与提现弹窗不联动） | `doWithdraw` 校验；agent-profile.html 收款账户 `fm_m4_agent_accounts_` 未被引用 | 3.1 BR-13、BR-14 | 删除或标注后端 |
| 6 | 缺失 | 汇总区原型 9 项：可提现佣金余额（本站点）/待结算/提现冻结中/已提现/佣金笔数/直推/间接/发展奖励/佣金合计；提现记录带详情弹窗（提现单号/来源/金额/状态/申请时间/驳回原因/到账时间/收款账户） | `cc-hero` 各 id；`#ccWdDetailModal` | 1.2 统计区四卡；7 | 按原型补 |

### 代理权益（agent-profile.html ↔ 04-个人中心/13-代理权益.md）
一致性：轻微 ｜ 差异 2 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | 冲突 | 身份校验：原型仅登录守卫，不校验代理身份；PRD BR-01“非代理跳转代理申请页” | agent-profile.html DOMContentLoaded `guardConsumer()` | 3.1 BR-01 | 同推广商品 |
| 2 | 冲突（路由表） | 路由表备注“等级权益/推荐人/升级进度”已过时；原型为档案（上级代理/直接下级/状态切换）/站点级佣金配置/佣金记录/线下收款信息，无等级与升级进度 | agent-profile.html 四个 section | FuloMa目录路由.md 代理权益行 | 更新路由备注 |

（PRD 13 其余内容——不限级层级、站点级三项配置、佣金五值、收款账户 CRUD——与原型一致）

### 邀请有礼（invite.html ↔ 04-个人中心/14-邀请有礼.md）
一致性：轻微 ｜ 差异 2 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | 冲突 | 配置来源：原型读 `TDB.inviteCampaigns` / `TDB.inviteRecords`（+本地 `fuloma:m4:invite:` 播种），全文无 `fy_invite_cfg` | invite.html L269 `TDB.inviteCampaigns` | 3.1 BR-01 | 改为 TDB.inviteCampaigns |
| 2 | 缺失（跨页） | 被邀请人落地：邀请链接进入后注册页无邀请码/参数绑定（见注册页 #3），“invited→registered”在原型无入口 | register.html 无 ref | 9.2 invited→registered | 标注原型断链 |

（海报配置器 80-180/步进 10、六平台、navigator.share、双轨七值状态等与原型一致）

### 分销活动（distribution.html ↔ 04-个人中心/15-分销活动.md）
一致性：一致 ｜ 差异 0 条

（抽查：`TDB.distributionCampaigns` 配置源、pending/settled/cancelled 三态、`qrSvg()`、`navigator.share`、campaign/product 参数链接、佣金不可提现仅站内消费，均与 PRD 一致。注意：common.js `balanceBreakdown()` 把分销 settled 佣金计入钱包“待结算/冻结”，与 PRD BR-15“结算后计入站点商城消费额度”口径不同，建议在 02-我的余额 PRD 说明。）

### 侧边栏 / TabBar / 页脚（common.js ↔ 05-侧边栏/01-侧边栏.md）
一致性：严重 ｜ 差异 10 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | 冲突 | 侧边栏实际结构：Logo → 首页（独立项）→ **「全部商品」可折叠分组**（礼品卡 `products.html?cat=giftcard` / 会员订阅 `?cat=epin` / 游戏充值 `?cat=game`）→ **「我的」可折叠分组** → 帮助中心+客服服务卡 → 底部“安装 App”卡+“收起边栏”。PRD 把“全部商品”当单一入口，未写 3 个分类子项与分组结构 | common.js `renderSidebar()` shopLinks、groupCard('shop'/'mine') | 1.1；1.2；7.1 入口清单；7 主体结构 | 7.1 入口清单按原型重列（含分类子项） |
| 2 | 冲突 | 「我的」分组登录后 **7 项**：我的订单/余额钱包/**售后服务(aftersale.html)**/我的收藏/足迹历史/优惠券/邀请有礼；PRD 写“六入口”且十项清单缺“售后服务” | `mineLinks` 登录分支 | 1.2；2.2；3.1 BR-01、BR-03；7.1 | 改为 7 项，补售后服务 |
| 3 | 冲突 | 未登录：原型将「我的」分组内容**替换为“登录 / 注册”两项链接**，并非“点击我的入口引导登录后回跳” | `mineLinks` else 分支 login.html/register.html | 3.1 BR-03；4 场景2；7.7；8.1 | 改为“未登录显示登录/注册入口” |
| 4 | 缺失 | 分组折叠状态独立持久化 `fulomax_sidebar_groups`（{shop/mine: collapsed\|expanded}）；收起边栏键 `fulomax_sidebar`；移动端（≤768）汉堡按钮开抽屉+遮罩，点链接自动收起 | `toggleGroup()`、`toggleSidebar()`、`#fxBurger`/`#fxSidebarScrim` 处理 | 3.1 BR-05；9 状态机 | 补分组折叠态与移动端抽屉 |
| 5 | 缺失 | “安装 App”卡：点击 toast“App 即将上线，敬请期待” | `#fxAppCard` → `sb_app_soon` | 7（无） | 补充 |
| 6 | 冲突 | 高亮映射函数在 `FY.shell.sidebarActive()`（非 FY.tenant）；映射表：supplier-shop/order-confirm/payment-*→shop、agent-apply/center/commission/orders/promote→mine（但无 key=mine 的链接，实际无高亮）、agent-referral/agent-profile/distribution/use-management/entitlement-detail/notification/blog/sitemap 未登记 | `sidebarActive()` map | 3.1 BR-13；7.2 | 修正函数名，附映射表 |
| 7 | 缺失 | **底部 TabBar**（≤768px）：4 项 首页/全部商品/我的订单/个人中心；在 login/register/order-confirm/payment-processing/payment-result/agreement/privacy 不渲染；高亮映射 aftersale→orders、balance/coupons/customer-service/invite→profile。PRD 全文未描述 TabBar（博客/网站地图 PRD 却引用“TabBar 四项”）；代码注释写“5 项主入口”与实现不符 | `renderTabbar()`、`tabbarActive()`、HIDDEN 集合 | 侧边栏 PRD 全文 | 新增“底部 TabBar”章节 |
| 8 | 冲突 | 页脚博客/网站地图：原型位于页脚**底栏 `.fx-footer__links`**（版权行左侧），不在「支持」列（支持列只有“客服中心”）；页脚 6 列为 商城/账户/商务合作(3 个弹窗入口)/联系(邮箱+FB/Telegram/X)/支持/法务 | `renderFooter()` | 1.2 页脚站点入口；3.1 BR-15；7.3；06-站点内容 两份 PRD 2.1 | 改为“页脚底栏链接” |
| 9 | 冲突 | BR-04“协议/隐私归集到帮助中心”不成立：help.html 无协议入口；协议入口在页脚法务列、注册/登录页底部、个人中心“关于”弹窗 | help.html 无 agreement/privacy；`renderFooter()` 法务列 | 3.1 BR-04；7.1 帮助中心行 | 删除 BR-04 或改为“页脚法务列” |
| 10 | 冲突 | BR-11 客服服务“Twitter/X、WhatsApp、Email”；客服页实际为 Email（复制）+ X + Telegram + Facebook，无 WhatsApp；BR-12“代理中心、分销活动等不生成独立 PRD”已过时（08、15 均有 PRD） | customer-service.html `renderContactSection()` social x/telegram/facebook | 3.1 BR-11、BR-12 | 改渠道；删除 BR-12 |

> 顶栏（PRD 未系统描述，供参考）：搜索（展开输入+历史/热门面板，提交到 products.html?q=&focus=search）、地区/语言弹窗、通知铃铛（未读角标读 `fuloma:notify:v1`）、登录后余额胶囊+头像菜单（个人中心/消息通知/我的订单/余额钱包/优惠券/客服服务/退出）、未登录“登录/注册”；闭店站点提示条“当前商城「x」已闭店，暂不可下单，仅可浏览”。

### 博客（blog.html ↔ 06-站点内容/01-博客.md）
一致性：严重 ｜ 差异 5 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | 冲突 | 原型是**纯静态 6 张卡片网格**（3/2/1 列响应式），无 `CATS`/`POSTS`/`openIds` 脚本、无分类胶囊 `#blogChips`、无列表 `#blogList`、无空态 `#blogEmpty`、无手风琴展开、无 `fy:langchange` 重渲染 | blog.html 全文仅 `.fx-blog-grid` 内 6 个 `<a class="fx-blog-card" href="#">`，无 `<script>` 业务逻辑 | 1.2；3.1 BR-01~BR-08；3.2；7.1~7.5 | PRD 按原型重写为静态卡片网格，现有交互全部标“目标态/未实现” |
| 2 | 冲突 | 分类：原型每卡 1 个分类标签，6 篇 6 类（游戏充值/礼品卡/安全/优惠/平台动态/钱包）；PRD 5 胶囊“全部/产品动态/充值攻略/平台公告/行业洞察”（update/guide/notice/insight） | 各卡 `.fx-blog-card__cat` | 1.2 分类筛选；3.1 BR-01/02；7.2 | 按原型改分类 |
| 3 | 冲突 | 文章：原型卡片字段=封面图标/分类/日期（2026-10-18 ~ 2026-11-05）/标题/摘要/“阅读全文”（href="#" 无目标），**无阅读时长、无正文**，卡片内容仅中文（仅页头有三语属性） | `.fx-blog-card__meta` 仅分类+日期 | 3.1 BR-03、BR-08；3.2 文章枚举；7.3 | 删除 read/body/三语字段，日期区间改为 10-18~11-05 |
| 4 | 冲突 | 页头：原型标题“FuloMax 博客”、副标题“游戏充值、礼品卡与数字商品的最新资讯、攻略与平台动态”；PRD 写“博客 / 产品动态、充值攻略与平台公告” | `<h1 class="fx-page-title">` / `.fx-page-sub` | 1.2 三语页头 | 改文案 |
| 5 | 冲突 | 入口：页脚底栏链接（非支持列），网站地图「关于」组（非「支持」分组） | common.js `renderFooter()`；sitemap.html 关于组 | 2.1 入口路径 | 改入口描述 |

### 网站地图（sitemap.html ↔ 06-站点内容/02-网站地图.md）
一致性：严重 ｜ 差异 4 条

| # | 类型 | 描述 | 原型证据 | PRD 位置 | 建议修改 |
|---|---|---|---|---|---|
| 1 | 冲突 | 分组：原型 **6 组** 购物(6)/账户(6)/服务与帮助(5)/商务合作(4)/分销与推广(7)/关于(2)=30；PRD **5 组** 商城 5/账户 10/支持 6/商务合作 7/法务 2=30 | sitemap.html `.fx-sitemap__group` ×6 | 1.1；1.2；3.1 BR-01；3.2；7.2；7.3 | 按原型重写分组与数量 |
| 2 | 冲突 | 链接清单不同：原型含 products?cat=game/giftcard/epin、notification、agreement/privacy（在服务与帮助）、商务合作 3 个 `FY.business.openApply()` 弹窗 + agent-apply、distribution、invite；**不含** product-detail、supplier-shop、order-detail、login、register、use-management、agent-profile | 各组 `<a>` | 7.3 链接清单表 | 按原型逐条替换 |
| 3 | PRD多写 | 原型无说明条 `.fx-sitemap-note`；分组标题用内联 `data-i18n-zh/en/ja`（购物/账户/服务与帮助/商务合作/分销与推广/关于），非 `footer_*` 词条；链接文字仅中文、无 data-i18n | sitemap.html 全文无 note；group title 内联三语 | 1.2 说明条、三语标签；3.1 BR-03、BR-06；7.1；7.4 | 删除说明条，改三语口径（链接文字未国际化） |
| 4 | 冲突 | BR-02“30 条均为同目录静态 href”：其中 3 条为 `javascript:void(0)` + `FY.business.openApply('供应合作'/'商务代理'/'企业合作')` 弹窗 | 商务合作组 | 3.1 BR-02 | 改为 27 条静态链接+3 个弹窗入口 |


## 四、通知线索表

> 背景：通知中台事件目录在 `prototype/data/notification-center.js`（事件码 `c` + 模版 `tpl` + targets）。**消费端 33 个业务页面没有调用 `FuloMaNotify.emit`**（grep 仅 notification.html 使用），所以下表的“触发页”都指业务动作发生的页面，不代表原型已发出通知。消费端 PRD（不含 16-消息通知）**没有任何一份为业务动作写明通知对象、模版或事件码**；仅 01-个人中心 §7.6 写了收件箱/推送开关，02-订单确认/01-个人中心提到“邮箱收卡密、手机号用于订单/短信通知”。

| # | 业务动作 | 触发页 | 通知谁 | PRD 有无写明 | 模版/事件码（PRD） | 中台已有可对应事件 |
|---|---|---|---|---|---|---|
| 1 | 订单创建待支付 / 支付超时自动关闭（15 分钟） | order-confirm.html → payment-processing.html `startCountdown()` | 消费者；商户 | 无 | 无 | `order.pay_timeout` / `order_pay_timeout`（consumer+merchant），但它是“即将超时”提醒，**没有“已超时关闭”事件** |
| 2 | 支付成功 | payment-processing.html `doPay()` → payment-result“电子卡密已生成” | 消费者；商户；供应商 | 无（仅结果页文案） | 无 | `order.paid` / `order_paid` |
| 3 | 履约完成、发放卡密（“支付成功后卡密即时发送至账户邮箱”） | product-detail.html `dtl_delivery`；order-detail.html DELIVERING/COMPLETED | 消费者（邮件+站内）；商户 | 部分：02-订单确认 7.1“卡密/凭证交付”到收货邮箱；01-个人中心 8.4“卡密邮件发送失败重试”；均未写模版 | 无 | `order.fulfilled` / `order_fulfilled`（渠道 inapp+push，**没有 email**，与“发送至邮箱”不符） |
| 4 | 分配失败 / 交付失败 | order-detail.html ALLOC_FAILED / FAILED（toast“可重试分配或申请退款”） | 消费者；商户；平台 | 无 | 无 | `order.fulfill_failed` 的 targets 没有 consumer（**消费者收不到失败通知**） |
| 5 | 取消订单（用户主动） | orders.html / order-detail.html `cancel`；payment-processing.html `doCancel()` | 消费者；商户 | 无 | 无 | 无对应事件 |
| 6 | 确认收货 / 订单完成 | orders.html `complete`；order-detail.html `done` | 消费者 | 无 | 无 | 无 |
| 7 | 提交售后申请 | aftersale.html 提交（工单 pending、订单 → refunding） | 商户（待审核）；消费者（受理回执） | 无 | 无 | `aftersale.apply` / `aftersale_apply` |
| 8 | 售后审核结果：通过 / 驳回 / 已上报平台 / 退款完成 / 退款失败 | aftersale.html 记录状态（approved/rejected/reported/refunding/completed/failed；协商类 negotiating/resolved/closed） | 消费者 | 无 | 无 | 只有 `aftersale.rejected`、`order.refunded`；**没有通过、上报平台、协商中、退款失败、已解决的事件** |
| 9 | 撤销售后申请 | aftersale.html `data-withdraw` | 商户 | 无 | 无 | 无 |
| 10 | 退款到账（“退款将在 1-3 个工作日内退回原支付渠道”） | order-detail.html `confirm_refund` → REFUNDED | 消费者；商户 | 无 | 无 | `order.refunded` / `order_refunded` |
| 11 | 钱包充值成功 | balance.html `doRecharge()` | 消费者 | 无 | 无 | 无 |
| 12 | 余额支付扣款 | common.js `FY.orders.pay()` 写 consume 流水 | 消费者 | 无 | 无 | 无（可并入 order.paid） |
| 13 | 代理申请提交 | agent-apply.html `submit()`；agent-center 内嵌弹窗 | 商户（待审核）；消费者（回执） | 无 | 无 | `agent.applied` / `agent_applied` |
| 14 | 代理申请审核结果（通过 / 驳回+原因） | agent-apply.html 模拟审批（approved/rejected） | 消费者 | 无（07 BR-14 只写页面展示） | 无 | **缺事件**（agent.applied 只是“待审核”） |
| 15 | 推荐代理审核通过，生成发展奖励 | 10-推荐代理 BR-04/07（原型中推荐关系无法建立） | 推荐人代理 | 无 | 无 | 无 |
| 16 | 佣金产生 / 结算到账（pending → settled） | agent-orders / agent-commission 状态 | 代理 | 无 | 无 | 无 |
| 17 | 佣金回退（订单退款使佣金 refunded/cancelled） | agent-commission“已回退”；11 BR-09/10 | 代理 | 无 | 无 | 无 |
| 18 | 提现申请提交（佣金冻结） | agent-center.html / agent-commission.html `doWithdraw` | 商户、平台（待审）；代理（回执） | 无 | 无 | `withdraw.submitted`（targets 只有 merchant+platform，**没有 consumer 回执**） |
| 19 | 提现审核结果：商户初审通过 / 平台复审 / 已到账 / 驳回 / 打款失败 | agent-commission.html 提现单状态 merchant_review → platform_review → payout_pending → paid / rejected / failed | 代理（消费者） | 无 | 无 | `withdraw.approved`、`withdraw.rejected`；**缺“已到账”“打款失败”事件** |
| 20 | 代理被禁用 / 启用 | agent-profile.html `apfToggle`（演示） | 代理 | 无 | 无 | 无 |
| 21 | 优惠券领取成功 / 即将到期 / 已过期 / 活动终止导致不可用 | index.html `doClaim()`；coupons.html expired/terminated | 消费者 | 无 | 无 | 无（只有已停用草稿 `marketing_campaign`） |
| 22 | 邀请奖励：好友注册 / 达成认定 / 冷却期满双轨发放 / 发放失败 / 追回 / 风控拦截 | invite.html 邀请记录与发放状态（invited→registered→pending→settled；issued/failed/recalled/blocked） | 邀请人；被邀请人 | 无 | 无 | 无 |
| 23 | 分销佣金结算（售后期满可消费）/ 全额退款取消 | distribution.html pending→settled/cancelled | 分享人（消费者） | 无 | 无 | 无 |
| 24 | 会员等级升级（按累计消费跨过门槛） | profile.html 等级进度条 `FY.db.memberLevels()` | 消费者 | 无 | 无 | `member.level_changed` / `member_level_changed` |
| 25 | 企业福利权益发放 / 领取 / 核销完成 / 失败 | use-management.html、entitlement-detail.html（待领取→已领取→使用中→已完成/失败）；20 PRD 场景2“通知直达” | 消费者；企业 | 部分：20-使用管理 场景2 写了“通知→使用管理”，但没写事件和模版 | 无 | `distribution.delivered` / `distribution_delivered`（权益/卡密发放完成）；**缺核销完成/失败事件** |
| 26 | 账号安全：修改登录密码 / 设置或修改支付密码 / 修改收货邮箱 / 绑定手机号 | profile.html `lpSave`/`paySave`/`addrEmailSave`/`phoneBindSave` | 消费者 | 无 | 无 | 无 |
| 27 | 注册成功（欢迎） | register.html | 消费者 | 无 | 无 | 无 |
| 28 | 商城闭店 / 账号封禁（受限访问） | common.js `renderSiteBanner()`、`guardConsumer()` | 消费者 | 无 | 无 | `system.announcement` 可人工发布；没有封禁事件 |
| 29 | 商务合作申请（供应/代理/企业） | 页脚、网站地图 `FY.business.openApply()` | 平台 | 无 | 无 | 无 |

**通知线索合计 29 条**。PRD 写明了通知对象的 0 条；部分提及的 2 条（#3 卡密邮件、#25 通知直达）也都没写模版或事件码。中台已有可对应事件的 12 条，其中 6 条覆盖不全，问题出在 targets 或渠道：#1 #3 #4 #8 #18 #19。
