import { Helmet } from 'react-helmet-async';
import Contact from '../components/sections/Contact';

const ContactPage = () => (
  <>
    <Helmet>
      <title>Start a Project — Forge & Function</title>
      <meta name="description" content="Start a project with Forge & Function — AI engineering, full-stack platforms, and automation built and shipped to production. Tell us what you're building." />
    </Helmet>
    <div className="route-page">
      <Contact />
    </div>
  </>
);

export default ContactPage;
