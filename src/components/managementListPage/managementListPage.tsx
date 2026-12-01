import { Form } from 'antd'
import type { ComponentProps, ReactNode } from 'react'
import { ContentWrapper } from '@/components/contentWrapper'
import { HeaderWrapper } from '@/components/headerWrapper'
import styles from './managementListPage.less'

interface Props {
  title: string
  filters?: Omit<ComponentProps<typeof HeaderWrapper>, 'title' | 'isHideSearch'>
  toolbar?: ReactNode
  actions?: ReactNode
  children: ReactNode
  overlays?: ReactNode
}

// 统一管理列表页的标题、筛选区、工具栏和表格布局。
const ManagementListPage = ({
  title,
  filters,
  toolbar,
  actions,
  children,
  overlays
}: Props) => {
  const [emptyForm] = Form.useForm()

  return (
    <div className={styles.page} data-layout="management-list">
      {filters ? (
        <HeaderWrapper {...filters} title={title} />
      ) : (
        <HeaderWrapper title={title} form={emptyForm} isHideSearch>
          {null}
        </HeaderWrapper>
      )}

      <ContentWrapper>
        <div className={styles.panel}>
          {(toolbar || actions) && (
            <div className={styles.toolbar}>
              {toolbar && <div className={styles.toolbarMain}>{toolbar}</div>}
              {actions && <div className={styles.actions}>{actions}</div>}
            </div>
          )}
          {children}
        </div>
      </ContentWrapper>

      {overlays}
    </div>
  )
}

export default ManagementListPage
