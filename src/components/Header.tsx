import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Profil, navItems, profilLabels } from '../data/mock';

interface HeaderProps {
  profil: Profil;
  onProfilChange: (p: Profil) => void;
  section: string;
  onSectionChange: (s: string) => void;
}

const profils: Profil[] = ['agence', 'prestataire', 'particulier'];

const Header: React.FC<HeaderProps> = ({ profil, onProfilChange, section, onSectionChange }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profilOpen, setProfilOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 backdrop-blur-xl"
      style={{ background: 'rgba(255,255,255,0.86)', borderBottom: '1px solid rgba(53,94,59,0.12)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <button
            type="button"
            onClick={() => onSectionChange('vue')}
            className="flex items-center gap-2.5 group"
          >
            <motion.div
              whileHover={{ rotate: 8, scale: 1.05 }}
              className="w-9 h-9 md:w-10 md:h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #355E3B, #4A90E2)' }}
            >
              <span className="text-white font-bold text-lg" style={{ fontFamily: 'Syne, sans-serif' }}>Y</span>
            </motion.div>
            <div className="text-left">
              <span
                className="block text-xl md:text-2xl font-extrabold tracking-tight leading-none"
                style={{ fontFamily: 'Syne, sans-serif', color: '#355E3B' }}
              >
                Yanxy
              </span>
              <span className="hidden sm:block text-[10px] uppercase tracking-[0.2em]" style={{ color: '#7D7D7D' }}>
                Interventions
              </span>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => onSectionChange(item.id)}
                whileHover={{ y: -1 }}
                className="relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors"
                style={{
                  color: section === item.id ? '#355E3B' : '#7D7D7D',
                  fontFamily: 'Outfit, sans-serif',
                }}
              >
                {item.label}
                {section === item.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-2 right-2 -bottom-0.5 h-0.5 rounded-full"
                    style={{ background: '#4A90E2' }}
                  />
                )}
              </motion.button>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            <div className="relative">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setProfilOpen(!profilOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium"
                style={{ background: 'rgba(74,144,226,0.1)', color: '#355E3B', fontFamily: 'Outfit, sans-serif' }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{
                    background: profil === 'agence' ? '#4A90E2' : profil === 'prestataire' ? '#D2B48C' : '#355E3B',
                  }}
                />
                <span className="hidden sm:inline max-w-[120px] truncate">{profilLabels[profil]}</span>
                <span className="sm:hidden capitalize">{profil}</span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </motion.button>
              <AnimatePresence>
                {profilOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    className="absolute right-0 mt-2 w-52 rounded-2xl overflow-hidden shadow-xl z-50"
                    style={{ background: '#fff', border: '1px solid rgba(53,94,59,0.1)' }}
                  >
                    {profils.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => {
                          onProfilChange(p);
                          setProfilOpen(false);
                        }}
                        className="w-full text-left px-4 py-3 text-sm transition-colors hover:bg-[rgba(74,144,226,0.08)]"
                        style={{
                          color: profil === p ? '#4A90E2' : '#333',
                          fontFamily: 'Outfit, sans-serif',
                          fontWeight: profil === p ? 600 : 400,
                        }}
                      >
                        {profilLabels[p]}
                        <span className="block text-[11px] capitalize" style={{ color: '#7D7D7D' }}>
                          Espace {p}
                        </span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-xl"
              style={{ background: 'rgba(53,94,59,0.08)' }}
              aria-label="Menu"
            >
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="block w-5 h-0.5 rounded"
                style={{ background: '#355E3B' }}
              />
              <motion.span
                animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block w-5 h-0.5 rounded"
                style={{ background: '#355E3B' }}
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="block w-5 h-0.5 rounded"
                style={{ background: '#355E3B' }}
              />
            </motion.button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden"
            style={{ borderTop: '1px solid rgba(53,94,59,0.1)' }}
          >
            <div className="px-4 py-3 flex flex-col gap-1">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => {
                    onSectionChange(item.id);
                    setMenuOpen(false);
                  }}
                  className="text-left px-4 py-3 rounded-xl text-sm font-medium"
                  style={{
                    background: section === item.id ? 'rgba(74,144,226,0.12)' : 'transparent',
                    color: section === item.id ? '#355E3B' : '#7D7D7D',
                    fontFamily: 'Outfit, sans-serif',
                  }}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
