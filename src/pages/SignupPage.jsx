import { useState } from 'react';
import {
  Alert, Anchor, Button, Container, Paper, PasswordInput, Stack, Text, TextInput, Title,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore.js';

const SignupPage = () => {
  const { t } = useTranslation();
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
          return t('signup.validation.usernameRequired');
        }
        if (name.length < 3 || name.length > 20) {
          return t('signup.validation.usernameLength');
        }
        return null;
      },
      password: (value) => {
        if (!value) {
          return t('signup.validation.passwordRequired');
        }
        if (value.length < 6) {
          return t('signup.validation.passwordLength');
        }
        return null;
      },
      passwordConfirm: (value, values) => {
        if (!value) {
          return t('signup.validation.passwordConfirmRequired');
        }
        if (value !== values.password) {
          return t('signup.validation.passwordMismatch');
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
        setError(t('signup.errors.userExists'));
        return;
      }

      if (!response.ok) {
        setError(t('signup.errors.failed'));
        return;
      }

      const data = await response.json();
      setAuth(data.token, data.username ?? username.trim());
      navigate('/', { replace: true });
    } catch {
      setError(t('signup.errors.serverUnavailable'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container size="xs" py="xl">
      <Paper withBorder shadow="sm" radius="md" p="lg">
        <Title order={1} size="h2" mb="lg">{t('signup.title')}</Title>
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack>
            <TextInput
              withAsterisk
              label={t('signup.username')}
              placeholder={t('signup.usernamePlaceholder')}
              autoComplete="username"
              {...form.getInputProps('username')}
            />
            <PasswordInput
              withAsterisk
              label={t('signup.password')}
              placeholder={t('signup.passwordPlaceholder')}
              autoComplete="new-password"
              {...form.getInputProps('password')}
            />
            <PasswordInput
              withAsterisk
              label={t('signup.passwordConfirm')}
              placeholder={t('signup.passwordConfirmPlaceholder')}
              autoComplete="new-password"
              {...form.getInputProps('passwordConfirm')}
            />
            {error && (
              <Alert color="red" role="alert">
                {error}
              </Alert>
            )}
            <Button type="submit" loading={submitting}>{t('signup.submit')}</Button>
            <Text size="sm" ta="center">
              {t('signup.hasAccount')}
              {' '}
              <Anchor component={Link} to="/login">{t('signup.loginLink')}</Anchor>
            </Text>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
};

export default SignupPage;
