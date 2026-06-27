import { Helmet } from 'react-helmet-async';
import CaseStudies from '../components/sections/CaseStudies';

const ArchitecturePage = () => (
  <>
    <Helmet>
      <title>Architecture — Shubham Mandal</title>
      <meta name="description" content="System-design deep dives into Shubham Mandal's flagship AI platforms — the architecture, decisions, and impact behind the builds." />
    </Helmet>
    <div className="route-page">
      <CaseStudies />
    </div>
  </>
);

export default ArchitecturePage;
