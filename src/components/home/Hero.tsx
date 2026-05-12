import { motion } from 'motion/react';
import { Button } from '../ui/Common';
import { ArrowLeft, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col lg:flex-row items-stretch overflow-hidden pt-20">
      {/* Background radial-gradient decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,#0a3d2e_0%,transparent_50%)] opacity-40 z-0" />
      <div className="absolute -right-40 -top-40 w-96 h-96 bg-luxury-gold/5 blur-[120px] z-0" />

      {/* Main Content (3/5 equivalent) */}
      <div className="w-full lg:w-3/5 p-8 lg:p-24 flex flex-col justify-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 mb-6 text-luxury-gold bg-luxury-gold/10 px-4 py-1.5 rounded-full border border-luxury-gold/20 w-fit">
            <span className="w-2 h-2 rounded-full gold-gradient animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest">مجموعه لوکس ۲۰۲۴</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-8">
            شاهکار مهندسی،<br />
            <span className="text-luxury-gold italic">اصالت طراحی.</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-400 max-w-lg mb-12 leading-relaxed font-light italic">
            طراحی و تولید میزهای بیلیارد و اسنوکر با استانداردهای جهانی و سنگ‌های جهارزمانه ایتالیایی. تجسم لوکس‌گرایی در دکوراسیون داخلی با بیلیارد پلاس.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link to="/shop">
              <Button variant="primary">مشاهده کاتالوگ محصولات</Button>
            </Link>
            <Button variant="secondary">مشاوره اختصاصی</Button>
          </div>
        </motion.div>
      </div>

      {/* Side Content (2/5 equivalent) */}
      <div className="w-full lg:w-2/5 flex flex-col gap-8 p-8 lg:p-12 justify-center relative z-10">
        {/* Status Component from Design */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/5 backdrop-blur-xl p-8 rounded-2xl card-shadow group hover:border-luxury-gold/50 transition-all border border-white/5"
        >
          <div className="flex items-center justify-between mb-6">
            <span className="text-luxury-gold text-xs font-bold uppercase tracking-widest">بررسی وضعیت</span>
            <span className="text-xs opacity-50">فاز تولید جاری</span>
          </div>
          <h3 className="text-xl font-bold mb-6">روند کمال ساخت میزها</h3>
          
          <div className="space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="opacity-70">انتخاب و فرآوری چوب</span>
                <span className="text-green-400">۱۰۰٪</span>
              </div>
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                <div className="bg-green-500 h-full w-full" />
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="opacity-70">تراش دقیق سنگ اسلاید</span>
                <span className="text-green-400">۹۰٪</span>
              </div>
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                <div className="bg-green-500 h-full w-[90%]" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="opacity-70">مونتاژ و تراز نهایی</span>
                <span className="text-luxury-gold">۴۵٪</span>
              </div>
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                <div className="bg-luxury-gold h-full w-[45%]" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/5 p-6 rounded-2xl border border-white/5 flex flex-col items-center text-center group hover:bg-white/10 transition-colors">
            <div className="text-luxury-gold font-bold text-3xl mb-1">+۲۵۰</div>
            <div className="text-[10px] uppercase tracking-tighter opacity-50">طرح سفارشی</div>
          </div>
          <div className="bg-white/5 p-6 rounded-2xl border border-white/5 flex flex-col items-center text-center group hover:bg-white/10 transition-colors">
            <div className="text-luxury-gold font-bold text-3xl mb-1">۱۰ سال</div>
            <div className="text-[10px] uppercase tracking-tighter opacity-50">گارانتی طلایی</div>
          </div>
        </div>
      </div>
    </section>
  );
};
