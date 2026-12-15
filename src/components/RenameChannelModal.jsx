import { useState } from 'react';
import {
  Alert, Button, Group, Modal, TextInput,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { useTranslation } from 'react-i18next';
import { useRenameChannel } from '../api/mutations.js';
import validateChannelName from '../utils/validateChannelName.js';
import censorText from '../utils/profanity.js';

const RenameChannelModal = ({
  opened, onClose, channel, channels,
}) => {
  const { t } = useTranslation();
  const renameChannel = useRenameChannel();
  const [error, setError] = useState(null);

  const form = useForm({
    initialValues: {
      name: channel.name,
    },
    validate: {
      name: (value) => validateChannelName(value, channels, channel.id),
    },
  });

  const handleClose = () => {
    if (renameChannel.isPending) {
      return;
    }
    setError(null);
    onClose();
  };

  const handleSubmit = async ({ name }) => {
    setError(null);
    try {
      await renameChannel.mutateAsync({ id: channel.id, name: censorText(name.trim()) });
      onClose();
    } catch {
      setError(t('channels.renameModal.error'));
    }
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      title={t('channels.renameModal.title')}
      centered
      closeOnClickOutside={!renameChannel.isPending}
      closeOnEscape={!renameChannel.isPending}
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <TextInput
          label={t('channels.renameModal.label')}
          data-autofocus
          onFocus={(event) => event.currentTarget.select()}
          disabled={renameChannel.isPending}
          {...form.getInputProps('name')}
        />
        {error && (
          <Alert color="red" role="alert" mt="sm">
            {error}
          </Alert>
        )}
        <Group justify="flex-end" mt="md">
          <Button variant="default" onClick={handleClose} disabled={renameChannel.isPending}>
            {t('common.cancel')}
          </Button>
          <Button type="submit" loading={renameChannel.isPending}>
            {t('channels.renameModal.submit')}
          </Button>
        </Group>
      </form>
    </Modal>
  );
};

export default RenameChannelModal;
