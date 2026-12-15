import { useState } from 'react';
import {
  Alert, Anchor, Button, Container, Paper, PasswordInput, Stack, Text, TextInput, Title,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore.js';

const SignupPage = () => {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const form = useForm({
    initialValues: {
      username: '',
      password: '',
      passwordConfirm: '',
    },
    validate: {
      username: (value) => {
        const name = value.trim();
        if (!name) {
          return 'Имя пользователя обязательно';
        }
        if (name.length < 3 || name.length > 20) {
          return 'От 3 до 20 символов';
        }
        return null;
      },
      password: (value) => {
        if (!value) {
          return 'Пароль обязателен';
        }
        if (value.length < 6) {
          return 'Пароль должен содержать не менее 6 символов';
        }
        return null;
      },
      passwordConfirm: (value, values) => {
        if (!value) {
          return 'Подтвердите пароль';
        }
        if (value !== values.password) {
          return 'Пароли не совпадают';
        }
        return null;
      },
    },
  });

  const handleSubmit = async ({ username, password }) => {
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/v1/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password }),
      });

      if (response.status === 409) {
        setError('Пользователь с таким именем уже существует');
        return;
      }

      if (!response.ok) {
        setError('Не удалось зарегистрироваться, попробуйте ещё раз');
        return;
      }

      const data = await response.json();
      setAuth(data.token, data.username ?? username.trim());
      navigate('/', { replace: true });
    } catch {
      setError('Сервер недоступен, попробуйте позже');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container size="xs" py="xl">
      <Paper withBorder shadow="sm" radius="md" p="lg">
        <Title order={1} size="h2" mb="lg">Регистрация</Title>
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
              autoComplete="new-password"
              {...form.getInputProps('password')}
            />
            <PasswordInput
              withAsterisk
              label="Подтверждение пароля"
              placeholder="Повторите пароль"
              autoComplete="new-password"
              {...form.getInputProps('passwordConfirm')}
            />
            {error && (
              <Alert color="red" role="alert">
                {error}
              </Alert>
            )}
            <Button type="submit" loading={submitting}>Зарегистрироваться</Button>
            <Text size="sm" ta="center">
              Уже есть аккаунт?
              {' '}
              <Anchor component={Link} to="/login">Войти</Anchor>
            </Text>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
};

export default SignupPage;
