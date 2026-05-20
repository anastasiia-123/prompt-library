// prompt-library/prompts/backend-prompts.ts

export const BackendPromptLibrary = {
    // --- CATEGORY 1: CODE GENERATION ---

    /**
     * 1. Генерація Express.js route handler з валідацією
     * Техніка: Role-based + Zero-shot
     */
    generateExpressRoute: (entity: string, fields: string[]): string => {
        return `Ти — Senior Node.js розробник. Напиши безпечний Route Handler для Express.js для сутності [${entity}]. 
Обов'язкові поля для валідації: [${fields.join(', ')}]. 
Використовуй класичний JavaScript/TypeScript, обробку помилок через try/catch та повертай відповідь у форматі JSON.`;
    },

    /**
     * 2. Генерація Prisma schema для заданих entities
     * Техніка: Few-shot (навчання на прикладах)
     */
    generatePrismaSchema: (entities: string): string => {
        return `Ти — архітектор баз даних. Згенеруй Prisma ORM схему для наступних моделей: [${entities}].
Ось приклад правильного моделювання один-до-багатьох:
\`\`\`prisma
model User {
  id    Int    @id @default(autoincrement())
  posts Post[]
}
model Post {
  id       Int    @id @default(autoincrement())
  authorId Int
  author   User   @relation(fields: [authorId], references: [id])
}
\`\`\`
На основі цього прикладу згенеруй схему для моїх моделей, враховуючи зв'язки та типи даних.`;
    },

    // --- CATEGORY 2: CODE REVIEW ---

    /**
     * 3. Security review middleware коду
     * Техніка: Role-based + Chain-of-Thought (CoT)
     */
    reviewMiddlewareSecurity: (code: string): string => {
        return `Ти — експерт із кібербезпеки (Application Security). Проаналізуй наступний код Express.js middleware на наявність вразливостей:
\`\`\`javascript
${code}
\`\`\`
Думай крок за кроком (Chain-of-Thought):
1. Спочатку виділи потенційні слабкі місця (витік даних, SQL-ін'єкції, відсутність екранування).
2. Оціни ризики.
3. Запропонуй виправлену та безпечну версію коду.`;
    },

    /**
     * 10. Refactoring: виявлення code smells
     * Техніка: Role-based
     */
    findCodeSmells: (code: string): string => {
        return `Ти — Tech Lead команди. Проведи рефакторинг цього коду та знайди "code smells" (дублювання, задовгі методи, погані назви змінних):
\`\`\`javascript
${code}
\`\`\`
Виведи список проблем та фінальний чистий варіант коду.`;
    },

    // --- CATEGORY 3: TESTING ---

    /**
     * 4. Генерація unit тестів для сервісного класу
     * Техніка: Zero-shot
     */
    generateUnitTests: (className: string, methods: string[]): string => {
        return `Згенеруй модульні тести (Unit Tests) за допомогою Jest для класу [${className}]. 
Потрібно протестувати такі методи: [${methods.join(', ')}]. 
Включи перевірку успішного виконання та обробку помилок (крашів). Використовуй mocks для зовнішніх залежностей.`;
    },

    /**
     * 5. Пояснення складного коду простими словами
     * Техніка: Zero-shot (Поясни як для 5-річного)
     */
    explainCodeSimply: (code: string): string => {
        return `Поясни цей складний бекенд-код простими словами, ніби я новачок у програмуванні:
\`\`\`javascript
${code}
\`\`\`
Розбий логіку на прості метафори та буліти.`;
    },

    // --- CATEGORY 4: DOCUMENTATION ---

    /**
     * 6. Перетворення SQL запиту в Prisma query
     * Техніка: Zero-shot
     */
    sqlToPrisma: (sql: string): string => {
        return `Перетвори цей чистий SQL-запит у синтаксис запитів Prisma ORM Client:
\`\`\`sql
${sql}
\`\`\`
Додай короткі коментарі, який метод за що відповідає.`;
    },

    /**
     * 8. OpenAPI специфікація для заданих маршрутів
     * Техніка: Few-shot
     */
    generateOpenApi: (routesInfo: string): string => {
        return `Згенеруй специфікацію OpenAPI 3.0 у форматі YAML для наступних маршрутів: [${routesInfo}].
Ось приклад базової структури:
\`\`\`yaml
openapi: 3.0.3
info:
  title: API
  version: 1.0.0
paths: {}
\`\`\`
Доповни її схемами запитів та відповідей для мого випадку.`;
    },

    // --- CATEGORY 5: DEBUGGING ---

    /**
     * 7. Docker multi-stage Dockerfile для Node.js
     * Техніка: CoT (Крок за кроком)
     */
    generateMultiStageDocker: (packageJson: string): string => {
        return `На основі цього package.json згенеруй оптимізований Multi-stage Dockerfile для Node.js:
\`\`\`json
${packageJson}
\`\`\`
Розпиши процес крок за кроком: етап збірки (build stage) з devDependencies та фінальний легкий етап (production stage) лише з production модулями на базі alpine іміджу.`;
    },

    /**
     * 9. Debugging TypeScript compile error
     * Техніка: Role-based + CoT
     */
    debugTsError: (errorLog: string, codeContext: string): string => {
        return `Ти — компайлер Node.js та TypeScript експерт. Я отримав помилку компіляції:
Лог помилки: "${errorLog}"
Контекст коду:
\`\`\`typescript
${codeContext}
\`\`\`
Покроково проаналізуй причину виникнення помилки типу (Type Mismatch або Missing Property) та дай виправлений шматок коду.`;
    }
};