import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroBanner from '../components/HeroBanner';
import StatCards from '../components/StatCards';
import ChartsPanel from '../components/ChartsPanel';
import InterventionList from '../components/InterventionList';
import MatchingPanel from '../components/MatchingPanel';
import PlanningMessages from '../components/PlanningMessages';
import {
  Profil,
  interventions,
  messages,
  planning,
  prestataires,
  statsAgence,
  statsParticulier,
  statsPrestataire,
} from '../data/mock';

const statsMap = {
  agence: statsAgence,
  prestataire: statsPrestataire,
  particulier: statsParticulier,
};

const Dashboard: React.FC = () => {
  const [profil, setProfil] = useState<Profil>('agence');
  const [section, setSection] = useState('vue');

  const stats = useMemo(() => statsMap[profil], [profil]);

  const showHero = section === 'vue';
  const showStats = section === 'vue';
  const showCharts = section === 'vue';
  const showInterventions = section === 'vue' || section === 'interventions';
  const showMatching = section === 'vue' || section === 'matching';
  const showPlanning = section === 'vue' || section === 'planning' || section === 'messages';

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: 'linear-gradient(180deg, #F7F5F0 0%, #EEF2F0 40%, #E8EEF5 100%)',
        fontFamily: 'Outfit, sans-serif',
      }}
    >
      <Header
        profil={profil}
        onProfilChange={setProfil}
        section={section}
        onSectionChange={setSection}
      />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${profil}-${section}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 sm:space-y-8"
          >
            {showHero && <HeroBanner profil={profil} />}

            {showStats && (
              <section>
                <StatCards stats={stats} />
              </section>
            )}

            {showCharts && (
              <section>
                <ChartsPanel />
              </section>
            )}

            {showInterventions && (
              <section>
                <InterventionList items={interventions} />
              </section>
            )}

            {showMatching && (
              <section>
                <MatchingPanel items={prestataires} />
              </section>
            )}

            {showPlanning && (
              <section>
                <PlanningMessages
                  planning={section === 'messages' ? planning.slice(0, 3) : planning}
                  messages={section === 'planning' ? messages.slice(0, 2) : messages}
                />
              </section>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
