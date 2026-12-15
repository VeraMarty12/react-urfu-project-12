import i18n from '../i18n/index.js';

// Правила имени канала общие для создания и переименования:
// от 3 до 20 символов и без повторов (регистр букв не важен).
const validateChannelName = (value, channels, ownChannelId = null) => {
  const name = value.trim();

  if (name.length < 3 || name.length > 20) {
    return i18n.t('channels.validation.length');
  }

  const duplicate = channels.some(
    (channel) => channel.id !== ownChannelId && channel.name.toLowerCase() === name.toLowerCase(),
  );

  if (duplicate) {
    return i18n.t('channels.validation.duplicate');
  }

  return null;
};

export default validateChannelName;
