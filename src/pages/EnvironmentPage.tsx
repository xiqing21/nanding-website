import React from 'react';
import { Layout, Typography, Row, Col, Card } from 'antd';
import {
  EnvironmentOutlined,
  TeamOutlined,
  HeartOutlined,
  CheckOutlined,
} from '@ant-design/icons';
import styled from 'styled-components';
import ImageGallery from '../components/ImageGallery';

const { Content } = Layout;
const { Title, Paragraph } = Typography;

const EnvironmentContainer = styled.div`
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

const FeatureCard = styled(Card)`
  text-align: center;
  border: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  height: 100%;
  transition: transform 0.3s;

  &:hover {
    transform: translateY(-5px);
  }

  .ant-card-body {
    padding: 30px;
  }
`;

const FeatureIcon = styled.div`
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  color: white;
  font-size: 24px;
`;

const sampleImages = [
  {
    id: '1',
    title: '豪华套房',
    description: '宽敞舒适的VIP房间，配备独立卫浴和休息区',
    imageUrl:
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    category: 'room',
  },
  {
    id: '2',
    title: '标准房间',
    description: '温馨舒适的标准房间，设施齐全',
    imageUrl:
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    category: 'room',
  },
  {
    id: '3',
    title: '营养餐厅',
    description: '干净整洁的用餐环境，提供营养月子餐',
    imageUrl:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    category: 'dining',
  },
  {
    id: '4',
    title: '婴儿护理室',
    description: '专业婴儿护理设施，给宝宝最好的照顾',
    imageUrl:
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    category: 'facility',
  },
  {
    id: '5',
    title: '康复训练室',
    description: '专业的产后康复训练设备和空间',
    imageUrl:
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    category: 'facility',
  },
  {
    id: '6',
    title: '休息大厅',
    description: '宽敞明亮的公共休息区域',
    imageUrl:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    category: 'common',
  },
];

const EnvironmentPage: React.FC = () => {
  return (
    <EnvironmentContainer>
      <HeroSection>
        <div className="content">
          <Title level={1} style={{ color: 'white', marginBottom: '20px' }}>
            环境展示
          </Title>
          <Paragraph
            style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.2rem' }}
          >
            温馨舒适的环境，为妈妈和宝宝提供最好的居住体验
          </Paragraph>
        </div>
      </HeroSection>

      <Content>
        <Section>
          <SectionContent>
            <SectionTitle level={2}>环境设施</SectionTitle>
            <SectionSubtitle>
              一流的环境设施，让妈妈们安心度过产后时光
            </SectionSubtitle>

            <Row gutter={[24, 24]}>
              <Col xs={24} sm={12} md={6}>
                <FeatureCard>
                  <FeatureIcon>
                    <EnvironmentOutlined />
                  </FeatureIcon>
                  <Title level={4}>舒适房间</Title>
                  <Paragraph>
                    温馨舒适的居住环境，让妈妈们得到充分休息
                  </Paragraph>
                </FeatureCard>
              </Col>
              <Col xs={24} sm={12} md={6}>
                <FeatureCard>
                  <FeatureIcon>
                    <HeartOutlined />
                  </FeatureIcon>
                  <Title level={4}>专业设施</Title>
                  <Paragraph>专业的护理设备和设施，保障母婴健康</Paragraph>
                </FeatureCard>
              </Col>
              <Col xs={24} sm={12} md={6}>
                <FeatureCard>
                  <FeatureIcon>
                    <TeamOutlined />
                  </FeatureIcon>
                  <Title level={4}>公共空间</Title>
                  <Paragraph>宽敞明亮的公共区域，促进妈妈们交流</Paragraph>
                </FeatureCard>
              </Col>
              <Col xs={24} sm={12} md={6}>
                <FeatureCard>
                  <FeatureIcon>
                    <CheckOutlined />
                  </FeatureIcon>
                  <Title level={4}>安全保障</Title>
                  <Paragraph>24小时安保和监控系统，确保安全</Paragraph>
                </FeatureCard>
              </Col>
            </Row>
          </SectionContent>
        </Section>

        <Section className="alt-bg">
          <SectionContent>
            <SectionTitle level={2}>环境展示</SectionTitle>
            <SectionSubtitle>
              实际环境照片，让您更了解我们的服务环境
            </SectionSubtitle>

            <ImageGallery
              images={sampleImages}
              layout="grid"
              showThumbnails={true}
              enableZoom={true}
            />
          </SectionContent>
        </Section>

        <Section>
          <SectionContent>
            <SectionTitle level={2}>房间类型</SectionTitle>
            <SectionSubtitle>多种房间选择，满足不同需求</SectionSubtitle>

            <Row gutter={[24, 24]}>
              <Col xs={24} md={8}>
                <Card
                  cover={
                    <img
                      alt="标准房间"
                      src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                      style={{ height: '200px', objectFit: 'cover' }}
                    />
                  }
                >
                  <Title level={4}>标准房间</Title>
                  <Paragraph>
                    舒适温馨的标准房间，配备基本生活设施，适合预算有限的妈妈们。
                  </Paragraph>
                </Card>
              </Col>
              <Col xs={24} md={8}>
                <Card
                  cover={
                    <img
                      alt="VIP房间"
                      src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                      style={{ height: '200px', objectFit: 'cover' }}
                    />
                  }
                >
                  <Title level={4}>VIP房间</Title>
                  <Paragraph>
                    宽敞明亮的VIP房间，配备独立卫浴和休息区，提供更好的居住体验。
                  </Paragraph>
                </Card>
              </Col>
              <Col xs={24} md={8}>
                <Card
                  cover={
                    <img
                      alt="豪华套房"
                      src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                      style={{ height: '200px', objectFit: 'cover' }}
                    />
                  }
                >
                  <Title level={4}>豪华套房</Title>
                  <Paragraph>
                    顶级豪华套房，配备完善设施和专属服务，为VIP客户提供最尊贵的体验。
                  </Paragraph>
                </Card>
              </Col>
            </Row>
          </SectionContent>
        </Section>
      </Content>
    </EnvironmentContainer>
  );
};

export default EnvironmentPage;
