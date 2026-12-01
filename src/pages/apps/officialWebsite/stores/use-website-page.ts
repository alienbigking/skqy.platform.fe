import { message } from 'antd'
import { useEffect, useState } from 'react'
import type { IPagination } from '@/pages/common/types/common'
import type { Page } from '../types/website'

// 加载管理列表并同步分页，删除最后一条记录后回到上一页。
export const useWebsitePage = <T>(
  load: (pagination: IPagination) => Promise<Page<T>>
) => {
  const [pagination, setPagination] = useState({ page: 1, pageSize: 10 })
  const [data, setData] = useState<Page<T>>()
  const [loading, setLoading] = useState(true)
  const [reload, setReload] = useState(0)

  useEffect(() => {
    let active = true
    setLoading(true)
    setData(undefined)

    load(pagination)
      .then((next) => {
        if (!active) return

        if (pagination.page > 1 && next.list.length === 0) {
          setPagination({ ...pagination, page: pagination.page - 1 })
        } else {
          setData(next)
        }
      })
      .catch((error: Error) => {
        if (active) message.error(error.message || '获取数据失败')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [load, pagination, reload])

  return {
    list: data?.list ?? [],
    loading,
    pagination: {
      current: pagination.page,
      pageSize: pagination.pageSize,
      total: data?.total ?? 0
    },
    onChange: (page: number, pageSize: number) =>
      setPagination({ page, pageSize }),

    refresh: () => setReload((value) => value + 1),

    reset: () => setPagination((previous) => ({ ...previous, page: 1 }))
  }
}
