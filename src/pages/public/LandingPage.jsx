import { ArrowRight, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button';

const FEATURES = [
  {
    icon: MapPin,
    title: 'Pinpoint Civic Issues',
    description: 'Report potholes, broken streetlights, or sanitation issues with exact map locations.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Routing',
    description: 'Moderators validate reports and route them directly to the responsible municipal department.',
  },
  {
    icon: CheckCircle2,
    title: 'Transparent Resolution',
    description: 'Follow real-time status timelines from submission to verified completion.',
  },
];

const LandingPage = () => {
  return (
    <div>
      <section className="bg-gradient-to-b from-white to-[#F8FAFC] py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center rounded-full bg-[#0D9488]/10 px-3 py-1 text-xs font-semibold text-[#0D9488]">
            Smart Civic Issue Reporting & Management
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
            Empowering Citizens to Build Cleaner, Safer Neighborhoods
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
            CivicPulse connects residents, moderators, and city departments on one unified platform
            for faster civic problem resolution.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link to="/register">
              <Button size="lg">
                Report an Issue
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/map">
              <Button variant="outline" size="lg">
                Explore Community Map
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 inline-flex rounded-lg bg-[#0D9488]/10 p-2.5 text-[#0D9488]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-semibold text-[#0F172A]">{feature.title}</h2>
                <p className="mt-2 text-sm text-slate-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
