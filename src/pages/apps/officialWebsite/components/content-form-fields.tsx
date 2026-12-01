import { Button, Form, Input, InputNumber, message, Select, Upload } from 'antd'
import { UploadOutlined } from '@ant-design/icons'
import { useState } from 'react'
import websiteService from '../services/website'
import type { ContentType } from '../types/website'
import { categoryOptions, statusOptions } from './website-options'

const ContentFormFields = ({
  type,
  onImageUploading
}: {
  type: ContentType
  onImageUploading: (value: boolean) => void
}) => {
  const form = Form.useFormInstance()
  const [uploading, setUploading] = useState(false)

  // 上传成功后回填表单，保存内容时才更新官网的图片地址。
  const uploadImage = async (file: File) => {
    setUploading(true)
    onImageUploading(true)

    try {
      form.setFieldValue('image', await websiteService.uploadImage(file))
      message.success('图片已上传')
    } catch (error) {
      message.error((error as Error).message || '上传失败')
    } finally {
      setUploading(false)
      onImageUploading(false)
    }
  }

  return (
    <>
      <Form.Item
        name="category"
        label="分类"
        rules={[{ required: true, whitespace: true }]}
      >
        {type === 'showcase' ? (
          <Select options={categoryOptions} />
        ) : (
          <Input maxLength={100} />
        )}
      </Form.Item>
      <Form.Item
        name="image"
        label="图片地址"
        extra="建议上传图片到服务器，也可填写 HTTPS 图片地址"
      >
        <Input maxLength={2048} />
      </Form.Item>
      <Form.Item>
        <Upload
          accept="image/jpeg,image/png,image/webp,image/gif"
          showUploadList={false}
          disabled={uploading}
          beforeUpload={(file) => {
            void uploadImage(file)
            return Upload.LIST_IGNORE
          }}
        >
          <Button icon={<UploadOutlined />} loading={uploading}>
            上传图片
          </Button>
        </Upload>
      </Form.Item>
      <Form.Item name="status" label="状态" rules={[{ required: true }]}>
        <Select options={statusOptions} />
      </Form.Item>
      <Form.Item
        name="sort"
        label="排序（越小越靠前）"
        rules={[{ required: true }]}
      >
        <InputNumber min={0} max={100000} precision={0} />
      </Form.Item>
      {[
        { key: 'zh', name: '中文' },
        { key: 'en', name: '英文' }
      ].map(({ key, name }) => (
        <div key={key}>
          <Form.Item
            name={[key, 'title']}
            label={name + '标题'}
            rules={[{ required: true, whitespace: true }]}
          >
            <Input maxLength={160} />
          </Form.Item>
          <Form.Item name={[key, 'summary']} label={name + '摘要'}>
            <Input.TextArea rows={2} maxLength={1200} />
          </Form.Item>
          {type === 'article' && (
            <Form.Item name={[key, 'body']} label={name + '正文'}>
              <Input.TextArea rows={6} maxLength={30000} />
            </Form.Item>
          )}
        </div>
      ))}
    </>
  )
}

export default ContentFormFields
