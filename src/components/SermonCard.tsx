import { Play, Calendar, User } from 'lucide-react';
import { motion } from 'framer-motion';

// Define the interface for props
interface SermonProps {
  title: string;
  speaker: string;
  date: string;
  image: string;
}

// Use a standard function and type the props object
export function SermonCard({ title, speaker, date, image }: SermonProps) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-200"
    >
      <div className="relative h-48 bg-stone-200">
        <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <Play className="text-white fill-white" size={48} />
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-stone-900">{title}</h3>
        <div className="space-y-2 text-sm text-stone-500">
          <div className="flex items-center gap-2">
            <User size={16} className="text-emerald-600" /> 
            <span>{speaker}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar size={16} className="text-emerald-600" /> 
            <span>{date}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}