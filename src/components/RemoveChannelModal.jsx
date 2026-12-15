import { useState } from 'react';
import {
  Alert, Button, Group, Modal, Text,
} from '@mantine/core';
import { useRemoveChannel } from '../api/mutations.js';

const RemoveChannelModal = ({ opened, onClose, channel }) => {
  const removeChannel = useRemoveChannel();
  const [error, setError] = useState(null);

  const handleClose = () => {
    if (removeChannel.isPending) {
      return;
    }
    setError(null);
    onClose();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    try {
      await removeChannel.mutateAsync({ id: channel.id });
      onClose();
    } catch {
      setError('Не удалось удалить канал. Проверьте подключение к сети и попробуйте ещё раз.');
    }
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      title="Удалить канал"
      centered
      closeOnClickOutside={!removeChannel.isPending}
      closeOnEscape={!removeChannel.isPending}
    >
      <form onSubmit={handleSubmit}>
        <Text style={{ overflowWrap: 'anywhere' }}>
          Вы уверены, что хотите удалить канал
          {' '}
          <b>{`# ${channel.name}`}</b>
          ? Все его сообщения тоже будут удалены.
        </Text>
        {error && (
          <Alert color="red" role="alert" mt="sm">
            {error}
          </Alert>
        )}
        <Group justify="flex-end" mt="md">
          <Button variant="default" onClick={handleClose} disabled={removeChannel.isPending}>
            Отмена
          </Button>
          <Button type="submit" color="red" loading={removeChannel.isPending}>
            Удалить
          </Button>
        </Group>
      </form>
    </Modal>
  );
};

export default RemoveChannelModal;
