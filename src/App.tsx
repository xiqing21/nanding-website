import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout, Button, Modal, message } from 'antd';
import { HelmetProvider } from 'react-helmet-async';
import { SettingOutlined } from '@ant-design/icons';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SEO from './components/SEO';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import EnvironmentPage from './pages/EnvironmentPage';
import TeamPage from './pages/TeamPage';
import TestimonialsPage from './pages/TestimonialsPage';
import ContactPage from './pages/ContactPage';
import SubmissionsManager from './components/SubmissionsManager';
import AdminHeader from './components/AdminHeader';
import styled from 'styled-components';

const { Content } = Layout;

const AdminButton = styled(Button)`
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 9999;
  border-radius: 50%;
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);

  &:hover {
    transform: scale(1.1);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
  }
  
  &:active {
    transform: scale(0.95);
  }
`;

const AdminLayout = styled(Layout)`
  min-height: 100vh;
  background: #f5f5f5;
`;

const AdminContent = styled(Content)`
  padding: 0;
`;

const AppContent: React.FC = () => {
  const [showAdminPanel, setShowAdminPanel] = useState(false);

  const handleOpenAdminPanel = () => {
    console.log('Admin button clicked!');
    // Simple password protection (in real app, use proper authentication)
    Modal.confirm({
      title: '管理员验证',
      content: (
        <div>
          <p>请输入管理员密码</p>
          <input 
            type="password" 
            id="admin-password"
            style={{ width: '100%', padding: '8px', marginTop: '8px' }}
            placeholder="请输入密码"
          />
        </div>
      ),
      onOk: () => {
        const passwordInput = document.getElementById('admin-password') as HTMLInputElement;
        const password = passwordInput?.value || '';
        if (password === 'admin123') {
          setShowAdminPanel(true);
          message.success('登录成功');
        } else {
          message.error('密码错误');
          return Promise.reject();
        }
      },
    });
  };

  const handleCloseAdminPanel = () => {
    setShowAdminPanel(false);
  };

  if (showAdminPanel) {
    return (
      <AdminLayout>
        <AdminHeader />
        <AdminContent>
          <SubmissionsManager
            isVisible={true}
            onClose={handleCloseAdminPanel}
          />
        </AdminContent>
      </AdminLayout>
    );
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <SEO />
      <Navbar />
      <Content style={{ marginTop: 64 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/environment" element={<EnvironmentPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </Content>
      <Footer />

      {/* Admin Panel Access Button */}
      <AdminButton
        type="primary"
        icon={<SettingOutlined />}
        onClick={handleOpenAdminPanel}
        title="管理员面板"
      />
    </Layout>
  );
};

function App() {
  return (
    <HelmetProvider>
      <Router>
        <AppContent />
      </Router>
    </HelmetProvider>
  );
}

export default App;
