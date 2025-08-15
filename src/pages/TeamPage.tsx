import React from 'react';
import { Layout, Typography, Row, Col, Card, Avatar, Tag } from 'antd';
import {
  TeamOutlined,
  StarOutlined,
  CheckOutlined,
  UserOutlined,
} from '@ant-design/icons';
import styled from 'styled-components';
import { TeamMember } from '../types';
import OptimizedImage from '../components/OptimizedImage';
import { optimizeUnsplashUrl } from '../utils/imageOptimization';

const { Content } = Layout;
const { Title, Paragraph } = Typography;

const TeamContainer = styled.div`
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

const TeamCard = styled(Card)`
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

const TeamAvatar = styled(OptimizedImage)`
  width: 120px;
  height: 120px;
  margin: 0 auto 20px;
  border: 4px solid #fff;
  border-radius: 50%;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  object-fit: cover;
`;

const TeamName = styled(Title)`
  margin-bottom: 10px !important;
  color: #2c3e50;
`;

const TeamPosition = styled.div`
  color: #e74c3c;
  font-weight: 500;
  margin-bottom: 15px;
  font-size: 1.1rem;
`;

const TeamExperience = styled.div`
  color: #7f8c8d;
  margin-bottom: 20px;
  font-size: 0.9rem;
`;

const QualificationList = styled.div`
  text-align: left;
  margin: 20px 0;

  .qualification-item {
    display: flex;
    align-items: center;
    margin-bottom: 8px;
    color: #2c3e50;

    .anticon {
      color: #27ae60;
      margin-right: 8px;
      font-size: 14px;
    }
  }
`;

const SpecialtyTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
  margin-top: 15px;
`;

const StatsSection = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 60px 0;
  text-align: center;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 40px;
  max-width: 800px;
  margin: 0 auto;
`;

const StatItem = styled.div`
  .number {
    font-size: 3rem;
    font-weight: bold;
    margin-bottom: 10px;
  }

  .label {
    font-size: 1.1rem;
    opacity: 0.9;
  }
`;

const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: '李主任',
    position: '首席产科医师',
    bio: '从事产科临床工作20余年，具有丰富的临床经验，擅长高危妊娠管理和产后康复指导。',
    avatar:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    experience: 20,
    qualifications: ['主任医师', '医学博士', '围产医学专家'],
    specialties: ['高危妊娠', '产后康复', '新生儿护理'],
    socialLinks: {
      phone: '17634116147',
      wechat: 'lizhuren',
    },
  },
  {
    id: '2',
    name: '王护士长',
    position: '护理部主任',
    bio: '资深护理管理专家，在月子护理领域有15年经验，擅长制定个性化护理方案。',
    avatar:
      'https://images.unsplash.com/photo-1594736797933-d0eb1ff2e2d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    experience: 15,
    qualifications: ['主管护师', '护理管理硕士', '月子护理专家'],
    specialties: ['护理管理', '新生儿护理', '产后护理'],
    socialLinks: {
      phone: '17634116147',
      wechat: 'wanghushi',
    },
  },
  {
    id: '3',
    name: '张营养师',
    position: '首席营养师',
    bio: '国家一级营养师，专注产后营养调理10年，为产妇提供科学的营养配餐方案。',
    avatar:
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    experience: 10,
    qualifications: ['国家一级营养师', '营养学硕士', '产后营养专家'],
    specialties: ['产后营养', '月子餐配餐', '母乳喂养营养'],
    socialLinks: {
      phone: '17634116147',
      wechat: 'zhangyingyang',
    },
  },
  {
    id: '4',
    name: '刘康复师',
    position: '产后康复师',
    bio: '专业产后康复师，具有丰富的产后康复经验，帮助妈妈们快速恢复身体。',
    avatar:
      'https://images.unsplash.com/photo-1591115765373-5207764f72e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    experience: 8,
    qualifications: ['康复治疗师', '产后康复认证', '运动康复专家'],
    specialties: ['产后恢复', '盆底康复', '运动康复'],
    socialLinks: {
      phone: '17634116147',
      wechat: 'liukangfu',
    },
  },
  {
    id: '5',
    name: '陈心理咨询师',
    position: '心理顾问',
    bio: '国家二级心理咨询师，专注产后心理辅导，帮助妈妈们度过产后情绪波动期。',
    avatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    experience: 12,
    qualifications: ['国家二级心理咨询师', '心理学硕士', '产后心理专家'],
    specialties: ['产后抑郁', '情绪管理', '家庭关系'],
    socialLinks: {
      phone: '17634116147',
      wechat: 'chenxinli',
    },
  },
  {
    id: '6',
    name: '赵月嫂',
    position: '资深月嫂',
    bio: '金牌月嫂，具有8年新生儿护理经验，专业技能过硬，深受妈妈们信赖。',
    avatar:
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    experience: 8,
    qualifications: ['金牌月嫂认证', '高级育婴师', '母婴护理师'],
    specialties: ['新生儿护理', '婴儿喂养', '母婴护理'],
    socialLinks: {
      phone: '17634116147',
      wechat: 'zhaoyuesao',
    },
  },
];

const TeamPage: React.FC = () => {
  return (
    <TeamContainer>
      <HeroSection>
        <div className="content">
          <Title level={1} style={{ color: 'white', marginBottom: '20px' }}>
            专家团队
          </Title>
          <Paragraph
            style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.2rem' }}
          >
            专业的医疗和护理团队，为妈妈和宝宝提供最专业的服务
          </Paragraph>
        </div>
      </HeroSection>

      <Content>
        <Section>
          <SectionContent>
            <SectionTitle level={2}>我们的团队</SectionTitle>
            <SectionSubtitle>
              经验丰富的专业团队，为您的产后恢复保驾护航
            </SectionSubtitle>

            <Row gutter={[24, 24]}>
              {teamMembers.map(member => (
                <Col xs={24} sm={12} md={8} key={member.id}>
                  <TeamCard>
                    <TeamAvatar
                      src={optimizeUnsplashUrl(member.avatar, {
                        width: 200,
                        height: 200,
                        quality: 90,
                      })}
                      alt={member.name}
                      aspectRatio="1/1"
                      placeholder="头像"
                      style={{ width: 120, height: 120 }}
                    />
                    <TeamName level={4}>{member.name}</TeamName>
                    <TeamPosition>{member.position}</TeamPosition>
                    <TeamExperience>
                      {member.experience}年专业经验
                    </TeamExperience>
                    <Paragraph>{member.bio}</Paragraph>

                    <QualificationList>
                      {member.qualifications.map((qual, index) => (
                        <div key={index} className="qualification-item">
                          <CheckOutlined />
                          {qual}
                        </div>
                      ))}
                    </QualificationList>

                    <SpecialtyTags>
                      {member.specialties.map((specialty, index) => (
                        <Tag key={index} color="blue">
                          {specialty}
                        </Tag>
                      ))}
                    </SpecialtyTags>
                  </TeamCard>
                </Col>
              ))}
            </Row>
          </SectionContent>
        </Section>

        <StatsSection>
          <SectionContent>
            <StatsGrid>
              <StatItem>
                <div className="number">50+</div>
                <div className="label">专业团队</div>
              </StatItem>
              <StatItem>
                <div className="number">15年</div>
                <div className="label">平均经验</div>
              </StatItem>
              <StatItem>
                <div className="number">100%</div>
                <div className="label">专业认证</div>
              </StatItem>
              <StatItem>
                <div className="number">24h</div>
                <div className="label">贴心服务</div>
              </StatItem>
            </StatsGrid>
          </SectionContent>
        </StatsSection>

        <Section className="alt-bg">
          <SectionContent>
            <SectionTitle level={2}>服务承诺</SectionTitle>
            <SectionSubtitle>
              专业、责任、爱心，是我们服务的核心价值
            </SectionSubtitle>

            <Row gutter={[24, 24]}>
              <Col xs={24} md={6}>
                <Card style={{ textAlign: 'center' }}>
                  <Avatar
                    size={64}
                    style={{ background: '#667eea', margin: '0 auto 20px' }}
                  >
                    <TeamOutlined />
                  </Avatar>
                  <Title level={4}>专业团队</Title>
                  <Paragraph>经验丰富的医疗和护理专业团队</Paragraph>
                </Card>
              </Col>
              <Col xs={24} md={6}>
                <Card style={{ textAlign: 'center' }}>
                  <Avatar
                    size={64}
                    style={{ background: '#e74c3c', margin: '0 auto 20px' }}
                  >
                    <CheckOutlined />
                  </Avatar>
                  <Title level={4}>严格标准</Title>
                  <Paragraph>严格的服务标准和质量控制</Paragraph>
                </Card>
              </Col>
              <Col xs={24} md={6}>
                <Card style={{ textAlign: 'center' }}>
                  <Avatar
                    size={64}
                    style={{ background: '#27ae60', margin: '0 auto 20px' }}
                  >
                    <StarOutlined />
                  </Avatar>
                  <Title level={4}>持续学习</Title>
                  <Paragraph>不断学习最新的护理理念和技术</Paragraph>
                </Card>
              </Col>
              <Col xs={24} md={6}>
                <Card style={{ textAlign: 'center' }}>
                  <Avatar
                    size={64}
                    style={{ background: '#f39c12', margin: '0 auto 20px' }}
                  >
                    <UserOutlined />
                  </Avatar>
                  <Title level={4}>贴心服务</Title>
                  <Paragraph>以客户为中心的贴心服务理念</Paragraph>
                </Card>
              </Col>
            </Row>
          </SectionContent>
        </Section>
      </Content>
    </TeamContainer>
  );
};

export default TeamPage;
