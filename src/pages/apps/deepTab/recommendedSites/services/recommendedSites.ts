import { env } from '@/config/env'
import { http } from '@/utils'
import type { SiteFields } from '../types/recommendedSites'

const url = `${env.HOST_API_URL.replace(
  /\/$/,
  ''
)}/api/deepTab/admin/recommended-sites`

export default {
  list: (params: {
    page: number
    pageSize: number
    keyword?: string
    language?: string
    published?: string
  }) => http(url, { params }),
  create: (data: SiteFields) => http(url, { method: 'POST', data }),
  update: (id: string, data: SiteFields) =>
    http(`${url}/${id}`, { method: 'PUT', data }),
  publish: (id: string, published: boolean) =>
    http(`${url}/${id}/${published ? 'publish' : 'offline'}`, {
      method: 'PUT'
    }),
  remove: (id: string) => http(`${url}/${id}`, { method: 'DELETE' })
}
