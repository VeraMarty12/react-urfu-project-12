import { AppShell } from '@mantine/core';
import { Outlet } from 'react-router-dom';
import Header from './Header.jsx';

// Каркас для страниц без боковой панели (вход, регистрация, 404):
// хедер наверху, содержимое страницы ниже.
const Layout = () => (
  <AppShell header={{ height: 56 }} padding={0}>
    <AppShell.Header>
      <Header />
    </AppShell.Header>
    <AppShell.Main>
      <Outlet />
    </AppShell.Main>
  </AppShell>
);

export default Layout;
