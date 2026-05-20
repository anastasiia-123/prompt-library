**Проблема (Code Smell):** Зайве використання конструкції `if/else` для повернення булевого значення (Overcomplicated boolean return), а також погана назва аргументу `u`.
**Рефакторинг:** Код можна скоротити до одного рядка:
```javascript
function isAdult(user) {
    return user.age > 18;
}