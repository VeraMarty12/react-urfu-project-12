import { useEffect, useRef, useState } from 'react';
import {
  Alert,
  AppShell,
  Box,
  Button,
  Center,
  Group,
  Loader,
  NavLink,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { useChannelsQuery, useMessagesQuery } from '../api/queries.js';
import { useSendMessage } from '../api/mutations.js';
import useChatSocket from '../hooks/useChatSocket.js';
import useUiStore from '../store/uiStore.js';

const HomePage = ({ socket }) => {
  const {
    data: channels = [],
    isLoading: channelsLoading,
    isError: channelsError,
  } = useChannelsQuery();
  const {
    data: messages = [],
    isLoading: messagesLoading,
    isError: messagesError,
  } = useMessagesQuery();
  const currentChannelId = useUiStore((state) => state.currentChannelId);
  const setCurrentChannelId = useUiStore((state) => state.setCurrentChannelId);
  const isSocketConnected = useChatSocket(socket);
  const sendMessage = useSendMessage();
  const [sendError, setSendError] = useState(null);
  const messagesEndRef = useRef(null);

  const form = useForm({
    initialValues: {
      body: '',
    },
  });

  useEffect(() => {
    if (channels.length === 0) {
      return;
    }

    const channelExists = channels.some((channel) => channel.id === currentChannelId);
    if (!channelExists) {
      setCurrentChannelId(channels[0].id);
    }
  }, [channels, currentChannelId, setCurrentChannelId]);

  const currentChannel = channels.find((channel) => channel.id === currentChannelId);
  const currentMessages = messages.filter((message) => message.channelId === currentChannelId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView?.({ block: 'end' });
  }, [currentChannelId, currentMessages.length]);

  const handleSubmit = async ({ body }) => {
    const text = body.trim();
    if (!text || !currentChannelId) {
      return;
    }

    setSendError(null);
    try {
      await sendMessage.mutateAsync({ body: text, channelId: currentChannelId });
      form.setFieldValue('body', '');
    } catch {
      setSendError('Не удалось отправить сообщение. Проверьте подключение к сети и попробуйте ещё раз.');
    }
  };

  return (
    <AppShell header={{ height: 56 }} navbar={{ width: 260, breakpoint: 'sm' }} padding={0}>
      <AppShell.Header>
        <Group h="100%" px="md">
          <Title order={1} size="h3">Hexlet Chat</Title>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        <Title order={2} size="h5" mb="sm">Каналы</Title>
        {channelsLoading && (
          <Center py="md">
            <Loader size="sm" />
          </Center>
        )}
        {channelsError && (
          <Text c="red" size="sm">Не удалось загрузить каналы</Text>
        )}
        <Stack gap={4}>
          {channels.map((channel) => (
            <NavLink
              key={channel.id}
              component="button"
              type="button"
              label={`# ${channel.name}`}
              active={channel.id === currentChannelId}
              onClick={() => setCurrentChannelId(channel.id)}
            />
          ))}
        </Stack>
      </AppShell.Navbar>

      <AppShell.Main>
        <Box style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 56px)' }}>
          <Box px="md" py="sm" style={{ borderBottom: '1px solid var(--mantine-color-gray-3)' }}>
            <Title order={2} size="h4">
              {currentChannel ? `# ${currentChannel.name}` : 'Чат'}
            </Title>
          </Box>

          <Box p="md" style={{ flex: 1, overflowY: 'auto' }}>
            {messagesLoading && (
              <Center py="md">
                <Loader size="sm" />
              </Center>
            )}
            {messagesError && (
              <Text c="red">Не удалось загрузить сообщения</Text>
            )}
            {!messagesLoading && !messagesError && currentMessages.length === 0 && (
              <Text c="dimmed">Сообщений пока нет</Text>
            )}
            <Stack gap="sm">
              {currentMessages.map((message) => (
                <Box key={message.id} style={message.pending ? { opacity: 0.6 } : undefined}>
                  <Text component="span" fw={700} size="sm">{message.username}:</Text>
                  {' '}
                  <Text component="span">{message.body}</Text>
                  {message.pending && (
                    <Text component="span" size="xs" c="dimmed" ml={6}>(отправляется…)</Text>
                  )}
                </Box>
              ))}
            </Stack>
            <div ref={messagesEndRef} />
          </Box>

          {!isSocketConnected && (
            <Box px="md" pb="sm">
              <Alert color="yellow" role="status">
                Соединение потеряно. Сообщения других пользователей могут не приходить, пока связь не восстановится.
              </Alert>
            </Box>
          )}

          <Box p="md" style={{ borderTop: '1px solid var(--mantine-color-gray-3)' }}>
            {sendError && (
              <Alert color="red" role="alert" mb="sm">
                {sendError}
              </Alert>
            )}
            <form onSubmit={form.onSubmit(handleSubmit)}>
              <Group gap="sm" align="flex-end">
                <TextInput
                  style={{ flex: 1 }}
                  placeholder="Введите сообщение"
                  aria-label="Новое сообщение"
                  disabled={sendMessage.isPending}
                  {...form.getInputProps('body')}
                />
                <Button type="submit" loading={sendMessage.isPending}>Отправить</Button>
              </Group>
            </form>
          </Box>
        </Box>
      </AppShell.Main>
    </AppShell>
  );
};

export default HomePage;
