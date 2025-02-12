
import { Scene } from '../components/Scene';
import { Hero } from '../components/Hero';

const Index = () => {
  return (
    <div className="w-full min-h-screen relative bg-background">
      <Scene />
      <div className="relative z-10">
        <Hero />
      </div>
    </div>
  );
};

export default Index;
