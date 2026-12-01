import { Button, Descriptions, message, Modal, Typography } from 'antd'
import { useState } from 'react'
import websiteService from '../services/website'
import type { InboxRecord } from '../types/website'

const InboxDetail = ({
  record,
  onClose,
  onHandled
}: {
  record: InboxRecord
  onClose: () => void
  onHandled: () => void
}) => {
  const [saving, setSaving] = useState(false)

  // 将留言标记为已处理，并通知列表刷新。
  const handleMessage = async () => {
    setSaving(true)

    try {
      await websiteService.handleMessage(record.id)

      message.success('已标记为处理完成')
      onHandled()
    } catch (error) {
      message.error((error as Error).message || '更新失败')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal
      open
      title={record.subject}
      onCancel={onClose}
      footer={
        record.status === 'new' ? (
          <Button type="primary" loading={saving} onClick={handleMessage}>
            标记为已处理
          </Button>
        ) : null
      }
    >
      <Descriptions column={1}>
        <Descriptions.Item label="姓名">{record.name}</Descriptions.Item>
        <Descriptions.Item label="邮箱">{record.email}</Descriptions.Item>
      </Descriptions>
      <Typography.Paragraph
        style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}
      >
        {record.message}
      </Typography.Paragraph>
    </Modal>
  )
}

export default InboxDetail
