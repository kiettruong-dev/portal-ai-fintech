//node_modules
//components
//hooks
//utils
//contexts
//constants

import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useWriteContract, useAccount, useReadContract, useWaitForTransactionReceipt } from 'wagmi'
import { CONTRACT_PAYMENT_ADDRESS, erc20, paymentContract, TOKEN_NATIVE_ADDRESS } from '@/constants'
import { Alert, Button, Flex, Form, Input, message } from 'antd'
import { use, useEffect, useState } from 'react'
import { DataOrderContext } from '@/context'
import { useRefund } from '@/hooks'
import { useChainName } from '@/utils'

//styles
const { Item } = Form
const CreateRefundCrypto = () => {
  // -------------------------- VAR ---------------------------
  const [form] = Form.useForm()
  const { dataOrder } = use(DataOrderContext)
  const orderId = dataOrder?.requestId
  const chainIdOrder = dataOrder?.chainId
  // -------------------------- STATE -------------------------
  const [txHash, setTxHash] = useState<`0x${string}` | undefined>()
  const { isConnected, chainId } = useAccount()

  // -------------------------- HOOKS -------------------------
  const { mutationRefundCrypto } = useRefund()
  const { data } = useReadContract({
    abi: paymentContract,
    address: CONTRACT_PAYMENT_ADDRESS[chainId as keyof typeof CONTRACT_PAYMENT_ADDRESS] as `0x${string}`,
    functionName: 'orders',
    args: [orderId]
  })
  const { writeContractAsync, isPending } = useWriteContract()
  const {
    data: receipt,
    isLoading: isTxLoading,
    isSuccess
  } = useWaitForTransactionReceipt({
    hash: txHash
  })
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------

  const handleRefund = async () => {
    if (!data) return
    const [amount, customer, _, token, recipient, __, ___, ____, refunded] = data as any[]
    if (refunded) return message.error('Refund already')
    try {
      if (token === TOKEN_NATIVE_ADDRESS && customer !== recipient) {
        const txHash = await writeContractAsync({
          abi: paymentContract,
          address: CONTRACT_PAYMENT_ADDRESS[chainId as keyof typeof CONTRACT_PAYMENT_ADDRESS] as `0x${string}`,
          functionName: 'refundWithNative',
          args: [orderId],
          value: amount
        })

        setTxHash(txHash)
      } else {
        await writeContractAsync({
          abi: erc20,
          address: token,
          functionName: 'approve',
          args: [CONTRACT_PAYMENT_ADDRESS[chainId as keyof typeof CONTRACT_PAYMENT_ADDRESS] as `0x${string}`, amount]
        })
        const txHash = await writeContractAsync({
          abi: paymentContract,
          address: CONTRACT_PAYMENT_ADDRESS[chainId as keyof typeof CONTRACT_PAYMENT_ADDRESS] as `0x${string}`,
          functionName: 'refundWithToken',
          args: [orderId]
        })

        setTxHash(txHash)
      }
    } catch (err) {
      console.error(err)
    }
  }

  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  useEffect(() => {
    if (isSuccess && receipt) {
      mutationRefundCrypto.mutate({
        reason: form.getFieldValue('reason'),
        txHash: txHash!,
        requestId: orderId as string
      })
    }
  }, [isSuccess, receipt])
  // -------------------------- MAIN --------------------------

  return (
    <Flex vertical gap={16}>
      {!isConnected && <Alert showIcon message='Vui lòng kết nối wallet để tiến hành hoàn tiền' type='warning' />}

      <div className='rk-fullwidth' style={{ width: '100%' }}>
        <ConnectButton />
      </div>
      {chainId !== chainIdOrder && isConnected && (
        <Alert
          showIcon
          message={
            <>
              <div>Vui lòng chuyển sang mạng giống với đơn hàng để tiến hành hoàn tiền.</div>
              <div>
                Mạng thanh toán đơn hàng: <b>{useChainName(chainIdOrder)}</b>
              </div>
            </>
          }
          type='warning'
        />
      )}
      {isConnected && chainId === chainIdOrder && (
        <Form form={form} onFinish={handleRefund}>
          <Item name='reason'>
            <Input.TextArea
              size='large'
              placeholder='Lý do hoàn tiền'
              rows={4}
              showCount
              maxLength={200}
            ></Input.TextArea>
          </Item>

          <Item>
            <Button
              type='primary'
              size='large'
              className='w-full'
              htmlType='submit'
              disabled={isPending || isTxLoading}
              loading={isPending || isTxLoading}
            >
              Xác Nhận Hoàn Tiền
            </Button>
          </Item>
        </Form>
      )}
    </Flex>
  )
}

export default CreateRefundCrypto
