import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  en: {
    'nav.home': 'Home',
    'nav.menu': 'Menu',
    'nav.reservations': 'Reservations',
    'nav.about': 'About Us',
    'nav.contact': 'Contact',
    'nav.login': 'Login',
    'nav.signup': 'Sign Up',
    'nav.cart': 'Cart',
    'nav.orders': 'My Orders',

    'hero.title': 'Premium BBQ & Grill Experience',
    'hero.subtitle': 'Authentic flavors, premium meats, unforgettable moments',
    'hero.orderNow': 'Order Now',
    'hero.reserveTable': 'Reserve Table',

    'featured.title': 'Featured Dishes',
    'categories.title': 'Categories',
    'offers.title': 'Special Offers',
    'testimonials.title': 'What Our Customers Say',

    'menu.search': 'Search menu...',
    'menu.filters': 'Filters',
    'menu.addToCart': 'Add to Cart',
    'menu.viewDetails': 'View Details',

    'cart.title': 'Shopping Cart',
    'cart.empty': 'Your cart is empty',
    'cart.subtotal': 'Subtotal',
    'cart.delivery': 'Delivery',
    'cart.total': 'Total',
    'cart.checkout': 'Proceed to Checkout',
    'cart.promoCode': 'Promo Code',
    'cart.apply': 'Apply',

    'checkout.title': 'Checkout',
    'checkout.delivery': 'Delivery',
    'checkout.dineIn': 'Dine In',
    'checkout.address': 'Delivery Address',
    'checkout.payment': 'Payment Method',
    'checkout.placeOrder': 'Place Order',

    'reservation.title': 'Table Reservation',
    'reservation.selectDate': 'Select Date',
    'reservation.selectTime': 'Select Time',
    'reservation.guests': 'Number of Guests',
    'reservation.available': 'Available',
    'reservation.reserved': 'Reserved',
    'reservation.occupied': 'Occupied',
    'reservation.confirm': 'Confirm Reservation',

    'tracking.title': 'Order Tracking',
    'tracking.pending': 'Order Pending',
    'tracking.preparing': 'Preparing',
    'tracking.ready': 'Ready',
    'tracking.outForDelivery': 'Out for Delivery',
    'tracking.delivered': 'Delivered',

    'auth.login': 'Login',
    'auth.register': 'Register',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.forgotPassword': 'Forgot Password?',
    'auth.dontHaveAccount': "Don't have an account?",
    'auth.haveAccount': 'Already have an account?',

    'admin.dashboard': 'Dashboard',
    'admin.orders': 'Orders',
    'admin.reservations': 'Reservations',
    'admin.menu': 'Menu Management',
    'admin.categories': 'Categories',
    'admin.customers': 'Customers',
    'admin.drivers': 'Delivery Drivers',
    'admin.employees': 'Employees',
    'admin.inventory': 'Inventory',
    'admin.analytics': 'Analytics',
    'admin.payments': 'Payments',
    'admin.settings': 'Settings',

    'stats.revenue': 'Revenue',
    'stats.orders': 'Orders',
    'stats.customers': 'Customers',
    'stats.reservations': 'Reservations',

    'status.pending': 'Pending',
    'status.confirmed': 'Confirmed',
    'status.preparing': 'Preparing',
    'status.ready': 'Ready',
    'status.completed': 'Completed',
    'status.cancelled': 'Cancelled',

    'common.search': 'Search',
    'common.filter': 'Filter',
    'common.export': 'Export',
    'common.add': 'Add',
    'common.edit': 'Edit',
    'common.delete': 'Delete',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.close': 'Close',
    'common.view': 'View',
    'common.actions': 'Actions',
    'common.date': 'Date',
    'common.time': 'Time',
    'common.name': 'Name',
    'common.price': 'Price',
    'common.quantity': 'Quantity',
    'common.total': 'Total',
  },
  ar: {
    'nav.home': 'الرئيسية',
    'nav.menu': 'القائمة',
    'nav.reservations': 'الحجوزات',
    'nav.about': 'من نحن',
    'nav.contact': 'اتصل بنا',
    'nav.login': 'تسجيل الدخول',
    'nav.signup': 'إنشاء حساب',
    'nav.cart': 'السلة',
    'nav.orders': 'طلباتي',

    'hero.title': 'تجربة شواء فاخرة',
    'hero.subtitle': 'نكهات أصيلة، لحوم فاخرة، لحظات لا تُنسى',
    'hero.orderNow': 'اطلب الآن',
    'hero.reserveTable': 'احجز طاولة',

    'featured.title': 'الأطباق المميزة',
    'categories.title': 'الفئات',
    'offers.title': 'العروض الخاصة',
    'testimonials.title': 'آراء عملائنا',

    'menu.search': 'ابحث في القائمة...',
    'menu.filters': 'التصفيات',
    'menu.addToCart': 'أضف للسلة',
    'menu.viewDetails': 'عرض التفاصيل',

    'cart.title': 'سلة التسوق',
    'cart.empty': 'سلة التسوق فارغة',
    'cart.subtotal': 'المجموع الفرعي',
    'cart.delivery': 'التوصيل',
    'cart.total': 'الإجمالي',
    'cart.checkout': 'إتمام الطلب',
    'cart.promoCode': 'كود الخصم',
    'cart.apply': 'تطبيق',

    'checkout.title': 'إتمام الطلب',
    'checkout.delivery': 'توصيل',
    'checkout.dineIn': 'تناول الطعام',
    'checkout.address': 'عنوان التوصيل',
    'checkout.payment': 'طريقة الدفع',
    'checkout.placeOrder': 'تأكيد الطلب',

    'reservation.title': 'حجز طاولة',
    'reservation.selectDate': 'اختر التاريخ',
    'reservation.selectTime': 'اختر الوقت',
    'reservation.guests': 'عدد الضيوف',
    'reservation.available': 'متاح',
    'reservation.reserved': 'محجوز',
    'reservation.occupied': 'مشغول',
    'reservation.confirm': 'تأكيد الحجز',

    'tracking.title': 'تتبع الطلب',
    'tracking.pending': 'قيد الانتظار',
    'tracking.preparing': 'قيد التحضير',
    'tracking.ready': 'جاهز',
    'tracking.outForDelivery': 'في الطريق',
    'tracking.delivered': 'تم التوصيل',

    'auth.login': 'تسجيل الدخول',
    'auth.register': 'إنشاء حساب',
    'auth.email': 'البريد الإلكتروني',
    'auth.password': 'كلمة المرور',
    'auth.forgotPassword': 'نسيت كلمة المرور؟',
    'auth.dontHaveAccount': 'ليس لديك حساب؟',
    'auth.haveAccount': 'لديك حساب بالفعل؟',

    'admin.dashboard': 'لوحة التحكم',
    'admin.orders': 'الطلبات',
    'admin.reservations': 'الحجوزات',
    'admin.menu': 'إدارة القائمة',
    'admin.categories': 'الفئات',
    'admin.customers': 'العملاء',
    'admin.drivers': 'سائقي التوصيل',
    'admin.employees': 'الموظفين',
    'admin.inventory': 'المخزون',
    'admin.analytics': 'التحليلات',
    'admin.payments': 'المدفوعات',
    'admin.settings': 'الإعدادات',

    'stats.revenue': 'الإيرادات',
    'stats.orders': 'الطلبات',
    'stats.customers': 'العملاء',
    'stats.reservations': 'الحجوزات',

    'status.pending': 'قيد الانتظار',
    'status.confirmed': 'مؤكد',
    'status.preparing': 'قيد التحضير',
    'status.ready': 'جاهز',
    'status.completed': 'مكتمل',
    'status.cancelled': 'ملغي',

    'common.search': 'بحث',
    'common.filter': 'تصفية',
    'common.export': 'تصدير',
    'common.add': 'إضافة',
    'common.edit': 'تعديل',
    'common.delete': 'حذف',
    'common.save': 'حفظ',
    'common.cancel': 'إلغاء',
    'common.close': 'إغلاق',
    'common.view': 'عرض',
    'common.actions': 'الإجراءات',
    'common.date': 'التاريخ',
    'common.time': 'الوقت',
    'common.name': 'الاسم',
    'common.price': 'السعر',
    'common.quantity': 'الكمية',
    'common.total': 'الإجمالي',
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved === 'ar' || saved === 'en') ? saved : 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const isRTL = language === 'ar';

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
  }, [language, isRTL]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
