import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import TokenTable from '@/components/token/TokenTable';
import { mockPulseData } from '@/utils/mockData';

export default function PulsePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950">
      <Header />
      <main className="pt-16 pb-12">
        <TokenTable columns={mockPulseData.columns} />
      </main>
      <Footer />
    </div>
  );
}
