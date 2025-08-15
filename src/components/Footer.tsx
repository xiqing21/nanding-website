import React from 'react';
import { Layout, Row, Col, Typography } from 'antd';
import {
  PhoneOutlined,
  WechatOutlined,
  EnvironmentOutlined,
  MailOutlined,
} from '@ant-design/icons';
import styled from 'styled-components';
import { CONTACT_INFO, NAVIGATION_ITEMS, SOCIAL_LINKS } from '../constants';

const { Footer } = Layout;
const { Text, Title, Link } = Typography;

const StyledFooter = styled(Footer)`
  background: #2c3e50;
  color: white;
  padding: 60px 0 20px;
  margin-top: 80px;
  position: relative;
  z-index: 1;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const FooterSection = styled.div`
  margin-bottom: 30px;
`;

const FooterTitle = styled(Title)`
  color: white !important;
  font-size: 18px !important;
  margin-bottom: 20px !important;
`;

const FooterLink = styled(Link)`
  color: #bdc3c7;
  display: block;
  margin-bottom: 10px;
  transition: color 0.3s;

  &:hover {
    color: #3498db;
  }
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 15px;
  color: #bdc3c7;

  .anticon {
    margin-right: 10px;
    color: #3498db;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 15px;
  margin-top: 20px;
`;

const SocialLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: #34495e;
  color: #bdc3c7;
  border-radius: 50%;
  transition: all 0.3s;

  &:hover {
    background: #3498db;
    color: white;
    transform: translateY(-2px);
  }
`;

const Copyright = styled.div`
  text-align: center;
  padding-top: 20px;
  border-top: 1px solid #34495e;
  color: #95a5a6;
  margin-top: 40px;
`;

const FooterComponent: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <StyledFooter>
      <FooterContent>
        <Row gutter={[32, 32]}>
          <Col xs={24} sm={12} md={8} lg={6}>
            <FooterSection>
              <FooterTitle level={4}>关于我们</FooterTitle>
              <Text style={{ color: '#bdc3c7', lineHeight: '1.6' }}>
                太原南丁妈妈月子中心致力于为产后妈妈提供专业、温馨的月子护理服务，
                让每一位妈妈都能享受到科学的产后恢复和贴心的宝宝照护。
              </Text>
              <SocialLinks>
                {SOCIAL_LINKS.map(link => (
                  <SocialLink key={link.id} href={link.url} title={link.label}>
                    {link.icon === 'wechat' && <WechatOutlined />}
                    {link.icon === 'phone' && <PhoneOutlined />}
                    {link.icon === 'mail' && <MailOutlined />}
                  </SocialLink>
                ))}
              </SocialLinks>
            </FooterSection>
          </Col>

          <Col xs={24} sm={12} md={8} lg={6}>
            <FooterSection>
              <FooterTitle level={4}>快速导航</FooterTitle>
              {NAVIGATION_ITEMS.map(item => (
                <FooterLink key={item.id} href={item.path}>
                  {item.label}
                </FooterLink>
              ))}
            </FooterSection>
          </Col>

          <Col xs={24} sm={12} md={8} lg={6}>
            <FooterSection>
              <FooterTitle level={4}>服务项目</FooterTitle>
              <FooterLink href="/services">基础护理套餐</FooterLink>
              <FooterLink href="/services">高级护理套餐</FooterLink>
              <FooterLink href="/services">VIP定制套餐</FooterLink>
              <FooterLink href="/services">产后康复</FooterLink>
              <FooterLink href="/services">新生儿护理</FooterLink>
              <FooterLink href="/services">营养餐食</FooterLink>
            </FooterSection>
          </Col>

          <Col xs={24} sm={12} md={8} lg={6}>
            <FooterSection>
              <FooterTitle level={4}>联系我们</FooterTitle>
              <ContactItem>
                <PhoneOutlined />
                <Text>{CONTACT_INFO.phone}</Text>
              </ContactItem>
              <ContactItem>
                <WechatOutlined />
                <Text>{CONTACT_INFO.wechat}</Text>
              </ContactItem>
              <ContactItem>
                <MailOutlined />
                <Text>{CONTACT_INFO.email}</Text>
              </ContactItem>
              <ContactItem>
                <EnvironmentOutlined />
                <Text>{CONTACT_INFO.address}</Text>
              </ContactItem>
              <ContactItem>
                <Text>工作时间：{CONTACT_INFO.workingHours}</Text>
              </ContactItem>
            </FooterSection>
          </Col>
        </Row>

        <Copyright>
          <Text>© {currentYear} 太原南丁妈妈月子中心. 保留所有权利.</Text>
        </Copyright>
      </FooterContent>
    </StyledFooter>
  );
};

export default FooterComponent;
