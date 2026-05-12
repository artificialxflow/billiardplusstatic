import { motion } from 'motion/react';
import { SectionTitle, Button } from '../components/ui/Common';
import { PRODUCTS } from '../constants';
import { ShoppingCart, Heart, Share2, ShieldCheck, Truck, Wrench, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

export const ProductDetailPage = () => {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
  const [selectedColor, setSelectedColor] = useState('walnut');
  const [selectedCloth, setSelectedCloth] = useState('green');

  const woodColors = [
    { id: 'walnut', name: 'گردویی تیره', color: '#4a2c10' },
    { id: 'oak', name: 'بلوط روشن', color: '#b58b4c' },
    { id: 'ebony', name: 'آبنوس مشکی', color: '#1a1a1a' },
  ];

  const clothColors = [
    { id: 'green', name: 'سبز بیلیارد', color: '#064e3b' },
    { id: 'blue', name: 'آبی سلطنتی', color: '#1e3a8a' },
    { id: 'red', name: 'قرمز شراب', color: '#7f1d1d' },
  ];

  return (
    <div className="pt-32 pb-20 overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-white/30 text-xs mb-10">
          <Link to="/" className="hover:text-luxury-gold transition-colors">خانه</Link>
          <ArrowRight size={12} className="rotate-180" />
          <Link to="/shop" className="hover:text-luxury-gold transition-colors">فروشگاه</Link>
          <ArrowRight size={12} className="rotate-180" />
          <span className="text-white/60">جزئیات محصول</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Gallery */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aspect-square rounded-2xl overflow-hidden bg-matte-dark border border-white/5 card-shadow"
            >
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </motion.div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden cursor-pointer border border-white/10 hover:border-luxury-gold transition-all bg-white/5">
                  <img src={product.image} className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <div className="inline-flex items-center gap-2 mb-6 text-luxury-gold bg-luxury-gold/10 px-4 py-1 rounded-full border border-luxury-gold/20 w-fit">
              <span className="w-1.5 h-1.5 rounded-full gold-gradient" />
              <span className="text-[10px] font-bold uppercase tracking-widest">{product.category}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">{product.name}</h1>
            
            <div className="flex items-center gap-6 mb-8 pb-8 border-b border-white/5">
              <span className="text-3xl font-bold text-luxury-gold italic">{product.price} تومان</span>
              <div className="flex items-center gap-1 text-luxury-gold">
                {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-3 h-3 bg-current rounded-full" />)}
                <span className="text-white/40 text-xs mr-2">(۴۸ نظر ثبت شده)</span>
              </div>
            </div>

            <p className="text-white/60 leading-relaxed mb-10">
              {product.description}
            </p>

            {/* Customization */}
            <div className="space-y-8 mb-10">
              <div>
                <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">انتخاب رنگ چوب بدنه</h4>
                <div className="flex gap-4">
                  {woodColors.map(wood => (
                    <button 
                      key={wood.id}
                      onClick={() => setSelectedColor(wood.id)}
                      className={`group flex flex-col items-center gap-2 transition-all ${
                        selectedColor === wood.id ? 'opacity-100' : 'opacity-40 hover:opacity-70'
                      }`}
                    >
                      <div 
                        className={`w-12 h-12 rounded-full border-2 transition-all ${
                          selectedColor === wood.id ? 'border-luxury-gold scale-110 shadow-lg shadow-luxury-gold/20' : 'border-transparent'
                        }`}
                        style={{ backgroundColor: wood.color }}
                      />
                      <span className="text-[10px] font-bold">{wood.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">انتخاب رنگ پارچه (ماهوت)</h4>
                <div className="flex gap-4">
                  {clothColors.map(cloth => (
                    <button 
                      key={cloth.id}
                      onClick={() => setSelectedCloth(cloth.id)}
                      className={`group flex flex-col items-center gap-2 transition-all ${
                        selectedCloth === cloth.id ? 'opacity-100' : 'opacity-40 hover:opacity-70'
                      }`}
                    >
                      <div 
                        className={`w-12 h-12 rounded-full border-2 transition-all ${
                          selectedCloth === cloth.id ? 'border-luxury-gold scale-110 shadow-lg shadow-luxury-gold/20' : 'border-transparent'
                        }`}
                        style={{ backgroundColor: cloth.color }}
                      />
                      <span className="text-[10px] font-bold">{cloth.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button className="flex-1 py-5 text-xl gap-3">
                <ShoppingCart size={24} /> افزودن به سبد خرید
              </Button>
              <div className="flex gap-4">
                <button className="w-14 h-14 rounded-xl border border-white/10 flex items-center justify-center hover:bg-red-500/10 hover:text-red-500 transition-all">
                  <Heart size={24} />
                </button>
                <button className="w-14 h-14 rounded-xl border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all">
                  <Share2 size={24} />
                </button>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4">
               <div className="p-4 bg-white/5 rounded-xl flex items-center gap-4">
                  <Truck size={20} className="text-luxury-gold" />
                  <span className="text-xs text-white/60">ارسال و نصب تخصصی</span>
               </div>
               <div className="p-4 bg-white/5 rounded-xl flex items-center gap-4">
                  <ShieldCheck size={20} className="text-luxury-gold" />
                  <span className="text-xs text-white/60">۱۲ ماه گارانتی طلایی</span>
               </div>
               <div className="p-4 bg-white/5 rounded-xl flex items-center gap-4">
                  <Wrench size={20} className="text-luxury-gold" />
                  <span className="text-xs text-white/60">خدمات پس از فروش</span>
               </div>
            </div>
          </div>
        </div>

        {/* Specs Table */}
        <div className="mt-32">
          <SectionTitle title="مشخصات فنی دستگاه" subtitle="دقت در جزئیات" centered={false} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
            {Object.entries(product.specs).map(([key, val], idx) => (
              <div key={idx} className="flex justify-between items-center py-5 border-b border-white/5">
                <span className="text-white/40 text-sm uppercase tracking-widest">
                  {key === 'dimensions' ? 'ابعاد میز' : 
                   key === 'cloth' ? 'نوع پارچه' :
                   key === 'stone' ? 'جنس سنگ' : 'نوع چوب بدنه'}
                </span>
                <span className="font-bold">{val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
