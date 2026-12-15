import { Button, Container, Text, Title } from '@mantine/core';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  const { t } = useTranslation();

  return (
    <Container size="sm" py="xl" ta="center">
      <Title order={1} size="h2" mb="sm">{t('notFound.title')}</Title>
      <Text mb="lg">{t('notFound.description')}</Text>
      <Button component={Link} to="/">{t('notFound.home')}</Button>
    </Container>
  );
};

export default NotFoundPage;
