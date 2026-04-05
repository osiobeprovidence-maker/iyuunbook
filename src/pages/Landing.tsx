import { Link } from "react-router-dom";
import { Button } from "@/src/components/ui/button";
import { Compass, Star, CalendarCheck, TrendingUp, Users, ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";

export default function Landing() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-zinc-50 -z-10" />
        <div className="absolute inset-y-0 right-0 w-1/2 bg-zinc-100 rounded-l-[100px] -z-10 hidden lg:block" />
        
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-sm font-medium text-zinc-800 mb-8">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
              The discovery-first booking platform
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-zinc-950 mb-8 leading-tight">
              Discover talent. <br className="hidden md:block" />
              <span className="text-zinc-500">Book instantly.</span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              iyuun.book connects you with top-tier professionals and organizations. Whether you're looking to book a service or grow your own business, everything you need is right here.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/explore">
                <Button className="rounded-full px-8 py-6 text-lg w-full sm:w-auto gap-2">
                  <Compass className="w-5 h-5" /> Explore Lookbook
                </Button>
              </Link>
              <Link to="/auth">
                <Button variant="outline" className="rounded-full px-8 py-6 text-lg w-full sm:w-auto bg-white">
                  Join as a Professional
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How it works / Platform Features */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Built for growth and discovery</h2>
            <p className="text-zinc-500 text-lg">
              A seamless experience for both clients looking for services and professionals building their brand.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="p-8 rounded-3xl bg-zinc-50 border border-zinc-100">
              <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-zinc-200 flex items-center justify-center mb-6">
                <Compass className="w-6 h-6 text-zinc-900" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Visual Discovery</h3>
              <p className="text-zinc-500 leading-relaxed">
                Our Lookbook puts your work front and center. Clients browse high-quality portfolios, not just text listings.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-zinc-50 border border-zinc-100">
              <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-zinc-200 flex items-center justify-center mb-6">
                <CalendarCheck className="w-6 h-6 text-zinc-900" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Instant Booking</h3>
              <p className="text-zinc-500 leading-relaxed">
                Clients can view your real-time availability and book services instantly without back-and-forth messaging.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-zinc-50 border border-zinc-100">
              <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-zinc-200 flex items-center justify-center mb-6">
                <TrendingUp className="w-6 h-6 text-zinc-900" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Business Analytics</h3>
              <p className="text-zinc-500 leading-relaxed">
                Track your profile views, booking conversion rates, and revenue directly from your professional dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-zinc-950 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Simple, transparent pricing</h2>
            <p className="text-zinc-400 text-lg">
              Start for free as a user, or upgrade to a professional plan to unlock business tools and accept bookings.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Normal User */}
            <div className="p-8 rounded-3xl bg-zinc-900 border border-zinc-800 flex flex-col">
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-zinc-300 mb-2">Normal User</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-bold">Free</span>
                </div>
                <p className="text-zinc-400 text-sm">Perfect for discovering and booking services.</p>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-start gap-3 text-zinc-300">
                  <CheckCircle2 className="w-5 h-5 text-zinc-500 shrink-0" />
                  <span>Browse the Lookbook</span>
                </li>
                <li className="flex items-start gap-3 text-zinc-300">
                  <CheckCircle2 className="w-5 h-5 text-zinc-500 shrink-0" />
                  <span>Book services instantly</span>
                </li>
                <li className="flex items-start gap-3 text-zinc-300">
                  <CheckCircle2 className="w-5 h-5 text-zinc-500 shrink-0" />
                  <span>Track booking history</span>
                </li>
                <li className="flex items-start gap-3 text-zinc-300">
                  <CheckCircle2 className="w-5 h-5 text-zinc-500 shrink-0" />
                  <span>Leave public reviews</span>
                </li>
              </ul>
              <Link to="/auth">
                <Button className="w-full rounded-xl bg-white text-zinc-950 hover:bg-zinc-200">Create Free Account</Button>
              </Link>
            </div>

            {/* Individual Professional */}
            <div className="p-8 rounded-3xl bg-white text-zinc-950 border border-zinc-200 flex flex-col relative transform md:-translate-y-4 shadow-2xl">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-zinc-950 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                Most Popular
              </div>
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-zinc-600 mb-2">Individual Professional</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-bold">₦3,500</span>
                  <span className="text-zinc-500 font-medium">/month</span>
                </div>
                <p className="text-zinc-600 text-sm">For student entrepreneurs and solo service providers.</p>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-start gap-3 text-zinc-700">
                  <CheckCircle2 className="w-5 h-5 text-zinc-950 shrink-0" />
                  <span className="font-medium">Appear in Lookbook discovery</span>
                </li>
                <li className="flex items-start gap-3 text-zinc-700">
                  <CheckCircle2 className="w-5 h-5 text-zinc-950 shrink-0" />
                  <span>List unlimited services</span>
                </li>
                <li className="flex items-start gap-3 text-zinc-700">
                  <CheckCircle2 className="w-5 h-5 text-zinc-950 shrink-0" />
                  <span>Upload portfolio images</span>
                </li>
                <li className="flex items-start gap-3 text-zinc-700">
                  <CheckCircle2 className="w-5 h-5 text-zinc-950 shrink-0" />
                  <span>Accept and manage bookings</span>
                </li>
                <li className="flex items-start gap-3 text-zinc-700">
                  <CheckCircle2 className="w-5 h-5 text-zinc-950 shrink-0" />
                  <span>Basic business analytics</span>
                </li>
              </ul>
              <Link to="/auth">
                <Button className="w-full rounded-xl bg-zinc-950 text-white hover:bg-zinc-800">Start Selling</Button>
              </Link>
            </div>

            {/* Organization */}
            <div className="p-8 rounded-3xl bg-zinc-900 border border-zinc-800 flex flex-col">
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-zinc-300 mb-2">Organization</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-bold">₦10,000</span>
                  <span className="text-zinc-500 font-medium">/month</span>
                </div>
                <p className="text-zinc-400 text-sm">For teams, salons, and structured businesses.</p>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-start gap-3 text-zinc-300">
                  <CheckCircle2 className="w-5 h-5 text-zinc-500 shrink-0" />
                  <span>Everything in Individual</span>
                </li>
                <li className="flex items-start gap-3 text-zinc-300">
                  <CheckCircle2 className="w-5 h-5 text-zinc-500 shrink-0" />
                  <span className="font-medium text-white">Team member management</span>
                </li>
                <li className="flex items-start gap-3 text-zinc-300">
                  <CheckCircle2 className="w-5 h-5 text-zinc-500 shrink-0" />
                  <span>Storefront & map location</span>
                </li>
                <li className="flex items-start gap-3 text-zinc-300">
                  <CheckCircle2 className="w-5 h-5 text-zinc-500 shrink-0" />
                  <span>Assign services to staff</span>
                </li>
                <li className="flex items-start gap-3 text-zinc-300">
                  <CheckCircle2 className="w-5 h-5 text-zinc-500 shrink-0" />
                  <span>Advanced team analytics</span>
                </li>
              </ul>
              <Link to="/auth">
                <Button className="w-full rounded-xl bg-zinc-800 text-white hover:bg-zinc-700">Setup Organization</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-zinc-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Ready to get started?</h2>
          <p className="text-xl text-zinc-500 mb-10 max-w-2xl mx-auto">
            Join thousands of users and professionals already using iyuun.book to connect and grow.
          </p>
          <Link to="/auth">
            <Button className="rounded-full px-10 py-7 text-lg gap-2 shadow-xl shadow-zinc-200">
              Create your account <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-white border-t border-zinc-200 py-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-zinc-950 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg leading-none">i</span>
            </div>
            <span className="font-semibold text-xl tracking-tight">iyuun.book</span>
          </div>
          <p className="text-sm text-zinc-500">© {new Date().getFullYear()} iyuun.book. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
