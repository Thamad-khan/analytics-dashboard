// Mock data for the dashboard

export const salesData = [
  { month: 'Jan', sales: 4000, revenue: 2400, users: 2400 },
  { month: 'Feb', sales: 3000, revenue: 1398, users: 2210 },
  { month: 'Mar', sales: 2000, revenue: 9800, users: 2290 },
  { month: 'Apr', sales: 2780, revenue: 3908, users: 2000 },
  { month: 'May', sales: 1890, revenue: 4800, users: 2181 },
  { month: 'Jun', sales: 2390, revenue: 3800, users: 2500 },
  { month: 'Jul', sales: 3490, revenue: 4300, users: 2100 },
];

export const revenueData = [
  { month: 'Jan', current: 4000, previous: 3200 },
  { month: 'Feb', current: 4500, previous: 3800 },
  { month: 'Mar', current: 5200, previous: 4100 },
  { month: 'Apr', current: 4800, previous: 4400 },
  { month: 'May', current: 5800, previous: 4900 },
  { month: 'Jun', current: 6200, previous: 5200 },
];

export const userDistribution = [
  { name: 'Desktop', value: 45, color: '#3B82F6' },
  { name: 'Mobile', value: 38, color: '#10B981' },
  { name: 'Tablet', value: 17, color: '#F59E0B' },
];

export const customersData = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@example.com',
    country: 'United States',
    amount: 2458.00,
    status: 'active'
  },
  {
    id: 2,
    name: 'Sarah Smith',
    email: 'sarah.smith@example.com',
    country: 'United Kingdom',
    amount: 1899.50,
    status: 'active'
  },
  {
    id: 3,
    name: 'Michael Johnson',
    email: 'michael.j@example.com',
    country: 'Canada',
    amount: 3250.75,
    status: 'pending'
  },
  {
    id: 4,
    name: 'Emma Wilson',
    email: 'emma.wilson@example.com',
    country: 'Australia',
    amount: 1750.00,
    status: 'active'
  },
  {
    id: 5,
    name: 'David Brown',
    email: 'david.brown@example.com',
    country: 'Germany',
    amount: 2100.25,
    status: 'cancelled'
  },
  {
    id: 6,
    name: 'Lisa Garcia',
    email: 'lisa.garcia@example.com',
    country: 'Spain',
    amount: 2890.00,
    status: 'active'
  },
  {
    id: 7,
    name: 'James Taylor',
    email: 'james.t@example.com',
    country: 'France',
    amount: 1560.80,
    status: 'pending'
  },
  {
    id: 8,
    name: 'Jennifer Lee',
    email: 'jennifer.lee@example.com',
    country: 'Japan',
    amount: 3120.00,
    status: 'active'
  },
  {
    id: 9,
    name: 'Robert Martinez',
    email: 'robert.m@example.com',
    country: 'Mexico',
    amount: 1890.50,
    status: 'active'
  },
  {
    id: 10,
    name: 'Maria Rodriguez',
    email: 'maria.r@example.com',
    country: 'Brazil',
    amount: 2450.00,
    status: 'cancelled'
  },
];

export const kpiData = {
  revenue: {
    value: 45320,
    growth: 12.5,
    previousValue: 40284
  },
  users: {
    value: 8549,
    growth: 8.2,
    previousValue: 7899
  },
  sales: {
    value: 2456,
    growth: -4.3,
    previousValue: 2567
  },
  conversion: {
    value: 3.48,
    growth: 2.1,
    previousValue: 3.41
  }
};
