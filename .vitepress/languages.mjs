// Language metadata. English is the root of the site. A translation uses the branch
// lang/<code>/<version> in each wiki repository and the folder /<code>/ on the site.
// To add a language, add it here and create the branches in the wikis.
export const LANGUAGES = {
  en: {
    label: 'English',
    lang: 'en-US',
    messages: {
      mods: 'Mods',
      version: 'Version',
      current: 'current',
      home: 'Home',
      missing: 'This page is not translated yet. The English text is shown.',
      outdated: 'This translation is out of date. The English text is shown.',
      versionPage: (version, link) => `This page is for version ${version}. See the [current version](${link}).`,
    },
  },
  ru: {
    label: 'Русский',
    lang: 'ru-RU',
    description: 'Вики модов Minecraft от NikitaCartes',
    messages: {
      mods: 'Моды',
      version: 'Версия',
      current: 'текущая',
      home: 'Главная',
      missing: 'Перевод этой страницы отсутствует. Показан английский текст.',
      outdated: 'Перевод этой страницы устарел. Показан английский текст.',
      versionPage: (version, link) => `Эта страница относится к версии ${version}. Смотрите [актуальную версию](${link}).`,
    },
    themeConfig: {
      outline: { label: 'На этой странице' },
      docFooter: { prev: 'Предыдущая страница', next: 'Следующая страница' },
      darkModeSwitchLabel: 'Оформление',
      lightModeSwitchTitle: 'Включить светлую тему',
      darkModeSwitchTitle: 'Включить тёмную тему',
      sidebarMenuLabel: 'Меню',
      returnToTopLabel: 'Наверх',
      langMenuLabel: 'Сменить язык',
      notFound: {
        title: 'Страница не найдена',
        quote: 'Такой страницы нет, но можно вернуться на главную.',
        linkLabel: 'Перейти на главную',
        linkText: 'На главную',
      },
    },
    search: {
      translations: {
        button: { buttonText: 'Поиск', buttonAriaLabel: 'Поиск' },
        modal: {
          displayDetails: 'Показать подробный список',
          resetButtonTitle: 'Очистить запрос',
          backButtonTitle: 'Закрыть поиск',
          noResultsText: 'Ничего не найдено по запросу',
          footer: {
            selectText: 'выбрать',
            navigateText: 'перейти',
            closeText: 'закрыть',
            selectKeyAriaLabel: 'enter',
            navigateUpKeyAriaLabel: 'стрелка вверх',
            navigateDownKeyAriaLabel: 'стрелка вниз',
            closeKeyAriaLabel: 'escape',
          },
        },
      },
    },
  },
}
