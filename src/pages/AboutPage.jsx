import { Helmet } from 'react-helmet-async';
import About from '../components/sections/About';
import Experience from '../components/sections/Experience';
import Skills from '../components/sections/Skills';

// Phase 1: About reuses the existing Overview / Deployments / Stack sections so
// nothing is lost. Phase 4 reorganizes this into a studio narrative + Founder block.
const AboutPage = () => (
  <>
    <Helmet>
      <title>About — Forge & Function</title>
      <meta name="description" content="Forge & Function is a founder-led AI engineering studio. Founded and led by Shubham Mandal, bridging applied AI with resilient enterprise infrastructure." />
    </Helmet>
    <div className="route-page">
      <About />
      <Experience />
      <Skills />
    </div>
  </>
);

export default AboutPage;
