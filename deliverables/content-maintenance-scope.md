# 内容维护范围清单 — 苏州鸿瑞欣精密技术有限公司

- **租户 UUID (`tenant_id`)**：`eed8f8e9-77e8-44c0-bb70-67c4fca8fbb1`
- **客户后台登录邮箱**：`chenli@hrxinj.com`（正式域名绑定后切换为 `info@<正式域名>`；`must_change_password = false`）
- **统一维护契约**：`huanqiu-admin` + `site_content` Adapter v1（固定布局零自由编辑，所有字段受类型、长度、字体令牌与并发 revision 约束）。

## 1. 独立结构化模块（已有统一后台管理，单一入口）

| 模块 | 后台真实入口 | 存储表 | 前台消费位置 | 核心特性 |
| --- | --- | --- | --- | --- |
| 产品分类 (`categories`) | 产品管理 → 分类 | `product_categories` | `/`, `/products`, `/industries`, Header/Footer | 4大垂直行业分类，支持 `*_i18n` 与排序 |
| 产品库 (`products`) | 产品管理 | `products` | `/`, `/products`, `/products/[slug]`, `/sitemap.xml` | 14款实拍与白底图产品、Excel 参数表、阶梯变体矩阵、`seo_title_i18n` / `seo_description_i18n` |
| 新闻公告 (`articles`) | 文章管理 | `articles` | `/`, `/news`, `/news/[slug]`, `/sitemap.xml` | 默认 `0` 篇不发布虚假新闻，支持 `sort_order ASC`、`*_i18n` 手动翻译与草稿发布 |
| 询盘 (`inquiries`) | 询盘管理 | `inquiries` | `/`, `/contact`, 产品详情弹窗 | 全端 `InquiryCaptchaField` 4位验证码原子防重放 |
| 站点设置 (`site_settings`) | 站点设置 | `tenants` | 全站 Header/Footer/Metadata/JSON-LD/Contact | 品牌 Logo/Favicon、USCC、联系方式、`translation_profile`、DeepSeek 扩展配置 |
| 媒体资产 (`media_assets`) | 媒体库 | `media_assets` | `/`, `/capabilities`, `/industries`, `/certifications`, `/about` | 151 份已上云 R2 WebP 资产（含 6 张独立证书、107 张工厂与产线实拍） |

## 2. 固定布局页面内容维护 (`site_content` v1，唯一日常编辑入口)

> 已接入 `site_content` 的固定文本与图片字段统一在「网站内容」维护，旧 `content_entries` 不重复创建同字段编辑卡片。

| 页面 / 路径 | 模块 Key & Type | 可维护字段与默认值 | 排版受控令牌 (Typography) | 前台渲染组件 |
| --- | --- | --- | --- | --- |
| `/` (首页) | `navigation` (`navigation`) | `links[]` (`id`, `label`, `href`) | `label`: `site-sans`, `500`, 桌面 `14px` / 手机 `16px` | `components/site/site-header.tsx` |
| `/` (首页) | `hero` (`hero`) | `eyebrow`, `headline`, `supportingCopy`, `ctaLabel`, `ctaHref`, `desktopImage`, `mobileImage` | `headline`: `site-sans`, `600`, `48/30`; `supportingCopy`: `site-sans`, `400`, `16/16` | `components/home/hero-carousel.tsx` |
| `/` (首页) | `stage` (`stage`) | `heading`, `subtitle` | `heading`: `site-sans`, `600`, `36/24`; `subtitle`: `site-sans`, `400`, `18/16` | `components/home/stage-section.tsx` |
| `/about` | `sectionIntro` (`sectionIntro`) | `heading`, `subtitle`, `bodySummary` | `bodySummary`: `site-sans`, `400`, `16/16` | `app/about/page.tsx` |
| `/products`, `/capabilities` | `sectionIntro` (`sectionIntro`) | `heading`, `subtitle` | — | `app/products/page.tsx`, `app/capabilities/page.tsx` |
| 全部 9 条公开页面 | `seo` (`seo`) | `title`, `description` | — | `siteContentMetadata(path, locale)` |

## 3. 未虚构/排除项说明

- 资料明确 `WhatsApp = 无`、无社交媒体账号，后台不设社媒虚假字段。
- 资料含 1 份宣传视频 (`公司宣传视频.mp4`)，按 `VIDEO-DEFAULT-OFF` 规定仅做登记留存，不纳入前后台视频播放模块。
- 所有字段均不含质保/保修/warranty/guarantee 承诺。
