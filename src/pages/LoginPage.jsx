import { Button, Container, Paper, PasswordInput, Stack, TextInput, Title } from '@mantine/core';
import { useForm } from '@mantine/form';

const LoginPage = () => {
  const form = useForm({
    initialValues: {
      username: '',
      password: '',
    },
  });

  const handleSubmit = () => {};

  return (
    <Container size="xs" py="xl">
      <Paper withBorder shadow="sm" radius="md" p="lg">
        <Title order={1} size="h2" mb="lg">Вход в чат</Title>
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack>
            <TextInput
              withAsterisk
              label="Имя пользователя"
              placeholder="Введите имя пользователя"
              autoComplete="username"
              {...form.getInputProps('username')}
            />
            <PasswordInput
              withAsterisk
              label="Пароль"
              placeholder="Введите пароль"
              autoComplete="current-password"
              {...form.getInputProps('password')}
            />
            <Button type="submit">Войти</Button>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
};

export default LoginPage;
