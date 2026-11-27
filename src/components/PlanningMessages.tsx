import React from 'react';
import { motion } from 'framer-motion';
import { Creneau, Message } from '../data/mock';

interface PlanningMessagesProps {
  planning: Creneau[];
  messages: Message[];
}

const PlanningMessages: React.FC<PlanningMessagesProps> = ({ planning, messages }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.55 }}
        className="rounded-2xl p-4 sm:p-6"
        style={{
          background: '#fff',
          boxShadow: '0 4px 24px rgba(53,94,59,0.06)',
          border: '1px solid rgba(53,94,59,0.08)',
        }}
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-lg font-bold" style={{ color: '#1a2e1f', fontFamily: 'Syne, sans-serif' }}>
              Planning synchronisé
            </h3>
            <p className="text-xs mt-0.5" style={{ color: '#7D7D7D', fontFamily: 'Outfit, sans-serif' }}>
              Google Calendar · Outlook
            </p>
          </div>
          <span
            className="text-[10px] font-semibold px-2.5 py-1 rounded-full"
            style={{ background: 'rgba(53,94,59,0.1)', color: '#355E3B', fontFamily: 'Outfit, sans-serif' }}
          >
            Semaine 48
          </span>
        </div>

        <div className="space-y-2.5">
          {planning.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ x: 4 }}
              className="flex items-stretch gap-3 rounded-xl overflow-hidden"
              style={{ background: 'rgba(53,94,59,0.03)' }}
            >
              <div className="w-1.5 shrink-0" style={{ background: c.couleur }} />
              <div className="flex-1 py-3 pr-3 flex items-center justify-between gap-2 min-w-0">
                <div className="min-w-0">
                  <p className="text-sm font-semibold truncate" style={{ color: '#1a2e1f', fontFamily: 'Outfit, sans-serif' }}>
                    {c.titre}
                  </p>
                  <p className="text-xs" style={{ color: '#7D7D7D', fontFamily: 'Outfit, sans-serif' }}>
                    {c.heure}
                  </p>
                </div>
                <span
                  className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: c.couleur, fontFamily: 'Syne, sans-serif' }}
                >
                  {c.jour}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.55 }}
        className="rounded-2xl p-4 sm:p-6"
        style={{
          background: '#fff',
          boxShadow: '0 4px 24px rgba(53,94,59,0.06)',
          border: '1px solid rgba(53,94,59,0.08)',
        }}
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-lg font-bold" style={{ color: '#1a2e1f', fontFamily: 'Syne, sans-serif' }}>
              Messagerie
            </h3>
            <p className="text-xs mt-0.5" style={{ color: '#7D7D7D', fontFamily: 'Outfit, sans-serif' }}>
              Échanges entre les parties
            </p>
          </div>
          <span
            className="text-[10px] font-semibold px-2.5 py-1 rounded-full text-white"
            style={{ background: '#4A90E2', fontFamily: 'Outfit, sans-serif' }}
          >
            {messages.filter((m) => m.nonLu).length} non lus
          </span>
        </div>

        <div className="space-y-2">
          {messages.map((m, i) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ backgroundColor: 'rgba(74,144,226,0.06)' }}
              className="flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-colors"
              style={{ background: m.nonLu ? 'rgba(74,144,226,0.04)' : 'transparent' }}
            >
              <div className="relative shrink-0">
                <img
                  src={m.avatar}
                  alt={m.auteur}
                  className="w-10 h-10 rounded-full object-cover"
                  loading="lazy"
                />
                {m.nonLu && (
                  <span
                    className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white"
                    style={{ background: '#4A90E2' }}
                  />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p
                    className="text-sm font-semibold truncate"
                    style={{
                      color: '#1a2e1f',
                      fontFamily: 'Outfit, sans-serif',
                      fontWeight: m.nonLu ? 700 : 600,
                    }}
                  >
                    {m.auteur}
                  </p>
                  <span className="text-[10px] shrink-0" style={{ color: '#7D7D7D', fontFamily: 'Outfit, sans-serif' }}>
                    {m.heure}
                  </span>
                </div>
                <p className="text-[10px] mb-0.5" style={{ color: '#D2B48C', fontFamily: 'Outfit, sans-serif' }}>
                  {m.role}
                </p>
                <p
                  className="text-xs truncate"
                  style={{
                    color: m.nonLu ? '#333' : '#7D7D7D',
                    fontFamily: 'Outfit, sans-serif',
                  }}
                >
                  {m.apercu}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default PlanningMessages;
