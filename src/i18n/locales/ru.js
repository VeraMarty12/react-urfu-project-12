// Все тексты интерфейса на русском языке (язык по умолчанию).
const ru = {
  app: {
    title: 'Hexlet Chat',
  },
  header: {
    mainLink: 'Hexlet Chat',
    logout: 'Выйти',
  },
  common: {
    cancel: 'Отмена',
  },
  notifications: {
    channelCreated: 'Канал создан',
    channelRenamed: 'Канал переименован',
    channelRemoved: 'Канал удалён',
    loadError: 'Ошибка загрузки данных',
    connectionError: 'Ошибка соединения',
    reconnected: 'Соединение восстановлено',
  },
  login: {
    title: 'Вход в чат',
    username: 'Имя пользователя',
    usernamePlaceholder: 'Введите имя пользователя',
    password: 'Пароль',
    passwordPlaceholder: 'Введите пароль',
    submit: 'Войти',
    noAccount: 'Нет аккаунта?',
    signupLink: 'Регистрация',
    errors: {
      invalidCredentials: 'Ошибка авторизации: неверное имя пользователя или пароль',
      failed: 'Ошибка авторизации: не удалось войти, попробуйте ещё раз',
      serverUnavailable: 'Ошибка авторизации: сервер недоступен, попробуйте позже',
    },
  },
  signup: {
    title: 'Регистрация',
    username: 'Имя пользователя',
    usernamePlaceholder: 'Введите имя пользователя',
    password: 'Пароль',
    passwordPlaceholder: 'Введите пароль',
    passwordConfirm: 'Подтверждение пароля',
    passwordConfirmPlaceholder: 'Повторите пароль',
    submit: 'Зарегистрироваться',
    hasAccount: 'Уже есть аккаунт?',
    loginLink: 'Войти',
    validation: {
      usernameRequired: 'Имя пользователя обязательно',
      usernameLength: 'От 3 до 20 символов',
      passwordRequired: 'Пароль обязателен',
      passwordLength: 'Пароль должен содержать не менее 6 символов',
      passwordConfirmRequired: 'Подтвердите пароль',
      passwordMismatch: 'Пароли не совпадают',
    },
    errors: {
      userExists: 'Пользователь с таким именем уже существует',
      failed: 'Не удалось зарегистрироваться, попробуйте ещё раз',
      serverUnavailable: 'Сервер недоступен, попробуйте позже',
    },
  },
  channels: {
    title: 'Каналы',
    add: 'Добавить канал',
    loadError: 'Не удалось загрузить каналы',
    manage: 'Управление каналом',
    rename: 'Переименовать',
    remove: 'Удалить',
    validation: {
      length: 'От 3 до 20 символов',
      duplicate: 'Канал с таким именем уже существует',
    },
    createModal: {
      title: 'Создать канал',
      label: 'Имя канала',
      placeholder: 'Например, test channel',
      submit: 'Создать',
      error: 'Не удалось создать канал. Проверьте подключение к сети и попробуйте ещё раз.',
    },
    renameModal: {
      title: 'Переименовать канал',
      label: 'Новое имя канала',
      submit: 'Переименовать',
      error: 'Не удалось переименовать канал. Проверьте подключение к сети и попробуйте ещё раз.',
    },
    removeModal: {
      title: 'Удалить канал',
      confirm: 'Вы уверены, что хотите удалить канал <bold>{{name}}</bold>? Все его сообщения тоже будут удалены.',
      submit: 'Удалить',
      error: 'Не удалось удалить канал. Проверьте подключение к сети и попробуйте ещё раз.',
    },
  },
  chat: {
    title: 'Чат',
    loadError: 'Не удалось загрузить сообщения',
    empty: 'Сообщений пока нет',
    sending: '(отправляется…)',
    disconnected: 'Соединение потеряно. Сообщения других пользователей могут не приходить, пока связь не восстановится.',
    inputPlaceholder: 'Введите сообщение',
    inputLabel: 'Новое сообщение',
    send: 'Отправить',
    sendError: 'Не удалось отправить сообщение. Проверьте подключение к сети и попробуйте ещё раз.',
  },
  notFound: {
    title: '404 — страница не найдена',
    description: 'Такой страницы нет: возможно, ссылка устарела или в адресе опечатка.',
    home: 'На главную',
  },
  errorBoundary: {
    title: 'Что-то пошло не так',
    description: 'Ошибка уже отправлена разработчикам. Попробуйте обновить страницу.',
  },
};

export default ru;
