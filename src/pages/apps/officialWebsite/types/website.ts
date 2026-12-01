export type ContentType = 'article' | 'showcase'
export type InboxType = 'message' | 'subscription'
export type ContentStatus = 'draft' | 'published'

export interface WebsiteCopy {
  title: string
  summary: string
  body: string
}

export interface ContentValues {
  type: ContentType
  zh: WebsiteCopy
  en: WebsiteCopy
  category: string
  image: string
  status: ContentStatus
  sort: number
}

export interface ContentRecord extends ContentValues {
  id: string
  createDate: number
  updateDate: number
}

export interface InboxRecord {
  id: string
  type: InboxType
  email: string
  name?: string
  subject?: string
  message?: string
  status: 'new' | 'handled'
  createDate: number
}

export interface Page<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

export interface WebsiteResponse<T> {
  status: number
  message: string
  data: T
}
