import { Helmet } from 'react-helmet-async';
import Contact from '../components/sections/Contact';

const ConnectPage = () => (
  <>
    <Helmet>
      <title>Connect — Shubham Mandal</title>
      <meta name="description" content="Hire Shubham Mandal for AI engineering contracts, infrastructure consulting, and platform builds worldwide. Let's build something extraordinary." />
    </Helmet>
    <div className="route-page">
      <Contact />
    </div>
  </>
);

export default ConnectPage;
