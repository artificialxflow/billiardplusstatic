import { motion } from 'motion/react';
import { SectionTitle } from '../ui/Common';
import { TESTIMONIALS, FAQS } from '../../constants';
import { Truck, ShieldCheck, Wrench, Headphones, MessageSquare, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export const Benefits = () => {
  const items = [
    { icon: Truck, title: 'ارسال تخصصی', desc: 'حمل و نقل کاملاً ایمن با خودروهای مخصوص جابجایی سنگ‌های بیلیارد.' },
    { icon: ShieldCheck, title: 'گارانتی طلایی', desc: '۱۲ ماه ضمانت بی قید و شرط برای بدنه، سنگ و اتصالات تمامی مدل‌ها.' },
    { icon: Wrench, title: 'نصب حرفه‌ای', desc: 'تیم تکنسین مجرب جهت نصب، ترازگیری و کوپ پارچه در تمام نقاط ایران.' },
    { icon: Headphones, title: 'مشاوره رایگان', desc: 'انتخاب میز مناسب بر اساس فضای شما و نوع دکوراسیون توسط کارشناسان.' },
  ];

  return (
    <section className="py-24 bg-matte-dark">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 border border-white/5 bg-white/5 rounded-2xl transition-all group hover:card-shadow hover:border-luxury-gold/20"
              >
                <div className="w-14 h-14 rounded-full gold-gradient flex items-center justify-center text-black mb-6 group-hover:scale-110 transition-all duration-300 shadow-lg shadow-luxury-gold/20">
                  <item.icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
              </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Testimonials = () => {
  return (
    <section id="gallery" className="py-24 bg-matte-black">
      <div className="container mx-auto px-6">
        <SectionTitle title="نظرات مشتریان برگزیده" subtitle="اعتماد شما، افتخار ما" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative p-10 border border-white/5 bg-white/5 backdrop-blur-xl rounded-2xl card-shadow group hover:border-luxury-gold/30 transition-all"
            >
              <MessageSquare className="absolute top-8 left-8 text-luxury-gold/10 group-hover:text-luxury-gold/20 transition-colors" size={60} />
              <p className="text-lg text-white/80 leading-relaxed mb-8 relative z-10 font-light italic">
                "{t.content}"
              </p>
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full border-2 border-luxury-gold/30 p-1 group-hover:border-luxury-gold transition-colors" />
                <div>
                  <h4 className="font-bold text-white transition-colors group-hover:text-luxury-gold">{t.name}</h4>
                  <span className="text-[10px] text-white/30 uppercase tracking-widest">{t.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const FAQ = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-24 bg-matte-dark">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <SectionTitle title="پاسخ به سوالات شما" subtitle="اطلاعات تکمیلی" />
          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div 
                key={idx} 
                className={`border border-white/5 rounded-2xl overflow-hidden transition-all duration-300 ${
                  openIdx === idx ? 'bg-white/10 border-luxury-gold/30' : 'bg-matte-black/40'
                }`}
              >
                <button 
                  onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-right"
                >
                  <span className={`font-bold transition-colors ${openIdx === idx ? 'text-luxury-gold' : 'text-white'}`}>
                    {faq.question}
                  </span>
                  <ChevronDown 
                    size={20} 
                    className={`text-white transition-transform duration-300 ${openIdx === idx ? 'rotate-180 text-luxury-gold' : ''}`} 
                  />
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: openIdx === idx ? 'auto' : 0 }}
                  className="overflow-hidden"
                >
                  <p className="p-6 pt-0 text-sm text-white/50 leading-relaxed border-t border-white/5 mt-2">
                    {faq.answer}
                  </p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
