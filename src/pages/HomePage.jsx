import { Container, Text, Title } from '@mantine/core';

const HomePage = ({ socket }) => (
  <Container size="sm" py="xl">
    <Title order={1} mb="md">Hexlet Chat</Title>
    <Text>
      Приложение запущено, сокет передан в приложение:
      {' '}
      {socket !== undefined ? 'ok' : 'нет сокета'}
      .
    </Text>
  </Container>
);

export default HomePage;
