#  Конвертер температур (Express.js)

Контрольная работа №5 по backend-разработке.  
Приложение на Express.js для конвертации температур между шкалами: **Цельсий**, **Фаренгейт**, **Кельвин**.

##  Функционал

- Поддержка трёх шкал: `celsius`, `fahrenheit`, `kelvin`.
- Три способа отправки данных:
  - Через **URL-параметры**: `GET /api/convert/25/from/celsius/to/fahrenheit`
  - Через **query-параметры**: `GET /api/convert?value=25&from=celsius&to=fahrenheit`
  - Через **тело POST-запроса**: `POST /api/convert` с JSON
- Собственный middleware для логирования запросов.
- Раздача статики (`index.html`).
- Модульная структура: `routes`, `controllers`, `middleware`.

