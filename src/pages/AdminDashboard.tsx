import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  ShoppingCart, 
  Settings, 
  Bell, 
  LogOut,
  TrendingUp,
  ArrowUpRight,
  Plus
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { Button } from '../components/ui/Common';
import { PRODUCTS } from '../constants';

const data = [
  { name: 'فروردین', sales: 4000 },
  { name: 'اردیبهشت', sales: 3000 },
  { name: 'خرداد', sales: 6000 },
  { name: 'تیر', sales: 8000 },
  { name: 'مرداد', sales: 5000 },
  { name: 'شهریور', sales: 9000 },
];

export const AdminDashboard = () => {
  return (
    <div className="flex h-screen bg-matte-black overflow-hidden pt-20">
      {/* Sidebar */}
      <aside className="w-64 border-l border-white/5 bg-matte-dark hidden lg:flex flex-col p-6">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-8 h-8 rounded-full bg-luxury-gold flex items-center justify-center font-bold text-matte-black">B</div>
          <span className="font-black gold-text-gradient">مدیریت پلاس</span>
        </div>

        <nav className="flex-1 space-y-2">
          {[
            { icon: LayoutDashboard, label: 'داشبورد آماری', active: true },
            { icon: Package, label: 'مدیریت محصولات' },
            { icon: ShoppingCart, label: 'سفارشات' },
            { icon: Users, label: 'مشتریان' },
            { icon: Settings, label: 'تنظیمات' },
          ].map((item, idx) => (
            <button 
              key={idx}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all ${
                item.active 
                ? 'bg-luxury-gold text-matte-black font-bold' 
                : 'text-white/40 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="pt-6 border-t border-white/5">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-500 hover:bg-red-500/10 transition-all">
            <LogOut size={18} />
            خروج از پنل
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-black mb-2">سلام، ادمین عزیز 👋</h1>
            <p className="text-sm text-white/40">بررسی وضعیت فروش و مدیریت محصولات در یک نگاه.</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-white/40 hover:text-white transition-colors bg-white/5 rounded-full">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-luxury-gold rounded-full" />
            </button>
            <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/10">
              <img src="https://i.pravatar.cc/150?u=admin" className="w-8 h-8 rounded-full border border-luxury-gold" />
              <span className="text-sm font-bold">احمد علوی</span>
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: 'فروش کل', value: '۱.۸ میلیارد', change: '+۱۲.۵٪', icon: TrendingUp },
            { label: 'سفارشات جدید', value: '۴۵', change: '+۵', icon: ShoppingCart },
            { label: 'محصولات فعال', value: '۸۶', change: 'ثابت', icon: Package },
            { label: 'کاربران جدید', value: '۱۲۸', change: '+۲۴٪', icon: Users },
          ].map((stat, idx) => (
            <div key={idx} className="p-6 glass-morphism rounded-2xl">
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 rounded-xl bg-luxury-gold/10 flex items-center justify-center text-luxury-gold">
                  <stat.icon size={20} />
                </div>
                <span className="text-[10px] text-green-500 font-bold bg-green-500/10 px-2 py-0.5 rounded-full flex items-center gap-1">
                  {stat.change} <ArrowUpRight size={10} />
                </span>
              </div>
              <h4 className="text-xs text-white/40 uppercase tracking-widest mb-1">{stat.label}</h4>
              <span className="text-2xl font-black tracking-tight">{stat.value}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart Section */}
          <div className="lg:col-span-2 p-8 glass-morphism rounded-3xl">
            <h3 className="text-lg font-bold mb-8">نمودار رشد فروش ماهانه</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#d4af37" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#d4af37" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                  <XAxis dataKey="name" stroke="#ffffff40" fontSize={12} />
                  <YAxis stroke="#ffffff40" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111827', border: '1px solid #ffffff10', borderRadius: '12px' }}
                    itemStyle={{ color: '#d4af37' }}
                  />
                  <Area type="monotone" dataKey="sales" stroke="#d4af37" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Products */}
          <div className="lg:col-span-1 p-8 glass-morphism rounded-3xl">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-lg font-bold">آخرین محصولات</h3>
              <button className="text-luxury-gold hover:underline text-xs">مشاهده همه</button>
            </div>
            <div className="space-y-4">
              {PRODUCTS.slice(0, 4).map(p => (
                <div key={p.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors">
                  <img src={p.image} className="w-12 h-12 rounded-lg object-cover" />
                  <div className="flex-1">
                    <h4 className="text-sm font-bold block truncate max-w-[120px]">{p.name}</h4>
                    <span className="text-[10px] text-white/40">{p.category}</span>
                  </div>
                  <span className="text-xs font-black text-luxury-gold">{p.price} م</span>
                </div>
              ))}
              <Button variant="outline" className="w-full mt-4 flex items-center justify-center gap-2">
                <Plus size={18} /> افزودن محصول جدید
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
