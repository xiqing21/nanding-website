import { useState } from 'react';

export interface FormSubmission {
  id: string;
  customerName: string;
  phone: string;
  wechat: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
}

export interface FormSubmitResult {
  success: boolean;
  message: string;
  data?: FormSubmission;
}

export const useFormSubmission = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submitForm = async (
    formData: Omit<FormSubmission, 'id' | 'status' | 'createdAt' | 'updatedAt'>
  ): Promise<FormSubmitResult> => {
    setLoading(true);
    setError(null);

    try {
      // Generate a unique ID for the submission
      const id = `sub_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      const submission: FormSubmission = {
        id,
        ...formData,
        status: 'pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      // Store in localStorage for persistence
      const existingSubmissions = getStoredSubmissions();
      const updatedSubmissions = [...existingSubmissions, submission];
      localStorage.setItem(
        'form_submissions',
        JSON.stringify(updatedSubmissions)
      );

      // Send notification (in a real app, this would send email/SMS)
      await sendNotification(submission);

      return {
        success: true,
        message: '预约提交成功！我们会尽快与您联系。',
        data: submission,
      };
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : '提交失败，请稍后重试。';
      setError(errorMessage);

      return {
        success: false,
        message: errorMessage,
      };
    } finally {
      setLoading(false);
    }
  };

  const getStoredSubmissions = (): FormSubmission[] => {
    if (typeof window === 'undefined') return [];

    try {
      const stored = localStorage.getItem('form_submissions');
      return stored ? JSON.parse(stored) : [];
    } catch (err) {
      console.error('Error reading stored submissions:', err);
      return [];
    }
  };

  const updateSubmissionStatus = (
    id: string,
    status: FormSubmission['status']
  ): boolean => {
    try {
      const submissions = getStoredSubmissions();
      const updatedSubmissions = submissions.map(sub =>
        sub.id === id
          ? { ...sub, status, updatedAt: new Date().toISOString() }
          : sub
      );
      localStorage.setItem(
        'form_submissions',
        JSON.stringify(updatedSubmissions)
      );
      return true;
    } catch (err) {
      console.error('Error updating submission status:', err);
      return false;
    }
  };

  const deleteSubmission = (id: string): boolean => {
    try {
      const submissions = getStoredSubmissions();
      const updatedSubmissions = submissions.filter(sub => sub.id !== id);
      localStorage.setItem(
        'form_submissions',
        JSON.stringify(updatedSubmissions)
      );
      return true;
    } catch (err) {
      console.error('Error deleting submission:', err);
      return false;
    }
  };

  const sendNotification = async (
    submission: FormSubmission
  ): Promise<void> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // In a real application, this would:
    // 1. Send email to admin
    // 2. Send SMS notification
    // 3. Add to CRM system
    // 4. Send confirmation to customer

    console.log('New form submission:', submission);

    // Store notification in localStorage for demo purposes
    const notifications = JSON.parse(
      localStorage.getItem('notifications') || '[]'
    );
    notifications.push({
      id: `notif_${Date.now()}`,
      type: 'new_submission',
      message: `新预约: ${submission.customerName} - ${submission.service}`,
      submissionId: submission.id,
      timestamp: new Date().toISOString(),
      read: false,
    });
    localStorage.setItem('notifications', JSON.stringify(notifications));
  };

  const getNotifications = () => {
    if (typeof window === 'undefined') return [];

    try {
      const notifications = JSON.parse(
        localStorage.getItem('notifications') || '[]'
      );
      return notifications.sort(
        (a: any, b: any) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      );
    } catch (err) {
      console.error('Error reading notifications:', err);
      return [];
    }
  };

  const markNotificationAsRead = (id: string): boolean => {
    try {
      const notifications = JSON.parse(
        localStorage.getItem('notifications') || '[]'
      );
      const updatedNotifications = notifications.map((notif: any) =>
        notif.id === id ? { ...notif, read: true } : notif
      );
      localStorage.setItem(
        'notifications',
        JSON.stringify(updatedNotifications)
      );
      return true;
    } catch (err) {
      console.error('Error marking notification as read:', err);
      return false;
    }
  };

  return {
    loading,
    error,
    submitForm,
    getStoredSubmissions,
    updateSubmissionStatus,
    deleteSubmission,
    getNotifications,
    markNotificationAsRead,
  };
};

export const validateForm = (
  data: any
): { isValid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {};

  if (!data.name?.trim()) {
    errors.name = '请输入姓名';
  }

  if (!data.phone?.trim()) {
    errors.phone = '请输入手机号码';
  } else if (!/^1[3-9]\d{9}$/.test(data.phone)) {
    errors.phone = '请输入正确的手机号码';
  }

  if (!data.wechat?.trim()) {
    errors.wechat = '请输入微信号';
  } else if (!/^[a-zA-Z0-9_-]{6,20}$/.test(data.wechat)) {
    errors.wechat = '请输入正确的微信号';
  }

  if (!data.service?.trim()) {
    errors.service = '请选择服务项目';
  }

  if (!data.preferredDate) {
    errors.preferredDate = '请选择预约日期';
  }

  if (!data.preferredTime) {
    errors.preferredTime = '请选择预约时间';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const exportSubmissions = (submissions: FormSubmission[]): string => {
  const csvHeaders = [
    'ID',
    '客户姓名',
    '手机号码',
    '微信号',
    '服务项目',
    '预约日期',
    '预约时间',
    '留言',
    '状态',
    '创建时间',
    '更新时间',
  ];

  const csvRows = submissions.map(sub => [
    sub.id,
    sub.customerName,
    sub.phone,
    sub.wechat,
    sub.service,
    sub.preferredDate,
    sub.preferredTime,
    sub.message || '',
    sub.status,
    sub.createdAt,
    sub.updatedAt,
  ]);

  const csvContent = [csvHeaders, ...csvRows]
    .map(row => row.map(cell => `"${cell}"`).join(','))
    .join('\n');

  return '\ufeff' + csvContent; // Add BOM for UTF-8
};

export const downloadCSV = (data: string, filename: string): void => {
  const blob = new Blob([data], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');

  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};
