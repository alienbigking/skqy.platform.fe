import React from 'react'
import { Button, Popconfirm, Space, Table, Tag, message } from 'antd'
import { Permission } from '@/components/permission'
import service from '../services/recommendedSites'
import type { RecommendedSite } from '../types/recommendedSites'
import { categoryOptions, languageOptions } from './site-options'

interface Props {
  sites: RecommendedSite[]
  loading: boolean
  pagination: { page: number; pageSize: number }
  total: number
  onChange: (current: number, pageSize: number) => void
  onView: (site: RecommendedSite) => void
  onEdit: (site: RecommendedSite) => void
  onRefresh: () => void
}

const SiteList: React.FC<Props> = ({
  sites,
  loading,
  pagination,
  total,
  onChange,
  onView,
  onEdit,
  onRefresh
}) => (
  <Table<RecommendedSite>
    rowKey="id"
    loading={loading}
    dataSource={sites}
    scroll={{ x: 'max-content' }}
    pagination={{
      current: pagination.page,
      pageSize: pagination.pageSize,
      total,
      showSizeChanger: true,
      onChange
    }}
    columns={[
      { title: '名称', dataIndex: 'name' },
      { title: '网址', dataIndex: 'url', width: 270, ellipsis: true },
      {
        title: '语言',
        dataIndex: 'language',
        render: (value) =>
          languageOptions.find((option) => option.value === value)?.label ||
          value
      },
      {
        title: '分类',
        dataIndex: 'category',
        render: (value) =>
          categoryOptions.find((option) => option.value === value)?.label ||
          value
      },
      { title: '排序', dataIndex: 'sort' },
      {
        title: '状态',
        dataIndex: 'published',
        render: (published) => (
          <Tag color={published ? 'green' : 'default'}>
            {published ? '已上线' : '未上线'}
          </Tag>
        )
      },
      {
        title: '操作',
        key: 'actions',
        fixed: 'right',
        render: (_, site) => (
          <Space>
            <Button type="link" onClick={() => onView(site)}>
              查看
            </Button>
            <Permission code="deeptab.recommendedSite.edit">
              <Button type="link" onClick={() => onEdit(site)}>
                编辑
              </Button>
              <Popconfirm
                title={site.published ? '确认下线该网址？' : '确认上线该网址？'}
                onConfirm={async () => {
                  const { status } = await service.publish(
                    site.id,
                    !site.published
                  )
                  if (status === 0) {
                    message.success(site.published ? '已下线' : '已上线')
                    onRefresh()
                  }
                }}
              >
                <Button type="link">{site.published ? '下线' : '上线'}</Button>
              </Popconfirm>
            </Permission>
            <Permission code="deeptab.recommendedSite.delete">
              <Popconfirm
                title="确认删除该网址？"
                onConfirm={async () => {
                  const { status } = await service.remove(site.id)
                  if (status === 0) {
                    message.success('已删除')
                    onRefresh()
                  }
                }}
              >
                <Button type="link" danger>
                  删除
                </Button>
              </Popconfirm>
            </Permission>
          </Space>
        )
      }
    ]}
  />
)

export default SiteList
