import { useEffect, useRef, useState } from 'react';
import {
  Alert,
  AppShell,
  Box,
  Button,
  Center,
  Group,
  Loader,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { useTranslation } from 'react-i18next';
import { useChannelsQuery, useMessagesQuery } from '../api/queries.js';
import { useSendMessage } from '../api/mutations.js';
import ChannelsList from '../components/ChannelsList.jsx';
import Header from '../components/Header.jsx';
import useChatSocket from '../hooks/useChatSocket.js';
import { useUiStore } from '../store/uiStore.js';
import censorText from '../utils/profanity.js';

const HomePage = ({ socket }) => {
  const { t } = useTranslation();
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
      // Канал удалён или ещё не выбран — открываем канал по умолчанию (general).
      const defaultChannel = channels.find((channel) => channel.name === 'general') ?? channels[0];
      setCurrentChannelId(defaultChannel.id);
    }
  }, [channels, currentChannelId, setCurrentChannelId]);

  const currentChannel = channels.find((channel) => channel.id === currentChannelId);
  const currentMessages = messages.filter((message) => message.channelId === currentChannelId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView?.({ block: 'end' });
  }, [currentChannelId, currentMessages.length]);

  const handleSubmit = async ({ body }) => {
    // Нецензурные слова вычищаются до отправки, чтобы на сервер и другим
    // пользователям уходил уже отфильтрованный текст (и в оптимистичном сообщении тоже).
    const text = censorText(body.trim());
    if (!text || !currentChannelId) {
      return;
    }

    setSendError(null);
    try {
      await sendMessage.mutateAsync({ body: text, channelId: currentChannelId });
      form.setFieldValue('body', '');
    } catch {
      setSendError(t('chat.sendError'));
    }
  };

  return (
    <AppShell header={{ height: 56 }} navbar={{ width: 260, breakpoint: 'sm' }} padding={0}>
      <AppShell.Header>
        <Header />
      </AppShell.Header>

      <AppShell.Navbar
        p="md"
        style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
      >
        <ChannelsList
          channels={channels}
          isLoading={channelsLoading}
          isError={channelsError}
          currentChannelId={currentChannelId}
          onSelect={setCurrentChannelId}
        />
      </AppShell.Navbar>

      <AppShell.Main>
        <Box style={{
          display: 'flex',
          flexDirection: 'column',
          height: 'calc(100dvh - 56px)',
          minHeight: 0,
        }}
        >
          <Box px="md" py="sm" style={{ borderBottom: '1px solid var(--mantine-color-gray-3)' }}>
            <Title order={2} size="h4" style={{ overflowWrap: 'anywhere' }}>
              {currentChannel ? currentChannel.name : t('chat.title')}
            </Title>
          </Box>

          <Box p="md" style={{ flex: 1, minHeight: 0, overflowY: 'auto', overflowX: 'hidden' }}>
            {messagesLoading && (
              <Center py="md">
                <Loader size="sm" />
              </Center>
            )}
            {messagesError && (
              <Text c="red">{t('chat.loadError')}</Text>
            )}
            {!messagesLoading && !messagesError && currentMessages.length === 0 && (
              <Text c="dimmed">{t('chat.empty')}</Text>
            )}
            <Stack gap="sm">
              {currentMessages.map((message) => (
                <Box
                  key={message.id}
                  style={{
                    overflowWrap: 'anywhere',
                    ...(message.pending ? { opacity: 0.6 } : {}),
                  }}
                >
                  <Text component="span" fw={700} size="sm">{message.username}:</Text>
                  {' '}
                  <Text component="span" style={{ whiteSpace: 'pre-wrap' }}>{message.body}</Text>
                  {message.pending && (
                    <Text component="span" size="xs" c="dimmed" ml={6}>{t('chat.sending')}</Text>
                  )}
                </Box>
              ))}
            </Stack>
            <div ref={messagesEndRef} />
          </Box>

          {!isSocketConnected && (
            <Box px="md" pb="sm">
              <Alert color="yellow" role="status">
                {t('chat.disconnected')}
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
                  style={{ flex: 1, minWidth: 0 }}
                  placeholder={t('chat.inputPlaceholder')}
                  aria-label={t('chat.inputLabel')}
                  disabled={sendMessage.isPending}
                  {...form.getInputProps('body')}
                />
                <Button type="submit" loading={sendMessage.isPending}>{t('chat.send')}</Button>
              </Group>
            </form>
          </Box>
        </Box>
      </AppShell.Main>
    </AppShell>
  );
};

export default HomePage;
