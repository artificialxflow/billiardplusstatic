import { motion } from 'motion/react';
import { Button } from '../components/ui/Common';
import { Mail, Lock, LogIn, Github, Chrome } from 'lucide-react';
import { Link } from 'react-router-dom';

export const LoginPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center pt-20 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-luxury-gold/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-billiard-green/10 rounded-full blur-[120px] -z-10" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white/5 backdrop-blur-xl p-10 rounded-2xl card-shadow border border-white/5 shadow-2xl relative z-10"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 rounded-full gold-gradient mx-auto flex items-center justify-center mb-6 shadow-xl shadow-luxury-gold/20">
            <div className="w-6 h-6 bg-black rounded-full" />
          </div>
          <h1 className="text-3xl font-bold mb-2">خوش آمدید</h1>
          <p className="text-white/40 text-sm">وارد پنل لوکس بیلیارد پلاس شوید.</p>
        </div>

        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <label className="text-xs font-bold text-white/40 uppercase tracking-widest block pr-2">ایمیل شما</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
              <input 
                type="email" 
                placeholder="example@domain.com"
                className="w-full bg-white/5 border border-white/10 rounded-sm py-4 pl-12 pr-6 text-sm focus:outline-none focus:border-luxury-gold transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center px-2">
              <label className="text-xs font-bold text-white/40 uppercase tracking-widest block">رمز عبور</label>
              <button className="text-[10px] text-luxury-gold hover:underline">فراموشی رمز؟</button>
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 rounded-sm py-4 pl-12 pr-6 text-sm focus:outline-none focus:border-luxury-gold transition-colors"
              />
            </div>
          </div>

          <Link to="/admin" className="block w-full">
            <Button className="w-full py-4 text-lg mt-4 group">
              ورود به حساب <LogIn size={20} className="mr-2 group-hover:translate-x-[-5px] transition-transform" />
            </Button>
          </Link>
        </form>

        <div className="mt-10 pt-10 border-t border-white/5 text-center">
            <p className="text-sm text-white/30 mb-6">یا ورود با شبکه های اجتماعی</p>
            <div className="flex justify-center gap-4">
              <button className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all">
                <Chrome size={20} className="text-white/60" />
              </button>
              <button className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all">
                <Github size={20} className="text-white/60" />
              </button>
            </div>
            <p className="mt-8 text-sm text-white/40">
              هنوز عضو نیستید؟ <button className="text-luxury-gold font-bold hover:underline">ثبت‌نام رایگان</button>
            </p>
        </div>
      </motion.div>
    </div>
  );
};
