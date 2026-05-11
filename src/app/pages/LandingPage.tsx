import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, Clock, Users, TrendingUp, ChefHat, Flame } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

export function LandingPage() {
  const { t, isRTL } = useLanguage();

  const featuredDishes = [
    {
      id: '1',
      name: 'Premium Ribeye Steak',
      nameAr: 'ستيك ريب آي فاخر',
      price: 89.99,
      image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=500&q=80',
      rating: 4.9,
    },
    {
      id: '2',
      name: 'BBQ Ribs Platter',
      nameAr: 'طبق أضلاع مشوية',
      price: 74.99,
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80',
      rating: 4.8,
    },
    {
      id: '3',
      name: 'Mixed Grill Special',
      nameAr: 'مشاوي مشكلة سبيشال',
      price: 119.99,
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&q=80',
      rating: 5.0,
    },
    {
      id: '4',
      name: 'Lamb Chops',
      nameAr: 'ريش خروف',
      price: 94.99,
      image: 'https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?w=500&q=80',
      rating: 4.7,
    },
  ];

  const categories = [
    { name: 'Steaks', nameAr: 'ستيك', icon: '🥩', count: 12 },
    { name: 'BBQ', nameAr: 'باربيكيو', icon: '🍖', count: 18 },
    { name: 'Grills', nameAr: 'مشاوي', icon: '🔥', count: 24 },
    { name: 'Burgers', nameAr: 'برجر', icon: '🍔', count: 8 },
    { name: 'Sides', nameAr: 'أطباق جانبية', icon: '🥗', count: 15 },
    { name: 'Desserts', nameAr: 'حلويات', icon: '🍰', count: 10 },
  ];

  const stats = [
    { icon: Users, value: '50K+', label: 'Happy Customers', labelAr: 'عميل سعيد' },
    { icon: ChefHat, value: '100+', label: 'Menu Items', labelAr: 'عنصر قائمة' },
    { icon: Star, value: '4.9', label: 'Average Rating', labelAr: 'متوسط التقييم' },
    { icon: TrendingUp, value: '98%', label: 'Satisfaction', labelAr: 'رضا العملاء' },
  ];

  const testimonials = [
    {
      name: 'Ahmed Al-Mansoori',
      nameAr: 'أحمد المنصوري',
      comment: 'Best BBQ in town! The quality of meat is exceptional.',
      commentAr: 'أفضل باربيكيو في المدينة! جودة اللحم استثنائية.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    },
    {
      name: 'Sarah Johnson',
      nameAr: 'سارة جونسون',
      comment: 'Amazing experience! The ambiance and food are top-notch.',
      commentAr: 'تجربة رائعة! الأجواء والطعام من الدرجة الأولى.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    },
    {
      name: 'Mohammed Ali',
      nameAr: 'محمد علي',
      comment: 'Perfect for family gatherings. Highly recommended!',
      commentAr: 'مثالي للتجمعات العائلية. أنصح به بشدة!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black z-10" />
        <img
          src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1920&q=80"
          alt="BBQ Background"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              {t('hero.title')}
            </h1>
            <p className="text-xl md:text-2xl text-neutral-300 mb-8">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/menu">
                <Button size="lg" className="w-full sm:w-auto">
                  <Flame className="w-5 h-5 mr-2" />
                  {t('hero.orderNow')}
                </Button>
              </Link>
              <Link to="/reservations">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                  <Clock className="w-5 h-5 mr-2" />
                  {t('hero.reserveTable')}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent z-10" />
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center">
                  <stat.icon className="w-10 h-10 text-orange-500 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-neutral-400">
                    {isRTL ? stat.labelAr : stat.label}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="mb-16">
            <h2 className="text-4xl font-bold mb-4 text-center">{t('featured.title')}</h2>
            <p className="text-neutral-400 text-center mb-12">
              Handpicked premium selections
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredDishes.map((dish, index) => (
                <motion.div
                  key={dish.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link to="/menu">
                    <Card className="group cursor-pointer hover:border-orange-500/50 transition-all">
                      <div className="aspect-square rounded-lg overflow-hidden mb-4">
                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold">
                          {isRTL ? dish.nameAr : dish.name}
                        </h3>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                          <span className="text-sm">{dish.rating}</span>
                        </div>
                      </div>
                      <div className="text-xl font-bold text-orange-500">
                        ${dish.price}
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-4xl font-bold mb-12 text-center">{t('categories.title')}</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((category, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <Link to="/menu">
                    <Card className="text-center cursor-pointer hover:border-orange-500/50 transition-all">
                      <div className="text-4xl mb-3">{category.icon}</div>
                      <div className="font-semibold mb-1">
                        {isRTL ? category.nameAr : category.name}
                      </div>
                      <div className="text-sm text-neutral-400">{category.count} items</div>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-4xl font-bold mb-12 text-center">{t('testimonials.title')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card variant="glass">
                    <div className="flex items-center gap-4 mb-4">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <div className="font-semibold">
                          {isRTL ? testimonial.nameAr : testimonial.name}
                        </div>
                        <div className="flex gap-1">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star
                              key={i}
                              className="w-4 h-4 fill-yellow-500 text-yellow-500"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-neutral-300">
                      {isRTL ? testimonial.commentAr : testimonial.comment}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-neutral-950 border-t border-neutral-800 py-12 px-4">
        <div className="max-w-7xl mx-auto text-center text-neutral-400">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Flame className="w-6 h-6 text-orange-500" />
            <span className="text-xl font-bold text-white">BBQ & Grill</span>
          </div>
          <p>© 2026 BBQ & Grill. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
