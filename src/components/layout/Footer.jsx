import { Link } from 'react-router-dom';

const CURRENT_YEAR = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-white py-6 text-sm text-slate-500">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <p>© {CURRENT_YEAR} CivicPulse. Smart Civic Issue Reporting & Management.</p>
        <div className="flex items-center gap-5">
          <Link to="/" className="hover:text-[#0D9488]">
            Home
          </Link>
          <Link to="/map" className="hover:text-[#0D9488]">
            Community Map
          </Link>
          <Link to="/login" className="hover:text-[#0D9488]">
            Portal Login
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
