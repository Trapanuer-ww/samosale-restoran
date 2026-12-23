# Samosale для ресторанных сетей

[Страница](https://trapanuer-ww.github.io/samosale-restoran/premium/) · [Первый экран](desktop.jpg) · [Мобильный экран](mobile.jpg) · [План пилота](terra-pilot.pdf)

Отдельная посадочная страница для обсуждения программы с управляющей компанией. Название Enterprise и условия индивидуального сопровождения предложены в рамках тестового задания. Это не утверждённый тариф и не обязательство поставщика. «Терра», 24 ресторана, 4 города, 2 точки пилота, гость и его приглашение — вымышленный пример. Фактические результаты не заявлены.

## Как пройти путь клиента

1. На модели ресторана выберите кассу или столик. Стрелки переключают три события, от первого чека до возвращения гостя. Суммы условные. Видеодемо открывается отдельно.
2. В [интеграциях](https://trapanuer-ww.github.io/samosale-restoran/premium/#integrations) выберите кассу и перенесите её в план. Конкретную версию и условия подключения проверяет интегратор.
3. В [примере сети «Терра»](https://trapanuer-ww.github.io/samosale-restoran/premium/#case) раскройте третий вопрос. Минимальное число дополнительных визитов равно отношению затрат на пилот к марже с визита с округлением вверх. Подставьте собственные суммы. Исходные числа иллюстрируют расчёт, фактическая окупаемость не гарантируется.
4. В [согласовании](https://trapanuer-ww.github.io/samosale-restoran/premium/#approval) переключите отдел, чтобы увидеть его вопросы и материалы для встречи.
5. Проверьте [условия подключения](https://trapanuer-ww.github.io/samosale-restoran/premium/#faq) и соберите [план запуска](https://trapanuer-ww.github.io/samosale-restoran/premium/#plan). Его можно отредактировать, скопировать и сохранить в PDF.

Статические файлы, без сборки. Из корня репозитория запустите `python3 -m http.server 8231` и откройте `http://localhost:8231/premium/`. Для копирования через Clipboard API нужен HTTPS или localhost. При запрете доступа к буферу текст выделяется для ручного копирования.

Ответы обрабатываются в браузере. План можно сохранить через системное окно печати. Кнопка обсуждения открывает выбор канала. В почтовый черновик подставляются ответы из готового плана. В Telegram пользователь сам вставляет план. Сайт не отправляет данные в CRM и не записывает на встречу.

## Источники

- [Oxide](https://oxide.computer/) послужил ориентиром для подачи продукта через демонстрацию. Модель ресторана и сценарий взаимодействия созданы для этого проекта.

- [Описание программы для ресторанов](https://samosale.ru/restoran), [регистрация с менеджером](https://support.samosale.ru/knowledge_base/item/329824), [подключение iiko](https://support.samosale.ru/knowledge_base/item/329546), [контакты](https://samosale.ru/contacts).
- Шрифт Onest, версия логотипа для тёмного фона и [ролик из основного концепта](../README.md). Реалистичные изображения созданы для концепта встроенным инструментом ImageGen. В репозитории используются версии WebP.

<details>
<summary>Запросы для изображений</summary>

**premium/restaurant.webp**

Create one exceptionally refined premium Octane rendered architectural scale model, an isometric cutaway of a sophisticated working fine-dining restaurant at night. A striking, tactile, meticulously crafted, technical industrial design studio visualization in 3D. LANDSCAPE 1.38:1 composition. A complete three-quarter view of a single rectangular floating restaurant floor diorama with its entire silhouette visible on PURE SOLID BLACK #000000, absolute black under it, empty outside the object. Generous safe border, no clipping. Center the model using almost all the frame width. Camera looks down at 32 degrees from up in the air, front corner towards us near bottom center, like a beautiful axonometric architectural drawing but a hyperreal architectural model. No roof and no upper floors. The two walls closest to camera removed completely. Tall dark bronze steel framed full-height window grids on back right wall, exposed charcoal fluted wall on back left. Inside a single sophisticated design restaurant: rich warm light spills from the exquisitely detailed backlit copper and glass bar on the left with bottles and row of upholstered high stools, emerald green banquettes at right, carefully spaced identical small groups of dark bentwood dining chairs around six round cream stone tables set with tiny white plates, glasses, glowing warm amber table lamps, realistic large potted olive trees in corners. In the near right corner a beautiful little host stand with an actual small glowing point-of-sale tablet, clear aisle through middle of room. Architectural pendant lights over tables. Every surface intentional, elegant and real. The base is a thin layered dark graphite metal slab, industrial tech, single beautiful fine vivid luminous mint-green light line inset between layers on both visible sides of the thin floating black base, tracing its perimeter. Amber internal lighting and beautifully deep emerald upholstery balanced with restrained mint highlights and some diffused moonlight on edges for clarity. Very sharp and intricate, museum scale crafted down to the tiniest details like a photograph of a real luxury detailed building model. Moody but legible. No people, NO typography, no text, no HUD, no marks or callouts, no interface, no borders, no additional objects, no background gradient or ground reflection, no surroundings, no other buildings. Avoid cartoon, avoid toy, avoid sci-fi, no exaggerated neon.

**premium/terra.webp**

Photorealistic warm architectural interiors photograph, portrait aspect ratio 4:5. Sophisticated intimate contemporary Italian fine dining restaurant in the city called Terra. Taken from table height for a Wallpaper magazine feature. In crisp foreground a round table with elegant off-white linen cloth and realistic sparkling wine glasses, white cloth napkins, a small single elegant brushed brass glowing dome table lamp. Behind it a rich curving olive leather banquette, warm dark walnut panel walls, a very tall arched window on the left letting in a streak of low golden late afternoon sunlight through a sheer curtain, a large indoor olive tree, a sophisticated cinematic amber backlit bar in distance. Inviting, intimate layers of tables set ready for evening guests. Architectural drama and great care in table setting. Velvety deep very dark forest green and brown shadows, luminous amber glow. Natural tactile, shot on Hasselblad. No people, no letters, no brand marks, no signage, no text, no writing or graphic overlay.

</details>
