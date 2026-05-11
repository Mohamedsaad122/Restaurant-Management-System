import { useState } from 'react';
import { Calendar, Clock, Users } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { motion } from 'motion/react';
import { toast } from 'sonner';

const tables = [
  { id: 1, seats: 2, status: 'available' as const, position: { x: 20, y: 20 } },
  { id: 2, seats: 2, status: 'available' as const, position: { x: 60, y: 20 } },
  { id: 3, seats: 4, status: 'reserved' as const, position: { x: 20, y: 45 } },
  { id: 4, seats: 4, status: 'available' as const, position: { x: 60, y: 45 } },
  { id: 5, seats: 6, status: 'occupied' as const, position: { x: 20, y: 70 } },
  { id: 6, seats: 6, status: 'available' as const, position: { x: 60, y: 70 } },
  { id: 7, seats: 8, status: 'available' as const, position: { x: 40, y: 60 } },
];

export function ReservationPage() {
  const { t, isRTL } = useLanguage();
  const [selectedTable, setSelectedTable] = useState<number | null>(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState('2');

  const handleReservation = () => {
    if (!selectedTable || !date || !time) {
      toast.error(isRTL ? 'يرجى ملء جميع الحقول' : 'Please fill all fields');
      return;
    }
    toast.success(isRTL ? 'تم تأكيد الحجز' : 'Reservation confirmed');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-500/20 border-green-500 hover:bg-green-500/30';
      case 'reserved':
        return 'bg-yellow-500/20 border-yellow-500';
      case 'occupied':
        return 'bg-red-500/20 border-red-500';
      default:
        return 'bg-neutral-800 border-neutral-700';
    }
  };

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">{t('reservation.title')}</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <h2 className="text-xl font-bold mb-6">Select Table</h2>

            <div className="relative aspect-square bg-neutral-950 rounded-lg border border-neutral-800 p-4 mb-6">
              {tables.map((table) => (
                <motion.button
                  key={table.id}
                  onClick={() => table.status === 'available' && setSelectedTable(table.id)}
                  disabled={table.status !== 'available'}
                  className={`absolute w-20 h-20 rounded-lg border-2 flex flex-col items-center justify-center transition-all ${getStatusColor(table.status)} ${
                    selectedTable === table.id ? 'ring-4 ring-orange-500' : ''
                  }`}
                  style={{
                    left: `${table.position.x}%`,
                    top: `${table.position.y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  whileHover={table.status === 'available' ? { scale: 1.05 } : {}}
                  whileTap={table.status === 'available' ? { scale: 0.95 } : {}}
                >
                  <span className="text-xs font-bold">T{table.id}</span>
                  <span className="text-xs text-neutral-400">{table.seats} seats</span>
                </motion.button>
              ))}
            </div>

            <div className="flex gap-4 flex-wrap">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-green-500/20 border border-green-500" />
                <span className="text-sm text-neutral-400">{t('reservation.available')}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-yellow-500/20 border border-yellow-500" />
                <span className="text-sm text-neutral-400">{t('reservation.reserved')}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-red-500/20 border border-red-500" />
                <span className="text-sm text-neutral-400">{t('reservation.occupied')}</span>
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="text-xl font-bold mb-6">Reservation Details</h2>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-neutral-300 mb-2">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  {t('reservation.selectDate')}
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-2.5 rounded-lg bg-neutral-900 border border-neutral-700 text-white focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-300 mb-2">
                  <Clock className="w-4 h-4 inline mr-2" />
                  {t('reservation.selectTime')}
                </label>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg bg-neutral-900 border border-neutral-700 text-white focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-300 mb-2">
                  <Users className="w-4 h-4 inline mr-2" />
                  {t('reservation.guests')}
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg bg-neutral-900 border border-neutral-700 text-white focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                </select>
              </div>

              {selectedTable && (
                <div className="p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
                  <div className="text-sm text-neutral-400 mb-1">Selected Table</div>
                  <div className="font-bold">
                    Table {selectedTable} - {tables.find(t => t.id === selectedTable)?.seats} seats
                  </div>
                </div>
              )}
            </div>

            <Button
              size="lg"
              className="w-full"
              onClick={handleReservation}
              disabled={!selectedTable || !date || !time}
            >
              {t('reservation.confirm')}
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
