import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle, Calendar, Users, Heart } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* 1. HERO SECTION */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-stone-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1515162305285-0293e4767cc2?q=80&w=2000" 
            alt="Church Interior" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
          <FadeIn>
            <span className="inline-block px-4 py-1.5 mb-6 border border-emerald-500/50 bg-emerald-500/10 rounded-full text-sm font-semibold tracking-wider text-emerald-400 uppercase">
              Sundays at 10:00 AM
            </span>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h1 className="text-5xl md:text-8xl font-serif mb-6 leading-tight">
              Welcome <span className="italic">Home.</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.4}>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-stone-300 mb-10 leading-relaxed">
              We are a community following Jesus, seeking the renewal of our city, 
              and finding hope in the gospel together.
            </p>
          </FadeIn>

          <FadeIn delay={0.6}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/visit" className="w-full sm:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-bold flex items-center justify-center gap-2 transition-transform hover:scale-105">
                Plan Your Visit <ArrowRight size={20} />
              </Link>
              <Link to="/sermons" className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white rounded-full font-bold flex items-center justify-center gap-2 transition-all border border-white/20">
                <PlayCircle size={20} /> Watch Latest
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. QUICK LINKS (STAGGERED) */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <FadeIn delay={0.1}>
              <div className="group cursor-pointer">
                <div className="mb-6 inline-block p-4 bg-stone-100 rounded-2xl group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <Calendar size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-3">Join an Event</h3>
                <p className="text-stone-600 mb-4">From community groups to youth nights, there's a place for you.</p>
                <Link to="/events" className="text-emerald-600 font-semibold flex items-center gap-1 group-hover:gap-3 transition-all">
                  View Calendar <ArrowRight size={16} />
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="group cursor-pointer">
                <div className="mb-6 inline-block p-4 bg-stone-100 rounded-2xl group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <Users size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-3">Who We Are</h3>
                <p className="text-stone-600 mb-4">Learn about our mission, our beliefs, and the leadership team.</p>
                <Link to="/about" className="text-emerald-600 font-semibold flex items-center gap-1 group-hover:gap-3 transition-all">
                  Our Story <ArrowRight size={16} />
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="group cursor-pointer">
                <div className="mb-6 inline-block p-4 bg-stone-100 rounded-2xl group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <Heart size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-3">Give Generously</h3>
                <p className="text-stone-600 mb-4">Your generosity helps us serve our community and share hope.</p>
                <Link to="/give" className="text-emerald-600 font-semibold flex items-center gap-1 group-hover:gap-3 transition-all">
                  Support Mission <ArrowRight size={16} />
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 3. CURRENT SERIES CALLOUT */}
      <section className="py-24 bg-stone-50 px-6">
        <div className="max-w-7xl mx-auto rounded-3xl overflow-hidden bg-stone-900 text-white flex flex-col md:flex-row">
          <div className="md:w-1/2 overflow-hidden">
            <motion.img 
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6 }}
              src="https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=1200" 
              className="h-full w-full object-cover min-h-[400px]"
              alt="Sermon Series"
            />
          </div>
          <div className="md:w-1/2 p-12 flex flex-col justify-center">
            <FadeIn>
              <h4 className="text-emerald-400 font-bold tracking-widest uppercase text-sm mb-4">Current Series</h4>
              <h2 className="text-4xl font-serif mb-6">The Way of Jesus</h2>
              <p className="text-stone-400 text-lg mb-8">
                Join us as we explore the Gospel of Mark and discover what it truly means 
                to live a life transformed by grace in a busy world.
              </p>
              <Link to="/sermons" className="inline-flex items-center gap-2 font-bold hover:text-emerald-400 transition-colors">
                Watch Series <PlayCircle size={20} />
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}