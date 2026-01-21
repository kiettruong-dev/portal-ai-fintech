//node_modules
import { DatePicker } from 'antd'
import dayjs from 'dayjs'
//components
//hooks
import { useStatistical } from '@/hooks'
//utils
//contexts
//constants
//styles
const { RangePicker } = DatePicker
const StatisticalContentFilter = ({ gateways, methods }: { gateways: string | string[]; methods: string[] }) => {
  // -------------------------- VAR ---------------------------
  const disabledDate = (current: dayjs.Dayjs | null) => {
    return current ? current >= dayjs().add(1, 'day').startOf('day') : false
  }
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { queryStatisticalRevenueParams, handleChangeParamsStatisticalRevenue } = useStatistical(gateways, methods)
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const onRangeChange = (dates: [dayjs.Dayjs | null, dayjs.Dayjs | null] | null) => {
    if (dates) {
      handleChangeParamsStatisticalRevenue({
        ...queryStatisticalRevenueParams.data,
        from: dates[0]?.startOf('date').format('YYYY-MM-DD') || null,
        to: dates[1]?.endOf('date').format('YYYY-MM-DD') || null
      })
    } else {
      handleChangeParamsStatisticalRevenue({
        ...queryStatisticalRevenueParams.data,
        from: null,
        to: null
      })
    }
  }
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <RangePicker
      style={{ width: '100%' }}
      size='large'
      disabledDate={disabledDate}
      format='DD/MM/YYYY'
      onChange={onRangeChange}
      placeholder={['Từ ngày', 'Đến ngày']}
    ></RangePicker>
  )
}

export default StatisticalContentFilter
