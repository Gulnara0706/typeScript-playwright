# Шаблон репозитория автотестов (JS + Playwright)

Этот репозиторий - шаблон, который студенты форкают и ведут домашние задания.

## Как начать
1. Сделайте форк репозитория: `templates/autotest-template` в GitLab. [Инструкция как сделать в Confluence.](https://confluence.quality-academy.ru/pages/viewpage.action?pageId=40633563)
2. Клонируйте свой форк по SSH:
   ```bash
   git clone git@gitlab.quality-academy.ru:students/auto_course/<ваш-репозиторий>.git
   cd <ваш-репозиторий>
   ```
3. Установите локальные git-хуки:
   ```bash
   bash scripts/setup-hooks.sh
   ```
4. Создайте ветку под задачу из Jira:
   ```bash
   git checkout -b hw/EDU-123-sprint-1
   ```
5. Выполните задание: добавляйте/изменяйте файлы согласно условию ДЗ
6. Коммитите с указанием `JIRA-ID` и пушьте ветку
7. Откройте MR ВНУТРИ СВОЕГО ФОРКА в ветку `main` вашего форка
8. После аппрува - выполните merge MR в `main` вашего форка

## Структура
- `.githooks/` - версионируемые git-хуки (`commit-msg`, `pre-push`)
- `scripts/setup-hooks.sh` - установка хуков
- `.gitlab/` - шаблоны MR

## Правила веток, коммитов и MR
- Ветки: `type/JIRA-123-korotkoe-opisanie` (например, `hw/EDU-123-sprint-1`)
- Коммиты: содержат `JIRA-ID` (например, `EDU-123: добавить e2e для логина`)
- Пуш в `main` локально запрещен hook'ом - открывайте MR в вашем форке
- Заголовок MR начинается с `<JIRA-ID>:` и использует шаблон `Default`
- Целевая ветка MR - `main` ВАШЕГО форка (не исходного шаблона)

## Связь с Jira
- Ключ Jira в заголовке MR и коммитах обеспечивает автосвязку MR/коммитов с задачей Jira
- Ссылка на задачу: `https://jira.quality-academy.ru/browse/<JIRA-ID>`

## Установка окружения и зависимостей
- Зависимости в шаблон не включены. Устанавливайте Node.js и Playwright у себя локально
- Подробная инструкция - в Confluence (раздел «Гайды & Инструкции): `https://confluence.quality-academy.ru/display/auto/Webstorm`

## Полезное
- Дополнительные правила и примеры см. в `CONTRIBUTING.md`
