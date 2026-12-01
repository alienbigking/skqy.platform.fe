import { Button, Popconfirm, Space, Table } from 'antd'
import type { TablePaginationConfig } from 'antd'
import type { ContentRecord } from '../types/website'
import { categoryOptions, statusOptions } from './website-options'

interface Props {
  list: ContentRecord[]
  loading: boolean
  pagination: TablePaginationConfig
  onChange: (page: number, pageSize: number) => void
  onView: (record: ContentRecord) => void
  onEdit: (record: ContentRecord) => void
  onDelete: (record: ContentRecord) => Promise<void>
}

const ContentList = ({
  list,
  loading,
  pagination,
  onChange,
  onView,
  onEdit,
  onDelete
}: Props) => (
  <Table<ContentRecord>
    rowKey="id"
    dataSource={list}
    loading={loading}
    pagination={{ ...pagination, onChange }}
    scroll={{ x: 650 }}
    columns={[
      { title: '标题', render: (_, record) => record.zh.title },
      {
        title: '分类',
        dataIndex: 'category',
        render: (value) =>
          categoryOptions.find((item) => item.value === value)?.label ?? value
      },
      {
        title: '状态',
        dataIndex: 'status',
        render: (value) =>
          statusOptions.find((item) => item.value === value)?.label
      },
      { title: '排序', dataIndex: 'sort' },
      {
        title: '操作',
        width: 190,
        render: (_, record) => (
          <Space>
            <Button type="link" onClick={() => onView(record)}>
              详情
            </Button>
            <Button type="link" onClick={() => onEdit(record)}>
              编辑
            </Button>
            <Popconfirm
              title="删除这条内容？"
              onConfirm={() => onDelete(record)}
            >
              <Button type="link" danger>
                删除
              </Button>
            </Popconfirm>
          </Space>
        )
      }
    ]}
  />
)

export default ContentList
