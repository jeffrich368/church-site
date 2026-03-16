import React, { useState } from 'react';
import { FadeIn } from '../components/FadeIn';
import { Heart, CreditCard, Smartphone, ShieldCheck, ChevronRight } from 'lucide-react';

export default function Give() {
  const [showForm, setShowForm] = useState(false);

  const impactAreas = [
    { title: "Local Outreach", desc: "Supporting food banks and community programs.", icon: "🏘️" },
    { title: "Global Missions", desc: "Helping partners build schools and clinics worldwide.", icon: "🌍" },
    { title: "Youth Ministry", desc: "Investing in the next generation's growth.", icon: "🙌" }
  ];

  return (
    <div className="bg-stone-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=2000" 
          className="absolute inset-0 w-full h-full object-cover brightness-[0.4]"
          alt="Giving Background"
        />
        <div className="relative z-10 text-center px-6">
          <FadeIn>
            <span className="text-emerald-400 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Partner With Us</span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6">Generosity</h1>
            <div className="w-24 h-1 bg-emerald-500 mx-auto"></div>
          </FadeIn>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Left: Ways to Give */}
          <div className="space-y-12">
            <FadeIn>
              <h2 className="text-4xl font-serif font-bold text-stone-900 mb-4">Ways to Give</h2>
              <p className="text-lg text-stone-600 leading-relaxed">
                Your tithes and offerings go directly toward fueling the mission of Grace Church—helping people find hope in the gospel.
              </p>
            </FadeIn>

            <div className="grid gap-6">
              <FadeIn delay={0.1}>
                <div className="group p-8 bg-white rounded-2xl shadow-sm border border-stone-200 hover:border-emerald-500 transition-all">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-emerald-50 rounded-lg text-emerald-600">
                        <CreditCard size={28} />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-stone-900">Online Giving</h4>
                        <p className="text-stone-500">Secure one-time or recurring gifts.</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setShowForm(true)}
                      className="p-2 bg-stone-100 rounded-full group-hover:bg-emerald-600 group-hover:text-white transition-colors"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                <div className="p-8 bg-white rounded-2xl shadow-sm border border-stone-200">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-stone-100 rounded-lg text-stone-600">
                      <Smartphone size={28} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-stone-900">Text to Give</h4>
                      <p className="text-stone-500">Text <span className="font-mono font-bold text-stone-900">GIVE</span> to (555) 123-4567</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>

          {/* Right: Security & Impact */}
          <div className="lg:mt-4">
            <FadeIn delay={0.3}>
              <div className="bg-stone-900 text-white p-10 md:p-14 rounded-[2rem] relative overflow-hidden shadow-2xl">
                <ShieldCheck className="text-emerald-500 mb-6" size={48} />
                <h3 className="text-3xl font-serif font-bold mb-6">Your gift is secure.</h3>
                <p className="text-stone-400 text-lg mb-10 leading-relaxed">
                  We use industry-standard encryption to ensure your data stays private. 100% of your donation is tax-deductible.
                </p>
                
                <div className="space-y-8">
                  <h5 className="text-xs font-bold tracking-widest text-emerald-500 uppercase">Impact Areas</h5>
                  {impactAreas.map((area, i) => (
                    <div key={i} className="flex gap-5">
                      <span className="text-3xl">{area.icon}</span>
                      <div>
                        <p className="font-bold text-stone-100">{area.title}</p>
                        <p className="text-sm text-stone-400">{area.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* Scriptural Footer */}
      <section className="py-24 bg-stone-100 border-t border-stone-200">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <Heart className="mx-auto text-emerald-600 mb-8" size={32} />
            <p className="text-2xl md:text-3xl font-serif italic text-stone-800 mb-6">
              "Each of you should give what you have decided in your heart to give, for God loves a cheerful giver."
            </p>
            <span className="text-stone-500 tracking-widest uppercase text-sm">— 2 Corinthians 9:7</span>
          </FadeIn>
        </div>
      </section>

      {/* Basic Modal Example for Giving Form */}
      {showForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-stone-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <h3 className="text-2xl font-bold mb-4">Secure Donation</h3>
            <p className="text-stone-600 mb-6">Enter an amount to proceed to our secure processor.</p>
            <div className="relative mb-6">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 font-bold">$</span>
              <input type="number" className="w-full pl-10 pr-4 py-3 rounded-lg border border-stone-200 focus:border-emerald-500 focus:outline-none" placeholder="0.00" />
            </div>
            <button className="w-full bg-emerald-600 text-white py-3 rounded-lg font-bold hover:bg-emerald-700 transition-colors">Proceed</button>
            <button onClick={() => setShowForm(false)} className="w-full mt-3 text-stone-400 text-sm hover:text-stone-600">Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}