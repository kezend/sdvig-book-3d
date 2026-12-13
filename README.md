# Сдвиг

[Открыть 3D-книгу](https://kezend.github.io/sdvig-book-3d/) · [Читать с начала](https://kezend.github.io/sdvig-book-3d/#reading) · [Флэтплан](https://kezend.github.io/sdvig-book-3d/#flatplan) · [Содержание](https://kezend.github.io/sdvig-book-3d/#reading/2)

«Генеративный дизайн как проектирование пространства возможностей» — визуальное исследование на 125 страницах. В книге можно листать развороты, загибать уголки, менять свет и рассматривать открытый переплёт. Просмотрщик также открывает собственные PDF.

[![Разворот книги «Сдвиг»](art/still-0.jpg)](https://kezend.github.io/sdvig-book-3d/)

## Навигация

В режиме чтения нажмите на название раздела на второй странице, чтобы перейти к нему. Во флэтплане можно менять размер миниатюр, выбирать главу и переключаться между разворотами и отдельными страницами. Нажатие на миниатюру открывает её в чтении, номер под ней ведёт на отдельную страницу, а 3D — к объёмной книге. Кнопка с цепочкой копирует ссылку на текущий вид. Загруженные с устройства PDF остаются локальными.

| Что открыть | Ссылка |
| --- | --- |
| Страница 115 | [#reading/115](https://kezend.github.io/sdvig-book-3d/#reading/115) |
| Разворот 114–115 | [#reading/114-115](https://kezend.github.io/sdvig-book-3d/#reading/114-115) |
| Флэтплан на странице 60 | [#flatplan/60](https://kezend.github.io/sdvig-book-3d/#flatplan/60) |
| Студия со светом «Кобальт» | [#studio/114?light=3](https://kezend.github.io/sdvig-book-3d/#studio/114?light=3) |
| Переплёт крупным планом | [#binding/macro](https://kezend.github.io/sdvig-book-3d/#binding/macro) |
| Облёт и студийные кадры | [#flight/114](https://kezend.github.io/sdvig-book-3d/#flight/114) · [#frames/1](https://kezend.github.io/sdvig-book-3d/#frames/1) |

## Локальный запуск

Готовый сайт лежит в корне проекта. Запустите HTTP-сервер из этой папки и откройте [localhost:8000](http://localhost:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Через HTTP просмотрщик загружает геометрию книги из `viewer/book.bin`. Для 3D-режима нужен браузер с WebGL 2.

## Изменение просмотрщика

В `src/book.js` описаны страницы и переплёт, в `src/studio.js` — сцена и освещение, в `src/space.js` — управление книгой и загрузка PDF. После правок в этих модулях пересоберите `viewer/space.js` через Node.js и npm.

```sh
npm install
npm run build
npm test
```

Разметка и стили находятся в `index.html`. Папка `pages/` содержит страницы, `small/` — их миниатюры, `art/` — материалы, рендеры и видео. Лицензии сторонних компонентов собраны в [licenses.txt](licenses.txt).
