import React, { useState } from 'react';
import { Layout, Typography, Row, Col, Card, Tabs, Button, Avatar } from 'antd';
import {
  CheckOutlined,
  StarOutlined,
  CrownOutlined,
  UserOutlined,
} from '@ant-design/icons';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { Service } from '../types';
import { formatPrice } from '../utils';

const { Content } = Layout;
const { Title, Paragraph } = Typography;
const { TabPane } = Tabs;

const ServicesContainer = styled.div`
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

  .content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
  }
`;

const Section = styled.div`
  padding: 80px 0;

  &.alt-bg {
    background: #f8f9fa;
  }
`;

const SectionContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const ServiceCard = styled(Card)<{ featured?: boolean }>`
  height: 100%;
  border: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition:
    transform 0.3s,
    box-shadow 0.3s;
  position: relative;
  overflow: hidden;

  ${({ featured }) =>
    featured &&
    `
    border: 2px solid #e74c3c;
    transform: scale(1.02);
    
    &::before {
      content: '推荐';
      position: absolute;
      top: 20px;
      right: -30px;
      background: #e74c3c;
      color: white;
      padding: 5px 40px;
      transform: rotate(45deg);
      font-size: 12px;
      font-weight: bold;
    }
  `}

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }

  .ant-card-body {
    padding: 30px;
  }
`;

const ServiceHeader = styled.div`
  text-align: center;
  margin-bottom: 30px;
`;

const ServiceIcon = styled.div`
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

const ServicePrice = styled.div`
  font-size: 2.5rem;
  font-weight: bold;
  color: #e74c3c;
  margin: 20px 0;
  text-align: center;
`;

const ServicePeriod = styled.div`
  color: #7f8c8d;
  text-align: center;
  margin-bottom: 20px;
`;

const FeatureList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 30px 0;

  li {
    display: flex;
    align-items: center;
    margin-bottom: 12px;
    color: #2c3e50;

    .anticon {
      color: #27ae60;
      margin-right: 10px;
    }
  }
`;

const CompareTable = styled.div`
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;

const CompareHeader = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px;
  text-align: center;
`;

const CompareRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  padding: 15px 20px;
  border-bottom: 1px solid #f0f0f0;

  &:last-child {
    border-bottom: none;
  }

  &:nth-child(even) {
    background: #f8f9fa;
  }
`;

const CompareCell = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 0 10px;

  &:first-child {
    justify-content: flex-start;
    font-weight: 500;
  }
`;

const CTASection = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 80px 0;
  text-align: center;
`;

const ServicesPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('services');

  const services: Service[] = [
    {
      id: 'basic',
      name: '基础护理套餐',
      description: '适合一般产后恢复需求的基础护理服务',
      price: 19800,
      duration: '28天',
      features: [
        '24小时专业护理',
        '营养月子餐（一日六餐）',
        '产后康复指导',
        '新生儿护理',
        '乳房护理',
        '情绪疏导',
        '定期体检',
        '出院接送',
      ],
      images: [],
      category: 'basic',
      isFeatured: false,
      sortOrder: 1,
    },
    {
      id: 'premium',
      name: '高级护理套餐',
      description: '一对一专属护理，个性化定制服务',
      price: 29800,
      duration: '28天',
      features: [
        '一对一专属护理',
        '个性化营养餐定制',
        '专业康复训练',
        '早教启蒙',
        '中药调理',
        '美容护理',
        '瑜伽课程',
        '心理辅导',
        '家属陪住',
        'VIP房间',
      ],
      images: [],
      category: 'premium',
      isFeatured: true,
      sortOrder: 2,
    },
    {
      id: 'vip',
      name: 'VIP定制套餐',
      description: '顶级尊享服务，私人管家式照护',
      price: 39800,
      duration: '28天',
      features: [
        '私人管家服务',
        '顶级医疗资源',
        '豪华套房',
        '全程专属服务',
        '国际营养师定制',
        '专业康复师',
        '心理专家咨询',
        '美容美体',
        '家属全程陪住',
        '专车接送',
        '产后塑形',
        '婴儿早教',
      ],
      images: [],
      category: 'vip',
      isFeatured: false,
      sortOrder: 3,
    },
  ];

  const compareData = [
    { feature: '24小时护理', basic: true, premium: true, vip: true },
    { feature: '专属护理', basic: false, premium: true, vip: true },
    { feature: '营养餐定制', basic: '标准', premium: '个性化', vip: '国际级' },
    { feature: '康复训练', basic: '基础', premium: '专业', vip: '专属' },
    { feature: '房间类型', basic: '标准', premium: 'VIP', vip: '豪华' },
    { feature: '家属陪住', basic: '否', premium: '是', vip: '是' },
    { feature: '专车接送', basic: '否', premium: '是', vip: '是' },
    { feature: '心理辅导', basic: '基础', premium: '专业', vip: '专家' },
  ];

  return (
    <ServicesContainer>
      <HeroSection>
        <div className="content">
          <Title level={1} style={{ color: 'white', marginBottom: '20px' }}>
            服务项目
          </Title>
          <Paragraph
            style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.2rem' }}
          >
            专业科学的月子护理服务，为妈妈和宝宝提供最贴心的照护
          </Paragraph>
        </div>
      </HeroSection>

      <Content>
        <Section>
          <SectionContent>
            <Tabs
              activeKey={activeTab}
              onChange={setActiveTab}
              centered
              size="large"
            >
              <TabPane tab="服务套餐" key="services">
                <Row gutter={[24, 24]}>
                  {services.map(service => (
                    <Col xs={24} md={8} key={service.id}>
                      <ServiceCard featured={service.isFeatured}>
                        <ServiceHeader>
                          <ServiceIcon>
                            {service.category === 'basic' && <UserOutlined />}
                            {service.category === 'premium' && <StarOutlined />}
                            {service.category === 'vip' && <CrownOutlined />}
                          </ServiceIcon>
                          <Title level={3}>{service.name}</Title>
                          <Paragraph>{service.description}</Paragraph>
                        </ServiceHeader>

                        <ServicePrice>
                          {formatPrice(service.price)}
                        </ServicePrice>
                        <ServicePeriod>{service.duration}</ServicePeriod>

                        <FeatureList>
                          {service.features.map((feature, index) => (
                            <li key={index}>
                              <CheckOutlined />
                              {feature}
                            </li>
                          ))}
                        </FeatureList>

                        <Button
                          type="primary"
                          size="large"
                          block
                          onClick={() => navigate('/contact')}
                          style={{
                            background:
                              service.category === 'premium'
                                ? '#e74c3c'
                                : '#1890ff',
                            borderColor:
                              service.category === 'premium'
                                ? '#e74c3c'
                                : '#1890ff',
                          }}
                        >
                          立即预约
                        </Button>
                      </ServiceCard>
                    </Col>
                  ))}
                </Row>
              </TabPane>

              <TabPane tab="服务对比" key="compare">
                <CompareTable>
                  <CompareHeader>
                    <Title level={3} style={{ color: 'white', margin: 0 }}>
                      服务套餐对比
                    </Title>
                  </CompareHeader>

                  <CompareRow>
                    <CompareCell>
                      <strong>服务项目</strong>
                    </CompareCell>
                    <CompareCell>
                      <strong>基础套餐</strong>
                    </CompareCell>
                    <CompareCell>
                      <strong>高级套餐</strong>
                    </CompareCell>
                    <CompareCell>
                      <strong>VIP套餐</strong>
                    </CompareCell>
                  </CompareRow>

                  {compareData.map((item, index) => (
                    <CompareRow key={index}>
                      <CompareCell>{item.feature}</CompareCell>
                      <CompareCell>
                        {typeof item.basic === 'boolean' ? (
                          item.basic ? (
                            <CheckOutlined style={{ color: '#27ae60' }} />
                          ) : (
                            '—'
                          )
                        ) : (
                          item.basic
                        )}
                      </CompareCell>
                      <CompareCell>
                        {typeof item.premium === 'boolean' ? (
                          item.premium ? (
                            <CheckOutlined style={{ color: '#27ae60' }} />
                          ) : (
                            '—'
                          )
                        ) : (
                          item.premium
                        )}
                      </CompareCell>
                      <CompareCell>
                        {typeof item.vip === 'boolean' ? (
                          item.vip ? (
                            <CheckOutlined style={{ color: '#27ae60' }} />
                          ) : (
                            '—'
                          )
                        ) : (
                          item.vip
                        )}
                      </CompareCell>
                    </CompareRow>
                  ))}
                </CompareTable>
              </TabPane>
            </Tabs>
          </SectionContent>
        </Section>

        <Section className="alt-bg">
          <SectionContent>
            <Title
              level={2}
              style={{ textAlign: 'center', marginBottom: '40px' }}
            >
              服务特色
            </Title>

            <Row gutter={[24, 24]}>
              <Col xs={24} md={6}>
                <Card style={{ textAlign: 'center', height: '100%' }}>
                  <Avatar
                    size={64}
                    style={{ background: '#667eea', margin: '0 auto 20px' }}
                  >
                    <UserOutlined />
                  </Avatar>
                  <Title level={4}>专业团队</Title>
                  <Paragraph>经验丰富的医疗和护理专业团队</Paragraph>
                </Card>
              </Col>
              <Col xs={24} md={6}>
                <Card style={{ textAlign: 'center', height: '100%' }}>
                  <Avatar
                    size={64}
                    style={{ background: '#e74c3c', margin: '0 auto 20px' }}
                  >
                    <CheckOutlined />
                  </Avatar>
                  <Title level={4}>科学护理</Title>
                  <Paragraph>采用国际先进的护理理念和方法</Paragraph>
                </Card>
              </Col>
              <Col xs={24} md={6}>
                <Card style={{ textAlign: 'center', height: '100%' }}>
                  <Avatar
                    size={64}
                    style={{ background: '#27ae60', margin: '0 auto 20px' }}
                  >
                    <StarOutlined />
                  </Avatar>
                  <Title level={4}>营养搭配</Title>
                  <Paragraph>专业营养师定制个性化月子餐</Paragraph>
                </Card>
              </Col>
              <Col xs={24} md={6}>
                <Card style={{ textAlign: 'center', height: '100%' }}>
                  <Avatar
                    size={64}
                    style={{ background: '#f39c12', margin: '0 auto 20px' }}
                  >
                    <CrownOutlined />
                  </Avatar>
                  <Title level={4}>环境舒适</Title>
                  <Paragraph>温馨舒适的居住环境和服务设施</Paragraph>
                </Card>
              </Col>
            </Row>
          </SectionContent>
        </Section>

        <CTASection>
          <SectionContent>
            <Title level={2} style={{ color: 'white', marginBottom: '20px' }}>
              选择适合您的服务套餐
            </Title>
            <Paragraph
              style={{
                color: 'rgba(255,255,255,0.9)',
                fontSize: '1.1rem',
                marginBottom: '40px',
              }}
            >
              专业顾问为您推荐最适合的服务方案
            </Paragraph>
            <Button
              type="primary"
              size="large"
              onClick={() => navigate('/contact')}
              style={{
                background: 'white',
                color: '#667eea',
                borderColor: 'white',
                borderRadius: '25px',
                padding: '12px 40px',
                height: 'auto',
                fontSize: '18px',
              }}
            >
              免费咨询
            </Button>
          </SectionContent>
        </CTASection>
      </Content>
    </ServicesContainer>
  );
};

export default ServicesPage;
