import React, { useCallback, useEffect, useState } from 'react'
import cn from 'classnames'
import styles from './wallpapers.less'
import { HeaderWrapper } from '@/components/headerWrapper'
import { ContentWrapper } from '@/components/contentWrapper'
import { Button, Col, Form, Input, message, Popconfirm, Select } from 'antd'
import { Permission } from '@/components/permission'
import wallpapersService from '../services/wallpapers'
import type { IWallpaperRecord } from '../types/wallpapers'
import type { IPagination } from '@/pages/common/types/common'
import { categorySearchOptions, typeOptions } from './wallpaper-options'
import WallpaperCreate from './wallpaper-create'
import WallpaperDetail from './wallpaper-detail'
import WallpaperEdit from './wallpaper-edit'
import WallpaperList from './wallpaper-list'

const Wallpapers: React.FC = () => {
  const [form] = Form.useForm()
  const [list, setList] = useState<IWallpaperRecord[]>([])
  const [loading, setLoading] = useState(false)
  const [initLoading, setInitLoading] = useState(false)
  const [createVisible, setCreateVisible] = useState(false)
  const [editing, setEditing] = useState<IWallpaperRecord | null>(null)
  const [detail, setDetail] = useState<IWallpaperRecord | null>(null)
  const [pagination, setPagination] = useState<IPagination>({
    page: 1,
    pageSize: 10
  })
  const [total, setTotal] = useState(0)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const values = form.getFieldsValue()
      const { data } = await wallpapersService.getList({
        ...values,
        ...pagination
      })
      setList(data?.list || [])
      setTotal(data?.total || 0)
    } finally {
      setLoading(false)
    }
  }, [form, pagination])

  useEffect(() => {
    load()
  }, [load])

  const onSearch = () => {
    setPagination({
      page: 1,
      pageSize: pagination.pageSize
    })
  }

  const onReset = () => {
    setPagination({
      page: 1,
      pageSize: 10
    })
  }

  const onChangeTable = (nextPagination: any) => {
    setPagination({
      page: nextPagination.current,
      pageSize: nextPagination.pageSize
    })
  }

  const onInitDefaults = async () => {
    setInitLoading(true)
    try {
      const { status, data } = await wallpapersService.initDefaults()
      if (status === 0) {
        message.success(
          `初始化成功：静态${data?.defaults?.images || 0}条，动态${data?.defaults?.dynamic || 0}条`
        )
        load()
      }
    } finally {
      setInitLoading(false)
    }
  }

  return (
    <div className={cn(styles.wallpapers)}>
      <HeaderWrapper title="壁纸管理" form={form} onSearchCallback={onSearch} onResetCallback={onReset}>
        <Col span={6}>
          <Form.Item name="keyword" label="关键词">
            <Input placeholder="标题 / 分类 / 来源 / 作者" allowClear />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item name="type" label="类型">
            <Select options={typeOptions} placeholder="请选择类型" allowClear />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item name="category" label="分类">
            <Select options={categorySearchOptions} placeholder="请选择分类" allowClear />
          </Form.Item>
        </Col>
      </HeaderWrapper>
      <ContentWrapper>
        <div className={cn(styles.main)}>
          <div className={cn(styles.actions)}>
            <Permission code="deeptab.wallpaper.create">
              <Popconfirm
                title="确认初始化默认壁纸吗？"
                description="将同步多来源静态壁纸和 50+ 动态壁纸到数据库，重复执行会更新默认数据。"
                onConfirm={onInitDefaults}
              >
                <Button loading={initLoading}>初始化默认壁纸</Button>
              </Popconfirm>
            </Permission>
            <Permission code="deeptab.wallpaper.create">
              <Button type="primary" className={cn(['gMainButton'])} onClick={() => setCreateVisible(true)}>
                新增壁纸
              </Button>
            </Permission>
          </div>
          <div className={cn(styles.content)}>
            <WallpaperList
              list={list}
              loading={loading}
              pagination={pagination}
              total={total}
              onChangeTable={onChangeTable}
              onView={setDetail}
              onEdit={setEditing}
              onRefresh={load}
            />
          </div>
        </div>

        <WallpaperCreate
          open={createVisible}
          onCancel={() => setCreateVisible(false)}
          onSuccess={() => {
            setCreateVisible(false)
            load()
          }}
        />
        <WallpaperEdit
          open={!!editing}
          record={editing}
          onCancel={() => setEditing(null)}
          onSuccess={() => {
            setEditing(null)
            load()
          }}
        />
        <WallpaperDetail open={!!detail} record={detail} onCancel={() => setDetail(null)} />
      </ContentWrapper>
    </div>
  )
}

export default Wallpapers
