export const CONTACT_INFO = {
  phone: '17634116147',
  wechat: 'zhengshasha900708',
  email: 'contact@nanding.com',
  address: '山西省太原市小店区南中环街200号',
  workingHours: '周一至周日 9:00-18:00',
};

export const NAVIGATION_ITEMS = [
  { id: 'home', label: '首页', path: '/' },
  { id: 'about', label: '关于我们', path: '/about' },
  { id: 'services', label: '服务项目', path: '/services' },
  { id: 'environment', label: '环境展示', path: '/environment' },
  { id: 'team', label: '专家团队', path: '/team' },
  { id: 'testimonials', label: '客户案例', path: '/testimonials' },
  { id: 'contact', label: '联系我们', path: '/contact' },
];

export const SERVICE_CATEGORIES = [
  { id: 'basic', label: '基础护理', color: '#4CAF50' },
  { id: 'premium', label: '高级护理', color: '#2196F3' },
  { id: 'vip', label: 'VIP定制', color: '#FF9800' },
];

export const SOCIAL_LINKS = [
  { id: 'wechat', label: '微信', icon: 'wechat', url: '#' },
  {
    id: 'phone',
    label: '电话',
    icon: 'phone',
    url: `tel:${CONTACT_INFO.phone}`,
  },
  {
    id: 'email',
    label: '邮箱',
    icon: 'mail',
    url: `mailto:${CONTACT_INFO.email}`,
  },
];
