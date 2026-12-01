import { Button, message, Tabs } from 'antd'
import { ReloadOutlined } from '@ant-design/icons'
import { useCallback, useState } from 'react'
import { ManagementListPage } from '@/components/managementListPage'
import type { IPagination } from '@/pages/common/types/common'
import websiteService from '../services/website'
import { useWebsitePage } from '../stores/use-website-page'
import type { ContentRecord, ContentType } from '../types/website'
import ContentCreate from './content-create'
import ContentDetail from './content-detail'
import ContentEdit from './content-edit'
import ContentList from './content-list'
import { contentTabs } from './website-options'

const Content = () => {
  const [type, setType] = useState<ContentType>('article')
  const [create, setCreate] = useState(false)
  const [edit, setEdit] = useState<ContentRecord>()
  const [detail, setDetail] = useState<ContentRecord>()

  const load = useCallback(
    (pagination: IPagination) =>
      websiteService.listContent({ ...pagination, type }),
    [type]
  )
  const page = useWebsitePage(load)

  const saved = () => {
    setCreate(false)
    setEdit(undefined)
    page.refresh()
  }

  const remove = async (record: ContentRecord) => {
    try {
      await websiteService.deleteContent(record.id)

      message.success('删除成功')
      page.refresh()
    } catch (error) {
      message.error((error as Error).message || '删除失败')
    }
  }

  return (
    <ManagementListPage
      title="官网管理 · 文章与展示"
      toolbar={
        <Tabs
          activeKey={type}
          items={contentTabs}
          onChange={(key) => {
            setType(key as ContentType)
            page.reset()
          }}
        />
      }
      actions={
        <>
          <Button icon={<ReloadOutlined />} onClick={page.refresh}>
            刷新
          </Button>
          <Button type="primary" onClick={() => setCreate(true)}>
            新增
          </Button>
        </>
      }
      overlays={
        <>
          {create && (
            <ContentCreate
              type={type}
              onCancel={() => setCreate(false)}
              onSaved={saved}
            />
          )}
          {edit && (
            <ContentEdit
              record={edit}
              onCancel={() => setEdit(undefined)}
              onSaved={saved}
            />
          )}
          {detail && (
            <ContentDetail
              record={detail}
              onClose={() => setDetail(undefined)}
            />
          )}
        </>
      }
    >
      <ContentList
        list={page.list}
        loading={page.loading}
        pagination={page.pagination}
        onChange={page.onChange}
        onView={setDetail}
        onEdit={setEdit}
        onDelete={remove}
      />
    </ManagementListPage>
  )
}

export default Content
