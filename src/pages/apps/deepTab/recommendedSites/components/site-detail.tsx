import React from 'react'
import { Descriptions, Modal } from 'antd'
import type { RecommendedSite } from '../types/recommendedSites'
import { categoryOptions, languageOptions } from './site-options'

const SiteDetail: React.FC<{ site: RecommendedSite; onClose: () => void }> = ({
  site,
  onClose
}) => (
  <Modal open title="推荐网址详情" footer={null} onCancel={onClose}>
    <Descriptions
      bordered
      column={1}
      styles={{
        label: { whiteSpace: 'nowrap' },
        content: { overflowWrap: 'anywhere' }
      }}
      items={[
        { key: 'name', label: '名称', children: site.name },
        { key: 'url', label: '网址', children: site.url },
        {
          key: 'description',
          label: '简介',
          children: site.description || '无'
        },
        { key: 'icon', label: '图标', children: site.icon },
        {
          key: 'language',
          label: '语言',
          children: languageOptions.find(
            (option) => option.value === site.language
          )?.label
        },
        {
          key: 'category',
          label: '分类',
          children: categoryOptions.find(
            (option) => option.value === site.category
          )?.label
        },
        { key: 'sort', label: '排序', children: site.sort },
        { key: 'popularity', label: '热门权重', children: site.popularity },
        {
          key: 'status',
          label: '状态',
          children: site.published ? '已上线' : '未上线'
        }
      ]}
    />
  </Modal>
)

export default SiteDetail
