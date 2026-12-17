import React from 'react'
import { Form, Input, InputNumber, Select } from 'antd'
import { categoryOptions, languageOptions } from './site-options'

export const siteDefaults = { language: 'all', sort: 0, popularity: 0 }

const SiteFormFields = () => (
  <>
    <Form.Item
      name="name"
      label="名称"
      rules={[{ required: true, whitespace: true }]}
    >
      <Input maxLength={100} placeholder="请输入展示名称" />
    </Form.Item>
    <Form.Item
      name="url"
      label="网址"
      rules={[
        {
          required: true,
          pattern: /^https?:\/\//i,
          message: '请输入 HTTP 或 HTTPS 网址'
        }
      ]}
    >
      <Input maxLength={2048} placeholder="https://example.com" />
    </Form.Item>
    <Form.Item name="description" label="简介">
      <Input.TextArea
        maxLength={300}
        placeholder="请输入对应语言的简介"
        showCount
      />
    </Form.Item>
    <Form.Item
      name="icon"
      label="图标"
      rules={[{ required: true, whitespace: true }]}
    >
      <Input maxLength={2048} placeholder="短文字或 HTTPS 图片地址" />
    </Form.Item>
    <Form.Item
      name="iconBg"
      label="图标底色"
      rules={[
        { pattern: /^#[0-9a-f]{6}$/i, message: '请输入六位十六进制颜色' }
      ]}
    >
      <Input maxLength={7} placeholder="#4285f4" />
    </Form.Item>
    <Form.Item name="language" label="语言" rules={[{ required: true }]}>
      <Select options={languageOptions} placeholder="请选择语言" />
    </Form.Item>
    <Form.Item name="category" label="分类" rules={[{ required: true }]}>
      <Select options={categoryOptions} placeholder="请选择分类" />
    </Form.Item>
    <Form.Item name="sort" label="排序" extra="数值越小越靠前">
      <InputNumber min={0} max={999999} precision={0} />
    </Form.Item>
    <Form.Item name="popularity" label="热门权重">
      <InputNumber min={0} max={999999999} precision={0} />
    </Form.Item>
  </>
)

export default SiteFormFields
