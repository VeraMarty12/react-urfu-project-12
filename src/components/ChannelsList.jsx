import { useState } from 'react';
import {
  ActionIcon, Box, Center, Group, Loader, Menu, NavLink, Stack, Text, Title,
} from '@mantine/core';
import { useTranslation } from 'react-i18next';
import AddChannelModal from './AddChannelModal.jsx';
import RenameChannelModal from './RenameChannelModal.jsx';
import RemoveChannelModal from './RemoveChannelModal.jsx';

// Список каналов в левой панели: переключение, добавление и меню
// управления каналом (переименование и удаление — только у созданных
// пользователями каналов, у general и random removable: false).
const ChannelsList = ({
  channels, isLoading, isError, currentChannelId, onSelect,
}) => {
  const { t } = useTranslation();
  const [modal, setModal] = useState(null);
  const closeModal = () => setModal(null);

  return (
    <>
      <Group justify="space-between" mb="sm" wrap="nowrap">
        <Title order={2} size="h5">{t('channels.title')}</Title>
        <ActionIcon
          variant="subtle"
          size="lg"
          aria-label={t('channels.add')}
          title={t('channels.add')}
          onClick={() => setModal({ type: 'add' })}
        >
          +
        </ActionIcon>
      </Group>

      {isLoading && (
        <Center py="md">
          <Loader size="sm" />
        </Center>
      )}
      {isError && (
        <Text c="red" size="sm">{t('channels.loadError')}</Text>
      )}

      <Box style={{ flex: 1, minHeight: 0, overflowY: 'auto' }}>
        <Stack gap={4}>
          {channels.map((channel) => (
            <Group key={channel.id} gap={0} wrap="nowrap" align="center">
              <NavLink
                component="button"
                type="button"
                style={{ flex: 1, minWidth: 0 }}
                label={`# ${channel.name}`}
                active={channel.id === currentChannelId}
                onClick={() => onSelect(channel.id)}
                styles={{ label: { overflowWrap: 'anywhere' } }}
              />
              {channel.removable && (
                <Menu position="bottom-end" withinPortal>
                  <Menu.Target>
                    <ActionIcon
                      variant="subtle"
                      color="gray"
                      aria-label={t('channels.manage')}
                      title={t('channels.manage')}
                    >
                      &#8942;
                    </ActionIcon>
                  </Menu.Target>
                  <Menu.Dropdown>
                    <Menu.Item onClick={() => setModal({ type: 'rename', channel })}>
                      {t('channels.rename')}
                    </Menu.Item>
                    <Menu.Item color="red" onClick={() => setModal({ type: 'remove', channel })}>
                      {t('channels.remove')}
                    </Menu.Item>
                  </Menu.Dropdown>
                </Menu>
              )}
            </Group>
          ))}
        </Stack>
      </Box>

      {modal?.type === 'add' && (
        <AddChannelModal opened onClose={closeModal} channels={channels} />
      )}
      {modal?.type === 'rename' && (
        <RenameChannelModal
          key={modal.channel.id}
          opened
          onClose={closeModal}
          channel={modal.channel}
          channels={channels}
        />
      )}
      {modal?.type === 'remove' && (
        <RemoveChannelModal opened onClose={closeModal} channel={modal.channel} />
      )}
    </>
  );
};

export default ChannelsList;
