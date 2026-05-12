import { useState } from 'react';
import { motion } from 'motion/react';
import { SectionTitle, Button } from '../components/ui/Common';
import { PRODUCTS } from '../constants';
import { Filter, ChevronDown, Grid, List as ListIcon, ShoppingCart, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ShopPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [priceRange, setPriceRange] = useState(200); // 200M

  const filteredProducts = activeCategory === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-6">
        <SectionTitle title="فروشگاه بیلیارد پلاس" subtitle="انتخاب از میان بهترین‌ها" />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-white/5 backdrop-blur-xl p-8 rounded-2xl card-shadow sticky top-32 border border-white/5">
              <div className="flex items-center gap-2 mb-8 pb-4 border-b border-white/5">
                <Filter size={20} className="text-luxury-gold" />
                <h3 className="font-bold">فیلترهای پیشرفته</h3>
              </div>

              {/* Categories */}
              <div className="mb-10">
                <h4 className="text-sm font-bold text-white/40 uppercase tracking-widest mb-4">دسته بندی</h4>
                <div className="space-y-2">
                  {['all', 'billiard', 'snooker', 'home', 'club'].map(cat => (
                    <button 
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`w-full text-right px-4 py-2 rounded-sm text-sm transition-all ${
                        activeCategory === cat 
                        ? 'gold-gradient text-black font-bold' 
                        : 'text-white/60 hover:bg-white/5'
                      }`}
                    >
                      {cat === 'all' ? 'همه محصولات' : 
                       cat === 'billiard' ? 'میز بیلیارد' :
                       cat === 'snooker' ? 'میز اسنوکر' :
                       cat === 'home' ? 'خانگی' : 'باشگاهی'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-10">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-sm font-bold text-white/40 uppercase tracking-widest">محدوده قیمت</h4>
                  <span className="text-luxury-gold text-xs font-bold">{priceRange} میلیون</span>
                </div>
                <input 
                  type="range" 
                  min="50" 
                  max="200" 
                  value={priceRange}
                  onChange={(e) => setPriceRange(parseInt(e.target.value))}
                  className="w-full accent-luxury-gold h-1 bg-white/10 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-white/20 mt-2">
                  <span>۵۰ م</span>
                  <span>۲۰۰ م+</span>
                </div>
              </div>

              {/* Brands */}
              <div className="mb-10">
                <h4 className="text-sm font-bold text-white/40 uppercase tracking-widest mb-4">برند</h4>
                <div className="space-y-2">
                  {['Star', 'Wiraka', 'Billiard Plus', 'Shender'].map(brand => (
                    <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                      <div className="w-5 h-5 rounded border border-white/10 group-hover:border-luxury-gold flex items-center justify-center transition-colors">
                        <div className="w-2 h-2 bg-luxury-gold rounded-sm opacity-0 group-hover:opacity-10 scale-0 group-hover:scale-100 transition-all" />
                      </div>
                      <span className="text-sm text-white/50 group-hover:text-white transition-colors">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              <Button className="w-full">اعمال فیلتر</Button>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="flex justify-between items-center mb-8 pb-4 border-b border-white/5">
              <span className="text-sm text-white/40">نمایش {filteredProducts.length} محصول</span>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-xs text-white/60">
                  <span>مرتب‌سازی:</span>
                  <button className="flex items-center gap-1 font-bold text-white hover:text-luxury-gold transition-colors">
                    جدیدترین‌ها <ChevronDown size={14} />
                  </button>
                </div>
                <div className="flex gap-2 border-r border-white/10 pr-4">
                  <button className="p-2 text-luxury-gold bg-luxury-gold/10 rounded-md">
                    <Grid size={18} />
                  </button>
                  <button className="p-2 text-white/40 hover:text-white transition-colors">
                    <ListIcon size={18} />
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product, idx) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="group bg-white/5 border border-white/5 p-4 rounded-2xl transition-all hover:card-shadow hover:border-luxury-gold/30"
                >
                  <div className="relative aspect-square rounded-xl overflow-hidden mb-6 bg-matte-dark">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-matte-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 gap-2">
                       <Button className="w-full py-2 text-sm">
                         <ShoppingCart size={16} /> افزودن
                       </Button>
                       <Link to={`/product/${product.id}`} className="w-full">
                         <Button variant="secondary" className="w-full py-2 text-sm bg-white/10">
                           جزئیات
                         </Button>
                       </Link>
                    </div>
                  </div>
                  <div className="px-2">
                    <Link to={`/product/${product.id}`}>
                      <h3 className="font-bold mb-2 group-hover:text-luxury-gold transition-colors line-clamp-1">{product.name}</h3>
                    </Link>
                    <div className="flex items-center justify-between">
                      <span className="text-luxury-gold font-bold">{product.price} تومان</span>
                      <button className="text-white/20 hover:text-red-500 transition-colors">
                        <Heart size={18} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

