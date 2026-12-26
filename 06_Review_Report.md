# G6 • Issue Forge v2

Видимі S-01, S-02-A/B/C, M-01, S-03, REF-01. PNG у Evidence отримані з браузера, Gray — рендери SVG. В основному списку та деталях текст читається, REF-01 слід дивитися в повному розмірі. Перевірено 29 SVG на вихід тексту за межі батьківського прямокутника в Chromium. Це не експорт Figma. Фактичний протокол [Results](../Evidence/Results.txt) доповнює зображення, зокрема для випадаючих списків та повторного відкриття.

## A. Критерії

S1|Очікування|Стан|Факт Web / PNG + Results.txt|Результат|Залишок
---|---|---|---|---|---
AC-01.1|Користувач може ввести: Title Description|M-01|Є обидва поля • [T-01](../Evidence/M-01.png)|PASS|Повторити в Present
AC-01.2|Title є обов'язковим.|M-01|Title is required • [T-02](../Evidence/M-01-title.png)|PASS|Повторити в Present
AC-01.3|Description є обов'язковим.|M-01|Description is required • [T-02](../Evidence/M-01-description.png)|PASS|Повторити в Present
AC-01.4|Після створення заявка отримує: ID status = Open created_at author|S-03|ISS-009, Open, Lead, час • [T-01](../Evidence/S-03-new.png)|PASS|Повторити в Present
AC-01.5|Після створення issue його priority не встановлено.|S-03|Not Set • [T-01](../Evidence/S-03-new.png)|PASS|Повторити в Present
AC-02.1|— View issue list Авторизований член команди може переглянути список зареєстрованих issues.|S-02-A|8 рядків • [T-08](../Evidence/S-02-A.png)|PARTIAL|Серверні права або запис
AC-02.2|— Issue information in the list Для кожного issue у списку відображаються щонайменше: ID; Title; Status; Priority; Assignee, якщо він призначений.|S-02-A|П’ять колонок • [T-08](../Evidence/S-02-A.png)|PASS|Повторити в Present
AC-02.3|— View issue details Користувач може вибрати issue зі списку та відкрити сторінку його деталей.|S-02-A/B|ISS-003 відкрито • [T-09](../Evidence/S-03.png)|PASS|Повторити в Present
AC-02.4|— Issue details На сторінці issue відображаються: ID; Title; Description; Status; Priority; Assignee, якщо він призначений; Author; Created at.|S-03|Усі вісім полів • [T-09](../Evidence/S-03.png)|PASS|Повторити в Present
AC-02.5|— Empty list Якщо зареєстрованих issues немає, система відображає порожній список або повідомлення про відсутність issues.|S-02-C|No issues yet • [T-09](../Evidence/S-02-C.png)|PASS|Повторити в Present
US-03, AC, пункт 1|можна вибрати одного assignee;|S-03|Одиночний вибір • [T-03](../Evidence/S-03.png)|PASS|Повторити в Present
US-03, AC, пункт 2|assignee повинен бути членом команди;|S-03|Три імені в DOM • [T-03](../Evidence/S-03.png)|PARTIAL|Серверні права або запис
US-03, AC, пункт 3|призначати заявку може лише Team Lead;|S-03|Member disabled • [T-03](../Evidence/S-03-member.png)|PARTIAL|Серверні права або запис
US-03, AC, пункт 4|поточний assignee відображається у заявці.|S-03|Member A • [T-03](../Evidence/S-03.png)|PASS|Повторити в Present
AC-04.1|Допустимі значення встановленого Priority: Low, Normal, High, Critical;|S-03|Чотири опції в DOM • [T-04](../Evidence/S-03.png)|PASS|Повторити в Present
AC-04.2|Встановлювати та змінювати priority може лише Team Lead.|S-03|Member disabled • [T-04](../Evidence/S-03-member.png)|PARTIAL|Серверні права або запис
AC-05.1|Поточний status відображається для кожного issue.|S-02/S-03|Статуси в рядках і деталях • [T-05](../Evidence/S-02-A.png)|PASS|Повторити в Present
AC-05.2|Status відображається на сторінці issue.|S-03|Resolved • [T-05](../Evidence/S-03.png)|PASS|Повторити в Present
AC-05.3|Status відображається у списку issues.|S-02-A|8 значень • [T-08](../Evidence/S-02-A.png)|PASS|Повторити в Present
AC-06.1|Comment text cannot be empty.|S-03|Comment is required • [T-07](../Evidence/S-03-validation.png)|PASS|Повторити в Present
AC-06.2|Added comment is stored and shown for the issue.|S-03|Текст є після повернення • [T-07](../Evidence/S-03-saved.png)|PARTIAL|Серверні права або запис
AC-06.3|Comment author is stored and displayed.|S-03|Lead • [T-07](../Evidence/S-03-saved.png)|PARTIAL|Серверні права або запис
AC-06.4|Creation date/time is stored and displayed.|S-03|Дата і час • [T-07](../Evidence/S-03-saved.png)|PARTIAL|Серверні права або запис
AC-06.5|Failed save does not create a comment and produces an error.|S-03|Помилка, запису немає • [T-07](../Evidence/S-03-failure.png)|PARTIAL|Серверні права або запис
AC-07.1|Нова заявка створюється зі статусом Open.|S-03|Open • [T-01](../Evidence/S-03-new.png)|PASS|Повторити в Present
AC-07.2|Допустимі статуси: Open, In Progress, Resolved, Closed.|REF-01|Чотири стани REF • [T-05](../Evidence/Gray_REF-01.png)|PASS|Повторити в Present
AC-07.3|Після зміни статусу система зберігає нове значення та відображає його при наступному перегляді заявки.|S-03|In Progress після повернення • [T-05](../Evidence/S-03-member.png)|PARTIAL|Серверні права або запис
AC-07.4|Користувач, який не є виконавцем заявки, не може змінити її статус.|S-03|Lead disabled • [T-06](../Evidence/S-03.png)|PARTIAL|Серверні права або запис
AC-07.5|Система не дозволяє встановити значення статусу, якого немає у визначеному переліку.|S-03|Інші цілі відхилено моделлю • [T-05](../Evidence/Gray_REF-01.png)|PARTIAL|Серверні права або запис
AC-08.1|Заявка з priority = High і статусом, відмінним від Closed, відображається у списку Important Issues.|S-02-B|002 і 003 • [T-08](../Evidence/S-02-B.png)|PASS|Повторити в Present
AC-08.2|Заявка з priority = Critical і статусом, відмінним від Closed, відображається у списку Important Issues.|S-02-B|001 і 007 • [T-08](../Evidence/S-02-B.png)|PASS|Повторити в Present
AC-08.3|Заявки з priority = Low або Normal не відображаються у списку Important Issues.|S-02-B|005 і 008 відсутні • [T-08](../Evidence/S-02-B.png)|PASS|Повторити в Present
AC-08.4|Заявки зі status = Closed не відображаються незалежно від priority.|S-02-B|004 відсутня • [T-08](../Evidence/S-02-B.png)|PASS|Повторити в Present

## Правила й рішення

Джерело|Очікування|Доказ та результат|Залишок
---|---|---|---
BR-01, D-02|Межа сесії|S-01 лише напис, PASS для D-02, BR-01 NOT VERIFIABLE|Login, сесії
BR-02 D-01|Спільний список та модальне створення|M-01, S-02-A, T-01 PASS для UI|Серверна роль
BR-03/04 D-03/04|Open, Not Set, немає виконавця, можливе перепризначення|S-03-new і T-03 PASS|Повторити в реальній системі
BR-05/06 D-05|Чотири рівні лише Lead|T-04, S-03-member PASS для UI|Сервер
BR-07/08/08.1 D-06|Тільки виконавець, 4 ребра, Apply|T-05/06, REF-01, ISS-003 PASS для моделі|Сервер, одночасні зміни
BR-09/09.1 D-07|High/Critical без Closed, повернення|T-08/09, S-02-B містить Resolved PASS|Present
BR-10/11/12|Без видалення, історії та AI в MVP|T-10 огляд екранів PASS|Майбутні рекомендації поза релізом
D-08|Підготовлені приклади|M-01 → ISS-009, PASS для даних, PARTIAL для Figma|Present
NFR-01–04|Менше секунди, автентифікація, HTTPS, резервування|NOT VERIFIABLE|Навантаження, вхід, TLS, відновлення копії

## B. Зручність та C. Виправлення

UX-01 і DEF-01 описані в Change_Log. Список на вузькому дисплеї потребує горизонтального прокручування. Desktop залишається цільовим за D-01. Спостереження не є сертифікацією доступності чи відгуком людини.

UI design coverage • усі 33 критерії мають представлення в плані та Web. Для Figma partial до імпорту й перевірки. Prototype evidence • Web verified, Present not provided. Зберігання діє в пам’яті сторінки. Реалізаційні перевірки наведено вище. Контроль D потребує особистого висновку студента.
