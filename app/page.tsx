'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Pacifico, Fredoka } from 'next/font/google';
import { 
  CalendarDays, 
  Clock, 
  MapPin, 
  MessageCircleHeart, 
  Baby, 
  Heart,
  CalendarPlus,
  Navigation
} from 'lucide-react';

const fontTitle = Pacifico({ subsets: ['latin'], weight: '400' });
const fontBody = Fredoka({ subsets: ['latin'], weight: ['400', '600'] });

const TARGET_DATE = '2026-01-18T17:00:00'; 
const PHONE_NUMBER = '5218125722947'; 
const ADDRESS = "Condor 252, Villas de San Francisco, Escobedo, N.L.";
const GOOGLE_MAPS_URL = "https://maps.google.com/?q=Condor+252+Villas+de+San+Francisco+Escobedo"; 
const WHATSAPP_MESSAGE = "¡Hola! Confirmo mi asistencia al Baby Shower";

const PASTEL_COLORS = ['#A7F3D0', '#E9D5FF', '#FBCFE8', '#FDE68A'];

const PastelConfetti = () => {
  const [pieces, setPieces] = useState<any[]>([]);
  useEffect(() => {
    setPieces(Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 4 + Math.random() * 4,
      color: PASTEL_COLORS[Math.floor(Math.random() * PASTEL_COLORS.length)],
      size: 6 + Math.random() * 6,
    })));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full opacity-40"
          style={{ backgroundColor: p.color, width: p.size, height: p.size, left: `${p.x}%`, top: -20 }}
          animate={{ y: ['0vh', '110vh'], rotate: 360 }}
          transition={{ duration: p.duration, repeat: Infinity, ease: 'linear', delay: p.delay }}
        />
      ))}
    </div>
  );
};

const CountdownTimer = () => {
  const calculateTimeLeft = () => {
    const difference = +new Date(TARGET_DATE) - +new Date();
    if (difference <= 0) return { dias: 0, hrs: 0, min: 0, seg: 0 };
    return {
      dias: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hrs: Math.floor((difference / (1000 * 60 * 60)) % 24),
      min: Math.floor((difference / 1000 / 60) % 60),
      seg: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState({ dias: 0, hrs: 0, min: 0, seg: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!mounted) return null;

  return (
    <div className="flex justify-center gap-4 mb-8">
      {[
        { l: 'DÍAS', v: timeLeft.dias, c: 'text-purple-400' },
        { l: 'HRS', v: timeLeft.hrs, c: 'text-pink-400' },
        { l: 'MIN', v: timeLeft.min, c: 'text-green-400' },
        { l: 'SEG', v: timeLeft.seg, c: 'text-yellow-500' },
      ].map((item) => (
        <div key={item.l} className="flex flex-col">
          <span className={`text-2xl font-bold ${item.c}`}>{String(item.v).padStart(2, '0')}</span>
          <span className="text-[9px] font-bold text-gray-400 tracking-wider">{item.l}</span>
        </div>
      ))}
    </div>
  );
};

function InvitationContent() { 
  const [isOpen, setIsOpen] = useState(false);
  const searchParams = useSearchParams();
  const guestName = searchParams.get('para'); 

  const addToCalendar = () => {
    const googleCalendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=Baby+Shower+Pamela+y+Ismael&dates=20260118T170000/20260118T210000&details=¡Acompáñanos!&location=${encodeURIComponent(ADDRESS)}`;
    window.open(googleCalendarUrl, '_blank');
  };

  return (
    <main className={`min-h-dvh w-full flex items-center justify-center relative overflow-hidden bg-[#fdfbfb] ${fontBody.className}`}>
      
      {/* FONDO DECORATIVO CON PATRÓN */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute inset-0" style={{ 
          backgroundImage: `radial-gradient(#d8b4fe 1px, transparent 1px), radial-gradient(#fbcfe8 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          backgroundPosition: '0 0, 20px 20px'
        }} />
      </div>

      <PastelConfetti />

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="envelope-wrapper"
            className="z-10 cursor-pointer relative"
            onClick={() => setIsOpen(true)}
            exit={{ y: -100, opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6, ease: "backIn" }}
          >
            {/* FIGURA DE SOBRE REAL */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="relative w-80 h-56 bg-pink-50 rounded-lg shadow-2xl overflow-hidden border border-pink-100"
            >
              {/* Cuerpo del sobre */}
              <div 
                className="absolute inset-0 bg-white" 
                style={{ clipPath: 'polygon(0% 40%, 50% 100%, 100% 40%, 100% 100%, 0% 100%)' }} 
              />
              {/* Solapa superior */}
              <div 
                className="absolute inset-0 bg-pink-100/80 shadow-inner" 
                style={{ clipPath: 'polygon(0 0, 100% 0, 50% 60%)' }} 
              />
              
              {/* Sello de Corazón */}
              <div className="absolute inset-0 flex items-center justify-center pt-8">
                <motion.div 
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="bg-white p-4 rounded-full shadow-lg border-2 border-pink-200 text-pink-400"
                >
                  <Heart fill="currentColor" size={32} />
                </motion.div>
              </div>
            </motion.div>
            
            <div className="text-center mt-8">
              <p className="text-pink-400 text-xs font-bold tracking-[0.3em] uppercase animate-pulse">Toca para abrir</p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="invitation-card"
            className="z-10 w-full max-w-105 px-6 py-4"
            initial={{ y: 200, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', damping: 15 }}
          >
            <div className="bg-white rounded-[3rem] p-8 shadow-[0_40px_80px_rgba(0,0,0,0.06)] border border-white text-center">
              <div className="bg-purple-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Baby size={32} className="text-purple-400" />
              </div>

              {guestName && (
                <h2 className={`${fontTitle.className} text-3xl text-pink-400 mb-2`}>
                  ¡Hola {guestName}!
                </h2>
              )}

              <p className="text-gray-500 font-medium text-lg mb-8 leading-snug px-4">
                Te invitamos a celebrar con nosotros la llegada de nuestro mayor regalo.
              </p>

              <CountdownTimer />

              <div className="grid grid-cols-2 gap-3 mb-8">
                <div className="bg-purple-50/50 p-4 rounded-4xl border border-purple-100">
                  <CalendarDays className="text-purple-400 w-5 h-5 mx-auto mb-2" />
                  <p className="font-bold text-gray-700">18 Enero</p>
                  <p className="text-[10px] text-gray-400 font-bold">DOMINGO 2026</p>
                </div>
                <div className="bg-pink-50/50 p-4 rounded-4xl border border-pink-100">
                  <Clock className="text-pink-400 w-5 h-5 mx-auto mb-2" />
                  <p className="font-bold text-gray-700">5:00 PM</p>
                  <p className="text-[10px] text-gray-400 font-bold">RECEPCIÓN</p>
                </div>
              </div>

              <div className="text-left bg-gray-50/80 p-5 rounded-4xl mb-8 border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="text-gray-400 w-4 h-4" />
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Ubicación</span>
                </div>
                <p className="text-gray-600 text-sm mb-4 leading-tight font-medium">{ADDRESS}</p>
                
                {/* BOTONES DE ACCIÓN (Google Maps + Agendar) */}
                <div className="flex gap-2">
                  <button 
                    onClick={() => window.open(GOOGLE_MAPS_URL, '_blank')}
                    className="flex-1 py-3 bg-gray-900 text-white rounded-xl text-[11px] font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform cursor-pointer"
                  >
                    <Navigation size={14} /> Cómo llegar
                  </button>
                  <button 
                    onClick={addToCalendar}
                    className="flex-1 py-3 bg-white border border-gray-200 text-gray-700 rounded-xl text-[11px] font-bold shadow-sm flex items-center justify-center gap-2 active:scale-95 transition-transform cursor-pointer"
                  >
                    <CalendarPlus size={14} className="text-pink-400" /> Agendar
                  </button>
                </div>
              </div>
              <motion.button
              variants={{ hidden: { scale: 0.9, opacity: 0 }, visible: { scale: 1, opacity: 1 } }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              animate={{ boxShadow: ["0px 0px 0px rgba(167, 243, 208, 0)", "0px 0px 20px rgba(167, 243, 208, 0.5)", "0px 0px 0px rgba(167, 243, 208, 0)"] }}
              transition={{ boxShadow: { duration: 2, repeat: Infinity } }}
              className="w-full mt-8 py-4 rounded-2xl font-bold text-gray-800 flex items-center justify-center gap-3 bg-linear-to-r from-[#A7F3D0] via-[#E9D5FF] to-[#FBCFE8] shadow-lg border border-white/50 cursor-pointer"
              onClick={() => window.open(`https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`)}
            >
              <MessageCircleHeart className="w-6 h-6" />
              <span>Confirmar Asistencia</span>
            </motion.button>

              <p className={`${fontTitle.className} mt-8 text-xl text-gray-300`}>Pamela & Ismael</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default function InvitationPage() {
  return (
    <Suspense fallback={<div className="h-screen w-full bg-white flex items-center justify-center">Cargando...</div>}>
      <InvitationContent />
    </Suspense>
  );
}