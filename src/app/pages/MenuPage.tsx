import { useState } from 'react';
import { Search, Plus, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { toast } from 'sonner';
import { motion } from 'motion/react';

const menuItems = [
  {
    id: '1',
    name: 'Premium Ribeye Steak',
    nameAr: 'ستيك ريب آي فاخر',
    description: 'Prime aged beef with herbs',
    descriptionAr: 'لحم بقري ممتاز متبل بالأعشاب',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=500&q=80',
    category: 'Steaks',
    rating: 4.9,
  },
  {
    id: '2',
    name: 'BBQ Ribs Platter',
    nameAr: 'طبق أضلاع مشوية',
    description: 'Tender ribs with signature sauce',
    descriptionAr: 'أضلاع طرية مع صلصة مميزة',
    price: 74.99,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80',
    category: 'BBQ',
    rating: 4.8,
  },
  {
    id: '3',
    name: 'Mixed Grill Special',
    nameAr: 'مشاوي مشكلة سبيشال',
    description: 'Assorted grilled meats',
    descriptionAr: 'تشكيلة من اللحوم المشوية',
    price: 119.99,
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&q=80',
    category: 'Grills',
    rating: 5.0,
  },
  {
    id: '4',
    name: 'Lamb Chops',
    nameAr: 'ريش خروف',
    description: 'Grilled to perfection',
    descriptionAr: 'مشوية للكمال',
    price: 94.99,
    image: 'https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?w=500&q=80',
    category: 'Grills',
    rating: 4.7,
  },
  {
    id: '5',
    name: 'Smoked Brisket',
    nameAr: 'لحم برسكت مدخن',
    description: 'Slow-smoked for 12 hours',
    descriptionAr: 'مدخن ببطء لمدة 12 ساعة',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=500&q=80',
    category: 'BBQ',
    rating: 4.9,
  },
  {
    id: '6',
    name: 'Wagyu Burger',
    nameAr: 'برجر واغيو',
    description: 'Premium wagyu beef patty',
    descriptionAr: 'فطيرة لحم واغيو فاخرة',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80',
    category: 'Burgers',
    rating: 4.8,
  },
  {
    id: '7',
    name: 'Grilled Chicken',
    nameAr: 'دجاج مشوي',
    description: 'Marinated whole chicken',
    descriptionAr: 'دجاج كامل متبل',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=500&q=80',
    category: 'Grills',
    rating: 4.6,
  },
  {
    id: '8',
    name: 'Caesar Salad',
    nameAr: 'سلطة سيزر',
    description: 'Fresh romaine with parmesan',
    descriptionAr: 'خس طازج مع بارميزان',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500&q=80',
    category: 'Sides',
    rating: 4.5,
  },
];

const categories = ['All', 'Steaks', 'BBQ', 'Grills', 'Burgers', 'Sides'];

export function MenuPage() {
  const { t, isRTL } = useLanguage();
  const { addItem } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.nameAr.includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (item: typeof menuItems[0]) => {
    addItem({
      id: item.id,
      name: item.name,
      nameAr: item.nameAr,
      price: item.price,
      quantity: 1,
      image: item.image,
    });
    toast.success(isRTL ? 'تمت الإضافة إلى السلة' : 'Added to cart');
  };

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">{t('nav.menu')}</h1>

          <div className="relative mb-6">
            <Search className={`absolute ${isRTL ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400`} />
            <input
              type="text"
              placeholder={t('menu.search')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full ${isRTL ? 'pr-12 pl-4' : 'pl-12 pr-4'} py-3 rounded-lg bg-neutral-900 border border-neutral-700 text-white placeholder:text-neutral-500 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20`}
            />
          </div>

          <div className="flex gap-3 overflow-x-auto pb-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white'
                    : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="group h-full flex flex-col">
                <div className="aspect-square rounded-lg overflow-hidden mb-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-lg">
                      {isRTL ? item.nameAr : item.name}
                    </h3>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                      <span className="text-sm">{item.rating}</span>
                    </div>
                  </div>

                  <p className="text-neutral-400 text-sm mb-4">
                    {isRTL ? item.descriptionAr : item.description}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-orange-500">
                    ${item.price}
                  </div>
                  <Button
                    size="sm"
                    onClick={() => handleAddToCart(item)}
                    className="gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    {t('menu.addToCart')}
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20 text-neutral-400">
            No items found
          </div>
        )}
      </div>
    </div>
  );
}
