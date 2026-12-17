import React from 'react';
import { HeroGlass } from '../components/home/HeroGlass';
import { Manifesto, ServicesBento, FaceSection, Method, Results, FinalCta } from '../components/home/Sections';
import { Offer } from '../components/home/Offer';
import { ClientsShowcase } from '../components/ClientsShowcase';
import { Seo } from '../components/Seo';

export function HomePage() {
  return (
    <>
      <Seo
        title="FutureCraft · Agenzia di comunicazione e social media in Campania"
        description="Social media management, video e reel, shooting, comparse e frontman, siti web, tour virtuali e consulenza per aziende in provincia di Caserta e in Campania."
        path="/"
      />
      <HeroGlass />
      <Manifesto />
      <ServicesBento />
      <FaceSection />
      <Method />
      <Results />
      <section id="clienti" className="relative py-24 md:py-32 px-5">
        <div className="max-w-6xl mx-auto">
          <ClientsShowcase
            title="Con chi lavoriamo"
            subtitle="Ogni settore ha il suo linguaggio. Ristoranti, moda, eventi e servizi: stesso metodo, risultati diversi."
          />
        </div>
      </section>
      <Offer />
      <FinalCta />
    </>
  );
}
