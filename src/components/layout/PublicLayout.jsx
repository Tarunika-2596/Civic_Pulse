import { Outlet } from 'react-router-dom';
import Footer from './Footer';
import Navbar from './Navbar';

const PublicLayout = () => {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC]">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default PublicLayout;
