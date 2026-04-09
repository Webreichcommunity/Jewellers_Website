import { motion } from 'framer-motion';
import { BUSINESS_INFO } from '../Data/siteContent';

const MotionDiv = motion.div;
const MotionImg = motion.img;
const MotionP = motion.p;
const MotionH2 = motion.h2;

function SplashScreen({ visible }) {
 if (!visible) {
 return null;
 }

 return (
 <MotionDiv
 className="fixed inset-0 z-[100] flex items-center justify-center bg-gradient-to-br from-velvet-900 via-[#351e1a] to-[#220f0e]"
 initial={{ opacity: 1 }}
 exit={{ opacity: 0 }}
 transition={{ duration: 0.4 }}
 >
 <MotionDiv
 initial={{ scale: 0.85, opacity: 0 }}
 animate={{ scale: 1, opacity: 1 }}
 transition={{ duration: 0.6, ease: 'easeOut' }}
 className="rounded-3xl border border-[#8f6a4d] bg-[#2a1714]/90 px-10 py-12 text-center shadow-luxury"
 >
 <MotionImg
 src="/logo.png"
 alt={BUSINESS_INFO.name}
 animate={{ rotateY: [0, 180, 360] }}
 transition={{ duration: 1.8, ease: 'easeInOut', repeat: 0 }}
 className="mx-auto h-auto w-[120px]"
 />

 <div className="mt-6 text-center">
 <MotionP
 className=" text-3xl font-semibold tracking-wide text-[#f8e7d2]"
 initial={{ opacity: 0, y: 10 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ duration: 0.6, delay: 0.3 }}
 >
 {BUSINESS_INFO.name}
 </MotionP>

 <motion.div
 initial={{ scaleX: 0 }}
 animate={{ scaleX: 1 }}
 transition={{ duration: 0.8, delay: 0.9, ease: 'easeInOut' }}
 className="mt-2 h-[2.5px] w-full origin-left bg-gradient-to-r from-[#d9ad7c] via-[#7a2e2d] to-[#d9ad7c]"
 />
 </div>

 <MotionH2
 initial={{ opacity: 0, scale: 0.95 }}
 animate={{ opacity: 1, scale: 1 }}
 transition={{ duration: 0.6, delay: 1.2, ease: 'easeOut' }}
 className="mt-5 text-sm font-semibold uppercase tracking-[0.28em] text-[#f2dac4]"
 >
 Crafted for Elegance
 </MotionH2>
 </MotionDiv>
 </MotionDiv>
 );
}

export default SplashScreen;

