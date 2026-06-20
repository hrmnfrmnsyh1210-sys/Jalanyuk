import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Heart, Stars } from "lucide-react";

export default function App() {
  const [accepted, setAccepted] = useState(false);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [windowDimensions, setWindowDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    // Set initial window dimensions
    if (typeof window !== "undefined") {
      setWindowDimensions({ width: window.innerWidth, height: window.innerHeight });
      
      const handleResize = () => {
        setWindowDimensions({ width: window.innerWidth, height: window.innerHeight });
      };
      
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  useEffect(() => {
    // Prevent closing the tab if not accepted
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!accepted) {
        e.preventDefault();
        // Custom message might not show in modern browsers, but it triggers the confirmation dialog
        e.returnValue = "Sayang, jangan ditutup dong! Pilih duluuu 🥺"; 
        return "Sayang, jangan ditutup dong! Pilih duluuu 🥺";
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [accepted]);

  const moveNoButton = () => {
    const minDistance = 80;
    const maxDistance = 200;
    
    let xOffset = (Math.random() * (maxDistance - minDistance) + minDistance);
    let yOffset = (Math.random() * (maxDistance - minDistance) + minDistance);
    
    // Random direction
    xOffset *= Math.random() < 0.5 ? 1 : -1;
    yOffset *= Math.random() < 0.5 ? 1 : -1;
    
    let newX = noPosition.x + xOffset;
    let newY = noPosition.y + yOffset;
    
    // Bounds check to ensure it doesn't fly completely off a small mobile screen
    const clamp = (val: number, min: number, max: number) => Math.min(Math.max(val, min), max);
    
    newX = clamp(newX, -150, 150);
    newY = clamp(newY, -250, 250);

    setNoPosition({ x: newX, y: newY });
  };

  if (accepted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-pink-100 text-pink-800 p-4 font-sans text-center overflow-hidden">
        <motion.div
           initial={{ scale: 0 }}
           animate={{ scale: 1 }}
           transition={{ type: "spring", bounce: 0.5 }}
           className="flex flex-col items-center gap-6 z-10 relative"
        >
          <div className="text-8xl">🥰</div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-pink-600 drop-shadow-sm">
            Yeayyy Asiiiik! 🎉
          </h1>
          <p className="text-xl md:text-2xl font-medium text-pink-700 max-w-md mt-4">
            Gitu dong sayangku cintaku! 🥰 Siap-siap ya sayang, dandan yang cantik (eh tapi gausah dandan kelamaan, ntar abang makin salting liatnya). Abang langsung meluncur jemput sayang sekarang! 🏍️💨❤️
          </p>
        </motion.div>
        
        <FloatingDecorations width={windowDimensions.width} height={windowDimensions.height} />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-pink-50 p-4 overflow-hidden relative font-sans">
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-sm md:max-w-md bg-white rounded-3xl shadow-2xl border-4 border-pink-100 p-8 flex flex-col items-center text-center relative z-20"
      >
        <div className="text-7xl mb-6 flex justify-center space-x-2">
          <motion.div 
            animate={{ y: [0, -10, 0] }} 
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            🥺
          </motion.div>
          <motion.div 
            animate={{ y: [0, -10, 0] }} 
            transition={{ repeat: Infinity, duration: 2, delay: 0.2, ease: "easeInOut" }}
          >
            👉
          </motion.div>
          <motion.div 
            animate={{ y: [0, -10, 0] }} 
            transition={{ repeat: Infinity, duration: 2, delay: 0.4, ease: "easeInOut" }}
          >
            👈
          </motion.div>
        </div>
        
        <h1 className="text-3xl md:text-4xl font-black text-pink-600 mb-4 tracking-tight">
          Halo sayangku cintaku! 💕
        </h1>
        
        <p className="text-lg md:text-xl text-gray-700 font-medium mb-10 leading-relaxed">
          Malam minggu ini abang perhatiin jadwal rebahan sayang lagi kosong nih. Mending kita jalan yuk sayang? Abang kangen banget pengen pamerin pacar abang yang paling cantik sedunia ini di luar. Jalan yuk? Mau ya sayang? 👉👈
        </p>

        <div className="flex flex-row items-center justify-center gap-4 w-full h-16 relative">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setAccepted(true)}
            className="px-6 py-3 bg-pink-500 text-white font-bold rounded-full shadow-lg hover:bg-pink-600 flex items-center justify-center gap-2 text-lg min-w-[120px] transition-colors z-20"
          >
            <Heart className="w-5 h-5 fill-current" />
            Mau sayang!
          </motion.button>

          <motion.button
            animate={{ x: noPosition.x, y: noPosition.y }}
            onHoverStart={moveNoButton}
            onTouchStart={moveNoButton}
            onClick={moveNoButton}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            className="px-6 py-3 bg-gray-200 text-gray-500 font-bold rounded-full shadow hover:bg-gray-300 text-lg min-w-[120px] select-none"
            style={{ position: 'relative', zIndex: 30 }}
          >
             Gak mau 😜
          </motion.button>
        </div>
      </motion.div>
      
      <FloatingDecorations width={windowDimensions.width} height={windowDimensions.height} />
    </div>
  );
}

const FloatingDecorations = ({ width, height }: { width: number, height: number }) => {
  if (width === 0) return null; // Avoid rendering on true initial SSR/hydration pass if applicable

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-300 opacity-30"
          initial={{
            x: Math.random() * width,
            y: Math.random() * height + 100,
            scale: Math.random() * 0.5 + 0.5,
          }}
          animate={{
            y: [null, -200],
            x: [null, Math.random() * width],
            rotate: [0, 360],
          }}
          transition={{
            duration: Math.random() * 15 + 10,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {i % 3 === 0 ? <Heart size={40} className="fill-current" /> : <Stars size={30} />}
        </motion.div>
      ))}
    </div>
  );
};
