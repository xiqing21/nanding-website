import React, { useState, useEffect } from 'react';
import {
  Button,
  Badge,
  Dropdown,
  Menu,
  message,
  Typography,
  Space,
  Avatar,
  Tooltip,
} from 'antd';
import {
  BellOutlined,
  UserOutlined,
  SettingOutlined,
  LogoutOutlined,
  CheckOutlined,
} from '@ant-design/icons';
import { useFormSubmission } from '../hooks/useFormSubmission';
import styled from 'styled-components';

const { Text } = Typography;

const NotificationIcon = styled.div`
  position: relative;
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(24, 144, 255, 0.1);
  }
`;

const NotificationBadge = styled(Badge)`
  .ant-badge-count {
    background: #ff4d4f;
    font-size: 12px;
    height: 18px;
    line-height: 18px;
    min-width: 18px;
    padding: 0 4px;
  }
`;

const NotificationItem = styled.div<{ isRead: boolean }>`
  display: flex;
  align-items: flex-start;
  gap: 12px;

  .notification-icon {
    color: #1890ff;
    font-size: 16px;
    margin-top: 2px;
  }

  .notification-content {
    flex: 1;

    .notification-title {
      font-weight: 500;
      color: ${props => (props.isRead ? '#666' : '#262626')};
      margin-bottom: 4px;
    }

    .notification-time {
      font-size: 12px;
      color: #999;
    }
  }

  .notification-actions {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
`;

const EmptyNotifications = styled.div`
  text-align: center;
  padding: 40px 20px;
  color: #999;

  .anticon {
    font-size: 48px;
    margin-bottom: 16px;
    color: #d9d9d9;
  }
`;

const AdminHeader: React.FC = () => {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const { getNotifications, markNotificationAsRead } = useFormSubmission();

  useEffect(() => {
    loadNotifications();

    // Check for new notifications every 30 seconds
    const interval = setInterval(() => loadNotifications(), 30000);

    return () => clearInterval(interval);
  }, []);

  const loadNotifications = () => {
    const notifs = getNotifications();
    setNotifications(notifs);
    setUnreadCount(notifs.filter((n: any) => !n.read).length);
  };

  const handleMarkAsRead = (id: string) => {
    const success = markNotificationAsRead(id);
    if (success) {
      loadNotifications();
    }
  };

  const handleMarkAllAsRead = () => {
    const unreadNotifications = notifications.filter(n => !n.read);
    unreadNotifications.forEach(notif => {
      markNotificationAsRead(notif.id);
    });
    loadNotifications();
    message.success('所有通知已标记为已读');
  };

  const handleClearAll = () => {
    localStorage.setItem('notifications', '[]');
    loadNotifications();
    message.success('所有通知已清除');
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'new_submission':
        return <BellOutlined className="notification-icon" />;
      default:
        return <BellOutlined className="notification-icon" />;
    }
  };

  const formatNotificationTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMinutes < 1) return '刚刚';
    if (diffMinutes < 60) return `${diffMinutes}分钟前`;
    if (diffHours < 24) return `${diffHours}小时前`;
    if (diffDays < 7) return `${diffDays}天前`;

    return date.toLocaleDateString('zh-CN');
  };

  const notificationMenu = (
    <Menu>
      <Menu.Item key="header" disabled style={{ cursor: 'default' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Text strong>通知中心</Text>
          <Space>
            {unreadCount > 0 && (
              <Button type="link" size="small" onClick={handleMarkAllAsRead}>
                全部已读
              </Button>
            )}
            <Button type="link" size="small" onClick={handleClearAll} danger>
              清除全部
            </Button>
          </Space>
        </div>
      </Menu.Item>

      {notifications.length === 0 ? (
        <Menu.Item key="empty" disabled>
          <EmptyNotifications>
            <BellOutlined />
            <div>暂无通知</div>
          </EmptyNotifications>
        </Menu.Item>
      ) : (
        notifications.map(notification => (
          <Menu.Item key={notification.id}>
            <NotificationItem isRead={notification.read}>
              <div className="notification-icon">
                {getNotificationIcon(notification.type)}
              </div>
              <div className="notification-content">
                <div className="notification-title">{notification.message}</div>
                <div className="notification-time">
                  {formatNotificationTime(notification.timestamp)}
                </div>
              </div>
              <div className="notification-actions">
                {!notification.read && (
                  <Tooltip title="标记为已读">
                    <Button
                      type="text"
                      size="small"
                      icon={<CheckOutlined />}
                      onClick={() => handleMarkAsRead(notification.id)}
                    />
                  </Tooltip>
                )}
              </div>
            </NotificationItem>
          </Menu.Item>
        ))
      )}
    </Menu>
  );

  const userMenu = (
    <Menu>
      <Menu.Item key="profile" icon={<UserOutlined />}>
        个人资料
      </Menu.Item>
      <Menu.Item key="settings" icon={<SettingOutlined />}>
        系统设置
      </Menu.Item>
      <Menu.Divider />
      <Menu.Item key="logout" icon={<LogoutOutlined />}>
        退出登录
      </Menu.Item>
    </Menu>
  );

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
      }}
    >
      {/* 通知中心 */}
      <Dropdown
        overlay={notificationMenu}
        trigger={['click']}
        placement="bottomRight"
      >
        <NotificationIcon>
          <NotificationBadge count={unreadCount} size="small">
            <BellOutlined style={{ fontSize: 18 }} />
          </NotificationBadge>
        </NotificationIcon>
      </Dropdown>

      {/* 用户菜单 */}
      <Dropdown overlay={userMenu} trigger={['click']} placement="bottomRight">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            padding: '4px 8px',
            borderRadius: '6px',
            transition: 'all 0.3s ease',
          }}
        >
          <Avatar size="small" icon={<UserOutlined />} />
          <Text>管理员</Text>
        </div>
      </Dropdown>
    </div>
  );
};

export default AdminHeader;
