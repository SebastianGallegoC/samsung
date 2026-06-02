import { Layout } from './components/Layout';
import { LiveRegionProvider } from './components/LiveRegion';
import { HeroSection } from './components/HeroSection';
import { FeaturesSection } from './components/FeaturesSection';
import { SpecsSection } from './components/SpecsSection';
import { VideoSection } from './components/VideoSection';
import { PurchaseSection } from './components/PurchaseSection';

export default function App() {
  return (
    <LiveRegionProvider>
      <Layout>
        <HeroSection />
        <FeaturesSection />
        <SpecsSection />
        <VideoSection />
        <PurchaseSection />
      </Layout>
    </LiveRegionProvider>
  );
}
