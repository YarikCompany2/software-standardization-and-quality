# Лабораторна робота №7
## Статичний аналіз коду та автоматизація перевірок якості за допомогою GitHub Actions

**Виконав:** Романенко Ярослав Олександрович

**Група:** 6.1213-пі-2

**Дата:** 05.12.2026

## Середовище тестування
- **Node.js:** v26.13.1
- **npm:** 12.2.3
- **ESLint:** v10.16.0
- **Vitest:** 5.0.3
- **Репозиторій:** https://github.com/YarikCompany2/software-standardization-and-quality
- **Гілка:** lab7

## Статичний аналіз
Файл: `src/order-utils.js`

| Правило | Проблема | Виправлення |
|---|---|---|
| `no-unused-vars` | У функції `calculateOrderTotal` оголошено змінну `temporaryDiscount = 10`, яка ніде не використовується | Видалено зайву змінну `temporaryDiscount`, оскільки за Test Basis знижка не передбачена |
| `no-unused-vars` | У функції `calculateOrderWithDelivery` параметр `shippingCost` визначений у сигнатурі, але не використовується у тілі функції | Використано параметр `shippingCost` у виразі повернення `total + shippingCost` |
| `no-undef` | У функції `calculateOrderWithDelivery` використано неоголошену змінну `deliveryCost` | Замінено `deliveryCost` на переданий параметр `shippingCost` |

| Етап | Errors | Warnings |
|---|---|---|
| До виправлення | 3 | 0 |
| Після виправлення | 0 | 0 |

## Результати тестування
| Функція | Test Data | Expected | Actual | Result |
|---|---|---|---|---|
| `calculateOrderTotal` | `100, 3` | `300` | `300` | Passed |
| `calculateOrderWithDelivery` | `300, 100` | `400` | `400` | Passed |

## Continuous Integration
Workflow: `Code Quality` (`.github/workflows/quality.yml`)

| Етап | Expected | Actual | Workflow Run (URL) |
|---|---|---|---|
| Початковий запуск (`Configure ESLint and GitHub Actions`) | Success | Success | https://github.com/YarikCompany2/software-standardization-and-quality/actions/runs/47541719006 |
| Контрольоване порушення (`Introduce lint violation for CI demonstration`) | Failure | Failure | https://github.com/YarikCompany2/software-standardization-and-quality/actions/runs/47542487297 |
| Після виправлення (`Fix lint violation`) | Success | Success | https://github.com/YarikCompany2/software-standardization-and-quality/actions/runs/47542626476 |

## Аналіз невдалого запуску
- **Step, що завершився невдало:** `Run ESLint` (`npm run lint`)
- **Правило ESLint:** `no-unused-vars`
- **Причина порушення:** У функцію `calculateOrderTotal` файлу `src/order-utils.js` було навмисно додано невикористану змінну `const unusedValue = 100;`. Під час запуску `eslint src --max-warnings 0` ESLint зафіксував 1 помилку (`'unusedValue' is assigned a value but never used`) і завершив роботу з кодом виходу `1`.
- **Чому наступний Step не виконався:** У GitHub Actions за замовчуванням після падіння будь-якого кроку виконання наступних звичайних кроків у межах job зупиняється, тому крок `Run Unit and Component Integration Tests` отримав статус `Skipped` (не виконувався).
- **Спосіб виправлення:** Видалено рядок `const unusedValue = 100;` із `src/order-utils.js`, виконано локальну перевірку через `npm run lint` та `npm run test:ci`, після чого виправлення зафіксовано комітом і відправлено до гілки `lab7`.

## Pull Request
- **Посилання:** https://github.com/YarikCompany2/software-standardization-and-quality/actions/runs/47541703305
- **Результат Checks:** Усі перевірки `Code Quality` (`on: push` та `on: pull_request`) завершилися зі статусом `Success`, після чого гілку `lab7` успішно об'єднано з `main`.

## Висновок
У ході лабораторної роботи було налаштовано статичний аналіз JavaScript-коду за допомогою ESLint у директорії `lab7`, виявлено та усунуто порушення правил `no-unused-vars` і `no-undef` у модулі `src/order-utils.js` відповідно до вимог Test Basis, а також підтверджено коректність роботи функцій новими unit-тестами у Vitest. Налаштовано автоматизований CI-пайплайн `Code Quality` у GitHub Actions, перевірено його роботу на сценарії `Success -> Failure -> Success` та виконано безпечне злиття змін у гілку `main` через Pull Request після успішного проходження всіх перевірок.