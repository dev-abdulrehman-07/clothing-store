'use client';

import { motion } from 'framer-motion';
import { FiShoppingCart } from 'react-icons/fi';

const products = [
    { id: 1, name: 'Minimalist Watch', price: 299.99, category: 'Accessories' },
    { id: 2, name: 'Wireless Earbuds Pro', price: 189.99, category: 'Electronics' },
    { id: 3, name: 'Leather Jacket', price: 459.99, category: 'Fashion' },
    { id: 4, name: 'Smart Home Speaker', price: 129.99, category: 'Electronics' },
    { id: 5, name: 'Running Shoes', price: 149.99, category: 'Footwear' },
    { id: 6, name: 'Designer Backpack', price: 219.99, category: 'Bags' },
    { id: 7, name: 'Premium Sunglasses', price: 179.99, category: 'Accessories' },
    { id: 8, name: 'Fitness Tracker', price: 99.99, category: 'Electronics' },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.12,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

export default function NewArrivals() {
    return (
        <section className="bg-black py-20">
            <div className="w-full h-25 mx-auto px-6">
                {/* Section Title */}
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
                        New Arrivals
                    </h2>
                    <p className="text-gray-400 text-lg md:text-xl">
                        Discover the latest drops handpicked just for you
                    </p>
                    <div className="mt-4 w-24 h-1 bg-blue-500 mx-auto rounded-full" />
                </motion.div>

            </div>
        </section>
    );
}