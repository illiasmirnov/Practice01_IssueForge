# Контроль A та G4 • відповідність 33 критеріїв

S1 §5|Локальний ID|Стан|Контроль|Тест|Рівень|План|Очікування
---|---|---|---|---|---|---|---
AC-01.1|UIR-01|M-01|C04/05|T-01|UI + Web|COVERED|Користувач може ввести: Title Description
AC-01.2|UIR-02|M-01|C04|T-02|UI + Web|COVERED|Title є обов'язковим.
AC-01.3|UIR-03|M-01|C05|T-02|UI + Web|COVERED|Description є обов'язковим.
AC-01.4|UIR-04|S-03|C06|T-01|UI + Web|COVERED|Після створення заявка отримує: ID status = Open created_at author
AC-01.5|UIR-05|S-03|C10|T-01|UI + Web|COVERED|Після створення issue його priority не встановлено.
AC-02.1|UIR-06|S-02-A|C01|T-08|UI + Web|COVERED|— View issue list Авторизований член команди може переглянути список зареєстрованих issues.
AC-02.2|UIR-07|S-02-A|C03|T-08|UI + Web|COVERED|— Issue information in the list Для кожного issue у списку відображаються щонайменше: ID; Title; Status; Priority; Assignee, якщо він призначений.
AC-02.3|UIR-08|S-02-A/B|C03|T-09|UI + Web|COVERED|— View issue details Користувач може вибрати issue зі списку та відкрити сторінку його деталей.
AC-02.4|UIR-09|S-03|C08–11|T-09|UI + Web|COVERED|— Issue details На сторінці issue відображаються: ID; Title; Description; Status; Priority; Assignee, якщо він призначений; Author; Created at.
AC-02.5|UIR-10|S-02-C|empty|T-09|UI + Web|COVERED|— Empty list Якщо зареєстрованих issues немає, система відображає порожній список або повідомлення про відсутність issues.
US-03, AC, пункт 1|UIR-11|S-03|C09|T-03|UI + Web|COVERED|можна вибрати одного assignee;
US-03, AC, пункт 2|UIR-12|S-03|C09|T-03|UI + Web|COVERED|assignee повинен бути членом команди;
US-03, AC, пункт 3|UIR-13|S-03|C09|T-03|UI + Web|COVERED|призначати заявку може лише Team Lead;
US-03, AC, пункт 4|UIR-14|S-03|C09|T-03|UI + Web|COVERED|поточний assignee відображається у заявці.
AC-04.1|UIR-15|S-03|C10|T-04|UI + Web|COVERED|Допустимі значення встановленого Priority: Low, Normal, High, Critical;
AC-04.2|UIR-16|S-03|C10|T-04|UI + Web|COVERED|Встановлювати та змінювати priority може лише Team Lead.
AC-05.1|UIR-17|S-02/S-03|C11|T-05|UI + Web|COVERED|Поточний status відображається для кожного issue.
AC-05.2|UIR-18|S-03|C11|T-05|UI + Web|COVERED|Status відображається на сторінці issue.
AC-05.3|UIR-19|S-02-A|row|T-08|UI + Web|COVERED|Status відображається у списку issues.
AC-06.1|UIR-20|S-03|C12|T-07|UI + Web|COVERED|Comment text cannot be empty.
AC-06.2|UIR-21|S-03|C13|T-07|UI + Web|COVERED|Added comment is stored and shown for the issue.
AC-06.3|UIR-22|S-03|C13|T-07|UI + Web|COVERED|Comment author is stored and displayed.
AC-06.4|UIR-23|S-03|C13|T-07|UI + Web|COVERED|Creation date/time is stored and displayed.
AC-06.5|UIR-24|S-03|C13|T-07|UI + Web|COVERED|Failed save does not create a comment and produces an error.
AC-07.1|UIR-25|S-03|C06|T-01|UI + Web|COVERED|Нова заявка створюється зі статусом Open.
AC-07.2|UIR-26|REF-01|C11|T-05|UI + Web|COVERED|Допустимі статуси: Open, In Progress, Resolved, Closed.
AC-07.3|UIR-27|S-03|C11|T-05|UI + Web|COVERED|Після зміни статусу система зберігає нове значення та відображає його при наступному перегляді заявки.
AC-07.4|UIR-28|S-03|C11|T-06|UI + Web|COVERED|Користувач, який не є виконавцем заявки, не може змінити її статус.
AC-07.5|UIR-29|S-03|C11|T-05|UI + Web|COVERED|Система не дозволяє встановити значення статусу, якого немає у визначеному переліку.
AC-08.1|UIR-30|S-02-B|C01|T-08|UI + Web|COVERED|Заявка з priority = High і статусом, відмінним від Closed, відображається у списку Important Issues.
AC-08.2|UIR-31|S-02-B|C01|T-08|UI + Web|COVERED|Заявка з priority = Critical і статусом, відмінним від Closed, відображається у списку Important Issues.
AC-08.3|UIR-32|S-02-B|C01|T-08|UI + Web|COVERED|Заявки з priority = Low або Normal не відображаються у списку Important Issues.
AC-08.4|UIR-33|S-02-B|C01|T-08|UI + Web|COVERED|Заявки зі status = Closed не відображаються незалежно від priority.

COVERED означає наявність рішення в плані. Для збереження, прав і NFR потрібен окремий серверний тест. T-10 перевіряє межі §8 для всіх станів.
