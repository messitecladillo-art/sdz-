# SDZGTA V9.2 公网部署指南（CDN + WSS 分离 / Docker + Caddy / Fly.io）

SDZGTA 已内置公网生产级加固：单 IP 并发限流、128 人房间自动分片（`sdz-main` → `sdz-main-2..16`）、服务端伤害上限 / 爆头频控 / 近战距离 / NaN 坐标反作弊清洗、以及 RFC 7233 `HTTP 206 Partial Content` 分块断点续传。

---

## 0. 部署前准备（构建静态资源与无损校园模型）

在推送容器镜像或上传 CDN 之前，先执行一次资产还原与客户端打包：

```bash
npm ci
python scripts/restore_assets.py
npm run build
```

完成后，`public/` 目录即包含完整的前端产物（`dist/sdzgta.bundle.js`、`assets/campus_v75_s0..s5.glb`、`assets/danyang_city/*.glb`、音频与字体，总计约 185 MB）。

---

## 方案 A：公网大规模推荐 —— 静态资源 CDN + 独立 WSS 联机节点

浏览器首次加载约 185 MB 模型资产，**切勿让单台小带宽服务器硬扛静态下载**。推荐动静分离：

1. **静态层（185 MB）**：将整个 `public/` 上传至 Cloudflare Pages / R2、阿里云 OSS + CDN、或腾讯云 COS + CDN（开启 HTTPS + Brotli/Gzip + `Cache-Control: public, max-age=604800`）。
2. **联机层（极低带宽）**：只需一台 2C2G / 1C1G 节点运行 `node server/index.mjs`（实测 128 人同房仅占 ~58 MB RSS、单 tick < 1.1 ms）。
3. **绑定独立 WSS 地址**（二选一）：
   - **全局默认（推荐）**：在 CDN 托管的 `public/index.html` 中填入：
     ```html
     <meta name="sdzgta-ws" content="wss://ws.yourdomain.com" />
     ```
   - **临时分享 / 多大区切换**：直接在浏览器链接传参：
     ```
     https://play.yourdomain.com/?room=sdz-main&ws=wss://ws.yourdomain.com
     ```

> **为什么必须 HTTPS + WSS？** 桌面端 PointerLock（全屏鼠标锁定）、Service Worker 离线缓存和手机端全屏沉浸在公网非 `localhost` 环境下均要求安全上下文（HTTPS），页面为 `https://` 时客户端会自动使用 `wss://`。

---

## 方案 B：单台云服务器一键 HTTPS/WSS + HTTP/3（Docker Compose + Caddy）

适合 20~80 人好友/校园同玩或作为方案 A 的独立 WSS 节点（需将域名 A 记录解析到服务器公网 IP，并放行 TCP `80/443` 与 UDP `443`）：

```bash
SDZGTA_DOMAIN=play.yourdomain.com docker compose up -d --build
```

- **自动 HTTPS 证书**：Caddy 会自动向 Let's Encrypt 申请并续期证书，原生启用 HTTP/3 (QUIC) 与 WebSocket 零缓冲反代。
- **仅内网 / IP 试跑**：省略 `SDZGTA_DOMAIN` 时默认监听 `:80`：
  ```bash
  docker compose up -d --build
  ```

---

## 方案 C：零运维托管（Fly.io）

仓库根目录已提供就绪的 `fly.toml`（默认香港区 `hkg`、强制 HTTPS、健康检查 `/api/health`）：

```bash
fly launch --copy-config --no-deploy
fly deploy
```

部署完成后访问 `https://<your-app>.fly.dev/?room=sdz-main`，或将 `wss://<your-app>.fly.dev` 填入方案 A 的 `<meta name="sdzgta-ws">`。

---

## 环境变量与实时运维探针

| 环境变量 | 默认值 | 说明 |
| --- | --- | --- |
| `PORT` | `3000` | HTTP / WebSocket 监听端口 |
| `HOST` | `0.0.0.0` | 监听地址 |
| `TRUST_PROXY` | `0`（Docker/Fly 默认 `1`） | 反代/CDN 后开启，按 `CF-Connecting-IP` / `X-Real-IP` / `X-Forwarded-For` 识别真实玩家 IP |
| `MAX_CONNS_PER_IP` | `12` | 单公网 IP 最大并发 WS 连接数（超限返回 `1008 TOO_MANY_CONNECTIONS`；本机回环默认放行以便压测） |
| `MAX_ROOM_PLAYERS` | `128` | 单房人数上限，超限自动无感分片到 `<room>-2..16` |
| `MAX_ROOMS` | `64` | 单节点最大房间总数 |

### 运行状态探针

- `GET /api/health`：版本、在线总人数、房间数、上限配置与运行时长。
- `GET /api/netstats`：20Hz tick 耗时（`avgTickMs` / `maxTickMs`）、AOI 裁剪事件数（`aoiCulledEvents`）、背压丢弃、反作弊拦截统计（`antiCheatClamps` / `antiCheatDrops`）、单 IP 拦截数（`ipCapRejects`）、分片溢出数（`roomShardSpillovers`）及 HTTP 206 计数（`range206Served`）。
- `GET /api/rooms`：实时活跃房间与阵营人数列表。
