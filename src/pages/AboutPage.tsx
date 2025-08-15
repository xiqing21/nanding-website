import React from 'react';
import {
  Layout,
  Typography,
  Row,
  Col,
  Card,
  Timeline,
  Tag,
  Button,
} from 'antd';
import {
  TeamOutlined,
  TrophyOutlined,
  HeartOutlined,
  CheckCircleOutlined,
  RightOutlined,
} from '@ant-design/icons';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

const { Content } = Layout;
const { Title, Paragraph, Text } = Typography;

const AboutContainer = styled.div`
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

const ValueCard = styled(Card)`
  text-align: center;
  border: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  height: 100%;
  transition: transform 0.3s;

  &:hover {
    transform: translateY(-5px);
  }

  .ant-card-body {
    padding: 40px 30px;
  }
`;

const ValueIcon = styled.div`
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

const StatsCard = styled(Card)`
  text-align: center;
  border: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);

  .ant-card-body {
    padding: 30px;
  }
`;

const StatsNumber = styled.div`
  font-size: 3rem;
  font-weight: bold;
  color: #e74c3c;
  margin-bottom: 10px;
`;

const TimelineSection = styled.div`
  background: white;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;

const CTASection = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 80px 0;
  text-align: center;
`;

const AboutPage: React.FC = () => {
  const navigate = useNavigate();

  const values = [
    {
      icon: <HeartOutlined />,
      title: '爱心关怀',
      description: '以爱心和责任心对待每一位妈妈和宝宝',
    },
    {
      icon: <TeamOutlined />,
      title: '专业团队',
      description: '经验丰富的医疗和护理专业团队',
    },
    {
      icon: <CheckCircleOutlined />,
      title: '科学管理',
      description: '科学的护理流程和管理体系',
    },
    {
      icon: <TrophyOutlined />,
      title: '品质服务',
      description: '追求卓越，提供最优质的服务体验',
    },
  ];

  const stats = [
    { number: '1000+', label: '服务客户' },
    { number: '50+', label: '专业团队' },
    { number: '99%', label: '客户满意度' },
    { number: '5年', label: '行业经验' },
  ];

  const timeline = [
    {
      year: '2019',
      title: '品牌创立',
      description: '南丁妈妈月子中心在太原正式成立',
    },
    {
      year: '2020',
      title: '服务升级',
      description: '引入国际先进的产后护理理念',
    },
    {
      year: '2021',
      title: '团队扩展',
      description: '专业护理团队扩大到30人',
    },
    {
      year: '2022',
      title: '环境升级',
      description: '全新装修，打造更加舒适的居住环境',
    },
    {
      year: '2023',
      title: '服务创新',
      description: '推出个性化定制服务套餐',
    },
    {
      year: '2024',
      title: '品牌发展',
      description: '成为太原地区知名月子中心品牌',
    },
  ];

  return (
    <AboutContainer>
      <HeroSection>
        <div className="content">
          <Title level={1} style={{ color: 'white', marginBottom: '20px' }}>
            关于我们
          </Title>
          <Paragraph
            style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.2rem' }}
          >
            专业、科学、贴心的产后护理服务
          </Paragraph>
        </div>
      </HeroSection>

      <Content>
        <Section>
          <SectionContent>
            <Row gutter={[32, 32]} align="middle">
              <Col xs={24} md={12}>
                <Title level={2}>南丁妈妈月子中心</Title>
                <Paragraph style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
                  太原南丁妈妈月子中心成立于2019年，是一家专业的产后护理机构。
                  我们致力于为产后妈妈提供科学、专业的月子护理服务，
                  让每一位妈妈都能享受到温馨、舒适的产后恢复时光。
                </Paragraph>
                <Paragraph style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
                  中心拥有经验丰富的医疗团队和护理团队，采用国际先进的护理理念，
                  结合中国传统月子文化，为妈妈们提供个性化的护理方案。
                </Paragraph>
                <Button
                  type="primary"
                  size="large"
                  onClick={() => navigate('/contact')}
                  style={{ marginTop: '20px' }}
                >
                  了解更多 <RightOutlined />
                </Button>
              </Col>
              <Col xs={24} md={12}>
                <Card
                  cover={
                    <img
                      alt="南丁妈妈月子中心"
                      src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                      style={{ height: '400px', objectFit: 'cover' }}
                    />
                  }
                />
              </Col>
            </Row>
          </SectionContent>
        </Section>

        <Section className="alt-bg">
          <SectionContent>
            <SectionTitle level={2}>我们的价值观</SectionTitle>
            <SectionSubtitle>专业、爱心、责任、品质</SectionSubtitle>

            <Row gutter={[24, 24]}>
              {values.map((value, index) => (
                <Col xs={24} sm={12} md={6} key={index}>
                  <ValueCard>
                    <ValueIcon>{value.icon}</ValueIcon>
                    <Title level={4}>{value.title}</Title>
                    <Paragraph>{value.description}</Paragraph>
                  </ValueCard>
                </Col>
              ))}
            </Row>
          </SectionContent>
        </Section>

        <Section>
          <SectionContent>
            <SectionTitle level={2}>发展历程</SectionTitle>
            <SectionSubtitle>
              5年的专业服务，见证千万妈妈的幸福时光
            </SectionSubtitle>

            <TimelineSection>
              <Timeline mode="alternate">
                {timeline.map((item, index) => (
                  <Timeline.Item key={index}>
                    <Tag color="blue" style={{ marginBottom: '10px' }}>
                      {item.year}
                    </Tag>
                    <Title level={4}>{item.title}</Title>
                    <Paragraph>{item.description}</Paragraph>
                  </Timeline.Item>
                ))}
              </Timeline>
            </TimelineSection>
          </SectionContent>
        </Section>

        <Section className="alt-bg">
          <SectionContent>
            <SectionTitle level={2}>服务数据</SectionTitle>
            <SectionSubtitle>用数据说话，见证我们的专业服务</SectionSubtitle>

            <Row gutter={[24, 24]}>
              {stats.map((stat, index) => (
                <Col xs={24} sm={12} md={6} key={index}>
                  <StatsCard>
                    <StatsNumber>{stat.number}</StatsNumber>
                    <Text strong style={{ fontSize: '1.1rem' }}>
                      {stat.label}
                    </Text>
                  </StatsCard>
                </Col>
              ))}
            </Row>
          </SectionContent>
        </Section>

        <CTASection>
          <SectionContent>
            <Title level={2} style={{ color: 'white', marginBottom: '20px' }}>
              选择南丁妈妈，选择专业呵护
            </Title>
            <Paragraph
              style={{
                color: 'rgba(255,255,255,0.9)',
                fontSize: '1.1rem',
                marginBottom: '40px',
              }}
            >
              让我们用专业的服务和满满的爱心，陪伴您度过最美好的产后时光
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
              立即预约咨询
            </Button>
          </SectionContent>
        </CTASection>
      </Content>
    </AboutContainer>
  );
};

export default AboutPage;
