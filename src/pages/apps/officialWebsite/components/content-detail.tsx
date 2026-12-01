import { Descriptions, Modal, Typography } from 'antd'
import type { ContentRecord } from '../types/website'
import { categoryOptions, statusOptions } from './website-options'

const ContentDetail = ({
  record,
  onClose
}: {
  record: ContentRecord
  onClose: () => void
}) => (
  <Modal
    open
    width={720}
    title={record.zh.title}
    footer={null}
    onCancel={onClose}
  >
    <Descriptions column={1}>
      <Descriptions.Item label="分类">
        {categoryOptions.find((item) => item.value === record.category)
          ?.label ?? record.category}
      </Descriptions.Item>
      <Descriptions.Item label="状态">
        {statusOptions.find((item) => item.value === record.status)?.label}
      </Descriptions.Item>
      <Descriptions.Item label="图片地址">
        {record.image || '—'}
      </Descriptions.Item>
    </Descriptions>
    {[record.zh, record.en].map((copy, index) => (
      <div key={index}>
        <Typography.Title level={5}>{copy.title}</Typography.Title>
        <Typography.Paragraph>{copy.summary}</Typography.Paragraph>
        <Typography.Paragraph
          style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}
        >
          {copy.body}
        </Typography.Paragraph>
      </div>
    ))}
  </Modal>
)

export default ContentDetail
