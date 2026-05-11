import { TrendingUp, DollarSign, ShoppingBag, Users } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Card } from '../../components/Card';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const revenueData = [
  { month: 'Jan', revenue: 45000, orders: 456, customers: 312 },
  { month: 'Feb', revenue: 52000, orders: 523, customers: 389 },
  { month: 'Mar', revenue: 48000, orders: 487, customers: 356 },
  { month: 'Apr', revenue: 61000, orders: 612, customers: 445 },
  { month: 'May', revenue: 71000, orders: 723, customers: 521 },
  { month: 'Jun', revenue: 68000, orders: 689, customers: 498 },
];

const peakHoursData = [
  { hour: '9 AM', orders: 12 },
  { hour: '10 AM', orders: 28 },
  { hour: '11 AM', orders: 45 },
  { hour: '12 PM', orders: 78 },
  { hour: '1 PM', orders: 92 },
  { hour: '2 PM', orders: 65 },
  { hour: '3 PM', orders: 34 },
  { hour: '4 PM', orders: 28 },
  { hour: '5 PM', orders: 41 },
  { hour: '6 PM', orders: 67 },
  { hour: '7 PM', orders: 89 },
  { hour: '8 PM', orders: 95 },
  { hour: '9 PM', orders: 71 },
];

const categoryData = [
  { name: 'Steaks', value: 3245, color: '#f97316' },
  { name: 'BBQ', value: 2856, color: '#dc2626' },
  { name: 'Grills', value: 4123, color: '#ea580c' },
  { name: 'Burgers', value: 1678, color: '#fb923c' },
  { name: 'Sides', value: 1234, color: '#fdba74' },
];

export function AnalyticsPage() {
  const { t } = useLanguage();

  const stats = [
    {
      icon: DollarSign,
      label: 'Total Revenue',
      value: '$345,000',
      change: '+23.5%',
      period: 'vs last 6 months',
    },
    {
      icon: ShoppingBag,
      label: 'Total Orders',
      value: '3,490',
      change: '+18.2%',
      period: 'vs last 6 months',
    },
    {
      icon: Users,
      label: 'Active Customers',
      value: '2,521',
      change: '+31.4%',
      period: 'vs last 6 months',
    },
    {
      icon: TrendingUp,
      label: 'Avg Order Value',
      value: '$98.85',
      change: '+4.3%',
      period: 'vs last 6 months',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">{t('admin.analytics')}</h1>
        <p className="text-neutral-400">Comprehensive business insights and metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index}>
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-lg bg-gradient-to-br from-orange-600 to-red-600">
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-sm text-green-400">{stat.change}</div>
            </div>
            <div className="text-3xl font-bold mb-1">{stat.value}</div>
            <div className="text-sm text-neutral-400">{stat.label}</div>
            <div className="text-xs text-neutral-500 mt-1">{stat.period}</div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-bold mb-6">Revenue Trends</h2>
          <ResponsiveContainer width="100%" height={350}>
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
              <Legend />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#f97316"
                strokeWidth={2}
                name="Revenue ($)"
              />
              <Line
                type="monotone"
                dataKey="orders"
                stroke="#3b82f6"
                strokeWidth={2}
                name="Orders"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h2 className="text-xl font-bold mb-6">Peak Hours Analysis</h2>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={peakHoursData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
              <XAxis dataKey="hour" stroke="#737373" angle={-45} textAnchor="end" height={80} />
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
          <h2 className="text-xl font-bold mb-6">Orders by Category</h2>
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#171717',
                  border: '1px solid #262626',
                  borderRadius: '8px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h2 className="text-xl font-bold mb-6">Customer Growth</h2>
          <ResponsiveContainer width="100%" height={350}>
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
                dataKey="customers"
                stroke="#10b981"
                strokeWidth={3}
                dot={{ fill: '#10b981', r: 6 }}
                name="New Customers"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}
