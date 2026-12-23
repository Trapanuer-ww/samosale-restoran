# Samosale для ресторанных сетей

[Страница](https://trapanuer-ww.github.io/samosale-restoran/premium/) · [Первый экран](desktop.jpg) · [Мобильный экран](mobile.jpg) · [План пилота](terra-pilot.pdf)

Отдельная посадочная страница для обсуждения программы с управляющей компанией. Название Enterprise и условия индивидуального сопровождения предложены в рамках тестового задания. Это не утверждённый тариф и не обязательство поставщика. «Терра», 24 ресторана, 4 города, 2 точки пилота, гость и его приглашение — вымышленный пример. Фактические результаты не заявлены.

## Порядок блоков

1. Первый экран и демо гостевого сценария
2. Подход к запуску — `#approach`
3. Пример «Терры» и PDF для руководства — `#case`
4. Материалы для пяти участников согласования — `#approval`
5. Конструктор плана, копирование и печать — `#plan`
6. Вопросы о подключении — `#faq`
7. Контакты и переход на общий лендинг

Статические файлы, без сборки. Из корня репозитория запустите `python3 -m http.server 8231` и откройте `http://localhost:8231/premium/`. Для копирования через Clipboard API нужен HTTPS или localhost. При запрете доступа к буферу текст выделяется для ручного копирования.

Ответы обрабатываются в браузере. План можно сохранить через системное окно печати. Кнопка обсуждения открывает выбор канала. В почтовый черновик подставляются ответы из готового плана. В Telegram пользователь сам вставляет план. Сайт не отправляет данные в CRM и не записывает на встречу.

## Источники

- [Описание программы для ресторанов](https://samosale.ru/restoran), [регистрация с менеджером](https://support.samosale.ru/knowledge_base/item/329824), [подключение iiko](https://support.samosale.ru/knowledge_base/item/329546), [контакты](https://samosale.ru/contacts).
- Шрифт Onest, версия логотипа для тёмного фона и [ролик из основного концепта](../README.md). Реалистичные изображения созданы для концепта встроенным инструментом ImageGen. В репозитории используются версии WebP.

<details>
<summary>Запросы для изображений</summary>

**premium/welcome.webp**

Photorealistic candid editorial photograph for a world-class restaurant hospitality campaign. Cinematic wide horizontal still, 2.1:1, full bleed to all edges, no text anywhere. In an intimate high-end contemporary European restaurant at golden hour, on the RIGHT of the image a very charismatic, handsome male maître d’ / restaurant director, 38 years old, dark brown hair neatly swept back with a loose wave, elegantly groomed short beard, tailored dark espresso suit, crisp open-collar white shirt, small elegant white pocket square, is leaning slightly forward to welcome a familiar female guest, with a genuine subtle warm smile, his gaze downward and towards the left. He is shown in crisp side three-quarter profile from waist up in a very natural candid interaction. His face is the unmistakable focal point lit beautifully by warm late afternoon sunlight, realistic skin texture, his eyes clearly visible. His face centered at x=75%, y=37% in the composition, head fully inside frame with generous space above it. Only a softly out-of-focus hint of the back of the seated female guest's dark hair and shoulder low at x=52%, lower middle foreground. Elegant crystal glasses on tables, a small glowing brass mushroom table lamp at lower right, dark walnut paneling, tall mullioned windows with warm sheer curtains behind him at the far right, muted olive velvet, out-of-focus glints from other tables. Rich luminous amber and caramel highlights, deep cocoa shadows, filmic contrast, Leica 50mm, beautifully art-directed yet unposed, luxurious hospitality magazine cover quality. Composition crucial: entire LEFT 46 percent is VERY DARK low detail, blurred deep near-black dark olive wood paneled interior with a little bokeh, perfect empty space for future headline, visually connected with restaurant, no hard transition. All action in RIGHT HALF, man's face clear and large. No text, logos, no graphics, no collage, no signs, no letters, no markings, no visible phones, no eyewear.

**premium/terra.webp**

Photorealistic warm architectural interiors photograph, portrait aspect ratio 4:5. Sophisticated intimate contemporary Italian fine dining restaurant in the city called Terra. Taken from table height for a Wallpaper magazine feature. In crisp foreground a round table with elegant off-white linen cloth and realistic sparkling wine glasses, white cloth napkins, a small single elegant brushed brass glowing dome table lamp. Behind it a rich curving olive leather banquette, warm dark walnut panel walls, a very tall arched window on the left letting in a streak of low golden late afternoon sunlight through a sheer curtain, a large indoor olive tree, a sophisticated cinematic amber backlit bar in distance. Inviting, intimate layers of tables set ready for evening guests. Architectural drama and great care in table setting. Velvety deep very dark forest green and brown shadows, luminous amber glow. Natural tactile, shot on Hasselblad. No people, no letters, no brand marks, no signage, no text, no writing or graphic overlay.

</details>
