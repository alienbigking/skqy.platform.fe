import {
  AppstoreOutlined,
  CalendarOutlined,
  ClusterOutlined,
  CompassOutlined,
  BulbOutlined,
  FileTextOutlined,
  FolderOpenOutlined,
  GlobalOutlined,
  HomeOutlined,
  KeyOutlined,
  MailOutlined,
  MedicineBoxOutlined,
  MenuOutlined,
  NotificationOutlined,
  PieChartOutlined,
  SafetyCertificateOutlined,
  SettingOutlined,
  TagsOutlined,
  TeamOutlined,
  ToolOutlined,
  UserOutlined,
  WalletOutlined
} from '@ant-design/icons'
import type { ReactNode } from 'react'

const rootMenuIcons = new Map([
  ['/workbench', HomeOutlined],
  ['/system', SettingOutlined],
  ['/deepTab', AppstoreOutlined],
  ['/qianBaoMD', WalletOutlined],
  ['/orthoCloud', MedicineBoxOutlined],
  ['/discountExpert/home', TagsOutlined],
  ['/officialWebsite', GlobalOutlined],
  ['/menu/list', MenuOutlined],
  ['/role', TeamOutlined],
  ['/user', UserOutlined],
  ['/permission', SafetyCertificateOutlined],
  ['/file', FolderOpenOutlined],
  ['/email', MailOutlined],
  ['/oauth/client', KeyOutlined]
])

const customMenuIcons = [
  CompassOutlined,
  BulbOutlined,
  CalendarOutlined,
  ClusterOutlined,
  FileTextOutlined,
  NotificationOutlined,
  PieChartOutlined,
  ToolOutlined
]

// 为一级菜单分配图标。已知模块按路由匹配，自定义菜单依次使用不同的备用标识。
export const getRootMenuIcons = (
  menus: ReadonlyArray<{ url: string }>
): ReactNode[] => {
  let customIndex = 0

  return menus.map(({ url }, index) => {
    const Icon = rootMenuIcons.get(url)
    if (Icon) return <Icon aria-hidden="true" />

    const CustomIcon = customMenuIcons[customIndex]
    customIndex += 1
    if (CustomIcon) return <CustomIcon aria-hidden="true" />

    return (
      <span className="ant-menu-item-icon" aria-hidden="true">
        {index + 1}
      </span>
    )
  })
}
