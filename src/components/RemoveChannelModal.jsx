import { useState } from 'react';
import {
  Alert, Button, Group, Modal, Text,
} from '@mantine/core';
import { Trans, useTranslation } from 'react-i18next';
import { useRemoveChannel } from '../api/mutations.js';

const RemoveChannelModal = ({ opened, onClose, channel }) => {
  const { t } = useTranslation();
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
      setError(t('channels.removeModal.error'));
    }
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      title={t('channels.removeModal.title')}
      centered
      closeOnClickOutside={!removeChannel.isPending}
      closeOnEscape={!removeChannel.isPending}
    >
      <form onSubmit={handleSubmit}>
        <Text style={{ overflowWrap: 'anywhere' }}>
          <Trans
            i18nKey="channels.removeModal.confirm"
            values={{ name: `# ${channel.name}` }}
            components={{ bold: <b /> }}
          />
        </Text>
        {error && (
          <Alert color="red" role="alert" mt="sm">
            {error}
          </Alert>
        )}
        <Group justify="flex-end" mt="md">
          <Button variant="default" onClick={handleClose} disabled={removeChannel.isPending}>
            {t('common.cancel')}
          </Button>
          <Button type="submit" color="red" loading={removeChannel.isPending}>
            {t('channels.removeModal.submit')}
          </Button>
        </Group>
      </form>
    </Modal>
  );
};

export default RemoveChannelModal;
