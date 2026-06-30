import { Helmet } from 'react-helmet-async';
import About from '../components/sections/About';

const OverviewPage = () => (
  <>
    <Helmet>
      <title>Overview — Shubham Mandal</title>
      <meta name="description" content="Shubham Mandal — AI Engineer bridging applied AI with resilient enterprise infrastructure. The operator behind the systems." />
    </Helmet>
    <div className="route-page">
      <About />
    </div>
  </>
);

export default OverviewPage;
