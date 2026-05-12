import { Product, Testimonial, FAQItem } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'میز بیلیارد مدل رویال کینگ',
    price: '۱۲۵,۰۰۰,۰۰۰',
    category: 'billiard',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=800&auto=format&fit=crop',
    description: 'میز بیلیارد فوق لوکس با طراحی کلاسیک انگلیسی و چوب راش درجه یک.',
    specs: {
      dimensions: '۹ فوت',
      cloth: 'پارچه پشمی ویرو هاسوی',
      stone: 'سنگ اسلیت ۳ تکه اسلاید',
      wood: 'چوب گردو و بلوط'
    },
    discount: '۱۰٪'
  },
  {
    id: '2',
    name: 'میز اسنوکر مسترز پرو',
    price: '۱۹۰,۰۰۰,۰۰۰',
    category: 'snooker',
    image: 'https://images.unsplash.com/photo-1609143925508-306488bc3132?q=80&w=800&auto=format&fit=crop',
    description: 'انتخاب اول حرفه‌ای‌ها برای مسابقات رسمی اسنوکر با دقت و کیفیت بی‌رقیب.',
    specs: {
      dimensions: '۱۲ فوت',
      cloth: 'استراخان ۶۸۱۱',
      stone: 'سنگ ۵ تکه ایتالیایی',
      wood: 'چوب اش درجه یک'
    }
  },
  {
    id: '3',
    name: 'میز بیلیارد خانگی مدرن S1',
    price: '۸۵,۰۰۰,۰۰۰',
    category: 'home',
    image: 'https://images.unsplash.com/photo-1582266255765-fa5cf1a1d501?q=80&w=800&auto=format&fit=crop',
    description: 'طراحی مینی‌مالیستی برای فضاهای مدرن خانگی با قابلیت تبدیل به میز ناهارخوری.',
    specs: {
      dimensions: '۸ فوت',
      cloth: 'پارچه تورنتو',
      stone: 'سنگ ۳ تکه وارداتی',
      wood: 'MDF با روکش چوب طبیعی'
    }
  },
  {
    id: '4',
    name: 'میز بیلیارد باشگاهی استار',
    price: '۵۵,۰۰۰,۰۰۰',
    category: 'club',
    image: 'https://images.unsplash.com/photo-1516053303025-5d9f01019046?q=80&w=800&auto=format&fit=crop',
    description: 'مقاومت بالا و استهلاک پایین مخصوص باشگاه‌ها و مراکز تفریحی.',
    specs: {
      dimensions: '۹ فوت',
      cloth: 'پارچه چینی درجه یک',
      stone: 'سنگ ۳ تکه',
      wood: 'چوب روسی'
    }
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'رضا کریمی',
    role: 'قهرمان اسنوکر استان',
    content: 'کیفیت سنگ و پارچه میزهای بیلیارد پلاس واقعاً فراتر از انتظار است. من برای تمرینات حرفه‌ای خودم فقط از این برند انتخاب می‌کنم.',
    avatar: 'https://i.pravatar.cc/150?u=reza'
  },
  {
    id: '2',
    name: 'مریم سهرابی',
    role: 'طراح دکوراسیون داخلی',
    content: 'ظرافت در طراحی میزهای ناهارخوری بیلیارد این مجموعه، امکان تلفیق ورزش و زیبایی را در خانه‌های مدرن فراهم کرده است.',
    avatar: 'https://i.pravatar.cc/150?u=maryam'
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'آیا نصب میز در محل انجام می‌شود؟',
    answer: 'بله، تمامی سفارشات توسط تیم فنی متخصص بیلیارد پلاس در محل مشتری نصب و تراز می‌شوند.'
  },
  {
    question: 'شرایط گارانتی محصولات چگونه است؟',
    answer: 'تمامی میزها دارای ۱۲ ماه گارانتی طلایی بدنه و سنگ و خدمات پس از فروش مادام‌العمر هستند.'
  },
  {
    question: 'امکان سفارشی‌سازی رنگ پارچه وجود دارد؟',
    answer: 'بله، شما می‌توانید از میان طیف گسترده‌ای از رنگ‌های پارچه و رنگ بدنه، ترکیب دلخواه خود را انتخاب کنید.'
  }
];
