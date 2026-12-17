import React, { useState } from 'react'
import { Form, Modal, message } from 'antd'
import service from '../services/recommendedSites'
import type { RecommendedSite, SiteFields } from '../types/recommendedSites'
import SiteFormFields from './site-form-fields'

const SiteEdit: React.FC<{
  site: RecommendedSite
  onClose: () => void
  onSaved: () => void
}> = ({ site, onClose, onSaved }) => {
  const [form] = Form.useForm<SiteFields>()
  const [saving, setSaving] = useState(false)

  const save = async () => {
    const fields = await form.validateFields().catch(() => null)
    if (!fields || saving) return
    setSaving(true)
    try {
      const { status } = await service.update(site.id, fields)
      if (status === 0) {
        message.success('已更新推荐网址')
        onSaved()
      }
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal
      open
      title="编辑推荐网址"
      confirmLoading={saving}
      onCancel={onClose}
      onOk={save}
    >
      <Form form={form} layout="vertical" initialValues={site}>
        <SiteFormFields />
      </Form>
    </Modal>
  )
}

export default SiteEdit
