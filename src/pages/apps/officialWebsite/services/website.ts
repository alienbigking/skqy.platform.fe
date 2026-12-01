import { http } from '@/utils'
import { env } from '@/config/env'
import { fileService } from '@/pages/file/services'
import type { IPagination } from '@/pages/common/types/common'
import type {
  ContentRecord,
  ContentType,
  ContentValues,
  InboxRecord,
  InboxType,
  Page,
  WebsiteResponse
} from '../types/website'

const baseUrl = new URL('api/officialWebsite/admin/', env.HOST_API_URL).href

const result = async <T>(request: Promise<WebsiteResponse<T>>): Promise<T> => {
  const response = await request
  if (response.status !== 0) throw new Error(response.message)

  return response.data
}

const websiteService = {
  // 复用平台文件上传接口，返回官网内容可直接保存的附件地址。
  async uploadImage(file: File) {
    const extension = {
      'image/jpeg': 'jpg',
      'image/png': 'png',
      'image/webp': 'webp',
      'image/gif': 'gif'
    }[file.type]
    if (!extension) throw new Error('请选择 JPEG、PNG、WebP 或 GIF 图片')
    if (file.size > 10 * 1024 * 1024) throw new Error('图片不能超过 10 MB')

    const upload = new File([file], 'website-image.' + extension, {
      type: file.type
    })
    const data = await result<{ url: string }>(
      fileService.upload(upload, '官网内容图片')
    )

    return data.url
  },

  listContent(params: IPagination & { type: ContentType }) {
    return result<Page<ContentRecord>>(http(baseUrl + 'content', { params }))
  },

  saveContent(values: ContentValues, id?: string) {
    return result<ContentRecord>(
      http(baseUrl + (id ? 'content/' + encodeURIComponent(id) : 'content'), {
        method: id ? 'PUT' : 'POST',
        data: values
      })
    )
  },

  deleteContent(id: string) {
    return result<void>(
      http(baseUrl + 'content/' + encodeURIComponent(id), { method: 'DELETE' })
    )
  },

  listInbox(params: IPagination & { type: InboxType }) {
    return result<Page<InboxRecord>>(http(baseUrl + 'inbox', { params }))
  },

  getInbox(id: string) {
    return result<InboxRecord>(
      http(baseUrl + 'inbox/' + encodeURIComponent(id))
    )
  },

  handleMessage(id: string) {
    return result<InboxRecord>(
      http(baseUrl + 'inbox/' + encodeURIComponent(id) + '/handle', {
        method: 'PUT'
      })
    )
  }
}

export default websiteService
