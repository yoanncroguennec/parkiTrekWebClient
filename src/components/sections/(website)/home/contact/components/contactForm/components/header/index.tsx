import {
  ContactEyebrow,
  ContactEyebrowLine,
  ContactEyebrowText,
  ContactFormTitle,
  ContactFormTitleAccent,
} from './ContactHeader.Styles';

export default function ContactHeader() {
  return (
    <>
      <ContactEyebrow>
        <ContactEyebrowLine />

        <ContactEyebrowText>Contez-moi</ContactEyebrowText>
      </ContactEyebrow>

      <ContactFormTitle component="h2">
        On vous <ContactFormTitleAccent>écoute.</ContactFormTitleAccent>
      </ContactFormTitle>
    </>
  );
}
