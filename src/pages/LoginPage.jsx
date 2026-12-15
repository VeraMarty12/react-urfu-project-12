import { useState } from 'react';
import {
  Alert, Anchor, Button, Container, Paper, PasswordInput, Stack, Text, TextInput, Title,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore.js';

const LoginPage = () => {
  const { t } = useTranslation();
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
        setError(t('login.errors.invalidCredentials'));
        return;
      }

      if (!response.ok) {
        setError(t('login.errors.failed'));
        return;
      }

      const data = await response.json();
      setAuth(data.token, data.username ?? username);
      navigate('/', { replace: true });
    } catch {
      setError(t('login.errors.serverUnavailable'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container size="xs" py="xl">
      <Paper withBorder shadow="sm" radius="md" p="lg">
        <Title order={1} size="h2" mb="lg">{t('login.title')}</Title>
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack>
            <TextInput
              withAsterisk
              label={t('login.username')}
              placeholder={t('login.usernamePlaceholder')}
              autoComplete="username"
              {...form.getInputProps('username')}
            />
            <PasswordInput
              withAsterisk
              label={t('login.password')}
              placeholder={t('login.passwordPlaceholder')}
              autoComplete="current-password"
              {...form.getInputProps('password')}
            />
            {error && (
              <Alert color="red" role="alert">
                {error}
              </Alert>
            )}
            <Button type="submit" loading={submitting}>{t('login.submit')}</Button>
            <Text size="sm" ta="center">
              {t('login.noAccount')}
              {' '}
              <Anchor component={Link} to="/signup">{t('login.signupLink')}</Anchor>
            </Text>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
};

export default LoginPage;
