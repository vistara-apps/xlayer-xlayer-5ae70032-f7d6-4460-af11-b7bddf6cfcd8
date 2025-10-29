import Header from './components/Header';
import Hero from './components/Hero';
import TrendingTopics from './components/TrendingTopics';
import PredictionMarkets from './components/PredictionMarkets';
import CurateTrends from './components/CurateTrends';
import TrendNFTs from './components/TrendNFTs';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      <main>
        <Hero />
        <TrendingTopics />
        <PredictionMarkets />
        <CurateTrends />
        <TrendNFTs />
      </main>
      <Footer />
    </div>
  );
}
