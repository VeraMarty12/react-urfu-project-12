import { Anchor, Box, Button } from '@mantine/core';
import { useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore.js';

// Общий хедер приложения: ссылка на главную и кнопка выхода
// её видят только авторизованные пользователи.
const Header = () => {
  const { t } = useTranslation();
  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    // Данные из кеша запросов принадлежат прошлому пользователю.
    queryClient.clear();
    navigate('/login', { replace: true });
  };

  return (
    <Box
      h="100%"
      px="md"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
      }}
    >
      <Anchor
        component={Link}
        to="/"
        underline="never"
        c="var(--mantine-color-text)"
        fw={700}
        fz="h3"
      >
        {t('header.mainLink')}
      </Anchor>
      {token && (
        <Button variant="subtle" size="compact-md" onClick={handleLogout}>
          {t('header.logout')}
        </Button>
      )}
    </Box>
  );
};

export default Header;
