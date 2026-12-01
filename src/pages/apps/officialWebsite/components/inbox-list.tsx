import { Button, Table } from 'antd'
import type { TablePaginationConfig } from 'antd'
import dayjs from 'dayjs'
import type { InboxRecord, InboxType } from '../types/website'

interface Props {
  type: InboxType
  list: InboxRecord[]
  loading: boolean
  pagination: TablePaginationConfig
  onChange: (page: number, pageSize: number) => void
  onView: (record: InboxRecord) => void
}

const InboxList = ({
  type,
  list,
  loading,
  pagination,
  onChange,
  onView
}: Props) => (
  <Table<InboxRecord>
    rowKey="id"
    dataSource={list}
    loading={loading}
    pagination={{ ...pagination, onChange }}
    scroll={{ x: 680 }}
    columns={
      type === 'message'
        ? [
            { title: '姓名', dataIndex: 'name' },
            { title: '邮箱', dataIndex: 'email' },
            { title: '主题', dataIndex: 'subject' },
            {
              title: '状态',
              dataIndex: 'status',
              render: (value) => (value === 'handled' ? '已处理' : '待处理')
            },
            {
              title: '提交时间',
              dataIndex: 'createDate',
              render: (value) => dayjs(value).format('YYYY-MM-DD HH:mm')
            },
            {
              title: '操作',
              render: (_, record) => (
                <Button type="link" onClick={() => onView(record)}>
                  详情
                </Button>
              )
            }
          ]
        : [
            { title: '邮箱', dataIndex: 'email' },
            {
              title: '登记时间',
              dataIndex: 'createDate',
              render: (value) => dayjs(value).format('YYYY-MM-DD HH:mm')
            }
          ]
    }
  />
)

export default InboxList
