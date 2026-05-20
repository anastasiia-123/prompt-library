# 🧠 Backend Prompt Library — Практична робота №6 (Частина 1)

Репозиторій містить структуровану, параметризовану бібліотеку промптів для автоматизації повсякденних задач бекенд-розробника (Node.js, Express, Prisma, Docker).

## 🚀 Огляд техніки промптингу
У бібліотеці використано 4 професійні техніки взаємодії з ШІ:
1. **Role-based** (ініціалізація ролі експерта)
2. **Chain-of-Thought (CoT)** (покрокове мислення ШІ)
3. **Few-shot** (навчання моделі на прикладах коду)
4. **Zero-shot** (прямі запити для простих задач)

## 📁 Структура бібліотеки (TypeScript)
Усі 10 шаблонів промптів загорнуті в модуль `prompts/backend-prompts.ts` і розбиті на 5 категорій:
* **Code Generation:** Маршрути Express, Prisma моделі.
* **Code Review:** Аудит безпеки, пошук Code Smells.
* **Testing:** Генерація Unit-тестів на Jest.
* **Documentation:** Документування OpenAPI, пояснення логіки.
* **Debugging:** Оптимізація Dockerfile, виправлення помилок TypeScript.

## 💻 Як використовувати шаблони
Імпортуйте модуль у свій TypeScript/JavaScript код та передайте параметри:
```typescript
import { BackendPromptLibrary } from './prompts/backend-prompts';

// Генеруємо промпт для ШІ
const prompt = BackendPromptLibrary.generateExpressRoute('Recipe', ['title', 'category']);
console.log(prompt);