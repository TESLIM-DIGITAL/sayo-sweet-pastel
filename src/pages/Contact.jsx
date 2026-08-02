import { contactContent } from '../config/contact';
import ContactAvailability from '../sections/ContactAvailability';
import ContactDetails from '../sections/ContactDetails';
import PageIntroduction from '../sections/PageIntroduction';

/**
 * The page composes configuration-driven sections and owns the primary
 * landmark required by the application shell.
 */
function Contact() {
  return (
    <main className="contact-page" id="main-content">
      <PageIntroduction content={contactContent.pageHeader} />
      <ContactDetails content={contactContent.contactDetails} />
      <ContactAvailability content={contactContent.availability} />
    </main>
  );
}

export default Contact;
