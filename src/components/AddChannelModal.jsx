import { useState } from 'react';
import {
  Alert, Button, Group, Modal, TextInput,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { useAddChannel } from '../api/mutations.js';
import useUiStore from '../store/uiStore.js';
import validateChannelName from '../utils/validateChannelName.js';

const AddChannelModal = ({ opened, onClose, channels }) => {
  const addChannel = useAddChannel();
  const setCurrentChannelId = useUiStore((state) => state.setCurrentChannelId);
  const [error, setError] = useState(null);

  const form = useForm({
    initialValues: {
      name: '',
    },
    validate: {
      name: (value) => validateChannelName(value, channels),
    },
  });

  const handleClose = () => {
    if (addChannel.isPending) {
      return;
    }
    setError(null);
    onClose();
  };

  const handleSubmit = async ({ name }) => {
    setError(null);
    try {
      const channel = await addChannel.mutateAsync({ name: name.trim() });
      // Создателя сразу переводим в новый канал.
      setCurrentChannelId(channel.id);
      onClose();
    } catch {
      setError('Не удалось создать канал. Проверьте подключение к сети и попробуйте ещё раз.');
    }
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      title="Создать канал"
      centered
      closeOnClickOutside={!addChannel.isPending}
      closeOnEscape={!addChannel.isPending}
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <TextInput
          label="Имя канала"
          placeholder="Например, test channel"
          data-autofocus
          disabled={addChannel.isPending}
          {...form.getInputProps('name')}
        />
        {error && (
          <Alert color="red" role="alert" mt="sm">
            {error}
          </Alert>
        )}
        <Group justify="flex-end" mt="md">
          <Button variant="default" onClick={handleClose} disabled={addChannel.isPending}>
            Отмена
          </Button>
          <Button type="submit" loading={addChannel.isPending}>
            Создать
          </Button>
        </Group>
      </form>
    </Modal>
  );
};

export default AddChannelModal;
