import { DollarSign, ShoppingBag, Users, Calendar, TrendingUp, Clock } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const revenueData = [
  { month: 'Jan', revenue: 45000 },
  { month: 'Feb', revenue: 52000 },
  { month: 'Mar', revenue: 48000 },
  { month: 'Apr', revenue: 61000 },
  { month: 'May', revenue: 71000 },
  { month: 'Jun', revenue: 68000 },
];

const ordersData = [
  { day: 'Mon', orders: 45 },
  { day: 'Tue', orders: 52 },
  { day: 'Wed', orders: 48 },
  { day: 'Thu', orders: 61 },
  { day: 'Fri', orders: 75 },
  { day: 'Sat', orders: 88 },
  { day: 'Sun', orders: 72 },
];

const recentOrders = [
  { id: '#12345', customer: 'Ahmed Al-Mansoori', total: 89.99, status: 'preparing' as const, time: '5 mins ago' },
  { id: '#12344', customer: 'Sarah Johnson', total: 124.50, status: 'ready' as const, time: '12 mins ago' },
  { id: '#12343', customer: 'Mohammed Ali', total: 74.99, status: 'completed' as const, time: '25 mins ago' },
  { id: '#12342', customer: 'Emma Wilson', total: 189.99, status: 'preparing' as const, time: '32 mins ago' },
  { id: '#12341', customer: 'Omar Hassan', total: 94.99, status: 'ready' as const, time: '45 mins ago' },
];

const topDishes = [
  { name: 'Mixed Grill Special', nameAr: 'مشاوي مشكلة سبيشال', orders: 156, revenue: 18719.44 },
  { name: 'Premium Ribeye Steak', nameAr: 'ستيك ريب آي فاخر', orders: 142, revenue: 12778.58 },
  { name: 'Lamb Chops', nameAr: 'ريش خروف', orders: 128, revenue: 12158.72 },
  { name: 'BBQ Ribs Platter', nameAr: 'طبق أضلاع مشوية', orders: 119, revenue: 8923.81 },
];

export function DashboardPage() {
  const { t, isRTL } = useLanguage();

  const stats = [
    {
      icon: DollarSign,
      label: t('stats.revenue'),
      value: '$68,450',
      change: '+12.5%',
      trend: 'up' as const,
      color: 'text-green-400',
    },
    {
      icon: ShoppingBag,
      label: t('stats.orders'),
      value: '1,284',
      change: '+8.2%',
      trend: 'up' as const,
      color: 'text-blue-400',
    },
    {
      icon: Users,
      label: t('stats.customers'),
      value: '892',
      change: '+15.3%',
      trend: 'up' as const,
      color: 'text-purple-400',
    },
    {
      icon: Calendar,
      label: t('stats.reservations'),
      value: '156',
      change: '-3.1%',
      trend: 'down' as const,
      color: 'text-orange-400',
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'preparing':
        return <Badge variant="warning">{t('status.preparing')}</Badge>;
      case 'ready':
        return <Badge variant="success">{t('status.ready')}</Badge>;
      case 'completed':
        return <Badge variant="info">{t('status.completed')}</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:border-neutral-700 transition-colors">
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-lg bg-neutral-900 ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className={`flex items-center gap-1 text-sm ${
                stat.trend === 'up' ? 'text-green-400' : 'text-red-400'
              }`}>
                <TrendingUp className={`w-4 h-4 ${stat.trend === 'down' ? 'rotate-180' : ''}`} />
                {stat.change}
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">{stat.value}</div>
            <div className="text-sm text-neutral-400">{stat.label}</div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-bold mb-6">Revenue Overview</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
              <XAxis dataKey="month" stroke="#737373" />
              <YAxis stroke="#737373" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#171717',
                  border: '1px solid #262626',
                  borderRadius: '8px',
                }}
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#f97316"
                strokeWidth={2}
                dot={{ fill: '#f97316' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h2 className="text-xl font-bold mb-6">Weekly Orders</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={ordersData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
              <XAxis dataKey="day" stroke="#737373" />
              <YAxis stroke="#737373" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#171717',
                  border: '1px solid #262626',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="orders" fill="#f97316" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Recent Orders</h2>
            <Clock className="w-5 h-5 text-neutral-400" />
          </div>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between p-4 bg-neutral-900/50 rounded-lg hover:bg-neutral-900 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-semibold">{order.id}</span>
                    {getStatusBadge(order.status)}
                  </div>
                  <div className="text-sm text-neutral-400">{order.customer}</div>
                  <div className="text-xs text-neutral-500">{order.time}</div>
                </div>
                <div className="text-lg font-bold text-orange-500">
                  ${order.total.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-bold mb-6">Top Dishes</h2>
          <div className="space-y-4">
            {topDishes.map((dish, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-600 to-red-600 rounded-lg flex items-center justify-center font-bold">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <div className="font-semibold">
                    {isRTL ? dish.nameAr : dish.name}
                  </div>
                  <div className="text-sm text-neutral-400">
                    {dish.orders} orders
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-orange-500">
                    ${dish.revenue.toLocaleString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
