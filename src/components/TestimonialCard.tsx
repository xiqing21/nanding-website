import React from 'react';
import { Card, Button, Rate, Typography, Tag } from 'antd';
import styled from 'styled-components';
import { Testimonial } from '../types';
import { formatDate } from '../utils';

const { Meta } = Card;
const { Text, Paragraph } = Typography;

const TestimonialCard = styled(Card)`
  height: 100%;
  transition:
    transform 0.3s,
    box-shadow 0.3s;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  }

  .ant-card-body {
    padding: 24px;
  }
`;

const CustomerInfo = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 16px;
`;

const CustomerAvatar = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
  font-weight: bold;
  margin-right: 16px;
  flex-shrink: 0;
`;

const CustomerDetails = styled.div`
  flex: 1;
`;

const CustomerName = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 4px;
`;

const ServiceTag = styled(Tag)`
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 12px;
`;

const TestimonialDate = styled.div`
  font-size: 12px;
  color: #7f8c8d;
  margin-top: 8px;
`;

const TestimonialContent = styled(Paragraph)`
  color: #34495e;
  line-height: 1.6;
  margin-bottom: 16px;
  font-style: italic;
`;

const RatingWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`;

interface TestimonialCardProps {
  testimonial: Testimonial;
  onViewDetails?: (id: string) => void;
}

const TestimonialCardComponent: React.FC<TestimonialCardProps> = ({
  testimonial,
  onViewDetails,
}) => {
  const getInitials = (name: string): string => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <TestimonialCard
      actions={[
        <Button type="link" onClick={() => onViewDetails?.(testimonial.id)}>
          查看详情
        </Button>,
      ]}
    >
      <CustomerInfo>
        <CustomerAvatar>
          {testimonial.avatar ? (
            <img
              src={testimonial.avatar}
              alt={testimonial.customerName}
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                objectFit: 'cover',
              }}
            />
          ) : (
            getInitials(testimonial.customerName)
          )}
        </CustomerAvatar>
        <CustomerDetails>
          <CustomerName>{testimonial.customerName}</CustomerName>
          <ServiceTag color="blue">{testimonial.service}</ServiceTag>
          <TestimonialDate>{formatDate(testimonial.date)}</TestimonialDate>
        </CustomerDetails>
      </CustomerInfo>

      <RatingWrapper>
        <Rate disabled defaultValue={testimonial.rating} />
        <Text type="secondary">{testimonial.rating}.0</Text>
      </RatingWrapper>

      <TestimonialContent ellipsis={{ rows: 3, expandable: false }}>
        {testimonial.content}
      </TestimonialContent>
    </TestimonialCard>
  );
};

export default TestimonialCardComponent;
