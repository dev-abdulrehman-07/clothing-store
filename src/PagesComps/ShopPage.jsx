import { motion } from 'framer-motion';
import { FiMapPin, FiClock, FiPhone, FiMail } from 'react-icons/fi';
import Footer from '../MainComps/Footer';
import ProductionSection from '../MainComps/Production';
import Header from '../MainComps/Nav';
import { image } from 'framer-motion/client';

/* 
  Enhanced Animation Variants for more dynamic feel
  - containerVariants: Heavy stagger for the entire page content
  - titleVariants: Dramatic scale + fade for hero title
  - subtitleVariants: Slide from sides
  - cardContainerVariants: Deep stagger for location cards
  - cardVariants: Individual card reveal with lift + subtle rotate
  - hoverVariants: Interactive hover lift, glow, and inner shadow
*/

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const titleVariants = {
  hidden: { opacity: 0, scale: 0.9, y: -50 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 1.2, ease: 'easeOut' },
  },
};

const subtitleVariants = {
  hidden: { opacity: 0, x: -100 },
  visible: { opacity: 1, x: 0, transition: { duration: 1, ease: 'easeOut' } },
};

const glowLineVariants = {
  hidden: { width: 0 },
  visible: { width: '100%', transition: { duration: 1.4, ease: 'easeOut' } },
};

const cardContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.25,
      delayChildren: 0.4,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 80, rotateY: 15 },
  visible: {
    opacity: 1,
    y: 0,
    rotateY: 0,
    transition: { duration: 1, ease: 'easeOut' },
  },
};

const locations = [
  {
    city: 'Karachi',
    country: 'Pakistan',
    address: 'Dolmen Mall Clifton, Block 4, Clifton',
    phone: '+92 21 3529 4567',
    email: 'karachi@shophub.com',
    hours: 'Mon–Sun: 11AM – 11PM',
    image: './src/assets/karachi.jpg'
  },
  {
    city: 'Dubai',
    country: 'UAE',
    address: 'The Dubai Mall, Downtown Dubai',
    phone: '+971 4 123 4567',
    email: 'dubai@shophub.com',
    hours: 'Mon–Sun: 10AM – 12AM',
    image: './src/assets/dubai.jpg'
  },
  {
    city: 'London',
    country: 'United Kingdom',
    address: 'Oxford Street, West End',
    phone: '+44 20 1234 5678',
    email: 'london@shophub.com',
    hours: 'Mon–Sat: 10AM – 9PM, Sun: 12PM – 6PM',
    image: './src/assets/london.jpg'
  },
  {
    city: 'New York',
    country: 'USA',
    address: 'Fifth Avenue, Manhattan',
    phone: '+1 212 555 0198',
    email: 'ny@shophub.com',
    hours: 'Mon–Sat: 10AM – 8PM, Sun: 11AM – 7PM',
    image: './src/assets/newyork.jpg'
  },
  {
    city: 'Paris',
    country: 'France',
    address: 'Avenue des Champs-Élysées',
    phone: '+33 1 42 34 56 78',
    email: 'paris@shophub.com',
    hours: 'Mon–Sat: 10AM – 8PM, Sun: Closed',
    image: './src/assets/paris.jpg'
  },
  {
    city: 'Tokyo',
    country: 'Japan',
    address: 'Ginza District, Chuo City',
    phone: '+81 3-1234-5678',
    email: 'tokyo@shophub.com',
    hours: 'Mon–Sun: 11AM – 9PM',
    image: './src/assets/tokyo.jpg'
  },
];

export default function ShopLocationsPage() {
  return (
    <>
      <Header></Header>
      <div className="min-h-screen bg-black text-white overflow-hidden">
        {/* Subtle animated background gradient */}
        <div className="fixed inset-0 bg-linear-to-br from-gray-950 via-black to-blue-950/20 pointer-events-none" />

        <motion.section
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative py-24 lg:py-32"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
            {/* Hero Title */}
            <motion.h1
              variants={titleVariants}
              className="text-6xl lg:text-8xl font-bold tracking-tight"
            >
              Find Our Stores
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={subtitleVariants}
              className="mt-6 text-2xl text-gray-400 max-w-3xl mx-auto"
            >
              Experience luxury in person at our flagship locations worldwide
            </motion.p>

            {/* Animated glowing divider */}
            <motion.div
              variants={glowLineVariants}
              className="mt-12 mx-auto h-1 max-w-md bg-linear-to-r from-transparent via-blue-500 to-transparent rounded-full shadow-2xl shadow-blue-500/70"
            />
          </div>
        </motion.section>

        {/* Locations Grid */}
        <section className="relative pb-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              variants={cardContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
            >
              {locations.map((location, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  whileHover={{
                    y: -20,
                    scale: 1.03,
                    transition: { duration: 0.4, ease: 'easeOut' },
                  }}
                  className="group relative bg-gray-900/60 backdrop-blur-xl rounded-3xl overflow-hidden border border-gray-800 shadow-2xl hover:shadow-blue-500/30 hover:border-blue-500/50 transition-all duration-500"
                >
                  <div className="aspect-video bg-linear-to-br from-gray-800 to-gray-900 flex items-center justify-center">

                    <img src={location.image} alt="" />

                  </div>

                  {/* Content */}
                  <div className="p-8 space-y-6">
                    <div>
                      <h3 className="text-3xl font-bold text-white">
                        {location.city}
                      </h3>
                      <p className="text-blue-400 text-lg">{location.country}</p>
                    </div>

                    <div className="space-y-4 text-gray-300">
                      <div className="flex items-start gap-4">
                        <FiMapPin size={20} className="text-blue-500 mt-1 shrink-0" />
                        <p>{location.address}</p>
                      </div>

                      <div className="flex items-center gap-4">
                        <FiPhone size={20} className="text-blue-500 shrink-0" />
                        <p>{location.phone}</p>
                      </div>

                      <div className="flex items-center gap-4">
                        <FiMail size={20} className="text-blue-500 shrink-0" />
                        <p>{location.email}</p>
                      </div>

                      <div className="flex items-center gap-4">
                        <FiClock size={20} className="text-blue-500 shrink-0" />
                        <p>{location.hours}</p>
                      </div>
                    </div>

                    {/* Hover CTA */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      className="pt-4"
                    >
                      <button className="w-full py-3 bg-blue-500 hover:bg-blue-600 rounded-xl font-semibold shadow-lg shadow-blue-500/30 transition-all duration-300">
                        Get Directions
                      </button>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </div>


      <ProductionSection></ProductionSection>


    </>
  );
}