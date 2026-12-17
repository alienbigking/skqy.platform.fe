import React, { useEffect, useState } from 'react'
import { Button, Col, Form, Input, Select } from 'antd'
import { HeaderWrapper } from '@/components/headerWrapper'
import { ContentWrapper } from '@/components/contentWrapper'
import { Permission } from '@/components/permission'
import service from '../services/recommendedSites'
import type { RecommendedSite } from '../types/recommendedSites'
import SiteCreate from './site-create'
import SiteEdit from './site-edit'
import SiteDetail from './site-detail'
import SiteList from './site-list'
import { languageOptions } from './site-options'
import styles from './recommendedSites.less'

const RecommendedSites: React.FC = () => {
  const [form] = Form.useForm()
  const [sites, setSites] = useState<RecommendedSite[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [query, setQuery] = useState({ page: 1, pageSize: 10 })
  const [creating, setCreating] = useState(false)
  const [editing, setEditing] = useState<RecommendedSite | null>(null)
  const [detail, setDetail] = useState<RecommendedSite | null>(null)

  useEffect(() => {
    let active = true
    setLoading(true)
    void service
      .list(query)
      .then(({ status, data }) => {
        if (active && status === 0) {
          setSites(data.list)
          setTotal(data.total)
        }
      })
      .catch(() => undefined)
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [query])

  const refresh = () => setQuery((value) => ({ ...value }))
  const search = () =>
    setQuery({ ...form.getFieldsValue(), page: 1, pageSize: query.pageSize })

  return (
    <div className={styles.page}>
      <HeaderWrapper
        title="推荐网址管理"
        form={form}
        onSearchCallback={search}
        onResetCallback={() => setQuery({ page: 1, pageSize: query.pageSize })}
      >
        <Col span={8}>
          <Form.Item name="keyword" label="关键词">
            <Input allowClear placeholder="请输入名称或网址" />
          </Form.Item>
        </Col>
        <Col span={8}>
          <Form.Item name="language" label="语言">
            <Select
              allowClear
              options={languageOptions}
              placeholder="请选择语言"
            />
          </Form.Item>
        </Col>
        <Col span={8}>
          <Form.Item name="published" label="状态">
            <Select
              allowClear
              placeholder="请选择状态"
              options={[
                { value: 'true', label: '已上线' },
                { value: 'false', label: '未上线' }
              ]}
            />
          </Form.Item>
        </Col>
      </HeaderWrapper>
      <ContentWrapper>
        <div className={styles.actions}>
          <Permission code="deeptab.recommendedSite.create">
            <Button
              type="primary"
              className="gMainButton"
              onClick={() => setCreating(true)}
            >
              新增推荐网址
            </Button>
          </Permission>
        </div>
        <SiteList
          sites={sites}
          loading={loading}
          pagination={query}
          total={total}
          onChange={(page, pageSize) =>
            setQuery((value) => ({ ...value, page, pageSize }))
          }
          onView={setDetail}
          onEdit={setEditing}
          onRefresh={refresh}
        />
      </ContentWrapper>
      {creating && (
        <SiteCreate
          onClose={() => setCreating(false)}
          onSaved={() => {
            setCreating(false)
            refresh()
          }}
        />
      )}
      {editing && (
        <SiteEdit
          key={editing.id}
          site={editing}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null)
            refresh()
          }}
        />
      )}
      {detail && <SiteDetail site={detail} onClose={() => setDetail(null)} />}
    </div>
  )
}

export default RecommendedSites
