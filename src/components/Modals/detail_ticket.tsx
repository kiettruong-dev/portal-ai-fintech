//node_modules
import { Button, Col, Divider, Flex, Form, Input, Row, Select, Tooltip, Typography, type FormProps } from 'antd'
import dayjs from 'dayjs'
import { useState } from 'react'
//components
import StatusTicket from '../Status/status_ticket'
//hooks
import { useModal, useTicket } from '@/hooks'
//utils
//contexts
//constants
import { FORMAT_DATE, STATUS_TICKET, STATUS_TICKET_SELECT, TYPE_TICKET_VN } from '@/constants'
//styles
const { Text, Paragraph } = Typography
const DetailTicket = () => {
  // -------------------------- VAR ---------------------------
  const [form] = Form.useForm()
  const statusVariable: Record<string, string[]> = {
    [STATUS_TICKET.NEW]: [STATUS_TICKET.PROCESSING, STATUS_TICKET.CLOSED],
    [STATUS_TICKET.PROCESSING]: [STATUS_TICKET.RESOLVED, STATUS_TICKET.CLOSED],
    [STATUS_TICKET.RESOLVED]: [STATUS_TICKET.CLOSED],
    [STATUS_TICKET.CLOSED]: []
  }
  // -------------------------- STATE -------------------------
  const [expandedDesc, setExpandedDesc] = useState(false)
  const [expandedAdminNote, setExpandedAdminNote] = useState(false)
  const [status, setStatus] = useState(null)
  // -------------------------- HOOKS -------------------------
  const { mutationUpdateStatus } = useTicket()
  const { queryModal, handleCloseModal } = useModal()
  const { data } = queryModal
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const handleCancel = () => {
    form.resetFields()
    handleCloseModal()
  }
  const onFinish: FormProps['onFinish'] = (values) => {
    mutationUpdateStatus.mutate({
      id: data?.id,
      payload: {
        status: values.status,
        adminNote: values.adminNote
      }
    })
  }
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  const optionStatus = statusVariable[data?.status].map((item) => {
    return {
      label: STATUS_TICKET_SELECT[item].toUpperCase(),
      value: item
    }
  })
  // -------------------------- MAIN --------------------------

  return (
    <Row gutter={[16, 16]}>
      <Col span={12}>Mã ticket</Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text copyable>{data?.ticketId}</Text>
      </Col>
      <Divider className='m-0' />
      <Col span={12}>Ngày tạo</Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text>{dayjs(data?.createdAt).format(FORMAT_DATE)}</Text>
      </Col>
      <Divider className='m-0' />
      <Col span={12}>Loại ticket</Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text>{TYPE_TICKET_VN[data?.ticketType].toUpperCase()}</Text>
      </Col>
      <Divider className='m-0' />
      <Col span={12}>Tên người gửi</Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text>{data?.customerName}</Text>
      </Col>
      <Divider className='m-0' />
      <Col span={12}>Email người gửi</Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text copyable>{data?.email}</Text>
      </Col>
      <Divider className='m-0' />
      <Col span={12}>Trạng thái</Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <StatusTicket variant='tag' status={data?.status} />
      </Col>
      <Divider className='m-0' />
      <Col span={12}>Mô tả vấn đề</Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Paragraph
          ellipsis={{
            rows: 2,
            expandable: 'collapsible',
            symbol: expandedDesc ? 'Thu gọn' : 'Xem thêm',
            onExpand: () => setExpandedDesc(!expandedDesc)
          }}
        >
          {data?.description}
        </Paragraph>
      </Col>
      <Divider className='m-0' />
      <Col span={12}>Ngày cập nhật</Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text>{dayjs(data?.updatedAt).format(FORMAT_DATE)}</Text>
      </Col>
      <Divider className='m-0' />
      {data?.adminNote && (
        <>
          <Col span={12}>Ghi chú</Col>
          <Col span={12} style={{ textAlign: 'right' }}>
            <Paragraph
              ellipsis={{
                rows: 2,
                expandable: 'collapsible',
                symbol: expandedAdminNote ? 'Thu gọn' : 'Xem thêm',
                onExpand: () => setExpandedAdminNote(!expandedAdminNote)
              }}
            >
              {data?.adminNote}
            </Paragraph>
          </Col>
          <Divider className='m-0' />
        </>
      )}
      {data?.supportByUser && (
        <>
          <Col span={12}>Người xử lý</Col>
          <Col span={12} style={{ textAlign: 'right' }}>
            <Tooltip title={data?.supportByUser.email}>
              <Text>{data?.supportByUser.fullName}</Text>
            </Tooltip>
          </Col>
          <Divider className='m-0' />
        </>
      )}
      <Col span={24}>
        <Form form={form} layout='vertical' onFinish={onFinish}>
          {data?.status !== STATUS_TICKET.CLOSED && (
            <Form.Item
              label='Chọn trạng thái'
              name='status'
              rules={[{ required: true, message: 'Chọn trạng thái khả dụng' }]}
            >
              <Select
                onChange={(value) => setStatus(value)}
                options={optionStatus}
                size='large'
                placeholder='Chọn trạng thái khả dụng'
              ></Select>
            </Form.Item>
          )}
          {(status === STATUS_TICKET.CLOSED || status === STATUS_TICKET.RESOLVED) && (
            <Form.Item label='Ghi chú' name='adminNote' rules={[{ required: true, message: 'Nhập ghi chú' }]}>
              <Input.TextArea showCount rows={4} placeholder='Nhập ghi chú' size='large' allowClear maxLength={1000} />
            </Form.Item>
          )}
          <Form.Item>
            <Flex gap={16}>
              <Button onClick={handleCancel} size='large' danger className='w-full'>
                Huỷ
              </Button>
              {data?.status !== STATUS_TICKET.CLOSED && (
                <Button size='large' type='primary' className='w-full' htmlType='submit'>
                  Xác nhận
                </Button>
              )}
            </Flex>
          </Form.Item>
        </Form>
      </Col>
    </Row>
  )
}

export default DetailTicket
