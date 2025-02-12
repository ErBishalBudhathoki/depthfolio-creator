
import { Scene } from '../components/Scene';
import { Hero } from '../components/Hero';

const Index = () => {
  return (
    <main className="relative min-h-screen w-full">
      <Scene />
      <div className="absolute inset-0 z-10">
        <Hero />
      </div>
    </main>
  );
};

export default Index;
