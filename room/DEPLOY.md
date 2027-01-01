# 单实例房间服务

HTTPS 静态页默认通过 PeerServer 配对，也可以[同网互扫](FACE.md)由两人自行交换连接信息。以下配置用于切换到独立 WSS 服务。部署面向运维人员，玩家只需打开已接入的游戏页面。下面的配置不会修改 GitHub Pages、自动创建主机或申请证书。

## 启动条件

* 使用一台可长期运行 Node.js 22 或更新版本的主机。房间、席位、邀请和本队成绩都在进程内存里。使用一个进程、一个实例，不要启用集群、休眠或分流到多台机器。重启会让各房间结束。
* 为房间服务准备一个独立 HTTPS 来源、有效的受信任证书和支持 WebSocket 升级的反向代理。代理与 Node 在同一台机器，Node 只监听 127.0.0.1，默认端口 8194，可用环境变量 `PORT` 或 `--port` 覆盖。
* 使用本仓库完整副本，从根目录执行 `npm ci --omit=dev --ignore-scripts`。运行依赖仅有 `ws`。托管模式不会解压模型或提供站点文件。

将游戏和房间的**来源**填入进程环境。只写协议、主机和非默认端口，不带路径或斜杠。游戏如果是当前项目的 GitHub Pages，使用 `NEON_GAME_ORIGIN=https://duang28.github.io`，子目录由前端自己保留。`NEON_ROOM_ORIGIN` 填实际获准使用的 HTTPS 房间来源。两者都不能从邀请、查询参数或玩家输入读取。

```sh
npm run rooms:hosted
```

等效命令为 `node room/server.mjs --hosted`。将其交给主机现有的进程管理器，工作目录为项目根目录。使用专门的非特权用户，设置故障自动重启，在活跃比赛以外安排升级。配置缺失或协议不符时进程会拒绝启动。不要混用 `--lan` 和 `--hosted`。

## 反向代理和健康检查

只需把房间域名的 `/room` 透明转发给同机的监听地址。代理必须校验客户端请求的主机，保留浏览器的 `Origin` 与 `Sec-WebSocket-Protocol`，覆写 `Host` 为房间 HTTPS 来源的主机和可选端口，覆写 `X-Forwarded-Proto` 为 `https`、`X-Real-IP` 为实际的连接方 IP。不能直接透传客户端提供的 IP，禁止拼接地址列表。允许长连接并将读写超时设为至少 75 秒。下面是已有 HTTPS 虚拟主机内可用的 Nginx 配置片段，适用于默认 HTTPS 端口、代理直接接收客户端请求的情况。

```nginx
location = /room {
    proxy_pass http://127.0.0.1:8194;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto https;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_read_timeout 75s;
    proxy_send_timeout 75s;
}
location = /healthz {
    proxy_pass http://127.0.0.1:8194;
    proxy_set_header Host $host;
}
```

用 `GET /healthz` 或 `HEAD /healthz` 检查进程。正常时返回 200，GET 仅含 `ok` 和当前协议版本，不返回玩家或房间信息。可先在主机本地检查 `http://127.0.0.1:8194/healthz`。健康检查不代表代理升级成功，仍要通过游戏页面用两台设备实际开房和发车。其他 HTTP 路径均不提供游戏内容。

进程也支持用 `NEON_TLS_CERT` 和 `NEON_TLS_KEY` 同时指定 PEM 证书链和私钥文件，自行终止 TLS。私钥必须位于仓库和公开目录之外。此时代理到进程的一跳也需走 HTTPS，`--hosted` 仍然只绑定回环地址，需要外层受控入口。上面的 HTTP 代理示例应保持这两个变量未设置。

## 接入静态托管

1. 房间服务实际可访问后，在发布副本的 `site/index.html` 中，将 `<meta name="neon-room" content="">` 的 content 改成实际房间 **WSS** 地址，路径为 `/room`。也可以配置 HTTPS 来源，由客户端转换成 WSS。不要把令牌或密码放进地址。
2. 保留站点的项目子目录和所有相对路径。游戏的 `NEON_GAME_ORIGIN` 必须只指定可受信任的来源。同一个 GitHub Pages 域名下的不同项目共享来源，浏览器不会发送路径来区分它们。若同源内容不全可信，请使用独立游戏域名。
3. 服务和页面必须使用同一协议版本。先核对健康检查、代理、浏览器实际握手和断线恢复，再由获授权的维护者发布站点。回退时恢复空配置并重新发布静态站点，即可恢复单机、静态好友房和同网互扫。
4. 不要记录 WebSocket 消息、邀请片段、重连凭证或 TURN 密钥。保持代理和应用进程日志最小化。管理权限由房主连接持有，房号不授予管理权。

好友房客户端先用 WSS 入座，再尝试 WebRTC。没有 STUN 或 TURN 时仍可通过 WSS 中转比赛。可选环境变量 `NEON_STUN`、`NEON_TURN` 使用逗号分隔的服务 URL，TURN 需要服务器端 `NEON_TURN_SECRET`。浏览器只收到两小时有效的临时凭证。公开房使用 WSS 转发，不交换直连信令或下发 ICE 凭证。没有内置第三方服务，不要把共享密钥写进静态文件。评估主机访问延迟、可用性及中转带宽后再开放使用。

## 保护和本机验证

单实例限制为 32 房、128 个 WebSocket 客户端，每房四个车位。握手检查精确来源、主机、路径、协议和速率。每条消息不超过 32 KiB，另有限频、积压保护和独立的输错房号限制。心跳和超时会清理失联连接。默认房间仅按邀请进入，房号适合熟人分享，开启审批可进一步核实。

实例每 2.5 秒检查心跳，超过 7 秒未收到回应的连接会被清理。未申请或入座的空闲连接最多约 45 秒。车手掉线后按比赛状态另行保留重连额度。开房、换码、列出和加入公开房均有限频。房间只驻留内存，计划重启前请先确认没有进行中的比赛。

本机可运行 `node qa/https.mjs` 和 `node qa/online.mjs secure`。测试用临时 TLS 证书、游戏子目录和独立的回环 WSS 来源。密钥只在内存中生成，浏览器信任仅限测试进程。测试无需部署、修改系统信任库或打开公网。若 OpenSSL 不在 PATH，可用 `OPENSSL` 指定其可执行文件。
