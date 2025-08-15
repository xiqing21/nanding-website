import React, { useState } from 'react';
import { Layout, Menu, Button, Drawer, Typography } from 'antd';
import { MenuOutlined, PhoneOutlined, WechatOutlined } from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { NAVIGATION_ITEMS, CONTACT_INFO } from '../constants';

const { Header } = Layout;
const { Text } = Typography;

const StyledHeader = styled(Header)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 0 50px;

  @media (max-width: 768px) {
    padding: 0 20px;
  }
`;

const Logo = styled.div`
  float: left;
  font-size: 24px;
  font-weight: bold;
  color: #1890ff;
  line-height: 64px;
  cursor: pointer;

  &:hover {
    color: #40a9ff;
  }
`;

const ContactInfo = styled.div`
  float: right;
  display: flex;
  align-items: center;
  gap: 20px;

  @media (max-width: 768px) {
    display: none;
  }
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: #666;
  font-size: 14px;

  &:hover {
    color: #1890ff;
  }
`;

const StyledMenu = styled(Menu)`
  border-bottom: none;
  background: transparent;

  .ant-menu-item {
    border-bottom: none !important;

    &::after {
      border-bottom: none !important;
    }

    &:hover {
      color: #1890ff;
    }

    &.ant-menu-item-selected {
      color: #1890ff;
      background: transparent;

      &::after {
        border-bottom: 2px solid #1890ff !important;
      }
    }
  }
`;

const MobileMenuButton = styled(Button)`
  display: none;

  @media (max-width: 768px) {
    display: inline-block;
    float: right;
    margin-top: 16px;
  }
`;

const MobileContactInfo = styled.div`
  padding: 20px;
  background: #f8f9fa;
  border-top: 1px solid #e8e8e8;
`;

interface NavbarProps {
  isSticky?: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ isSticky = true }) => {
  const [mobileMenuVisible, setMobileMenuVisible] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleMenuClick = (path: string) => {
    navigate(path);
    setMobileMenuVisible(false);
  };

  const handleLogoClick = () => {
    navigate('/');
  };

  const currentPath = location.pathname;

  return (
    <>
      <StyledHeader>
        <Logo onClick={handleLogoClick}>南丁妈妈月子中心</Logo>

        <ContactInfo>
          <ContactItem>
            <PhoneOutlined />
            <Text>{CONTACT_INFO.phone}</Text>
          </ContactItem>
          <ContactItem>
            <WechatOutlined />
            <Text>{CONTACT_INFO.wechat}</Text>
          </ContactItem>
        </ContactInfo>

        <MobileMenuButton
          type="text"
          icon={<MenuOutlined />}
          onClick={() => setMobileMenuVisible(true)}
        />

        <StyledMenu
          mode="horizontal"
          selectedKeys={[currentPath]}
          style={{ lineHeight: '64px', marginLeft: '200px' }}
        >
          {NAVIGATION_ITEMS.map(item => (
            <Menu.Item
              key={item.path}
              onClick={() => handleMenuClick(item.path)}
            >
              {item.label}
            </Menu.Item>
          ))}
        </StyledMenu>
      </StyledHeader>

      <Drawer
        title="菜单"
        placement="right"
        onClose={() => setMobileMenuVisible(false)}
        open={mobileMenuVisible}
        bodyStyle={{ padding: 0 }}
      >
        <Menu
          mode="vertical"
          selectedKeys={[currentPath]}
          style={{ borderRight: 0 }}
        >
          {NAVIGATION_ITEMS.map(item => (
            <Menu.Item
              key={item.path}
              onClick={() => handleMenuClick(item.path)}
            >
              {item.label}
            </Menu.Item>
          ))}
        </Menu>

        <MobileContactInfo>
          <ContactItem>
            <PhoneOutlined />
            <Text>{CONTACT_INFO.phone}</Text>
          </ContactItem>
          <ContactItem style={{ marginTop: '10px' }}>
            <WechatOutlined />
            <Text>{CONTACT_INFO.wechat}</Text>
          </ContactItem>
        </MobileContactInfo>
      </Drawer>
    </>
  );
};

export default Navbar;
