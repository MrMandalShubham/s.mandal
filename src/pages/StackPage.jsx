import { Helmet } from 'react-helmet-async';
import Skills from '../components/sections/Skills';

const StackPage = () => (
  <>
    <Helmet>
      <title>Stack — Shubham Mandal</title>
      <meta name="description" content="The languages, frameworks, databases, and cloud platforms Shubham Mandal builds production AI systems with." />
    </Helmet>
    <div className="route-page">
      <Skills />
    </div>
  </>
);

export default StackPage;
