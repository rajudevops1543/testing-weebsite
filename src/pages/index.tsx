import { HeroSection, DynamicAgentDemo } from '../components/21stdev';
import Layout from '../components/layout/Layout';

export default function Home() {
  return (
    <Layout>
      <HeroSection />
      <DynamicAgentDemo />
      {/* Add more dynamic 21st.dev UI components here */}
    </Layout>
  );
}