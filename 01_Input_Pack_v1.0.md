# Mini Issue Tracker · Input Pack

SOURCE • SD_Spec(1).docx (S1), доступні §1–8 з таблицями та заголовок UX/UI. §1–2. Внутрішня вебсистема скорочує час від реєстрації проблеми до призначення та вирішення. У команді два Team Member та один Team Lead. Лише вони користуються системою після автентифікації.

SOURCE • §8 переважає Candidate MVP §4. Включено US-01–08. Відкладено US-09 через зберігання та перевірку файлів (§7). Майбутнє — SR-10 і SR-11. §1 KC-05 і §2 Out of Scope виключають інтеграції з трекерами, портал клієнтів, billing, hosting, CI/CD, time tracking, повне керування проєктами та мобільний застосунок.

SOURCE • §1 Open Questions + §5 US-03. Лише Lead призначає виконавця. BR-06 регулює тільки priority.

## Правила §3 • SOURCE

BR-01 — Authorized users  
Системою можуть користуватися лише автентифіковані члени команди. У першій версії система має трьох заздалегідь визначених користувачів: двох Team Member та одного Team Lead.  
BR-02 — Issue creation  
Будь-який автентифікований член команди може створити issue.  
BR-03 — Initial issue status  
Під час створення нового issue система автоматично встановлює:  
status = Open.  
BR-04 — Initial issue priority  
Під час створення нового issue його priority не визначений:  
priority = Not Set.  
BR-05 — Allowed priority values  
Після встановлення priority воно повинно мати одне з таких значень:  
Low, Normal, High, Critical.  
До встановлення priority допускається стан Не встановлено (пусте значення).  
BR-06 — Priority management  
Встановлювати та змінювати priority issue може тільки Team Lead.  
BR-07 — Allowed status values  
Status issue може мати одне з таких значень:  
Open, In Progress, Resolved, Closed.  
BR-08 — Issue status management  
Член команди, відповідальний за виконання issue, повинен мати можливість змінювати його status.  
BR-08.1 — Status transitions: Open → In Progress, In Progress → Resolved, Resolved → Closed та Resolved → In Progress для повторного відкриття роботи над issue. Інші переходи не дозволені.  
BR-09 — Important issue  
Issue вважається важливим, якщо його priority має значення:  
High або Critical.  
BR-09 1. — Issue зі статусом Resolved вважається вирішеним, але ще не закритим. До переходу в Closed така заявка залишається активною та може відображатися серед Important Issues відповідно до її priority.  
BR-10 — Issue deletion  
Issues не видаляються із системи.  
BR-11 — Change history  
У першій версії системи окрема користувацька історія змін issue не передбачається.  
BR-12 — AI recommendations  
AI-функціональність, якщо вона реалізована, має рекомендаційний характер: система може рекомендувати category та priority issue, але не повинна автоматично змінювати ці значення без дії користувача.  
  

DERIVED • BR-09 1. (у методиці BR-09.1) та AC-08.1–4. Important = High або Critical за умови status ≠ Closed. Not Set не задовольняє позитивну умову. BR-08, BR-08.1 та AC-07.4 разом виключають зміну статусу будь-ким без призначення, навіть Lead.

SOURCE • §8 Updated NFRs. NFR-01 відгук < 1 с, NFR-02 обов’язкова автентифікація, NFR-03 лише HTTPS, NFR-04 резервування всіх даних. Усі потребують перевірки реалізації.

## SOURCE • §5. User Stories та критерії

### US-01 — Create Issue As a team member I want to create an issue with a title and description So that a problem is recorded and can be tracked.

- **AC-01.1** Користувач може ввести: Title Description
- **AC-01.2** Title є обов'язковим.
- **AC-01.3** Description є обов'язковим.
- **AC-01.4** Після створення заявка отримує: ID status = Open created_at author
- **AC-01.5** Після створення issue його priority не встановлено.

### US-02 — Vew Issues As a team member, I want to view registered issues, so that I can see which problems have been reported and inspect their current details.

- **AC-02.1** — View issue list Авторизований член команди може переглянути список зареєстрованих issues.
- **AC-02.2** — Issue information in the list Для кожного issue у списку відображаються щонайменше: ID; Title; Status; Priority; Assignee, якщо він призначений.
- **AC-02.3** — View issue details Користувач може вибрати issue зі списку та відкрити сторінку його деталей.
- **AC-02.4** — Issue details На сторінці issue відображаються: ID; Title; Description; Status; Priority; Assignee, якщо він призначений; Author; Created at.
- **AC-02.5** — Empty list Якщо зареєстрованих issues немає, система відображає порожній список або повідомлення про відсутність issues.

### US-03 — Assign Issue to the responsible team member Як team lead, я хочу призначити заявку члену команди, щоб було зрозуміло, хто відповідає за її виконання.

- **US-03, AC, пункт 1** можна вибрати одного assignee;
- **US-03, AC, пункт 2** assignee повинен бути членом команди;
- **US-03, AC, пункт 3** призначати заявку може лише Team Lead;
- **US-03, AC, пункт 4** поточний assignee відображається у заявці.

### US-04 — Set Issue Priority Як Team Lead, я хочу встановлювати пріоритет заявки, щоб команда могла визначити порядок роботи.

- **AC-04.1** Допустимі значення встановленого Priority: Low, Normal, High, Critical;
- **AC-04.2** Встановлювати та змінювати priority може лише Team Lead.

### US-05 — Track Issue Progress As a team member, I want to see the current status of an issue, so that I can understand the current progress of work on the issue.

- **AC-05.1** Поточний status відображається для кожного issue.
- **AC-05.2** Status відображається на сторінці issue.
- **AC-05.3** Status відображається у списку issues.

### US-06 — Add Comment Як член команди, я хочу додавати коментарі до заявки, щоб обговорювати проблему.

- **AC-06.1** Comment text cannot be empty.
- **AC-06.2** Added comment is stored and shown for the issue.
- **AC-06.3** Comment author is stored and displayed.
- **AC-06.4** Creation date/time is stored and displayed.
- **AC-06.5** Failed save does not create a comment and produces an error.

### US-07 — Update Issue Status як член команди, відповідальний за заявку, я хочу змінювати статус заявки, щоб команда бачила поточний стан роботи над проблемою.

- **AC-07.1** Нова заявка створюється зі статусом Open.
- **AC-07.2** Допустимі статуси: Open, In Progress, Resolved, Closed.
- **AC-07.3** Після зміни статусу система зберігає нове значення та відображає його при наступному перегляді заявки.
- **AC-07.4** Користувач, який не є виконавцем заявки, не може змінити її статус.
- **AC-07.5** Система не дозволяє встановити значення статусу, якого немає у визначеному переліку.

### US-08 — View Important Open Issues Як член команди, я хочу швидко бачити важливі відкриті заявки, щоб зосередитися на проблемах, які потребують першочергової уваги.

- **AC-08.1** Заявка з priority = High і статусом, відмінним від Closed, відображається у списку Important Issues.
- **AC-08.2** Заявка з priority = Critical і статусом, відмінним від Closed, відображається у списку Important Issues.
- **AC-08.3** Заявки з priority = Low або Normal не відображаються у списку Important Issues.
- **AC-08.4** Заявки зі status = Closed не відображаються незалежно від priority.

## APPROVED design decisions

Питання|Рішення|Статус
---|---|---
Q-01 Який формат списку і створення?|D-01 Desktop, grayscale, low-fidelity. Один список із All / Important tabs; Create — modal.|APPROVED
Q-02 Як показати вхід?|D-02 S-01 — лише межа authentication; старт демонстрації із вже автентифікованого S-02.|APPROVED
Q-03 Чи можна вибрати Not Set?|D-03 Відсутність priority показувати як Not Set; вибір лише Low/Normal/High/Critical; reset не додавати.|APPROVED
Q-04 Хто відповідає одразу після створення? Чи можна перепризначати?|D-04 Після створення assignee відсутній; Team Lead може перепризначати issue.|APPROVED
Q-05 Як показати брак прав?|D-05 Заборонені role-dependent controls показувати disabled, не приховувати.|APPROVED
Q-06 Коли застосовувати вибір?|D-06 Assignee, Priority, Status → вибір → сусідня Apply → оновлення на S-03.|APPROVED
Q-07 Куди повертає Return?|D-07 Повернення з деталей зберігає попередню вкладку списку.|APPROVED
Q-08 Чи є реальні дані?|D-08 Макет використовує фіктивні дані, а прототип — наперед задані результати, без справжнього login/БД.|APPROVED

Q-09/10 див. Decision_Log. Контроль A • 5 + 5 + 4 + 2 + 3 + 5 + 5 + 4 = 33. Gherkin не рахувався повторно. AC-01.2 має приклад «Title is required».

Контроль B • план і контракт v1.0 APPROVED. Ілля Смирнов підтвердив у чаті 26.12.2026.
