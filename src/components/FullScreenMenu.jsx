import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { MenuCursor } from './MenuCursor';

export function FullScreenMenu({ isOpen, onClose }) {
  const [hoveringItem, setHoveringItem] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const menuLinks = [
    { name: 'HOME', target: null },
    { name: 'PROJECTS', target: 'projects-scroll' },
    { name: 'SKILLS', target: 'skills' },
    { name: 'TRAINING', target: 'training' },
    { name: 'ACHIEVEMENTS', target: 'timeline' },
    { name: 'EDUCATION', target: 'education' },
    { name: 'CONTACT', target: 'contact' },
  ];

  const handleLinkClick = (e, target) => {
    e.preventDefault();
    onClose();

    if (!target) {
      if (location.pathname !== '/') {
        navigate('/');
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (target === 'contact' || location.pathname === '/') {
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    navigate('/');
    setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
    }, 350);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ y: '-100%' }}
          animate={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-black text-background flex flex-col"
          style={{ cursor: 'none' }}
        >
          <MenuCursor isHoveringItem={hoveringItem} />

          {/* Top Bar spacer — Navbar logo shows through at z-[110] */}
          <div className="h-28 md:h-36 shrink-0" />

          {/* Menu Items */}
          <div className="flex-1 overflow-y-auto px-6 md:px-12 pb-12 pt-4 md:pt-8">
            <nav className="flex flex-col items-center md:items-end w-full gap-2 md:gap-3">
              {menuLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.target ? `/#${link.target}` : '/'}
                  onClick={(e) => handleLinkClick(e, link.target)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
                  onMouseEnter={() => setHoveringItem(true)}
                  onMouseLeave={() => setHoveringItem(false)}
                  whileHover={{ scale: 1.02, x: -6 }}
                  className="font-serif font-bold uppercase leading-[0.88] tracking-tighter hover:italic transition-all duration-300 transform origin-center md:origin-right w-full text-center md:text-right"
                  style={{ fontSize: 'clamp(2.75rem, 7.5vw, 6.5rem)', cursor: 'none' }}
                >
                  {link.name}
                </motion.a>
              ))}
            </nav>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
