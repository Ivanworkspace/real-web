import React from 'react';
import { Home3D } from '../components/home3d/Home3D';
import { Seo } from '../components/Seo';

export function HomePage() {
  return (
    <>
      <Seo
        title="FutureCraft · Costruiamo il futuro della tua azienda | Strategia, brand, siti e comunicazione"
        description="Strategia e consulenza, brand identity, siti web e app, presenza online, social, video e shooting, comparse e frontman, tour virtuali: un solo team per far crescere la tua azienda."
        path="/"
      />
      <Home3D />
    </>
  );
}
