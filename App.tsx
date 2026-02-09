import React from 'react';
import NGOSDOTile from './components/NGOSDOTile';
import { TrendingUp, Users, Zap, Heart } from 'lucide-react';

export default function App() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-[#FAF9F6] font-sans text-[#1a1a1a]">
      <div className="layout-container flex h-full grow flex-col">
        {/* Header */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-200 px-6 py-4 md:px-20 lg:px-40 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
          <div className="flex items-center gap-4 text-[#D62828]">
            <div className="size-6">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z" fill="currentColor"></path>
              </svg>
            </div>
            <h2 className="text-[#1a1a1a] text-xl font-bold leading-tight tracking-tight">NonProfitHero</h2>
          </div>
          <div className="flex flex-1 justify-end gap-8 items-center">
            <nav className="hidden md:flex items-center gap-9">
              <a className="text-gray-600 hover:text-[#D62828] text-sm font-medium transition-colors" href="#">Solutions</a>
              <a className="text-gray-600 hover:text-[#D62828] text-sm font-medium transition-colors" href="#">Impact</a>
              <a className="text-gray-600 hover:text-[#D62828] text-sm font-medium transition-colors" href="#">Pricing</a>
            </nav>
            <div className="flex gap-3">
              <button className="flex min-w-[120px] cursor-pointer items-center justify-center rounded-lg h-10 px-5 bg-[#D62828] text-white text-sm font-bold shadow-lg shadow-[#D62828]/20 hover:scale-105 transition-transform">
                Get Started
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 flex flex-col py-12 px-6 md:px-20 lg:px-40">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Left Content Column */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="mb-10">
                <h1 className="text-[#1a1a1a] text-4xl md:text-5xl font-black leading-[1.1] tracking-tight mb-6">
                  Visualize Your <span className="text-[#D62828]">Donor Journey</span> in Real-Time
                </h1>
                <p className="text-gray-600 text-lg md:text-xl max-w-xl">
                  A sophisticated impact loop visualization showing the transition from initial awareness to sustained global advocacy.
                </p>
              </div>

              {/* Stats Row */}
              <div className="flex flex-col gap-4 mb-10">
                <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm flex justify-between items-center group hover:border-[#D62828]/30 transition-colors">
                  <div>
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Donor Retention</p>
                    <span className="text-4xl font-black text-[#1a1a1a] tracking-tighter">+47%</span>
                  </div>
                  <div className="text-[#F77F00] bg-[#F77F00]/10 px-3 py-1 rounded-full text-sm font-bold">
                    +12% Momentum
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm flex justify-between items-center group hover:border-[#D62828]/30 transition-colors">
                  <div>
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Lifetime Giving</p>
                    <span className="text-4xl font-black text-[#1a1a1a] tracking-tighter">3.1x</span>
                  </div>
                  <div className="text-[#F77F00] bg-[#F77F00]/10 px-3 py-1 rounded-full text-sm font-bold">
                    Growth Peak
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm flex justify-between items-center group hover:border-[#D62828]/30 transition-colors">
                  <div>
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Impact Multiplier</p>
                    <span className="text-4xl font-black text-[#1a1a1a] tracking-tighter">4.2x</span>
                  </div>
                  <div className="text-[#D62828] bg-[#D62828]/10 px-3 py-1 rounded-full text-sm font-bold">
                    High Urgency
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex-1 px-8 py-5 bg-[#D62828] text-white rounded-xl font-bold text-lg hover:bg-red-700 transition-all shadow-xl shadow-[#D62828]/30">
                  Get Started Now
                </button>
                <button className="flex-1 px-8 py-5 bg-white text-[#F77F00] border-2 border-[#F77F00] rounded-xl font-bold text-lg hover:bg-[#F77F00]/5 transition-all">
                  Book Strategy Call
                </button>
              </div>
            </div>

            {/* Right Interactive Tile Column */}
            <div className="lg:col-span-7 sticky top-28">
               {/* 
                  This is the extracted component. 
                  It replaces the original HTML block. 
               */}
              <NGOSDOTile />
            </div>
          </div>

          {/* Lower Stats Grid */}
          <div className="w-full mt-24">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col gap-2 rounded-2xl p-8 bg-white border border-gray-100 shadow-sm">
                <p className="text-gray-500 text-sm font-medium">Monthly Active Donors</p>
                <p className="text-[#1a1a1a] text-4xl font-black tracking-tight">12,482</p>
                <p className="text-[#F77F00] text-sm font-bold flex items-center gap-1">
                  <TrendingUp size={18} />
                  +18% Monthly
                </p>
              </div>

              <div className="flex flex-col gap-2 rounded-2xl p-8 bg-white border border-gray-100 shadow-sm">
                <p className="text-gray-500 text-sm font-medium">Advocacy Conversion</p>
                <p className="text-[#1a1a1a] text-4xl font-black tracking-tight">24%</p>
                <p className="text-[#D62828] text-sm font-bold flex items-center gap-1">
                  <Users size={18} />
                  Industry Leading
                </p>
              </div>

              <div className="flex flex-col gap-2 rounded-2xl p-8 bg-[#D62828] shadow-xl shadow-[#D62828]/20">
                <p className="text-white/80 text-sm font-medium">Real-time Surge</p>
                <p className="text-white text-4xl font-black tracking-tight">Active Now</p>
                <p className="text-white text-sm font-bold flex items-center gap-1">
                  <Zap size={18} fill="currentColor" />
                  Urgent Priority
                </p>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="mt-20 border-t border-gray-200 py-12 px-6 md:px-20 lg:px-40 bg-white">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="size-6 text-[#D62828]">
                <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z" fill="currentColor"></path>
                </svg>
              </div>
              <span className="font-bold text-[#1a1a1a]">NonProfitHero</span>
            </div>
            <div className="text-gray-400 text-sm font-medium">
              © 2024 NonProfitHero. All rights reserved. Built for strategic global impact.
            </div>
            <div className="flex gap-8">
              <a className="text-gray-400 hover:text-[#D62828] transition-colors text-sm font-bold" href="#">Privacy</a>
              <a className="text-gray-400 hover:text-[#D62828] transition-colors text-sm font-bold" href="#">Terms</a>
              <a className="text-gray-400 hover:text-[#D62828] transition-colors text-sm font-bold" href="#">Cookies</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}