import { useState } from 'react';
import {
  Alert, Button, Group, Modal, TextInput,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { useTranslation } from 'react-i18next';
import { useAddChannel } from '../api/mutations.js';
import { useUiStore } from '../store/uiStore.js';
import validateChannelName from '../utils/validateChannelName.js';
import censorText from '../utils/profanity.js';

const AddChannelModal = ({ opened, onClose, channels }) => {
  const { t } = useTranslation();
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
      const channel = await addChannel.mutateAsync({ name: censorText(name.trim()) });
      // Создателя сразу переводим в новый канал.
      setCurrentChannelId(channel.id);
      onClose();
    } catch {
      setError(t('channels.createModal.error'));
    }
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      title={t('channels.createModal.title')}
      centered
      closeOnClickOutside={!addChannel.isPending}
      closeOnEscape={!addChannel.isPending}
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <TextInput
          label={t('channels.createModal.label')}
          placeholder={t('channels.createModal.placeholder')}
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
            {t('common.cancel')}
          </Button>
          <Button type="submit" loading={addChannel.isPending}>
            {t('channels.createModal.submit')}
          </Button>
        </Group>
      </form>
    </Modal>
  );
};

export default AddChannelModal;
