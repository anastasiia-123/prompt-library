```yaml
openapi: 3.0.3
info:
  title: Health API
  version: 1.0.0
paths:
  /health:
    get:
      summary: Перевірка працездатності сервера
      responses:
        '200':
          description: Сервер працює стабільно