
import React from 'react';
import { Star, Flame, Soup, Utensils, Heart } from 'lucide-react';

const MENU_CATEGORIES = [
  {
    title: "The $1 Treasures",
    icon: Star,
    color: "text-ochre",
    items: [
      { name: "Spring Roll", price: "$1.00", desc: "Crispy golden wrapper with fresh vegetable filling.", heart: true },
      { name: "Roast Pork Egg Roll", price: "$1.00", desc: "Classic savory egg roll stuffed with seasoned roast pork." },
      { name: "Shrimp Egg Roll", price: "$1.10", desc: "Premium egg roll with tender shrimp and crisp vegetables." }
    ]
  },
  {
    title: "Handmade Soups",
    icon: Soup,
    color: "text-jade",
    items: [
      { name: "Wonton Egg Drop Soup", price: "$1.50", desc: "A blend of our velvet egg drop and handmade wontons." },
      { name: "Wonton Soup", price: "$1.25", desc: "Traditional broth with dumplings and scallions." },
      { name: "Egg Drop Soup", price: "$1.00", desc: "Classic comforting soup with silken egg ribbons." }
    ]
  },
  {
    title: "Wok Traditions",
    icon: Flame,
    color: "text-vermillion",
    items: [
      { name: "Pepper Steak w. Onion", price: "$4.50", desc: "Beef seared with bell peppers and sweet onions." },
      { name: "Pepper Steak w. Tomato", price: "$4.50", desc: "Savory-sweet classic with juicy tomatoes and beef." },
      { name: "Beef w. Bean Sprouts", price: "$7.80", desc: "Wok-fired beef tossed with fresh bean sprouts." }
    ]
  }
];

const MenuSection: React.FC = () => {
  return (
    <section className="py-32 px-6 bg-white" id="menu">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-24 space-y-4">
          <span className="text-[10px] font-bold uppercase tracking-[0.6em] text-ochre">Selected Offerings</span>
          <h2 className="text-5xl md:text-6xl font-serif text-jade">Palace <span className="italic text-vermillion">Treasures</span></h2>
          <div className="w-12 h-[1px] bg-jade/20 mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {MENU_CATEGORIES.map((cat, idx) => (
            <div key={idx} className="bg-silk p-8 rounded-2xl lantern-glow transition-all duration-500 border border-jade/5 flex flex-col">
              <div className="flex items-center gap-3 mb-10 pb-6 border-b border-jade/5">
                <cat.icon size={18} className={cat.color} />
                <h3 className="text-lg font-bold uppercase tracking-widest text-jade">{cat.title}</h3>
              </div>

              <div className="space-y-12 flex-grow">
                {cat.items.map((item, j) => (
                  <div key={j} className="group cursor-default">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                        <h4 className="text-md font-semibold text-jade group-hover:text-vermillion transition-colors">{item.name}</h4>
                        {item.heart && <Heart size={10} className="text-vermillion fill-current" />}
                      </div>
                      <span className="text-vermillion font-bold text-sm tracking-tighter">{item.price}</span>
                    </div>
                    <p className="text-jade/40 text-[11px] leading-relaxed italic">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <button className="text-[9px] font-bold uppercase tracking-[0.4em] text-jade/40 hover:text-vermillion transition-all border-b border-transparent hover:border-vermillion pb-2">
            View Full Menu (PDF)
          </button>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
