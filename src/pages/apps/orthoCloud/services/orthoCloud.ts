import { env } from '@/config/env'
import { http } from '@/utils'

const base = `${env.HOST_API_URL}api/orthoCloud`
export default {
  wards: () => http(`${base}/wards`),
  createWard: (name: string) =>
    http(`${base}/wards`, { method: 'POST', data: { name } }),
  renameWard: (id: string, name: string) =>
    http(`${base}/wards/${id}`, { method: 'PUT', data: { name } }),
  deleteWard: (id: string) => http(`${base}/wards/${id}`, { method: 'DELETE' }),
  createBed: (wardId: string, name: string) =>
    http(`${base}/wards/${wardId}/beds`, { method: 'POST', data: { name } }),
  updateBed: (id: string, name: string) =>
    http(`${base}/beds/${id}`, { method: 'PUT', data: { name } }),
  deleteBed: (id: string) => http(`${base}/beds/${id}`, { method: 'DELETE' }),
  announcements: () => http(`${base}/announcements`),
  createAnnouncement: (data: {
    title: string
    content: string
    isPublished: boolean
  }) => http(`${base}/announcements`, { method: 'POST', data }),
  updateAnnouncement: (
    id: string,
    data: { title: string; content: string; isPublished: boolean }
  ) => http(`${base}/announcements/${id}`, { method: 'PUT', data }),
  deleteAnnouncement: (id: string) =>
    http(`${base}/announcements/${id}`, { method: 'DELETE' })
}
