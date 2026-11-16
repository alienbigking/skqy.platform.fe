import React, { useCallback, useEffect, useState } from 'react'
import {
  Button,
  Card,
  Form,
  Input,
  message,
  Modal,
  Popconfirm,
  Space,
  Switch,
  Table,
  Tabs,
  Tag,
  Typography
} from 'antd'
import type { ColumnsType } from 'antd/es/table'
import service from '../services/orthoCloud'
import { HeaderWrapper } from '@/components/headerWrapper'
import { ContentWrapper } from '@/components/contentWrapper'
import styles from './orthoCloud.less'

type Bed = { id: string; name: string; patientId?: string | null }
type Ward = { id: string; name: string; beds: Bed[] }
type Announcement = {
  id: string
  title: string
  content: string
  publishAt: number
  isPublished: boolean
}

// 公共 http 已返回响应体，这里的 data 就是业务数据。
const getData = <T,>(response: {
  status: number
  message?: string
  data: T
}): T => {
  if (response.status !== 0) {
    throw new Error(response.message || '读取数据失败')
  }
  return response.data
}

const OrthoCloud: React.FC = () => {
  const [wards, setWards] = useState<Ward[]>([])
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [activeWard, setActiveWard] = useState<Ward | null>(null)
  const [wardModal, setWardModal] = useState(false)
  const [bedModal, setBedModal] = useState(false)
  const [noticeModal, setNoticeModal] = useState(false)
  const [editingNotice, setEditingNotice] = useState<Announcement | null>(null)
  const [headerForm] = Form.useForm()
  const [wardForm] = Form.useForm()
  const [bedForm] = Form.useForm()
  const [noticeForm] = Form.useForm()

  const load = useCallback(async () => {
    const [wardResponse, announcementResponse] = await Promise.all([
      service.wards(),
      service.announcements()
    ])
    const nextWards = getData<Ward[]>(wardResponse) || []
    setWards(nextWards)
    setActiveWard(
      (current) =>
        nextWards.find((item) => item.id === current?.id) ||
        nextWards[0] ||
        null
    )
    setAnnouncements(getData<Announcement[]>(announcementResponse) || [])
  }, [])
  useEffect(() => {
    load().catch((error: Error) =>
      message.error(error.message || '读取病区失败')
    )
  }, [load])

  const bedColumns: ColumnsType<Bed> = [
    { title: '床位名称', dataIndex: 'name' },
    {
      title: '状态',
      render: (_, bed) =>
        bed.patientId ? <Tag color="blue">使用中</Tag> : <Tag>空床</Tag>
    },
    {
      title: '操作',
      width: 280,
      fixed: 'right',
      render: (_, bed) => (
        <Space>
          <Button
            type="text"
            className="gGeneralTextButton"
            onClick={() => {
              bedForm.setFieldsValue({ name: bed.name, id: bed.id })
              setBedModal(true)
            }}
          >
            编辑
          </Button>
          <Popconfirm
            title="删除这个床位？"
            onConfirm={async () => {
              await service.deleteBed(bed.id)
              message.success('已删除')
              await load()
            }}
          >
            <Button
              type="text"
              className="gDeleteTextButton"
              danger
              disabled={Boolean(bed.patientId)}
            >
              删除
            </Button>
          </Popconfirm>
        </Space>
      )
    }
  ]
  const noticeColumns: ColumnsType<Announcement> = [
    { title: '标题', dataIndex: 'title' },
    { title: '内容', dataIndex: 'content', ellipsis: true },
    {
      title: '发布时间',
      dataIndex: 'publishAt',
      render: (value) => new Date(value).toLocaleString()
    },
    {
      title: '状态',
      dataIndex: 'isPublished',
      render: (value) =>
        value ? <Tag color="green">已发布</Tag> : <Tag>草稿</Tag>
    },
    {
      title: '操作',
      width: 280,
      fixed: 'right',
      render: (_, item) => (
        <Space>
          <Button
            type="text"
            className="gGeneralTextButton"
            onClick={() => {
              setEditingNotice(item)
              noticeForm.setFieldsValue(item)
              setNoticeModal(true)
            }}
          >
            编辑
          </Button>
          <Popconfirm
            title="删除这条公告？"
            onConfirm={async () => {
              await service.deleteAnnouncement(item.id)
              await load()
            }}
          >
            <Button type="text" className="gDeleteTextButton" danger>
              删除
            </Button>
          </Popconfirm>
        </Space>
      )
    }
  ]

  return (
    <div className={styles.orthoCloud}>
      <HeaderWrapper title="骨科云管理" form={headerForm} isHideSearch>
        {null}
      </HeaderWrapper>
      <ContentWrapper>
        <Tabs
          className={styles.tabs}
          items={[
            {
              key: 'wards',
              label: '病区与床位',
              children: (
                <Card
                  className={styles.panel}
                  title="负责病区"
                  extra={
                    <Button
                      type="primary"
                      className="gMainButton"
                      onClick={() => {
                        wardForm.resetFields()
                        setWardModal(true)
                      }}
                    >
                      新增病区
                    </Button>
                  }
                >
                  <Space wrap className={styles.wardSelector}>
                    {wards.map((ward) => (
                      <Button
                        key={ward.id}
                        type={
                          activeWard?.id === ward.id ? 'primary' : 'default'
                        }
                        onClick={() => setActiveWard(ward)}
                      >
                        {ward.name}
                      </Button>
                    ))}
                  </Space>
                  {activeWard ? (
                    <>
                      <Space wrap className={styles.wardActions}>
                        <Typography.Text strong>
                          {activeWard.name}
                        </Typography.Text>
                        <Button
                          onClick={() => {
                            wardForm.setFieldsValue({
                              name: activeWard.name,
                              id: activeWard.id
                            })
                            setWardModal(true)
                          }}
                        >
                          修改名称
                        </Button>
                        <Popconfirm
                          title="删除该病区？"
                          onConfirm={async () => {
                            await service.deleteWard(activeWard.id)
                            await load()
                          }}
                        >
                          <Button danger>删除病区</Button>
                        </Popconfirm>
                        <Button
                          type="primary"
                          className="gMainButton"
                          onClick={() => {
                            bedForm.resetFields()
                            setBedModal(true)
                          }}
                        >
                          新增床位
                        </Button>
                      </Space>
                      <Table
                        rowKey="id"
                        columns={bedColumns}
                        dataSource={activeWard.beds}
                        pagination={false}
                        scroll={{ x: 'max-content' }}
                      />
                    </>
                  ) : (
                    <Typography.Text type="secondary">暂无病区</Typography.Text>
                  )}
                </Card>
              )
            },
            {
              key: 'announcements',
              label: '科室公告',
              children: (
                <Card
                  className={styles.panel}
                  title="科室公告"
                  extra={
                    <Button
                      type="primary"
                      className="gMainButton"
                      onClick={() => {
                        setEditingNotice(null)
                        noticeForm.resetFields()
                        noticeForm.setFieldsValue({ isPublished: true })
                        setNoticeModal(true)
                      }}
                    >
                      新建公告
                    </Button>
                  }
                >
                  <Table
                    rowKey="id"
                    columns={noticeColumns}
                    dataSource={announcements}
                    scroll={{ x: 'max-content' }}
                  />
                </Card>
              )
            }
          ]}
        />
      </ContentWrapper>
      <Modal
        title={wardForm.getFieldValue('id') ? '编辑病区' : '新增病区'}
        open={wardModal}
        onCancel={() => setWardModal(false)}
        onOk={() => wardForm.submit()}
      >
        <Form
          form={wardForm}
          layout="vertical"
          onFinish={async (values) => {
            if (values.id) await service.renameWard(values.id, values.name)
            else await service.createWard(values.name)
            setWardModal(false)
            await load()
          }}
        >
          <Form.Item name="id" hidden>
            <Input />
          </Form.Item>
          <Form.Item name="name" label="病区名称" rules={[{ required: true }]}>
            <Input maxLength={40} />
          </Form.Item>
        </Form>
      </Modal>
      <Modal
        title={bedForm.getFieldValue('id') ? '编辑床位' : '新增床位'}
        open={bedModal}
        onCancel={() => setBedModal(false)}
        onOk={() => bedForm.submit()}
      >
        <Form
          form={bedForm}
          layout="vertical"
          onFinish={async (values) => {
            if (values.id) await service.updateBed(values.id, values.name)
            else if (activeWard)
              await service.createBed(activeWard.id, values.name)
            setBedModal(false)
            await load()
          }}
        >
          <Form.Item name="id" hidden>
            <Input />
          </Form.Item>
          <Form.Item name="name" label="床位名称" rules={[{ required: true }]}>
            <Input maxLength={30} />
          </Form.Item>
        </Form>
      </Modal>
      <Modal
        title={editingNotice ? '编辑公告' : '新建公告'}
        open={noticeModal}
        onCancel={() => setNoticeModal(false)}
        onOk={() => noticeForm.submit()}
      >
        <Form
          form={noticeForm}
          layout="vertical"
          onFinish={async (values) => {
            const data = { ...values, isPublished: Boolean(values.isPublished) }
            if (editingNotice)
              await service.updateAnnouncement(editingNotice.id, data)
            else await service.createAnnouncement(data)
            setNoticeModal(false)
            await load()
          }}
        >
          <Form.Item name="title" label="公告标题" rules={[{ required: true }]}>
            <Input maxLength={100} />
          </Form.Item>
          <Form.Item
            name="content"
            label="公告内容"
            rules={[{ required: true }]}
          >
            <Input.TextArea rows={6} maxLength={5000} />
          </Form.Item>
          <Form.Item
            name="isPublished"
            label="立即发布"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
export default OrthoCloud
