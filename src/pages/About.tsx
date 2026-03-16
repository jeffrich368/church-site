import { FadeIn } from '../components/FadeIn';
import { motion } from 'framer-motion';
import { Mail, Instagram, Twitter } from 'lucide-react';

const staff = [
  {
    name: "David Richardson",
    role: "Lead Pastor",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800",
  },
  {
    name: "Sarah Jenkins",
    role: "Worship Director",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800",
  },
  {
    name: "Michael Chen",
    role: "Youth Pastor",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800",
  },
];

export default function About() {
  return (
    <div className="bg-white">
      {/* Vision Section */}
      <section className="py-24 px-6 max-w-4xl mx-auto text-center">
        <FadeIn>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-8">Our Mission</h1>
          <p className="text-xl text-stone-600 leading-relaxed italic">
            "To love God, love people, and make disciples in the heart of our city."
          </p>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
            <div>
              <h3 className="text-xl font-bold mb-4 text-emerald-600">Our Story</h3>
              <p className="text-stone-600">Founded in 2010, Grace Community began with a small group of families meeting in a living room with a vision for a church that feels like family.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-emerald-600">Our Values</h3>
              <p className="text-stone-600">We value authentic community, biblical teaching, and radical generosity in everything we do.</p>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Leadership Section */}
      <section className="py-24 bg-stone-50 px-6">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Meet Our Leadership</h2>
              <p className="text-stone-600">The team dedicated to serving our community.</p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {staff.map((person, index) => (
              <FadeIn key={index} delay={index * 0.1}>
                <div className="group relative overflow-hidden rounded-2xl bg-white shadow-lg">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img 
                      src={person.image} 
                      alt={person.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  {/* Overlay on Hover */}
                  <motion.div 
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-emerald-900/80 flex flex-col justify-end p-6 text-white transition-opacity duration-300"
                  >
                    <div className="flex gap-4 mb-4">
                      <Mail size={18} className="cursor-pointer hover:text-emerald-300" />
                      <Instagram size={18} className="cursor-pointer hover:text-emerald-300" />
                      <Twitter size={18} className="cursor-pointer hover:text-emerald-300" />
                    </div>
                  </motion.div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-stone-900">{person.name}</h3>
                    <p className="text-emerald-600 font-medium">{person.role}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}