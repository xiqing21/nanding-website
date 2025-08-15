import React from 'react';
import { Typography, Row, Col } from 'antd';
import ContactForm from '../components/ContactForm';
import SEO from '../components/SEO';
import styled from 'styled-components';

const { Title, Paragraph } = Typography;

const ContactContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 60px 0;
`;

const ContactHeader = styled.div`
  text-align: center;
  margin-bottom: 60px;

  h1 {
    color: #2c3e50;
    font-size: 2.5rem;
    margin-bottom: 20px;
    font-weight: 600;
  }

  p {
    color: #666;
    font-size: 1.1rem;
    max-width: 600px;
    margin: 0 auto;
    line-height: 1.6;
  }
`;

const ContactPage: React.FC = () => {
  return (
    <ContactContainer>
      <SEO
        title="联系我们"
        description="联系南丁妈妈月子中心，预约专业的产后护理服务。我们提供24小时咨询服务，为您和宝宝提供最专业的护理。"
        keywords="联系我们,预约咨询,产后护理,月子中心,联系方式"
        canonicalUrl="https://nanding-mama.com/contact"
      />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <ContactHeader>
          <Title>联系我们</Title>
          <Paragraph>
            我们期待为您提供专业的产后护理服务。请填写预约表格，
            我们的专业团队将在24小时内与您联系，为您详细介绍我们的服务。
          </Paragraph>
        </ContactHeader>

        <Row justify="center">
          <Col xs={24} lg={18}>
            <ContactForm />
          </Col>
        </Row>
      </div>
    </ContactContainer>
  );
};

export default ContactPage;
