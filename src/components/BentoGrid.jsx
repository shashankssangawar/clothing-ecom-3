"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function BentoGrid({ categories = [], banners = [] }) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  // Helper to safely get category image
  const getCatImage = (id) => {
    const cat = categories.find(c => c.id === id);
    return cat ? cat.image : "";
  };

  const banner = banners[0];

  return (
    <motion.div 
      className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-4 h-auto md:h-[800px] w-full"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {/* Large Hero Card (Men's) */}
      <motion.div 
        variants={item}
        className="bento-card relative md:col-span-2 md:row-span-2 group overflow-hidden"
      >
        <div className="absolute inset-0 bg-black/40 z-10 transition-opacity group-hover:bg-black/20" />
        <img 
          src={getCatImage("men")} 
          alt="Men's Fashion" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute bottom-0 left-0 p-8 z-20 w-full bg-gradient-to-t from-black/80 to-transparent">
          <h2 className="text-4xl font-space font-bold text-white mb-2">Streetwear</h2>
          <p className="text-zinc-300 mb-4">The new urban collection</p>
          <Link href="/products?category=men" className="inline-flex items-center gap-2 text-white bg-primary px-6 py-3 rounded-full font-medium hover:bg-primary/90 transition-colors">
            Shop Men <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </motion.div>

      {/* Top Right (Women's) */}
      <motion.div 
        variants={item}
        className="bento-card relative md:col-span-2 md:row-span-1 group overflow-hidden"
      >
        <div className="absolute inset-0 bg-black/40 z-10 transition-opacity group-hover:bg-black/20" />
        <img 
          src={getCatImage("women")} 
          alt="Women's Collection" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute bottom-0 left-0 p-6 z-20 w-full bg-gradient-to-t from-black/80 to-transparent">
          <h2 className="text-2xl font-space font-bold text-white mb-2">Elegance</h2>
          <Link href="/products?category=women" className="inline-flex items-center gap-2 text-white hover:text-primary transition-colors">
            Shop Women <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </motion.div>

      {/* Middle Right (Casual) */}
      <motion.div 
        variants={item}
        className="bento-card relative md:col-span-1 md:row-span-1 group overflow-hidden"
      >
        <div className="absolute inset-0 bg-black/40 z-10 transition-opacity group-hover:bg-black/20" />
        <img 
          src={getCatImage("casual")} 
          alt="Casual Wear" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute bottom-0 left-0 p-6 z-20 w-full bg-gradient-to-t from-black/80 to-transparent">
          <h2 className="text-xl font-space font-bold text-white">Denim</h2>
          <Link href="/products?category=casual" className="text-sm text-zinc-300 hover:text-white transition-colors">
            View Collection
          </Link>
        </div>
      </motion.div>

      {/* Middle Right (Formal) */}
      <motion.div 
        variants={item}
        className="bento-card relative md:col-span-1 md:row-span-1 group overflow-hidden"
      >
        <div className="absolute inset-0 bg-black/40 z-10 transition-opacity group-hover:bg-black/20" />
        <img 
          src={getCatImage("formal")} 
          alt="Formal Attire" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 object-top"
        />
        <div className="absolute bottom-0 left-0 p-6 z-20 w-full bg-gradient-to-t from-black/80 to-transparent">
          <h2 className="text-xl font-space font-bold text-white">Tailored</h2>
          <Link href="/products?category=formal" className="text-sm text-zinc-300 hover:text-white transition-colors">
            Discover
          </Link>
        </div>
      </motion.div>

      {/* Bottom Promo Banner */}
      <motion.div 
        variants={item}
        className="bento-card relative md:col-span-4 md:row-span-1 bg-gradient-to-br from-primary/20 to-primary/5 border-primary/20 flex flex-col items-center justify-center text-center p-8 overflow-hidden group"
      >
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors duration-500" />
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-accent/10 rounded-full blur-3xl group-hover:bg-accent/20 transition-colors duration-500" />
        
        <h3 className="text-3xl font-space font-bold text-white mb-2 relative z-10">
          {banner?.title || "Special Offer"}
        </h3>
        <p className="text-zinc-300 mb-6 relative z-10 max-w-md">
          {banner?.subtitle || "Get exclusive discounts on your first order."}
        </p>
        <Link href="/products" className="relative z-10 inline-flex items-center gap-2 text-black bg-white px-8 py-3 rounded-full font-bold hover:bg-zinc-200 transition-colors">
          Explore All Products
        </Link>
      </motion.div>
    </motion.div>
  );
}
