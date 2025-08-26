
# yamock 🧪

**YAML 驱动的 Mock API 服务**：基于 Express + Handlebars 模板 + Faker 数据生成。
- 用 YAML 定义路由（method/path/status/headers/delay/body）
- 模板支持：`{{params.*}}`、`{{query.*}}`、`{{body.*}}`、`{{now}}`、`{{fake "person.firstName"}}`
- 适合前端本地联调、E2E 测试前的后端替身、CI 预置数据等场景

## 安装与运行
```bash
npm i
npm run dev
# 或
node bin/cli.js --file mock.yml --port 3000
```

## 配置示例（mock.yml）
```yaml
port: 3000
routes:
  - method: GET
    path: /users/:id
    status: 200
    delay_ms: 200
    headers:
      Content-Type: application/json
    body: |
      {
        "id": "{{params.id}}",
        "name": "{{fake \"person.firstName\"}} {{fake \"person.lastName\"}}",
        "email": "{{fake \"internet.email\"}}",
        "ts": "{{now}}"
      }

  - method: POST
    path: /login
    status: 200
    headers:
      Content-Type: application/json
    body: |
      {
        "token": "{{fake \"string.uuid\"}}",
        "user": "{{body.username}}"
      }
```

## 模板变量
- `params.*` 路径参数（如 `/users/:id` 的 `id`）  
- `query.*`  查询参数（如 `?page=1`）  
- `body.*`   JSON 请求体字段（POST/PUT/PATCH）  
- `now`      ISO 时间戳  
- `fake`     Faker 助手，例：`{{fake "internet.url"}}`

## 常见问题
- **返回 JSON 但没有加 Header？** 请在配置里给该路由加上 `Content-Type: application/json`。  
- **如何多环境？** 准备多份 YAML（如 `mock.dev.yml` / `mock.stg.yml`），启动时用 `--file` 切换。  
- **是否支持热更新？** 当前版本不支持自动热更，修改 YAML 后重启即可（Roadmap 里会加入 `--watch`）。

## Roadmap
- [ ] `--watch` 模式：文件变更自动重载路由  
- [ ] 随机延迟 / 错误注入（模拟不稳定网络）  
- [ ] 简易状态存储（在路由之间共享内存变量）  
- [ ] 多文件合并与 include

## 许可
MIT
