import React from 'react';
import { Layout, Typography, Row, Col, Card, Avatar, Rate, Tag } from 'antd';
import {
  UserOutlined,
  StarOutlined,
  HeartOutlined,
  CalendarOutlined,
} from '@ant-design/icons';
import styled from 'styled-components';
import { formatDate } from '../utils';
import OptimizedImage from '../components/OptimizedImage';
import { optimizeUnsplashUrl } from '../utils/imageOptimization';

const { Content } = Layout;
const { Title, Paragraph, Text } = Typography;

const TestimonialsContainer = styled.div`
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

const TestimonialCard = styled(Card)`
  height: 100%;
  border: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s;

  &:hover {
    transform: translateY(-5px);
  }

  .ant-card-body {
    padding: 30px;
  }
`;

const TestimonialHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 20px;
`;

const TestimonialAvatar = styled(OptimizedImage)`
  width: 60px;
  height: 60px;
  margin-right: 15px;
  border: 3px solid #fff;
  border-radius: 50%;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  object-fit: cover;
`;

const TestimonialInfo = styled.div`
  flex: 1;
`;

const TestimonialName = styled(Title)`
  margin-bottom: 5px !important;
  color: #2c3e50;
`;

const TestimonialMeta = styled.div`
  color: #7f8c8d;
  font-size: 0.9rem;
`;

const TestimonialContent = styled.div`
  margin-bottom: 20px;
  line-height: 1.6;
  color: #2c3e50;
`;

const TestimonialRating = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 15px;
`;

const TestimonialTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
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

const FilterSection = styled.div`
  margin-bottom: 40px;
  text-align: center;
`;

const FilterButton = styled(Tag)<{ active?: boolean }>`
  cursor: pointer;
  margin: 0 5px;
  padding: 8px 16px;
  font-size: 14px;
  border-radius: 20px;

  ${({ active }) =>
    active
      ? `
    background: #1890ff;
    color: white;
    border-color: #1890ff;
  `
      : ''}
`;

interface Testimonial {
  id: string;
  customerName: string;
  babyName?: string;
  service: string;
  rating: number;
  content: string;
  date: string;
  avatar?: string;
  tags: string[];
  verified: boolean;
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    customerName: '李女士',
    babyName: '小宝',
    service: '高级护理套餐',
    rating: 5,
    content:
      '在南丁妈妈的28天是我人生中最美好的时光。专业的护理团队24小时贴心照顾，营养师搭配的月子餐既营养又美味。特别是王护士长，经验丰富，给了我很多专业的育儿建议。现在宝宝健康成长，我也恢复得很好，真心感谢！',
    date: '2024-01-15',
    avatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
    tags: ['专业护理', '营养餐', '新生儿护理'],
    verified: true,
  },
  {
    id: '2',
    customerName: '张女士',
    babyName: '小天使',
    service: 'VIP定制套餐',
    rating: 5,
    content:
      '作为二胎妈妈，我选择了南丁妈妈的VIP套餐。私人管家的服务真的太贴心了，从入住到出院都有专人负责。房间环境温馨舒适，设施齐全。李主任的产后康复指导非常专业，帮助我快速恢复了身体。强烈推荐给各位准妈妈！',
    date: '2024-02-20',
    avatar:
      'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
    tags: ['VIP服务', '私人管家', '产后康复'],
    verified: true,
  },
  {
    id: '3',
    customerName: '王女士',
    babyName: '小太阳',
    service: '基础护理套餐',
    rating: 4,
    content:
      '第一次当妈妈，心里很紧张。南丁妈妈的护理团队给了我很大的帮助和支持。24小时的护理服务让我能够安心休息，月嫂阿姨们经验丰富，把宝宝照顾得很好。营养师搭配的月子餐很对我的胃口，每天都期待着新的菜品。',
    date: '2024-03-10',
    avatar:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
    tags: ['新手妈妈', '基础护理', '营养餐'],
    verified: true,
  },
  {
    id: '4',
    customerName: '陈女士',
    babyName: '小月亮',
    service: '高级护理套餐',
    rating: 5,
    content:
      '南丁妈妈的环境真的太棒了！房间宽敞明亮，设施齐全，就像家一样温馨。护理团队专业又贴心，特别是产后瑜伽课程，帮助我快速恢复了身材。心理咨询师的帮助也让我度过了产后情绪波动的时期。选择南丁妈妈是我做的最正确的决定！',
    date: '2024-04-05',
    avatar:
      'https://images.unsplash.com/photo-1521146764736-56c929d59c83?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
    tags: ['环境优美', '产后瑜伽', '心理辅导'],
    verified: true,
  },
  {
    id: '5',
    customerName: '刘女士',
    babyName: '小星星',
    service: 'VIP定制套餐',
    rating: 5,
    content:
      '作为高龄产妇，我选择了南丁妈妈的VIP套餐。专业的医疗团队给了我很大的安全感，李主任定期检查，确保我和宝宝的健康。私人管家服务无微不至，从饮食起居到情绪管理都很到位。宝宝在专业护理下健康成长，我也恢复得很好。',
    date: '2024-05-12',
    avatar:
      'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
    tags: ['高龄产妇', '医疗团队', 'VIP服务'],
    verified: true,
  },
  {
    id: '6',
    customerName: '赵女士',
    babyName: '小花',
    service: '基础护理套餐',
    rating: 4,
    content:
      '南丁妈妈的性价比很高！虽然是基础套餐，但服务质量一点不差。护理人员都很专业，对宝宝的照顾很细心。营养餐搭配合理，每天都不重样。最让我感动的是她们的耐心，对于新手妈妈的各种问题都能详细解答。推荐给预算有限的准妈妈们！',
    date: '2024-06-18',
    avatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
    tags: ['性价比', '新手妈妈', '耐心服务'],
    verified: true,
  },
];

const TestimonialsPage: React.FC = () => {
  const [filter, setFilter] = React.useState<string>('all');

  const filteredTestimonials = testimonials.filter(testimonial => {
    if (filter === 'all') return true;
    return testimonial.tags.includes(filter);
  });

  const uniqueTags = Array.from(
    new Set(testimonials.flatMap(testimonial => testimonial.tags))
  );

  return (
    <TestimonialsContainer>
      <HeroSection>
        <div className="content">
          <Title level={1} style={{ color: 'white', marginBottom: '20px' }}>
            客户案例
          </Title>
          <Paragraph
            style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.2rem' }}
          >
            真实客户分享，见证专业与爱心
          </Paragraph>
        </div>
      </HeroSection>

      <Content>
        <Section>
          <SectionContent>
            <SectionTitle level={2}>客户评价</SectionTitle>
            <SectionSubtitle>
              来自真实妈妈的分享，选择我们，选择安心
            </SectionSubtitle>

            <FilterSection>
              <FilterButton
                active={filter === 'all'}
                onClick={() => setFilter('all')}
              >
                全部
              </FilterButton>
              {uniqueTags.map(tag => (
                <FilterButton
                  key={tag}
                  active={filter === tag}
                  onClick={() => setFilter(tag)}
                >
                  {tag}
                </FilterButton>
              ))}
            </FilterSection>

            <Row gutter={[24, 24]}>
              {filteredTestimonials.map(testimonial => (
                <Col xs={24} md={12} lg={8} key={testimonial.id}>
                  <TestimonialCard>
                    <TestimonialHeader>
                      <TestimonialAvatar
                        src={optimizeUnsplashUrl(testimonial.avatar, {
                          width: 100,
                          height: 100,
                          quality: 90,
                        })}
                        alt={testimonial.customerName}
                        aspectRatio="1/1"
                        placeholder="头像"
                        style={{ width: 60, height: 60 }}
                      />
                      <TestimonialInfo>
                        <TestimonialName level={4}>
                          {testimonial.customerName}
                        </TestimonialName>
                        <TestimonialMeta>
                          {testimonial.babyName &&
                            `宝宝：${testimonial.babyName} • `}
                          {testimonial.service}
                        </TestimonialMeta>
                      </TestimonialInfo>
                    </TestimonialHeader>

                    <TestimonialRating>
                      <Rate
                        disabled
                        defaultValue={testimonial.rating}
                        character={<StarOutlined />}
                      />
                      <Text style={{ marginLeft: 10, color: '#7f8c8d' }}>
                        {testimonial.rating}.0分
                      </Text>
                    </TestimonialRating>

                    <TestimonialContent>
                      {testimonial.content}
                    </TestimonialContent>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        color: '#7f8c8d',
                        fontSize: '0.9rem',
                      }}
                    >
                      <CalendarOutlined style={{ marginRight: 5 }} />
                      <Text>{formatDate(testimonial.date)}</Text>
                      {testimonial.verified && (
                        <Tag color="green" style={{ marginLeft: 10 }}>
                          已验证
                        </Tag>
                      )}
                    </div>

                    <TestimonialTags>
                      {testimonial.tags.map((tag, index) => (
                        <Tag key={index} color="blue">
                          {tag}
                        </Tag>
                      ))}
                    </TestimonialTags>
                  </TestimonialCard>
                </Col>
              ))}
            </Row>
          </SectionContent>
        </Section>

        <StatsSection>
          <SectionContent>
            <StatsGrid>
              <StatItem>
                <div className="number">98%</div>
                <div className="label">客户满意度</div>
              </StatItem>
              <StatItem>
                <div className="number">500+</div>
                <div className="label">服务家庭</div>
              </StatItem>
              <StatItem>
                <div className="number">4.9</div>
                <div className="label">平均评分</div>
              </StatItem>
              <StatItem>
                <div className="number">100%</div>
                <div className="label">推荐率</div>
              </StatItem>
            </StatsGrid>
          </SectionContent>
        </StatsSection>

        <Section className="alt-bg">
          <SectionContent>
            <SectionTitle level={2}>为什么选择我们</SectionTitle>
            <SectionSubtitle>
              专业、责任、爱心，是我们服务的核心价值
            </SectionSubtitle>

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
                    <HeartOutlined />
                  </Avatar>
                  <Title level={4}>贴心服务</Title>
                  <Paragraph>24小时贴心服务，让妈妈安心休养</Paragraph>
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
                  <Title level={4}>科学护理</Title>
                  <Paragraph>采用国际先进的护理理念和方法</Paragraph>
                </Card>
              </Col>
              <Col xs={24} md={6}>
                <Card style={{ textAlign: 'center', height: '100%' }}>
                  <Avatar
                    size={64}
                    style={{ background: '#f39c12', margin: '0 auto 20px' }}
                  >
                    <UserOutlined />
                  </Avatar>
                  <Title level={4}>环境舒适</Title>
                  <Paragraph>温馨舒适的居住环境和服务设施</Paragraph>
                </Card>
              </Col>
            </Row>
          </SectionContent>
        </Section>
      </Content>
    </TestimonialsContainer>
  );
};

export default TestimonialsPage;
