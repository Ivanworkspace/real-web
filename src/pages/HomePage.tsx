import React from 'react';
import { HeroGlass } from '../components/home/HeroGlass';
import { Manifesto, ServicesGrid, Method, Results, FinalCta } from '../components/home/Sections';
import { ClientsShowcase } from '../components/ClientsShowcase';
import { Seo } from '../components/Seo';

export function HomePage() {
  return (
    <>
      <Seo
        title="FutureCraft · Costruiamo il futuro della tua azienda | Strategia, brand, siti e comunicazione"
        description="Strategia e consulenza, brand identity, siti web e app, presenza online, social, video e shooting, comparse e frontman, tour virtuali: un solo team per far crescere la tua azienda."
        path="/"
      />
      <HeroGlass />
      <Manifesto />
      <ServicesGrid />
      <Method />
      <section id="clienti" className="relative py-24 md:py-32 px-5">
        <div className="max-w-6xl mx-auto">
          <ClientsShowcase
            title="Con chi lavoriamo"
            subtitle="Aziende che stanno costruendo il loro futuro insieme a noi."
          />
        </div>
      </section>
      <Results />
      <FinalCta />
    </>
  );
}
