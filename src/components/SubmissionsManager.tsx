import React, { useState, useEffect } from 'react';
import {
  Card,
  Table,
  Tag,
  Button,
  Space,
  Modal,
  message,
  Select,
  DatePicker,
  Badge,
  Tooltip,
  Typography,
  Row,
  Col,
  Statistic,
} from 'antd';
import {
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  DownloadOutlined,
  ReloadOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';
import {
  useFormSubmission,
  exportSubmissions,
  downloadCSV,
} from '../hooks/useFormSubmission';
import styled from 'styled-components';

const { Title, Text } = Typography;
const { Option } = Select;
const { RangePicker } = DatePicker;

const AdminContainer = styled.div`
  padding: 24px;
  background: #f5f5f5;
  min-height: 100vh;
`;

const StatsCard = styled(Card)`
  margin-bottom: 24px;

  .ant-statistic-title {
    color: #666;
    font-size: 14px;
  }

  .ant-statistic-content {
    color: #1890ff;
  }
`;

const TableCard = styled(Card)`
  .ant-table-thead > tr > th {
    background: #fafafa;
    font-weight: 600;
  }

  .ant-table-tbody > tr:hover > td {
    background: #f0f9ff;
  }
`;

const ActionButton = styled(Button)`
  margin-right: 8px;
`;

const StatusTag: React.FC<{ status: string }> = ({ status }) => {
  const statusConfig = {
    pending: { color: 'orange', icon: <ClockCircleOutlined />, text: '待确认' },
    confirmed: {
      color: 'green',
      icon: <CheckCircleOutlined />,
      text: '已确认',
    },
    cancelled: { color: 'red', icon: <CloseCircleOutlined />, text: '已取消' },
  };

  const config =
    statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;

  return (
    <Tag color={config.color} icon={config.icon}>
      {config.text}
    </Tag>
  );
};

interface SubmissionsManagerProps {
  isVisible?: boolean;
  onClose?: () => void;
}

const SubmissionsManager: React.FC<SubmissionsManagerProps> = ({
  isVisible = false,
  onClose,
}) => {
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [filteredSubmissions, setFilteredSubmissions] = useState<any[]>([]);
  const [selectedSubmission, setSelectedSubmission] = useState<any>(null);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [filters, setFilters] = useState({
    status: '',
    dateRange: null as any,
    service: '',
  });

  const {
    getStoredSubmissions,
    updateSubmissionStatus,
    deleteSubmission,
    markNotificationAsRead,
  } = useFormSubmission();

  useEffect(() => {
    loadSubmissions();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [submissions, filters]);

  const loadSubmissions = () => {
    const data = getStoredSubmissions();
    setSubmissions(data);
  };

  const applyFilters = () => {
    let filtered = [...submissions];

    if (filters.status) {
      filtered = filtered.filter(sub => sub.status === filters.status);
    }

    if (filters.service) {
      filtered = filtered.filter(sub => sub.service.includes(filters.service));
    }

    if (filters.dateRange && filters.dateRange.length === 2) {
      const [start, end] = filters.dateRange;
      filtered = filtered.filter(sub => {
        const subDate = new Date(sub.createdAt);
        return subDate >= start.startOf('day') && subDate <= end.endOf('day');
      });
    }

    setFilteredSubmissions(filtered);
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    const success = updateSubmissionStatus(id, newStatus as any);
    if (success) {
      message.success('状态更新成功');
      loadSubmissions();
    } else {
      message.error('状态更新失败');
    }
  };

  const handleDelete = async (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '您确定要删除这条预约记录吗？此操作不可恢复。',
      okText: '确认删除',
      cancelText: '取消',
      onOk: async () => {
        const success = deleteSubmission(id);
        if (success) {
          message.success('删除成功');
          loadSubmissions();
        } else {
          message.error('删除失败');
        }
      },
    });
  };

  const handleViewDetails = (submission: any) => {
    setSelectedSubmission(submission);
    setDetailModalVisible(true);

    // Mark related notifications as read
    const notifications = JSON.parse(
      localStorage.getItem('notifications') || '[]'
    );
    notifications.forEach((notif: any) => {
      if (notif.submissionId === submission.id && !notif.read) {
        markNotificationAsRead(notif.id);
      }
    });
  };

  const handleExportCSV = () => {
    const csvData = exportSubmissions(filteredSubmissions);
    const timestamp = new Date().toISOString().split('T')[0];
    downloadCSV(csvData, `预约记录_${timestamp}.csv`);
    message.success('导出成功');
  };

  const getStats = () => {
    const total = submissions.length;
    const pending = submissions.filter(s => s.status === 'pending').length;
    const confirmed = submissions.filter(s => s.status === 'confirmed').length;
    const cancelled = submissions.filter(s => s.status === 'cancelled').length;

    return { total, pending, confirmed, cancelled };
  };

  const stats = getStats();

  const columns = [
    {
      title: '预约编号',
      dataIndex: 'id',
      key: 'id',
      width: 120,
      render: (id: string) => (
        <Tooltip title={id}>
          <Text code>{id.slice(0, 8)}...</Text>
        </Tooltip>
      ),
    },
    {
      title: '客户姓名',
      dataIndex: 'customerName',
      key: 'customerName',
      width: 120,
    },
    {
      title: '联系电话',
      dataIndex: 'phone',
      key: 'phone',
      width: 140,
    },
    {
      title: '预约服务',
      dataIndex: 'service',
      key: 'service',
      width: 150,
    },
    {
      title: '预约时间',
      key: 'appointmentTime',
      width: 180,
      render: (record: any) => (
        <div>
          <div>{record.preferredDate}</div>
          <Text type="secondary">{record.preferredTime}</Text>
        </div>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status: string) => <StatusTag status={status} />,
    },
    {
      title: '提交时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 160,
      render: (date: string) => new Date(date).toLocaleString('zh-CN'),
    },
    {
      title: '操作',
      key: 'actions',
      width: 200,
      render: (record: any) => (
        <Space size="small">
          <Tooltip title="查看详情">
            <ActionButton
              type="primary"
              size="small"
              icon={<EyeOutlined />}
              onClick={() => handleViewDetails(record)}
            />
          </Tooltip>

          <Select
            defaultValue={record.status}
            size="small"
            style={{ width: 90 }}
            onChange={value => handleStatusChange(record.id, value)}
          >
            <Option value="pending">待确认</Option>
            <Option value="confirmed">已确认</Option>
            <Option value="cancelled">已取消</Option>
          </Select>

          <Tooltip title="删除">
            <ActionButton
              type="primary"
              danger
              size="small"
              icon={<DeleteOutlined />}
              onClick={() => handleDelete(record.id)}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  if (!isVisible) {
    return null;
  }

  return (
    <AdminContainer>
      <Title level={2} style={{ marginBottom: 24 }}>
        预约管理系统
      </Title>

      {/* 统计卡片 */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={6}>
          <StatsCard>
            <Statistic
              title="总预约数"
              value={stats.total}
              prefix={<Badge count={stats.total} showZero />}
            />
          </StatsCard>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <StatsCard>
            <Statistic
              title="待确认"
              value={stats.pending}
              valueStyle={{ color: '#fa8c16' }}
            />
          </StatsCard>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <StatsCard>
            <Statistic
              title="已确认"
              value={stats.confirmed}
              valueStyle={{ color: '#52c41a' }}
            />
          </StatsCard>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <StatsCard>
            <Statistic
              title="已取消"
              value={stats.cancelled}
              valueStyle={{ color: '#f5222d' }}
            />
          </StatsCard>
        </Col>
      </Row>

      {/* 筛选和操作栏 */}
      <TableCard
        title="预约记录"
        extra={
          <Space>
            <Button
              type="primary"
              icon={<DownloadOutlined />}
              onClick={handleExportCSV}
            >
              导出CSV
            </Button>
            <Button icon={<ReloadOutlined />} onClick={loadSubmissions}>
              刷新
            </Button>
          </Space>
        }
      >
        <Row gutter={16} style={{ marginBottom: 16 }}>
          <Col xs={24} sm={8} md={6}>
            <Select
              placeholder="筛选状态"
              style={{ width: '100%' }}
              allowClear
              onChange={value =>
                setFilters(prev => ({ ...prev, status: value }))
              }
            >
              <Option value="pending">待确认</Option>
              <Option value="confirmed">已确认</Option>
              <Option value="cancelled">已取消</Option>
            </Select>
          </Col>
          <Col xs={24} sm={8} md={6}>
            <Select
              placeholder="筛选服务"
              style={{ width: '100%' }}
              allowClear
              onChange={value =>
                setFilters(prev => ({ ...prev, service: value }))
              }
            >
              <Option value="基础护理">基础护理</Option>
              <Option value="高级护理">高级护理</Option>
              <Option value="VIP定制">VIP定制</Option>
              <Option value="产后康复">产后康复</Option>
              <Option value="新生儿护理">新生儿护理</Option>
              <Option value="营养餐食">营养餐食</Option>
            </Select>
          </Col>
          <Col xs={24} sm={8} md={8}>
            <RangePicker
              style={{ width: '100%' }}
              placeholder={['开始日期', '结束日期']}
              onChange={dates =>
                setFilters(prev => ({ ...prev, dateRange: dates }))
              }
            />
          </Col>
        </Row>

        <Table
          columns={columns}
          dataSource={filteredSubmissions}
          rowKey="id"
          pagination={{
            total: filteredSubmissions.length,
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) =>
              `第 ${range[0]}-${range[1]} 条，共 ${total} 条`,
          }}
          scroll={{ x: 1200 }}
        />
      </TableCard>

      {/* 详情弹窗 */}
      <Modal
        title="预约详情"
        open={detailModalVisible}
        onCancel={() => setDetailModalVisible(false)}
        footer={null}
        width={600}
      >
        {selectedSubmission && (
          <div>
            <Row gutter={16}>
              <Col span={12}>
                <p>
                  <strong>预约编号：</strong>
                  {selectedSubmission.id}
                </p>
                <p>
                  <strong>客户姓名：</strong>
                  {selectedSubmission.customerName}
                </p>
                <p>
                  <strong>联系电话：</strong>
                  {selectedSubmission.phone}
                </p>
                <p>
                  <strong>微信号：</strong>
                  {selectedSubmission.wechat}
                </p>
              </Col>
              <Col span={12}>
                <p>
                  <strong>预约服务：</strong>
                  {selectedSubmission.service}
                </p>
                <p>
                  <strong>预约日期：</strong>
                  {selectedSubmission.preferredDate}
                </p>
                <p>
                  <strong>预约时间：</strong>
                  {selectedSubmission.preferredTime}
                </p>
                <p>
                  <strong>状态：</strong>
                  <StatusTag status={selectedSubmission.status} />
                </p>
              </Col>
            </Row>
            {selectedSubmission.message && (
              <div style={{ marginTop: 16 }}>
                <p>
                  <strong>留言：</strong>
                </p>
                <div
                  style={{
                    background: '#f5f5f5',
                    padding: 12,
                    borderRadius: 6,
                    marginTop: 8,
                  }}
                >
                  {selectedSubmission.message}
                </div>
              </div>
            )}
            <div style={{ marginTop: 16, fontSize: 12, color: '#666' }}>
              <p>
                创建时间：
                {new Date(selectedSubmission.createdAt).toLocaleString('zh-CN')}
              </p>
              <p>
                更新时间：
                {new Date(selectedSubmission.updatedAt).toLocaleString('zh-CN')}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </AdminContainer>
  );
};

export default SubmissionsManager;
