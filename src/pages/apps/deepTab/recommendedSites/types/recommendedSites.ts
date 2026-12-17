export interface SiteFields {
  name: string
  url: string
  description?: string
  icon: string
  iconBg?: string
  language: string
  category: string
  sort: number
  popularity: number
}

export interface RecommendedSite extends SiteFields {
  id: string
  published: boolean
  updateDate: number
}
