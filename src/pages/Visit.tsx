import { MapPin, Clock, Coffee, ShieldCheck, Car, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { FadeIn } from '../components/FadeIn';

const expectations = [
  {
    icon: <Clock className="text-emerald-600" />,
    title: "Service Times",
    description: "Our main service starts at 10:00 AM. We recommend arriving 15 minutes early."
  },
  {
    icon: <Car className="text-emerald-600" />,
    title: "Parking",
    description: "Guest parking is available right in front of the main entrance. Just follow the signs."
  },
  {
    icon: <Coffee className="text-emerald-600" />,
    title: "Casual Atmosphere",
    description: "Come as you are. Whether you're in a suit or jeans, you'll fit right in."
  },
  {
    icon: <Users className="text-emerald-600" />,
    title: "Families Welcome",
    description: "We have safe, fun environments for kids (birth–5th grade) during the service."
  }
];

// Stagger container for the list items
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 }
};

export default function Visit() {
  return (
    <div className="bg-white">
      {/* Header Section */}
      <section className="bg-stone-100 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-stone-900 mb-6">
              Plan Your Visit
            </h1>
            <p className="text-lg text-stone-600 leading-relaxed">
              We know visiting a new church can be intimidating. We want to make your 
              first experience at Grace Community a great one!
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Info Grid */}
      <section className="max-w-7xl mx-auto py-20 px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left: What to Expect */}
        <div>
          <FadeIn>
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <ShieldCheck className="text-emerald-600" size={32} />
              What to Expect
            </h2>
          </FadeIn>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            {expectations.map((item, index) => (
              <motion.div key={index} variants={itemVariants} className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-stone-800 mb-1">{item.title}</h3>
                  <p className="text-stone-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Right: Location & Map */}
        <div className="bg-stone-900 rounded-3xl p-8 text-white flex flex-col justify-between">
          <FadeIn>
            <h2 className="text-3xl font-bold mb-6">Location</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="text-emerald-400 mt-1" />
                <div>
                  <p className="font-bold text-lg">Grace Community Church</p>
                  <p className="text-stone-400">123 Faith Lane, Springfield, IL 62704</p>
                </div>
              </div>
              
              {/* Mockup Map - You can replace with an iframe or Google Maps API later */}
              <div className="aspect-video bg-stone-800 rounded-2xl border border-white/10 flex items-center justify-center overflow-hidden">
                <p className="text-stone-500 italic">[ Interactive Map Integration ]</p>
              </div>

              <button className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 rounded-xl font-bold transition-colors">
                Open in Google Maps
              </button>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}