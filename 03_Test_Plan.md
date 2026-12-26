# Сценарії §21

Тест|Хто та передумова|Дія|Очікування|Межа доказу
---|---|---|---|---
T-01|Lead, 8 записів|Create Issue, New issue, Steps, Create|ISS-009, author Lead, час, Open, Not Set, Unassigned|Лише сеанс
T-02|Lead у M-01|Спочатку без Title, потім без Description|Дві різні помилки, жодного нового запису|Клієнт
T-03|Lead, потім Member A на ISS-003|Перевірити опції і призначити Lead|Рівно один з трьох, Member не призначає|Без сервера
T-04|Ті самі користувачі|Вибрати Normal, Apply, Important|Чотири опції лише для Lead, ISS-003 зникає|Без БД
T-05|Member A, ISS-003 та ISS-001|Resolved → In Progress → Resolved → Closed, окремо Open → In Progress. Перевірити інші цілі|Лише чотири дозволені переходи, новий статус після повернення. Closed зникає з Important|Негативні пари перевіряє модель JS
T-06|Lead, ISS-003 належить A|Перевірити доступність Status|Disabled до призначення собі|Без авторизації сервера
T-07|Lead, ISS-003, звичайний і fail сеанси|Порожній текст, Verified in browser., збій|Валідація, запис з автором і часом, при збої лише помилка|Збій змодельовано
T-08|Lead, стартовий набір|Порівняти All та Important|8 та 4, тільки 001/002/003/007|Фіксований набір
T-09|Lead, Important та empty|Cancel, відкрити Title і Return, перевірити обидва порожні стани|Зберігається вкладка. No issues yet відрізняється від No important issues|Web, Figma Present окремо
T-10|Усі поверхні|Перевірити поля, кнопки, DOM і brief|Відсутні delete, bulk, AI, history, attachments|Вибірка DOM та огляд коду
