import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { motion } from 'motion/react';

export function CartPage() {
  const { t, isRTL } = useLanguage();
  const { items, updateQuantity, removeItem, total } = useCart();

  const deliveryFee = 5.99;
  const finalTotal = total + deliveryFee;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-black text-white pt-24 pb-12 px-4">
        <div className="max-w-4xl mx-auto text-center py-20">
          <ShoppingBag className="w-24 h-24 text-neutral-700 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">{t('cart.empty')}</h2>
          <Link to="/menu">
            <Button size="lg">Browse Menu</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">{t('cart.title')}</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card>
                  <div className="flex gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 rounded-lg object-cover"
                    />

                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-lg">
                            {isRTL ? item.nameAr : item.name}
                          </h3>
                          <div className="text-orange-500 font-bold">
                            ${item.price.toFixed(2)}
                          </div>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-2 hover:bg-neutral-800 rounded-lg transition-colors text-red-400"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-neutral-800 rounded transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-neutral-800 rounded transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                        <span className={`${isRTL ? 'mr-auto' : 'ml-auto'} font-semibold`}>
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <div>
            <Card className="sticky top-24">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-neutral-400">
                  <span>{t('cart.subtotal')}</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>{t('cart.delivery')}</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="h-px bg-neutral-800" />
                <div className="flex justify-between text-lg font-bold">
                  <span>{t('cart.total')}</span>
                  <span className="text-orange-500">${finalTotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="mb-4">
                <input
                  type="text"
                  placeholder={t('cart.promoCode')}
                  className="w-full px-4 py-2 rounded-lg bg-neutral-900 border border-neutral-700 text-white placeholder:text-neutral-500 focus:border-orange-500 focus:outline-none mb-2"
                />
                <Button variant="secondary" className="w-full">
                  {t('cart.apply')}
                </Button>
              </div>

              <Link to="/checkout">
                <Button size="lg" className="w-full">
                  {t('cart.checkout')}
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
