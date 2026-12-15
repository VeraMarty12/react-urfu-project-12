import { Center, Stack, Text, Title } from '@mantine/core';
import { useTranslation } from 'react-i18next';

// Запасной экран на случай ошибки отрисовки: ошибка уходит в Sentry,
// а пользователь видит понятное сообщение вместо пустой страницы.
const ErrorFallback = () => {
  const { t } = useTranslation();

  return (
    <Center mih="100vh" px="md">
      <Stack align="center" ta="center" gap="sm">
        <Title order={1} size="h2">{t('errorBoundary.title')}</Title>
        <Text>{t('errorBoundary.description')}</Text>
      </Stack>
    </Center>
  );
};

export default ErrorFallback;
