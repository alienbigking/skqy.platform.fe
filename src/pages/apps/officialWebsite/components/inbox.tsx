import { message, Tabs, Button } from 'antd'
import { ReloadOutlined } from '@ant-design/icons'
import { useCallback, useState } from 'react'
import { ManagementListPage } from '@/components/managementListPage'
import type { IPagination } from '@/pages/common/types/common'
import websiteService from '../services/website'
import { useWebsitePage } from '../stores/use-website-page'
import type { InboxRecord, InboxType } from '../types/website'
import InboxDetail from './inbox-detail'
import InboxList from './inbox-list'
import { inboxTabs } from './website-options'

const Inbox = () => {
  const [type, setType] = useState<InboxType>('message')
  const [detail, setDetail] = useState<InboxRecord>()

  const load = useCallback(
    (pagination: IPagination) =>
      websiteService.listInbox({ ...pagination, type }),
    [type]
  )
  const page = useWebsitePage(load)

  const view = async (record: InboxRecord) => {
    try {
      setDetail(await websiteService.getInbox(record.id))
    } catch (error) {
      message.error((error as Error).message || '获取留言失败')
    }
  }

  return (
    <ManagementListPage
      title="官网管理 · 留言与订阅"
      toolbar={
        <Tabs
          activeKey={type}
          items={inboxTabs}
          onChange={(key) => {
            setType(key as InboxType)
            page.reset()
          }}
        />
      }
      actions={
        <Button icon={<ReloadOutlined />} onClick={page.refresh}>
          刷新
        </Button>
      }
      overlays={
        detail && (
          <InboxDetail
            record={detail}
            onClose={() => setDetail(undefined)}
            onHandled={() => {
              setDetail(undefined)
              page.refresh()
            }}
          />
        )
      }
    >
      <InboxList
        type={type}
        list={page.list}
        loading={page.loading}
        pagination={page.pagination}
        onChange={page.onChange}
        onView={view}
      />
    </ManagementListPage>
  )
}

export default Inbox
