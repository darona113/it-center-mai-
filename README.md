# Институт № 8 «Компьютерные науки»

Студенческий путеводитель на Vite и React.

## Локальный запуск

```sh
npm ci
npm run dev
```

После запуска сайт доступен по адресу [http://localhost:5173/it-center-mai-/](http://localhost:5173/it-center-mai-/). Для проверки production-сборки используйте `npm run build` и `npm run preview`.

## Проходные баллы

`npm run sync:admission` читает две московские конкурсные группы из [каталога МАИ](https://priem.mai.ru/base/programs/). Скрипт обновляет `src/data/admission.json` после проверки обеих групп. Можно передать сохранённый файл каталога как аргумент для локальной проверки. GitHub Actions собирает сайт при изменениях в main и обновляет его из каталога по понедельникам. Если каталог недоступен во время планового запуска, предыдущая публикация сохраняется.

## Материалы

- [Фотографии IT-этажа](https://mai.ru/campus/locations/spaces/) и [фото коворкинга](https://mai.ru/press/news/detail.php?ID=168752) взяты из материалов МАИ. Анимированный обзор собран из этих фотографий.
- [Портреты преподавателей](https://institutes.mai.ru/computing/it-education/) опубликованы Институтом № 8.
- [Фото с авиахакатона «ИИ-вызовы»](https://mai.ru/press/news/detail.php?ID=190149) предоставлено пресс-службой МАИ.
- [Полный план кампуса](https://en.mai.ru/life/campus/) взят на сайте МАИ. Контуры 3D-модели перерисованы с него, высоты условные. Архитектурная иллюстрация сгенерирована отдельно по этой же схеме.
- [Маёвский словарь](https://mai-sten.online/info/handbook/) использован для проверки университетских прозвищ.

Для HTTPS-запроса к приёмной комиссии используется [сертификат НУЦ Минцифры](https://gu-st.ru/content/lending/russian_trusted_root_ca_pem.crt). Он добавлен только к запросу скрипта к priem.mai.ru.

### Иллюстрация кампуса

Файл: `public/media/campus-illustration.webp`. Создан встроенным ImageGen по официальному плану МАИ.

<details>
<summary>Запрос для иллюстрации</summary>

Create a wide horizontal isometric architectural vignette based on the attached official Moscow Aviation Institute map. Focus on the blue main-campus footprints in the upper half north of the diagonal Volokolamskoe highway, preserve the long left wing / top wings, internal courtyards and the L-shaped Main Academic Building near the center lower tip of the campus, with that specific L-shaped building highlighted in muted jade. Recompose as a small physical plaster architecture model against a pale bone drafting board with fine subtle grid, solar side lighting, off-white concrete, faint dark street paths, a few understated trees. Aesthetic of a well edited architecture school journal with generous surrounding margins. No text, no decorative UI, no legibility-dependent map artifacts. Camera angled directly above the model, and keep the layout recognizable. It's an editorial illustration paired with the official map, not used as a navigation map.

</details>
