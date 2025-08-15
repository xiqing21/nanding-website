import React, { useState } from 'react';
import {
  Form,
  Input,
  Button,
  Select,
  DatePicker,
  TimePicker,
  message,
  Card,
  Typography,
  Row,
  Col,
  Modal,
  Result,
} from 'antd';
import {
  UserOutlined,
  PhoneOutlined,
  WechatOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';
import styled from 'styled-components';
import { useFormSubmission } from '../hooks/useFormSubmission';
import { validatePhone, validateWechat } from '../utils';

const { Title, Text } = Typography;
const { TextArea } = Input;
const { Option } = Select;

const FormContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 40px 20px;
`;

const StyledForm = styled(Form)`
  .ant-form-item-label > label {
    font-weight: 500;
    color: #2c3e50;
  }

  .ant-input,
  .ant-select-selector,
  .ant-picker {
    border-radius: 8px;
    border: 1px solid #d9d9d9;

    &:focus,
    &:hover {
      border-color: #1890ff;
      box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
    }
  }

  .ant-btn-primary {
    background: #1890ff;
    border-color: #1890ff;
    border-radius: 8px;
    height: 44px;
    font-size: 16px;
    font-weight: 500;

    &:hover {
      background: #40a9ff;
      border-color: #40a9ff;
    }
  }
`;

const FormCard = styled(Card)`
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border-radius: 12px;
  border: none;

  .ant-card-head {
    border-bottom: 1px solid #f0f0f0;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

    .ant-card-head-title {
      color: white;
      font-size: 20px;
      font-weight: 600;
    }
  }
`;

const ContactInfo = styled.div`
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  margin-top: 20px;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 12px;
  color: #666;

  .anticon {
    margin-right: 10px;
    color: #1890ff;
  }
`;

interface ContactFormProps {
  onSubmit?: (data: any) => void;
  services?: Array<{ id: string; name: string }>;
}

interface FormValues {
  name: string;
  phone: string;
  wechat: string;
  service: string;
  date: { format: (format: string) => string };
  time: { format: (format: string) => string };
  message?: string;
}

const ContactForm: React.FC<ContactFormProps> = ({
  onSubmit,
  services = [
    { id: 'basic', name: '基础护理套餐' },
    { id: 'premium', name: '高级护理套餐' },
    { id: 'vip', name: 'VIP定制套餐' },
    { id: 'recovery', name: '产后康复' },
    { id: 'newborn', name: '新生儿护理' },
    { id: 'nutrition', name: '营养餐食' },
  ],
}) => {
  const [form] = Form.useForm();
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [submissionData, setSubmissionData] = useState<any>(null);

  const { loading, submitForm } = useFormSubmission();

  const handleSubmit = async (values: unknown) => {
    try {
      const formValues = values as FormValues;

      const formData = {
        customerName: formValues.name,
        phone: formValues.phone,
        wechat: formValues.wechat,
        service: formValues.service,
        preferredDate: formValues.date.format('YYYY-MM-DD'),
        preferredTime: formValues.time.format('HH:mm'),
        message: formValues.message,
      };

      const result = await submitForm(formData);

      if (result.success) {
        setSubmissionData(result.data);
        setShowSuccessModal(true);
        form.resetFields();
        onSubmit?.(result.data);

        // Show success message
        message.success('预约提交成功！我们会尽快与您联系。');
      } else {
        message.error(result.message);
      }
    } catch (error) {
      message.error('提交失败，请稍后重试。');
    }
  };

  const validatePhoneNumber = async (_rule: unknown, value: string) => {
    if (!value) {
      return Promise.reject('请输入手机号码');
    }
    if (!validatePhone(value)) {
      return Promise.reject('请输入正确的手机号码');
    }
    return Promise.resolve();
  };

  const validateWechatId = async (_rule: unknown, value: string) => {
    if (!value) {
      return Promise.reject('请输入微信号');
    }
    if (!validateWechat(value)) {
      return Promise.reject('请输入正确的微信号');
    }
    return Promise.resolve();
  };

  return (
    <>
      <FormContainer>
        <FormCard
          title={
            <div>
              <Title level={3} style={{ color: 'white', margin: 0 }}>
                在线预约咨询
              </Title>
              <Text style={{ color: 'rgba(255,255,255,0.9)' }}>
                填写以下信息，我们将尽快与您联系
              </Text>
            </div>
          }
        >
          <StyledForm
            form={form}
            layout="vertical"
            onFinish={handleSubmit}
            requiredMark={false}
          >
            <Row gutter={24}>
              <Col xs={24} sm={12}>
                <Form.Item
                  label="姓名"
                  name="name"
                  rules={[{ required: true, message: '请输入姓名' }]}
                >
                  <Input
                    prefix={<UserOutlined />}
                    placeholder="请输入您的姓名"
                    size="large"
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12}>
                <Form.Item
                  label="手机号码"
                  name="phone"
                  rules={[{ validator: validatePhoneNumber }]}
                >
                  <Input
                    prefix={<PhoneOutlined />}
                    placeholder="请输入手机号码"
                    size="large"
                  />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={24}>
              <Col xs={24} sm={12}>
                <Form.Item
                  label="微信号"
                  name="wechat"
                  rules={[{ validator: validateWechatId }]}
                >
                  <Input
                    prefix={<WechatOutlined />}
                    placeholder="请输入微信号"
                    size="large"
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12}>
                <Form.Item
                  label="感兴趣的服务"
                  name="service"
                  rules={[{ required: true, message: '请选择服务项目' }]}
                >
                  <Select placeholder="请选择服务项目" size="large">
                    {services.map(service => (
                      <Option key={service.id} value={service.name}>
                        {service.name}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={24}>
              <Col xs={24} sm={12}>
                <Form.Item
                  label="预约日期"
                  name="date"
                  rules={[{ required: true, message: '请选择预约日期' }]}
                >
                  <DatePicker
                    style={{ width: '100%' }}
                    size="large"
                    placeholder="请选择预约日期"
                    disabledDate={current => {
                      return current && current.toDate() < new Date();
                    }}
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12}>
                <Form.Item
                  label="预约时间"
                  name="time"
                  rules={[{ required: true, message: '请选择预约时间' }]}
                >
                  <TimePicker
                    style={{ width: '100%' }}
                    size="large"
                    placeholder="请选择预约时间"
                    format="HH:mm"
                    minuteStep={30}
                  />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item label="留言" name="message">
              <TextArea
                placeholder="请输入您的需求或问题（选填）"
                rows={4}
                showCount
                maxLength={200}
              />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                size="large"
                block
              >
                提交预约
              </Button>
            </Form.Item>
          </StyledForm>

          <ContactInfo>
            <Title level={5} style={{ marginBottom: 16, color: '#2c3e50' }}>
              其他联系方式
            </Title>
            <ContactItem>
              <PhoneOutlined />
              <Text>电话：17634116147</Text>
            </ContactItem>
            <ContactItem>
              <WechatOutlined />
              <Text>微信：zhengshasha900708</Text>
            </ContactItem>
            <ContactItem>
              <CalendarOutlined />
              <Text>工作时间：周一至周日 9:00-18:00</Text>
            </ContactItem>
          </ContactInfo>
        </FormCard>
      </FormContainer>

      {/* Success Modal */}
      <Modal
        open={showSuccessModal}
        onCancel={() => setShowSuccessModal(false)}
        footer={null}
        width={500}
        centered
      >
        <Result
          status="success"
          icon={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
          title="预约提交成功！"
          subTitle={
            submissionData && (
              <div style={{ textAlign: 'left', marginTop: '20px' }}>
                <p>
                  <strong>预约编号：</strong>
                  {submissionData.id}
                </p>
                <p>
                  <strong>客户姓名：</strong>
                  {submissionData.customerName}
                </p>
                <p>
                  <strong>联系电话：</strong>
                  {submissionData.phone}
                </p>
                <p>
                  <strong>预约服务：</strong>
                  {submissionData.service}
                </p>
                <p>
                  <strong>预约时间：</strong>
                  {submissionData.preferredDate} {submissionData.preferredTime}
                </p>
                <p>
                  <strong>状态：</strong>
                  <span style={{ color: '#fa8c16' }}>
                    {submissionData.status === 'pending'
                      ? '待确认'
                      : submissionData.status === 'confirmed'
                        ? '已确认'
                        : '已取消'}
                  </span>
                </p>
              </div>
            )
          }
          extra={[
            <Button
              key="close"
              type="primary"
              onClick={() => setShowSuccessModal(false)}
            >
              关闭
            </Button>,
          ]}
        />
      </Modal>
    </>
  );
};

export default ContactForm;
