//node_modules
import { Carousel, Flex, Image, Typography } from 'antd'
import { useTranslation } from 'react-i18next'
//components
//hooks
//utils
//contexts
//constants
//styles
const { Title, Paragraph } = Typography
const LoginSlider = () => {
  // -------------------------- VAR ---------------------------
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { t } = useTranslation()
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  const slides = [
    {
      title: t('slides.0.title'),
      description: t('slides.0.description'),
      image: 'https://res.cloudinary.com/kentit/image/upload/v1755060442/payment-config_ys4yes.png'
    },
    {
      title: t('slides.1.title'),
      description: t('slides.1.description'),
      image: 'https://res.cloudinary.com/kentit/image/upload/v1755060434/token_page_u3ayn3.png'
    },
    {
      title: t('slides.2.title'),
      description: t('slides.2.description'),
      image: 'https://res.cloudinary.com/kentit/image/upload/v1755060442/payment-config_ys4yes.png'
    },
    {
      title: t('slides.3.title'),
      description: t('slides.3.description'),
      image: 'https://res.cloudinary.com/kentit/image/upload/v1755060453/history_ahmuza.png'
    }
  ]
  // -------------------------- MAIN --------------------------

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(180deg, #f5faff, #ebefff)',
        borderRadius: 16
      }}
    >
      <div style={{ width: 'calc(100% - 64px)', height: 'calc(100% - 64px)', padding: 32 }}>
        <Carousel autoplay autoplaySpeed={5000} effect='scrollx' dots={false} style={{ width: '100%', height: '100%' }}>
          {slides.map((slide, index) => (
            <div key={index}>
              <Flex
                key={index}
                justify='center'
                align='start'
                vertical
                gap={16}
                style={{
                  width: '100%',
                  height: 'calc(100vh - (92px + 32px))',
                  textAlign: 'start',
                  margin: '0 auto'
                }}
              >
                <Flex vertical gap={8}>
                  <Title level={2}>{slide.title}</Title>
                  <Paragraph style={{ color: 'black', fontSize: 16, lineHeight: 1.6 }}>{slide.description}</Paragraph>
                </Flex>
                <Image style={{ borderRadius: 16 }} preview={false} src={slide.image} width={'100%'} height={400} />
              </Flex>
            </div>
          ))}
        </Carousel>
      </div>
    </div>
  )
}

export default LoginSlider
