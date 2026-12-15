import { Button, Container, Text, Title } from '@mantine/core';
import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <Container size="sm" py="xl" ta="center">
    <Title order={1} size="h2" mb="sm">404 — страница не найдена</Title>
    <Text mb="lg">
      Такой страницы нет: возможно, ссылка устарела или в адресе опечатка.
    </Text>
    <Button component={Link} to="/">На главную</Button>
  </Container>
);

export default NotFoundPage;
