import { Helmet } from 'react-helmet-async';
import Experience from '../components/sections/Experience';

const DeploymentsPage = () => (
  <>
    <Helmet>
      <title>Deployments — Shubham Mandal</title>
      <meta name="description" content="Roles and systems Shubham Mandal has shipped to production — from enterprise AI platforms to mission-critical infrastructure." />
    </Helmet>
    <div className="route-page">
      <Experience />
    </div>
  </>
);

export default DeploymentsPage;
