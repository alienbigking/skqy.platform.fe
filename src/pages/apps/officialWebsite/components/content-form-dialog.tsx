import { Form, message, Modal } from 'antd'
import { useState } from 'react'
import websiteService from '../services/website'
import type { ContentType, ContentValues } from '../types/website'
import ContentFormFields from './content-form-fields'

export interface ContentDialogProps {
  onCancel: () => void
  onSaved: () => void
}

interface Props extends ContentDialogProps {
  type: ContentType
  record?: ContentValues & { id: string }
}

const ContentFormDialog = ({ type, record, onCancel, onSaved }: Props) => {
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [form] = Form.useForm<ContentValues>()

  // 保存新增或编辑的双语内容，成功后通知列表刷新。
  const onSave = async (values: ContentValues) => {
    if (uploading) return

    setSaving(true)

    try {
      await websiteService.saveContent(
        {
          ...values,
          type,
          image: values.image ?? '',
          zh: {
            ...values.zh,
            summary: values.zh.summary ?? '',
            body: values.zh.body ?? ''
          },
          en: {
            ...values.en,
            summary: values.en.summary ?? '',
            body: values.en.body ?? ''
          }
        },
        record?.id
      )

      message.success('保存成功')
      onSaved()
    } catch (error) {
      message.error((error as Error).message || '保存失败')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal
      open
      width={720}
      title={record ? '编辑内容' : '新增内容'}
      onCancel={onCancel}
      onOk={form.submit}
      confirmLoading={saving}
      okButtonProps={{ disabled: uploading }}
      cancelButtonProps={{ disabled: saving }}
      closable={!saving}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={onSave}
        initialValues={record ?? { status: 'draft', sort: 0 }}
      >
        <ContentFormFields type={type} onImageUploading={setUploading} />
      </Form>
    </Modal>
  )
}

export default ContentFormDialog
