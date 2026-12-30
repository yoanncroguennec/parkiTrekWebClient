'use client';

import { ChangeEvent, FormEvent, useState } from 'react';

import { MenuItem, SelectChangeEvent } from '@mui/material';

// COMPONENTS
import { ContactField, ContactHeader, ContactFooter } from './components';

// ICONS
import {
  FiChevronDown,
  FiLock,
  FiMessageCircle,
  FiNavigation,
  FiPhone,
  FiSend,
  FiUser,
  FiUsers,
} from 'react-icons/fi';

// STYLES
import {
  ContactFormCard,
  ContactFormLayout,
  ContactNameEmailGrid,
  ContactFieldWrapper,
  ContactFieldIcon,
  ContactSelect,
  ContactMessageIcon,
  ContactMessageField,
  ContactMessageCounter,
  ContactPrivacyContainer,
  ContactPrivacyText,
} from './ContactForm.Styles';
import { PrimaryButton } from '@/src/components/ui';

/* =====================================================
   TYPES
===================================================== */

export interface ContactFormValues {
  name: string;
  email: string;
  organization: string;
  subject: string;
  message: string;
}

/* =====================================================
   DATA
===================================================== */

const subjects = [
  'Question sur Parki Trek',
  'Partenariat',
  'Sponsoring',
  'Presse / média',
  'Témoignage',
  'Soutien au projet',
  'Autre demande',
];

/* =====================================================
   COMPONENT
===================================================== */

export default function ContactForm() {
  const [form, setForm] = useState<ContactFormValues>({
    name: '',
    email: '',
    organization: '',
    subject: '',
    message: '',
  });

  /* =====================================================
     FORM HANDLERS
  ===================================================== */

  const handleChange = (
    event:
      | ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
      | SelectChangeEvent<string>,
  ) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // À remplacer par l'appel à ton API ou à ton service d'envoi.
    console.log('Contact form submitted:', form);
  };

  /* =====================================================
     RENDER
  ===================================================== */

  return (
    <ContactFormCard className="contact-form">
      {/* HEADER */}

      <ContactHeader />

      {/* FORMULAIRE */}

      <ContactFormLayout component="form" onSubmit={handleSubmit}>
        {/* NOM / EMAIL */}

        <ContactNameEmailGrid>
          <ContactField
            className="contact-field"
            name="name"
            icon={<FiUser size={18} />}
            placeholder="Votre prénom *"
            value={form.name}
            required
            onChange={handleChange}
          />

          <ContactField
            className="contact-field"
            name="email"
            icon={<FiUser size={18} />}
            placeholder="Votre nom de famille *"
            type="email"
            value={form.email}
            required
            onChange={handleChange}
          />
        </ContactNameEmailGrid>

        <ContactNameEmailGrid>
          <ContactField
            className="contact-field"
            name="name"
            icon={<FiUser size={18} />}
            placeholder="Votre email *"
            value={form.name}
            required
            onChange={handleChange}
          />

          <ContactField
            className="contact-field"
            name="email"
            icon={<FiPhone size={18} />}
            placeholder="Votre numéro de téléphone *"
            type="email"
            value={form.email}
            required
            onChange={handleChange}
          />
        </ContactNameEmailGrid>

        {/* ORGANISATION */}

        <ContactField
          className="contact-field"
          name="organization"
          icon={<FiUsers size={18} />}
          placeholder="Votre structure (optionnel)"
          value={form.organization}
          onChange={handleChange}
        />

        {/* SUJET */}

        <ContactFieldWrapper className="contact-field">
          <ContactFieldIcon>
            <FiNavigation size={18} />
          </ContactFieldIcon>

          <ContactSelect
            name="subject"
            value={form.subject}
            onChange={handleChange}
            displayEmpty
            fullWidth
            required
            IconComponent={FiChevronDown}
            renderValue={(selected) => selected || 'Sujet de votre message *'}
            inputProps={{
              'aria-label': 'Sujet de votre message',
            }}
          >
            <MenuItem value="" disabled>
              Sujet de votre message *
            </MenuItem>

            {subjects.map((subject) => (
              <MenuItem key={subject} value={subject}>
                {subject}
              </MenuItem>
            ))}
          </ContactSelect>
        </ContactFieldWrapper>

        {/* MESSAGE */}

        <ContactFieldWrapper className="contact-field">
          <ContactMessageIcon>
            <FiMessageCircle size={18} />
          </ContactMessageIcon>

          <ContactMessageField
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Votre message *"
            multiline
            minRows={5}
            maxRows={8}
            fullWidth
            required
            inputProps={{
              'aria-label': 'Votre message',
            }}
            slotProps={{
              htmlInput: {
                maxLength: 1000,
              },
            }}
          />

          <ContactMessageCounter>
            {form.message.length} / 1000
          </ContactMessageCounter>
        </ContactFieldWrapper>

        {/* BOUTON D'ENVOI */}

        <PrimaryButton
          buttons={[
            {
              active: true,
              endIcon: FiSend,
              // onClick: handleMyTreks,
              text: 'Envoyer le message',
              variant: 'contained',
              background: 'linear-gradient(90deg, #22c55e, #84cc16)',
              boxShadow: '0 15px 35px rgba(34,197,94,.35)',
              backgroundHover: 'linear-gradient(90deg, #22c55e, #84cc16)',
            },
          ]}
        />

        {/* CONFIDENTIALITÉ */}
        <ContactPrivacyContainer>
          <FiLock size={17} aria-hidden="true" />

          <ContactPrivacyText>
            Vos informations sont confidentielles et ne seront jamais partagées.
          </ContactPrivacyText>
        </ContactPrivacyContainer>
      </ContactFormLayout>

      {/* FOOTER */}

      <ContactFooter />
    </ContactFormCard>
  );
}
