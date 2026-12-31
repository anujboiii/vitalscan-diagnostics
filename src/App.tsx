import { useState } from 'react';
import { AboutUs } from './components/AboutUs';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HealthPackages } from './components/HealthPackages';
import { Hero } from './components/Hero';
import { HomeCollection } from './components/HomeCollection';
import { LabLocator } from './components/LabLocator';
import {
  BookingModal,
  DirectionsModal,
  LoginModal,
  PackageDetailModal,
  PolicyModal,
  TestDetailModal,
} from './components/Modals';
import { Navbar } from './components/Navbar';
import { PopularTests } from './components/PopularTests';
import { ReportDownload } from './components/ReportDownload';
import { TestSearch } from './components/TestSearch';
import { WhyChooseUs } from './components/WhyChooseUs';
import type {
  BookingItem,
  DiagnosticTest,
  HealthPackage,
  LabLocation,
} from './types';

export function App() {
  const [bookingItems, setBookingItems] = useState<BookingItem[]>([]);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [activeTest, setActiveTest] = useState<DiagnosticTest | null>(null);
  const [activePackage, setActivePackage] = useState<HealthPackage | null>(null);
  const [directionsLab, setDirectionsLab] = useState<LabLocation | null>(null);
  const [activePolicy, setActivePolicy] = useState<'privacy' | 'terms' | null>(null);

  const handleBookTest = (test: DiagnosticTest) => {
    setBookingItems((prev) => {
      if (prev.some((item) => item.id === `test-${test.id}`)) return prev;
      return [
        ...prev,
        {
          id: `test-${test.id}`,
          name: test.name,
          type: 'test',
          price: test.price,
          preparation: test.preparation,
        },
      ];
    });
    setBookingOpen(true);
  };

  const handleBookPackage = (pkg: HealthPackage) => {
    setBookingItems((prev) => {
      if (prev.some((item) => item.id === `pkg-${pkg.id}`)) return prev;
      return [
        ...prev,
        {
          id: `pkg-${pkg.id}`,
          name: pkg.name,
          type: 'package',
          price: pkg.price,
          preparation: pkg.preparation,
        },
      ];
    });
    setBookingOpen(true);
  };

  const handleRemoveBookingItem = (id: string) => {
    setBookingItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearBookings = () => {
    setBookingItems([]);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar
        cartCount={bookingItems.length}
        onOpenBooking={() => setBookingOpen(true)}
        onOpenLogin={() => setLoginOpen(true)}
      />

      <main className="flex-1">
        <Hero onOpenBooking={() => setBookingOpen(true)} />

        <TestSearch
          onViewTest={setActiveTest}
          onBookTest={handleBookTest}
          onViewPackage={setActivePackage}
          onBookPackage={handleBookPackage}
        />

        <PopularTests onViewTest={setActiveTest} onBookTest={handleBookTest} />

        <HealthPackages
          onViewPackage={setActivePackage}
          onBookPackage={handleBookPackage}
        />

        <HomeCollection />

        <WhyChooseUs />

        <LabLocator onDirections={setDirectionsLab} />

        <ReportDownload />

        <AboutUs />

        <FaqSection />

        <ContactSection />
      </main>

      <Footer
        onOpenPolicy={setActivePolicy}
        onOpenBooking={() => setBookingOpen(true)}
      />

      {/* Interactive Modals */}
      {activeTest && (
        <TestDetailModal
          test={activeTest}
          onClose={() => setActiveTest(null)}
          onBook={handleBookTest}
        />
      )}

      {activePackage && (
        <PackageDetailModal
          pkg={activePackage}
          onClose={() => setActivePackage(null)}
          onBook={handleBookPackage}
        />
      )}

      {bookingOpen && (
        <BookingModal
          items={bookingItems}
          onRemove={handleRemoveBookingItem}
          onClear={handleClearBookings}
          onClose={() => setBookingOpen(false)}
        />
      )}

      {loginOpen && <LoginModal onClose={() => setLoginOpen(false)} />}

      {directionsLab && (
        <DirectionsModal
          location={directionsLab}
          onClose={() => setDirectionsLab(null)}
        />
      )}

      {activePolicy && (
        <PolicyModal
          policy={activePolicy}
          onClose={() => setActivePolicy(null)}
        />
      )}
    </div>
  );
}

export default App;
