import { useState } from 'react';
import {
  Alert, Anchor, Button, Container, Paper, PasswordInput, Stack, Text, TextInput, Title,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore.js';

const LoginPage = () => {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const form = useForm({
    initialValues: {
      username: '',
      password: '',
    },
  });

  const handleSubmit = async ({ username, password }) => {
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/v1/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (response.status === 401) {
        setError('Ошибка авторизации: неверное имя пользователя или пароль');
        return;
      }

      if (!response.ok) {
        setError('Ошибка авторизации: не удалось войти, попробуйте ещё раз');
        return;
      }

      const data = await response.json();
      setAuth(data.token, data.username ?? username);
      navigate('/', { replace: true });
    } catch {
      setError('Ошибка авторизации: сервер недоступен, попробуйте позже');
    } finally {
      setSubmitting(false);
    }
  };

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
            {error && (
              <Alert color="red" role="alert">
                {error}
              </Alert>
            )}
            <Button type="submit" loading={submitting}>Войти</Button>
            <Text size="sm" ta="center">
              Нет аккаунта?
              {' '}
              <Anchor component={Link} to="/signup">Регистрация</Anchor>
            </Text>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
};

export default LoginPage;
