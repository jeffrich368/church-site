import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Clock, ArrowRight, Filter } from "lucide-react";

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  category: "Worship" | "Community" | "Youth" | "Service";
  description: string;
  image: string;
}

const events: Event[] = [
  {
    id: 1,
    title: "Sunday Morning Worship",
    date: "Every Sunday",
    time: "9:00 AM & 11:00 AM",
    location: "Main Sanctuary",
    category: "Worship",
    description:
      "Join us for our weekly worship services as we gather to praise God and hear a message from the Word.",
    image:
      "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    title: "Youth Night: Encounter",
    date: "Wed, Oct 25",
    time: "6:30 PM",
    location: "Youth Center",
    category: "Youth",
    description:
      "A high-energy night for middle and high schoolers with games, worship, and small groups.",
    image:
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    title: "Community Food Drive",
    date: "Sat, Nov 4",
    time: "10:00 AM",
    location: "Parking Lot",
    category: "Service",
    description:
      "Helping our neighbors in need. Join us as we collect and organize food donations for the local pantry.",
    image:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 4,
    title: "Grace Life Groups",
    date: "Various Days",
    time: "7:00 PM",
    location: "Local Homes",
    category: "Community",
    description:
      "Small groups meeting throughout the week to build community, study the Bible, and pray together.",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800",
  },
];

const Events: React.FC = () => {
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", "Worship", "Community", "Youth", "Service"];

  const filteredEvents =
    filter === "All" ? events : events.filter((e) => e.category === filter);

  return (
    <div className="bg-stone-50 min-h-screen pb-20">
      {/* HERO SECTION */}
      <section className="relative h-[40vh] flex items-center justify-center bg-stone-900 overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img
            src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1600"
            alt="Events background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif font-bold text-white mb-4"
          >
            What's Happening
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-stone-200 text-lg max-w-2xl mx-auto"
          >
            Find your place in our community. Join us for worship, fellowship,
            and service opportunities throughout the week.
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 -mt-8 relative z-20">
        {/* FILTER BAR */}
        <div className="bg-white rounded-2xl shadow-xl p-4 flex flex-wrap items-center justify-between gap-4 border border-stone-100">
          <div className="flex items-center gap-2 text-stone-500 font-medium px-2">
            <Filter size={18} />
            <span>Filter by:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  filter === cat
                    ? "bg-emerald-600 text-white shadow-md"
                    : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* EVENTS GRID */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredEvents.map((event, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              key={event.id}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-stone-100 group"
            >
              <div className="flex flex-col md:flex-row h-full">
                <div className="md:w-2/5 relative overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-emerald-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                      {event.category}
                    </span>
                  </div>
                </div>

                <div className="md:w-3/5 p-8 flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-stone-900 mb-3 group-hover:text-emerald-600 transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-stone-600 text-sm mb-6 line-clamp-2">
                      {event.description}
                    </p>

                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-stone-500 text-sm">
                        <Calendar size={16} className="text-emerald-600" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-3 text-stone-500 text-sm">
                        <Clock size={16} className="text-emerald-600" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-3 text-stone-500 text-sm">
                        <MapPin size={16} className="text-emerald-600" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>

                  <button className="mt-8 flex items-center gap-2 text-emerald-600 font-bold text-sm group/btn">
                    Learn More{" "}
                    <ArrowRight
                      size={16}
                      className="group-hover/btn:translate-x-1 transition-transform"
                    />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-20">
            <p className="text-stone-500 text-lg">
              No events found in this category.
            </p>
            <button
              onClick={() => setFilter("All")}
              className="mt-4 text-emerald-600 font-bold underline"
            >
              View all events
            </button>
          </div>
        )}
      </div>

      {/* CALL TO ACTION */}
      <div className="max-w-4xl mx-auto px-4 mt-24">
        <div className="bg-emerald-900 rounded-4xl p-12 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-serif font-bold mb-4">
              Want to host an event?
            </h2>
            <p className="text-emerald-100 mb-8 max-w-md mx-auto">
              Our facilities are available for weddings, conferences, and
              community gatherings.
            </p>
            <button className="bg-emerald-500 hover:bg-emerald-400 text-white px-8 py-3 rounded-full font-bold transition-colors">
              Inquire About Space
            </button>
          </div>
          {/* Decorative background shape */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-emerald-800/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-emerald-800/30 rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>
  );
};

export default Events;
