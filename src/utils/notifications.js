import { notifications } from '@mantine/notifications';
import i18n from '../i18n/index.js';

// Один id на все ошибки соединения: повторные сбои (сокет, запросы, offline)
// не плодят одинаковые уведомления, а обновляют уже показанное.
const CONNECTION_ERROR_ID = 'connection-error';
const LOAD_ERROR_ID = 'load-error';

export const showSuccessNotification = (messageKey) => {
  notifications.show({ color: 'green', message: i18n.t(messageKey) });
};

// Сетевая ошибка fetch приходит без HTTP-статуса (TypeError), у ответа сервера
// с ошибкой статус есть.
export const showLoadErrorNotification = (error) => {
  if (error?.status) {
    notifications.show({
      id: LOAD_ERROR_ID,
      color: 'red',
      message: i18n.t('notifications.loadError'),
    });
    return;
  }

  notifications.show({
    id: CONNECTION_ERROR_ID,
    color: 'red',
    message: i18n.t('notifications.connectionError'),
    autoClose: false,
    withCloseButton: true,
  });
};

export const showConnectionErrorNotification = () => {
  notifications.show({
    id: CONNECTION_ERROR_ID,
    color: 'red',
    message: i18n.t('notifications.connectionError'),
    autoClose: false,
    withCloseButton: true,
  });
};

export const hideConnectionErrorNotification = () => {
  notifications.hide(CONNECTION_ERROR_ID);
};

export const showReconnectedNotification = () => {
  notifications.show({ color: 'green', message: i18n.t('notifications.reconnected') });
};
