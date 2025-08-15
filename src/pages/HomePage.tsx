import React from 'react';
import { Layout, Typography, Button, Row, Col, Card, Carousel } from 'antd';
import {
  CheckOutlined,
  StarOutlined,
  HeartOutlined,
  PhoneOutlined,
  WechatOutlined,
} from '@ant-design/icons';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { CONTACT_INFO } from '../constants';
import { formatPrice } from '../utils';

const { Content } = Layout;
const { Title, Paragraph, Text } = Typography;

const HomeContainer = styled.div`
  min-height: 100vh;
`;

const HeroSection = styled.div`
  background: linear-gradient(
    135deg,
    rgba(102, 126, 234, 0.9) 0%,
    rgba(118, 75, 162, 0.9) 100%
  );
  color: white;
  padding: 120px 0 80px;
  text-align: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')
      center/cover;
    opacity: 0.1;
  }

  .content {
    position: relative;
    z-index: 1;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
  }
`;

const HeroTitle = styled(Title)`
  color: white !important;
  font-size: 3.5rem !important;
  margin-bottom: 20px !important;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);

  @media (max-width: 768px) {
    font-size: 2.5rem !important;
  }
`;

const HeroSubtitle = styled(Paragraph)`
  color: rgba(255, 255, 255, 0.9);
  font-size: 1.3rem;
  margin-bottom: 40px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const ContactBar = styled.div`
  background: #2c3e50;
  color: white;
  padding: 15px 0;
  position: sticky;
  top: 64px;
  z-index: 999;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const ContactBarContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 10px;
  }
`;

const ContactButton = styled(Button)`
  background: #e74c3c;
  border-color: #e74c3c;
  color: white;
  border-radius: 25px;
  padding: 8px 24px;
  height: auto;

  &:hover {
    background: #c0392b;
    border-color: #c0392b;
    color: white;
  }
`;

const Section = styled.div`
  padding: 80px 0;

  @media (max-width: 768px) {
    padding: 60px 0;
  }
`;

const SectionContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const SectionTitle = styled(Title)`
  text-align: center;
  margin-bottom: 20px !important;
  color: #2c3e50;
`;

const SectionSubtitle = styled(Paragraph)`
  text-align: center;
  color: #7f8c8d;
  margin-bottom: 60px;
  font-size: 1.1rem;
`;

const FeatureCard = styled(Card)`
  text-align: center;
  border: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition:
    transform 0.3s,
    box-shadow 0.3s;
  height: 100%;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }

  .ant-card-body {
    padding: 30px;
  }
`;

const FeatureIcon = styled.div`
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  color: white;
  font-size: 36px;
`;

const ServiceCarousel = styled(Carousel)`
  .slick-dots {
    bottom: -30px;

    li button {
      background: #ddd;

      &::before {
        display: none;
      }
    }

    li.slick-active button {
      background: #1890ff;
    }
  }
`;

const ServiceCard = styled(Card)`
  margin: 0 15px;
  border: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);

  .ant-card-body {
    padding: 30px;
  }
`;

const ServicePrice = styled.div`
  font-size: 2rem;
  font-weight: bold;
  color: #e74c3c;
  margin: 20px 0;
`;

const TestimonialSection = styled.div`
  background: #f8f9fa;
`;

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <HeartOutlined />,
      title: '专业护理',
      description: '经验丰富的护理团队，24小时贴心照护',
    },
    {
      icon: <StarOutlined />,
      title: '科学营养',
      description: '专业营养师定制个性化月子餐',
    },
    {
      icon: <CheckOutlined />,
      title: '环境舒适',
      description: '温馨舒适的居住环境，母婴同室',
    },
    {
      icon: <HeartOutlined />,
      title: '产后康复',
      description: '专业产后康复指导，快速恢复身材',
    },
  ];

  const services = [
    {
      title: '基础护理套餐',
      price: 19800,
      features: ['24小时专业护理', '营养月子餐', '产后康复指导', '新生儿护理'],
      image:
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    },
    {
      title: '高级护理套餐',
      price: 29800,
      features: ['一对一专属护理', '个性化营养餐', '专业康复训练', '早教启蒙'],
      image:
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    },
    {
      title: 'VIP定制套餐',
      price: 39800,
      features: ['私人管家服务', '顶级医疗资源', '豪华套房', '全程专属服务'],
      image:
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    },
  ];

  return (
    <HomeContainer>
      <HeroSection>
        <div className="content">
          <HeroTitle>南丁妈妈月子中心</HeroTitle>
          <HeroSubtitle>
            专业的产后护理，让每一位妈妈都能享受科学、温馨的月子时光
          </HeroSubtitle>
          <Button
            type="primary"
            size="large"
            onClick={() => navigate('/contact')}
            style={{
              background: '#e74c3c',
              borderColor: '#e74c3c',
              borderRadius: '25px',
              padding: '12px 40px',
              height: 'auto',
              fontSize: '18px',
            }}
          >
            立即预约咨询
          </Button>
        </div>
      </HeroSection>

      <ContactBar>
        <ContactBarContent>
          <div>
            <PhoneOutlined /> {CONTACT_INFO.phone} | <WechatOutlined />{' '}
            {CONTACT_INFO.wechat}
          </div>
          <ContactButton onClick={() => navigate('/contact')}>
            在线咨询
          </ContactButton>
        </ContactBarContent>
      </ContactBar>

      <Content>
        <Section>
          <SectionContent>
            <SectionTitle level={2}>我们的特色服务</SectionTitle>
            <SectionSubtitle>
              专业、科学、贴心的月子护理，让您安心度过产后时光
            </SectionSubtitle>

            <Row gutter={[24, 24]}>
              {features.map((feature, index) => (
                <Col xs={24} sm={12} md={6} key={index}>
                  <FeatureCard>
                    <FeatureIcon>{feature.icon}</FeatureIcon>
                    <Title level={4}>{feature.title}</Title>
                    <Paragraph>{feature.description}</Paragraph>
                  </FeatureCard>
                </Col>
              ))}
            </Row>
          </SectionContent>
        </Section>

        <Section>
          <SectionContent>
            <SectionTitle level={2}>服务套餐</SectionTitle>
            <SectionSubtitle>多种套餐选择，满足不同需求</SectionSubtitle>

            <ServiceCarousel autoplay dots>
              {services.map((service, index) => (
                <div key={index}>
                  <ServiceCard
                    cover={
                      <img
                        alt={service.title}
                        src={service.image}
                        style={{ height: '200px', objectFit: 'cover' }}
                      />
                    }
                  >
                    <Title level={3}>{service.title}</Title>
                    <ServicePrice>{formatPrice(service.price)}</ServicePrice>
                    <ul style={{ paddingLeft: '20px', marginBottom: '20px' }}>
                      {service.features.map((feature, idx) => (
                        <li key={idx} style={{ marginBottom: '8px' }}>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button
                      type="primary"
                      block
                      onClick={() => navigate('/services')}
                    >
                      了解详情
                    </Button>
                  </ServiceCard>
                </div>
              ))}
            </ServiceCarousel>
          </SectionContent>
        </Section>

        <TestimonialSection>
          <Section>
            <SectionContent>
              <SectionTitle level={2}>客户评价</SectionTitle>
              <SectionSubtitle>听听妈妈们的真实感受</SectionSubtitle>

              <Row gutter={[24, 24]}>
                <Col xs={24} md={8}>
                  <Card>
                    <Paragraph>
                      "在南丁妈妈月子中心的28天，是我人生中最温暖的时光。专业的护理团队让我完全放心，营养师定制的月子餐让我恢复得很快。"
                    </Paragraph>
                    <Text strong>李女士</Text>
                    <br />
                    <Text type="secondary">VIP套餐客户</Text>
                  </Card>
                </Col>
                <Col xs={24} md={8}>
                  <Card>
                    <Paragraph>
                      "环境非常好，房间宽敞明亮，护理人员都很专业。宝宝也得到了很好的照顾，让我能够安心休息。强烈推荐！"
                    </Paragraph>
                    <Text strong>王女士</Text>
                    <br />
                    <Text type="secondary">高级套餐客户</Text>
                  </Card>
                </Col>
                <Col xs={24} md={8}>
                  <Card>
                    <Paragraph>
                      "性价比很高，服务很贴心。护理人员24小时都在身边，有任何问题都能及时解决。月子餐也很好吃，每天都有不同的搭配。"
                    </Paragraph>
                    <Text strong>张女士</Text>
                    <br />
                    <Text type="secondary">基础套餐客户</Text>
                  </Card>
                </Col>
              </Row>
            </SectionContent>
          </Section>
        </TestimonialSection>
      </Content>
    </HomeContainer>
  );
};

export default HomePage;
