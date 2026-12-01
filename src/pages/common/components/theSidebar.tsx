import React, { useEffect, useState } from 'react'
import type { MenuProps } from 'antd'
import { Menu } from 'antd'
import styles from './theSidebar.less'
import cn from 'classnames'
import { history, useLocation } from '@umijs/max'
import { useRecoilState } from 'recoil'
import { commonStore } from '../stores'
import { storage } from '@/utils'
import { commonService } from '@/pages/common/services'
import { env } from '@/config/env'
import skyOriginLogo from '@/assets/images/sky-origin-logo.png'
import skyOriginLogoIcon from '@/assets/images/sky-origin-logo-icon.png'
import { getRootMenuIcons } from './theSidebar-icons'

interface Props {}

type MenuItem = Required<MenuProps>['items'][number]
type SidebarMenu = {
  name: string
  url: string
  children?: SidebarMenu[]
}

// 构建侧边栏菜单树，只有一级菜单显示图标。
const buildSidebarItems = (
  menus: SidebarMenu[],
  icons?: React.ReactNode[]
): MenuItem[] =>
  menus.map((item, index) => ({
    label: item.name,
    key: item.url,
    icon: icons?.[index],
    children: item.children?.length
      ? buildSidebarItems(item.children)
      : undefined
  }))

const TheSidebar: React.FC<Props> = (props) => {
  const [collapsed, setCollapsed] = useState(false)
  const [items, setItems] = useState<MenuItem[]>([])
  const [menuData, setMenuData] = useState<SidebarMenu[]>([])
  const [selectedKeys, setSelectedKeys] = useState<string[]>([])
  const [openKeys, setOpenKeys] = useState<string[]>([])
  const [defaultOpenKeys, setDefaultOpenKeys] = useRecoilState<string[]>(
    commonStore.defaultOpenKeys
  )
  const [routeInfoStore, setRouteInfoStore] = useRecoilState(
    commonStore.routeInfoStore
  )
  const [isExpandMenu, setIsExpandMenu] = useRecoilState(
    commonStore.isExpandMenu
  )

  const { pathname } = useLocation()

  useEffect(() => {
    setSelectedKeys([pathname])
    if (items.length === 0) {
      const storageOpenKeys = storage.getSession('defaultOpenKeys') || []
      setOpenKeys(storageOpenKeys)
      setDefaultOpenKeys(storageOpenKeys)
      getList()
    }
  }, [pathname])

  useEffect(() => {
    if (menuData.length === 0 || collapsed) {
      return
    }
    const currentRouteOpenKeys = findParentKeysByPath(menuData, pathname)
    if (currentRouteOpenKeys.length === 0) {
      return
    }
    const mergedOpenKeys = Array.from(
      new Set([...openKeys, ...currentRouteOpenKeys])
    )
    if (mergedOpenKeys.length !== openKeys.length) {
      storage.setSession('defaultOpenKeys', mergedOpenKeys)
      setOpenKeys(mergedOpenKeys)
      setDefaultOpenKeys(mergedOpenKeys)
    }
  }, [menuData, pathname, collapsed])

  useEffect(() => {
    setCollapsed(isExpandMenu)
  }, [isExpandMenu])

  const getList = async () => {
    const { data } = await commonService.getMenuBarList()
    console.log('获取的侧边栏菜单集合', data)

    const permissions = storage.getSession('permissions') || []
    const userInfo = storage.getSession('userInfo') || {}
    const canManageWebsite =
      userInfo.isSuperAdmin ||
      permissions.includes('officialWebsite.management')
    const list = (data?.list || []).filter(
      (item: SidebarMenu) => item.url !== '/officialWebsite' || canManageWebsite
    )

    setMenuData(list)
    setItems(buildSidebarItems(list, getRootMenuIcons(list)))
  }

  const findParentKeysByPath = (
    data: SidebarMenu[],
    path: string,
    parentKeys: string[] = []
  ): string[] => {
    for (const item of data) {
      const children = item.children || []
      if (item.url === path) {
        return parentKeys
      }
      const matchedParentKeys = findParentKeysByPath(children, path, [
        ...parentKeys,
        item.url
      ])
      if (matchedParentKeys.length > 0) {
        return matchedParentKeys
      }
    }
    return []
  }

  const onClick: MenuProps['onClick'] = (e) => {
    console.log('当前点击的菜单 ', e)
    console.log('环境', env)
    if (e.keyPath.length > 1 && e.key === e.keyPath[e.keyPath.length - 1]) {
      return
    }
    if (e.key === '/liveEcg') {
      window.open(`${env.HOST_STATIC_RESOURCE_URL}#/liveEcg`, '_blank') // 在新标签页中打开页面
    } else if (e.key === '/aiReportAutoGeneration') {
      window.open(
        `${env.HOST_STATIC_RESOURCE_URL}#/aiReportAutoGeneration`,
        '_blank'
      ) // 在新标签页中打开页面
    } else {
      history.push(e.key)
      // setRouteInfoStore({
      //   path: e.key
      // })
      setSelectedKeys([e.key])
    }
  }

  const onOpenChange = (openKeys: string[]) => {
    console.log('展开子菜单项', openKeys)
    storage.setSession('defaultOpenKeys', openKeys)
    setOpenKeys(openKeys)
    setDefaultOpenKeys(openKeys)
  }

  return (
    <div
      className={cn([styles.theSidebar])}
      style={{ width: collapsed ? 80 : 208 }}
    >
      <div className={cn(styles.logo)}>
        <div className={cn(collapsed ? styles.brandCollapsed : styles.brand)}>
          <img
            src={collapsed ? skyOriginLogoIcon : skyOriginLogo}
            alt="深空起源"
          />
        </div>
      </div>
      <Menu
        onClick={onClick}
        selectedKeys={selectedKeys}
        openKeys={openKeys}
        onOpenChange={onOpenChange}
        mode="inline"
        theme="light"
        inlineCollapsed={collapsed}
        items={items}
      />
    </div>
  )
}

export default TheSidebar
