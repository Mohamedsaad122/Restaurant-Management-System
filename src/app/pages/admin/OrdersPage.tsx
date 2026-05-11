import { useState } from 'react';
import { Search, Filter, Eye, MoreVertical } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';

const orders = [
  {
    id: '#12345',
    customer: 'Ahmed Al-Mansoori',
    customerAr: 'أحمد المنصوري',
    items: 3,
    total: 89.99,
    status: 'preparing' as const,
    type: 'delivery' as const,
    time: '10:30 AM',
    date: '2026-05-03',
  },
  {
    id: '#12344',
    customer: 'Sarah Johnson',
    customerAr: 'سارة جونسون',
    items: 5,
    total: 124.50,
    status: 'ready' as const,
    type: 'dine-in' as const,
    time: '10:15 AM',
    date: '2026-05-03',
  },
  {
    id: '#12343',
    customer: 'Mohammed Ali',
    customerAr: 'محمد علي',
    items: 2,
    total: 74.99,
    status: 'completed' as const,
    type: 'delivery' as const,
    time: '09:45 AM',
    date: '2026-05-03',
  },
  {
    id: '#12342',
    customer: 'Emma Wilson',
    customerAr: 'إيما ويلسون',
    items: 6,
    total: 189.99,
    status: 'preparing' as const,
    type: 'delivery' as const,
    time: '09:30 AM',
    date: '2026-05-03',
  },
  {
    id: '#12341',
    customer: 'Omar Hassan',
    customerAr: 'عمر حسن',
    items: 4,
    total: 94.99,
    status: 'pending' as const,
    type: 'dine-in' as const,
    time: '09:15 AM',
    date: '2026-05-03',
  },
  {
    id: '#12340',
    customer: 'Fatima Al-Rashid',
    customerAr: 'فاطمة الراشد',
    items: 3,
    total: 112.50,
    status: 'ready' as const,
    type: 'delivery' as const,
    time: '09:00 AM',
    date: '2026-05-03',
  },
  {
    id: '#12339',
    customer: 'John Smith',
    customerAr: 'جون سميث',
    items: 2,
    total: 67.99,
    status: 'completed' as const,
    type: 'dine-in' as const,
    time: '08:45 AM',
    date: '2026-05-03',
  },
  {
    id: '#12338',
    customer: 'Layla Ahmed',
    customerAr: 'ليلى أحمد',
    items: 5,
    total: 143.75,
    status: 'cancelled' as const,
    type: 'delivery' as const,
    time: '08:30 AM',
    date: '2026-05-03',
  },
];

export function OrdersPage() {
  const { t, isRTL } = useLanguage();
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const statuses = ['all', 'pending', 'preparing', 'ready', 'completed', 'cancelled'];

  const filteredOrders = orders.filter(order => {
    const matchesStatus = selectedStatus === 'all' || order.status === selectedStatus;
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.customer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge>{t('status.pending')}</Badge>;
      case 'preparing':
        return <Badge variant="warning">{t('status.preparing')}</Badge>;
      case 'ready':
        return <Badge variant="success">{t('status.ready')}</Badge>;
      case 'completed':
        return <Badge variant="info">{t('status.completed')}</Badge>;
      case 'cancelled':
        return <Badge variant="danger">{t('status.cancelled')}</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">{t('admin.orders')}</h1>
          <p className="text-neutral-400">Manage and track all orders</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary">
            <Filter className="w-4 h-4 mr-2" />
            {t('common.filter')}
          </Button>
          <Button variant="secondary">
            {t('common.export')}
          </Button>
        </div>
      </div>

      <Card>
        <div className="mb-6">
          <div className="relative mb-4">
            <Search className={`absolute ${isRTL ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400`} />
            <input
              type="text"
              placeholder={t('common.search')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full ${isRTL ? 'pr-12 pl-4' : 'pl-12 pr-4'} py-3 rounded-lg bg-neutral-900 border border-neutral-700 text-white placeholder:text-neutral-500 focus:border-orange-500 focus:outline-none`}
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {statuses.map(status => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all capitalize ${
                  selectedStatus === status
                    ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white'
                    : 'bg-neutral-900 text-neutral-300 hover:bg-neutral-800'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-800">
                <th className={`${isRTL ? 'text-right' : 'text-left'} pb-4 font-semibold text-neutral-400`}>
                  Order ID
                </th>
                <th className={`${isRTL ? 'text-right' : 'text-left'} pb-4 font-semibold text-neutral-400`}>
                  {t('common.name')}
                </th>
                <th className={`${isRTL ? 'text-right' : 'text-left'} pb-4 font-semibold text-neutral-400`}>
                  Items
                </th>
                <th className={`${isRTL ? 'text-right' : 'text-left'} pb-4 font-semibold text-neutral-400`}>
                  Type
                </th>
                <th className={`${isRTL ? 'text-right' : 'text-left'} pb-4 font-semibold text-neutral-400`}>
                  {t('common.time')}
                </th>
                <th className={`${isRTL ? 'text-right' : 'text-left'} pb-4 font-semibold text-neutral-400`}>
                  Status
                </th>
                <th className={`${isRTL ? 'text-right' : 'text-left'} pb-4 font-semibold text-neutral-400`}>
                  {t('common.total')}
                </th>
                <th className={`${isRTL ? 'text-right' : 'text-left'} pb-4 font-semibold text-neutral-400`}>
                  {t('common.actions')}
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id} className="border-b border-neutral-800/50 hover:bg-neutral-900/30 transition-colors">
                  <td className="py-4">
                    <span className="font-semibold text-orange-500">{order.id}</span>
                  </td>
                  <td className="py-4">
                    {isRTL ? order.customerAr : order.customer}
                  </td>
                  <td className="py-4 text-neutral-400">
                    {order.items} items
                  </td>
                  <td className="py-4">
                    <span className="capitalize">{order.type}</span>
                  </td>
                  <td className="py-4 text-neutral-400">
                    {order.time}
                  </td>
                  <td className="py-4">
                    {getStatusBadge(order.status)}
                  </td>
                  <td className="py-4 font-bold">
                    ${order.total.toFixed(2)}
                  </td>
                  <td className="py-4">
                    <div className="flex gap-2">
                      <button className="p-2 hover:bg-neutral-800 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-neutral-800 rounded-lg transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-12 text-neutral-400">
            No orders found
          </div>
        )}
      </Card>
    </div>
  );
}
