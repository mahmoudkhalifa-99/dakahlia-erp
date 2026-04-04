import React from 'react';
import { useApp } from '../context/AppContext';
import { Warehouse, MapPin, ArrowRight, LogOut, ZoomIn, ZoomOut, Maximize } from 'lucide-react';
import { motion } from 'framer-motion';
import { WAREHOUSES } from '../src/constants/warehouses';
import { useNavigate } from 'react-router-dom';

export const WarehouseSelection: React.FC = () => {
  const { user, selectWarehouse, logout, zoomLevel, setZoomLevel } = useApp();
  const navigate = useNavigate();
  const [loadingId, setLoadingId] = React.useState<string | null>(null);

  if (!user) return null;

  // Filter warehouses based on user permissions
  const allowedWarehouses = WAREHOUSES.filter(w => 
    user.role === 'admin' || (user.allowedWarehouses && user.allowedWarehouses.includes(w.id))
  );

  const handleSelect = async (id: string) => {
    setLoadingId(id);
    await selectWarehouse(id);
    // Navigate to home after selection
    navigate('/', { replace: true });
  };

  const getIcon = (id: string) => {
    if (id === 'damas') return <Warehouse className="text-blue-600" size={32} />;
    return <MapPin className="text-emerald-600" size={32} />;
  };

  return (
    <div 
      className="min-h-screen bg-[#f4f7fa] flex items-center justify-center p-6 font-cairo relative" 
      dir="rtl"
      style={{ zoom: zoomLevel } as any}
    >
      {/* Floating Zoom Controls */}
      <div className="absolute top-8 right-8 flex items-center gap-1 bg-white/80 backdrop-blur-md px-2 py-1 rounded-xl border border-white shadow-lg z-50 no-print">
        <button 
          onClick={() => setZoomLevel(zoomLevel - 0.1)} 
          className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors hover:text-blue-600" 
          title="تصغير"
        >
          <ZoomOut size={16} />
        </button>
        <span className="text-[10px] font-black text-slate-400 w-10 text-center select-none">
          {Math.round(zoomLevel * 100)}%
        </span>
        <button 
          onClick={() => setZoomLevel(zoomLevel + 0.1)} 
          className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors hover:text-blue-600" 
          title="تكبير"
        >
          <ZoomIn size={16} />
        </button>
        <div className="w-px h-4 bg-slate-200 mx-1"></div>
        <button 
          onClick={() => setZoomLevel(1.0)} 
          className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors hover:text-emerald-600" 
          title="إعادة ضبط"
        >
          <Maximize size={16} />
        </button>
      </div>

      {/* Logout Button in Selection Screen */}
      <div className="absolute top-8 left-8">
        <button 
          onClick={() => logout()}
          className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white text-rose-600 hover:bg-rose-50 transition-all font-black text-sm border border-slate-100 shadow-sm active:scale-95 group"
        >
          <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span>تسجيل الخروج</span>
        </button>
      </div>

      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-black text-slate-800 mb-4"
          >
            مرحباً بك، {user.name}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 font-bold"
          >
            يرجى اختيار المستودع المطلوب للبدء في العمل
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {allowedWarehouses.map((w, index) => (
            <motion.button
              key={w.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 + 0.3 }}
              onClick={() => handleSelect(w.id)}
              disabled={loadingId !== null}
              className={`group relative bg-white p-8 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-white hover:border-blue-200 transition-all hover:shadow-[0_30px_60px_rgba(0,0,0,0.1)] overflow-hidden text-right flex flex-col items-start ${loadingId === w.id ? 'ring-2 ring-blue-500' : ''} ${loadingId !== null && loadingId !== w.id ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <div className="absolute top-0 left-0 w-2 h-full bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="bg-slate-50 p-4 rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                {getIcon(w.id)}
              </div>
              
              <h2 className="text-2xl font-black text-slate-800 mb-2">{w.name}</h2>
              <p className="text-slate-400 font-bold mb-8">الموقع الجغرافي: {w.location}</p>
              
              <div className="mt-auto flex items-center gap-2 text-blue-600 font-black group-hover:translate-x-[-8px] transition-transform">
                {loadingId === w.id ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                    <span>جاري الدخول...</span>
                  </div>
                ) : (
                  <>
                    <span>دخول المستودع</span>
                    <ArrowRight size={20} className="rotate-180" />
                  </>
                )}
              </div>

              {/* Decorative Background Element */}
              <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-blue-50 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-700" />
            </motion.button>
          ))}

          {allowedWarehouses.length === 0 && (
            <div className="col-span-full bg-rose-50 border border-rose-100 p-8 rounded-3xl text-center">
              <p className="text-rose-600 font-black mb-6">عذراً، ليس لديك صلاحية للوصول إلى أي مستودع حالياً. يرجى التواصل مع مسؤول النظام.</p>
              <button 
                onClick={() => logout()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-rose-600 text-white hover:bg-rose-700 transition-all font-black text-sm shadow-lg shadow-rose-200 active:scale-95"
              >
                <LogOut size={20} />
                <span>العودة لتسجيل الدخول</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
