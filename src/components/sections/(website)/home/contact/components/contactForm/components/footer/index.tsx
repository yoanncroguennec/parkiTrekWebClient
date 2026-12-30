import React from 'react';
import { FiHeart, FiMessageCircle, FiUsers } from 'react-icons/fi';
import { ContactFeaturesGrid } from './ContactFooter.Styles';
import { Feature } from './feature';

export default function ContactFooter() {
  return (
    <>
      <ContactFeaturesGrid>
        <Feature
          className="contact-feature"
          icon={<FiMessageCircle size={17} />}
          title="Réponse rapide"
        />

        <Feature
          className="contact-feature"
          icon={<FiHeart size={17} />}
          title="À l’écoute"
        />

        <Feature
          className="contact-feature"
          icon={<FiUsers size={17} />}
          title="Une aventure collective"
        />
      </ContactFeaturesGrid>
    </>
  );
}
