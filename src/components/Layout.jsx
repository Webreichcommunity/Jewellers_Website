import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';

const MotionMain = motion.main;

function Layout() {
  return (
    <div className="relative min-h-screen overflow-x-hidden text-velvet-900">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -left-24 top-0 h-[30rem] w-[30rem] rounded-full bg-[#e8c8a2]/38 blur-[110px]" />
        <div className="absolute right-0 top-32 h-[34rem] w-[34rem] rounded-full bg-[#7a4731]/15 blur-[120px]" />
        <div className="absolute bottom-0 left-[22%] h-[26rem] w-[26rem] rounded-full bg-[#d9a97b]/22 blur-[100px]" />
      </div>

      <Navbar />

      <MotionMain
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 w-full px-4 pb-16 pt-6 sm:px-6 lg:px-12"
      >
        <Outlet />
      </MotionMain>

      <Footer />
    </div>
  );
}

export default Layout;
