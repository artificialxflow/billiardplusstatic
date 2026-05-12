import { motion } from 'motion/react';
import { SectionTitle, Button } from '../ui/Common';
import { PRODUCTS } from '../../constants';
import { ShoppingCart, Heart, Eye, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export const BrandIntro = () => {
  return (
    <section id="about" className="py-24 bg-matte-black overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative z-10 rounded-2xl overflow-hidden shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?q=80&w=800&auto=format&fit=crop" 
                alt="Crafting" 
                className="w-full h-auto"
              />
            </motion.div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-billiard-green/20 rounded-full blur-3xl z-0" />
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-luxury-gold/10 rounded-full blur-3xl z-0" />
            
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-6 -right-6 glass-morphism p-6 rounded-xl z-20 max-w-[240px]"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-luxury-gold rounded-lg flex items-center justify-center font-bold text-matte-black">۲۰</div>
                <span className="font-bold text-sm">سال ضمانت کیفیت</span>
              </div>
              <p className="text-[10px] text-white/50">ما از بهترین متریال‌های جهانی برای ساخت میزهای شما استفاده می‌کنیم.</p>
            </motion.div>
          </div>

          <div>
            <SectionTitle 
              title="اصالت در ساخت، مدرنیته در طراحی" 
              subtitle="داستان برند ما"
              centered={false}
            />
            <p className="text-white/60 leading-relaxed mb-8">
              برند بیلیارد پلاس با هدف ارتقای سطح کیفی تجهیزات بازی‌های رومیزی در ایران، فعالیت خود را آغاز کرد. ما معتقدیم میز بیلیارد تنها یک وسیله ورزشی نیست، بلکه قطعه‌ای هنری در دکوراسیون فضای شماست.
            </p>
            <div className="grid grid-cols-2 gap-6 mb-10">
              <div className="p-6 border border-white/5 rounded-2xl bg-white/5 card-shadow transition-all hover:border-luxury-gold/30">
                <h4 className="font-bold text-luxury-gold mb-2">متریال درجه یک</h4>
                <p className="text-xs text-white/40 leading-relaxed">سنگ‌های صیقلی اسلاید و چوب‌های بلوط آفریقایی درجه یک</p>
              </div>
              <div className="p-6 border border-white/5 rounded-2xl bg-white/5 card-shadow transition-all hover:border-luxury-gold/30">
                <h4 className="font-bold text-luxury-gold mb-2">دقت مهندسی</h4>
                <p className="text-xs text-white/40 leading-relaxed">تراز بودن کامل میز با دقت میلی‌متری توسط تکنسین‌های ماهر</p>
              </div>
            </div>
            <Button variant="outline">بیشتر بخوانید</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Categories = () => {
  const cats = [
    { name: 'میز بیلیارد', count: '۱۲ محصول', img: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=600&auto=format&fit=crop' },
    { name: 'میز اسنوکر', count: '۸ محصول', img: 'https://images.unsplash.com/photo-1609143925508-306488bc3132?q=80&w=600&auto=format&fit=crop' },
    { name: 'میز ناهارخوری بیلیارد', count: '۵ محصول', img: 'https://images.unsplash.com/photo-1582266255765-fa5cf1a1d501?q=80&w=600&auto=format&fit=crop' },
    { name: 'لوازم جانبی پرو', count: '۴۵ محصول', img: 'https://images.unsplash.com/photo-1516053303025-5d9f01019046?q=80&w=600&auto=format&fit=crop' },
  ];

  return (
    <section className="py-24 bg-matte-dark">
      <div className="container mx-auto px-6">
        <SectionTitle title="دسته بندی محصولات" subtitle="انتخاب هوشمندانه" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cats.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative overflow-hidden rounded-2xl aspect-[4/5] cursor-pointer"
            >
              <img src={cat.img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-matte-black via-matte-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <span className="text-[10px] text-luxury-gold uppercase tracking-widest font-bold mb-1 block">{cat.count}</span>
                <h3 className="text-2xl font-black text-white group-hover:text-luxury-gold transition-colors">{cat.name}</h3>
                <div className="h-0.5 w-0 bg-luxury-gold mt-3 group-hover:w-full transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const FeaturedProducts = () => {
  return (
    <section id="products" className="py-24 bg-matte-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <SectionTitle 
            title="میزهای برگزیده" 
            subtitle="ویترین محصولات"
            centered={false}
          />
          <div className="flex gap-4 mb-4">
            <Link to="/shop">
              <Button variant="ghost" className="text-xs uppercase tracking-widest">همه محصولات</Button>
            </Link>
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-luxury-gold hover:text-matte-black transition-all">
                <ArrowLeft size={18} className="rotate-180" />
              </button>
              <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-luxury-gold hover:text-matte-black transition-all">
                <ArrowLeft size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-white/5 border border-white/5 p-4 rounded-2xl transition-all hover:card-shadow hover:border-luxury-gold/30"
            >
              <div className="relative overflow-hidden rounded-xl aspect-square mb-6 bg-matte-dark">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                {product.discount && (
                  <span className="absolute top-4 right-4 gold-gradient text-black text-[10px] font-bold px-2 py-1 rounded-sm">
                    {product.discount} تخفیف
                  </span>
                )}
                <div className="absolute inset-0 bg-matte-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <Link to={`/product/${product.id}`} className="w-12 h-12 rounded-full gold-gradient text-black flex items-center justify-center hover:scale-110 transition-transform duration-300">
                    <Eye size={20} />
                  </Link>
                  <button className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md text-white flex items-center justify-center hover:text-luxury-gold transition-colors duration-300">
                    <ShoppingCart size={20} />
                  </button>
                </div>
              </div>
              <div className="px-2">
                <span className="text-[10px] text-luxury-gold uppercase tracking-widest block mb-2 font-bold">{product.category}</span>
                <Link to={`/product/${product.id}`}>
                  <h3 className="text-lg font-bold mb-3 group-hover:text-luxury-gold transition-colors line-clamp-1">{product.name}</h3>
                </Link>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-white">{product.price} <span className="text-xs text-white/40 font-normal">تومان</span></span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

