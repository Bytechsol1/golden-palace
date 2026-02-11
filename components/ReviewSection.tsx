
import React from 'react';
import { Star, Quote, Anchor } from 'lucide-react';

const REVIEWS = [
  {
    author: 'Angela M.',
    rating: 5,
    content: "Omg like, dayum, so good. Had this appetizer with fried halibut bites, steak tips, fried shrimp, & crab/artichoke dip. Our server was the bomb."
  },
  {
    author: 'Dawain B.',
    rating: 5,
    content: "Perfect for Gatherings. Service is very professional and courteous. Food is awesome and reasonable with great sized portions."
  },
  {
    author: 'Tyler C.',
    rating: 5,
    content: "I have always enjoyed dining at this restaurant. I have never had one bad experience."
  },
  {
    author: 'Wolfdaisy',
    rating: 5,
    content: "My family loves this place!!!! We love coming here to bring family members who visit!"
  }
];

const ReviewSection: React.FC = () => {
  return (
    <section className="py-32 bg-[#f8f9fa]" id="reviews">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="mb-24 space-y-4">
          <Anchor className="mx-auto text-brass/30" size={32} />
          <h2 className="text-5xl font-serif text-navy">The <span className="italic">Captain's</span> Log</h2>
          <p className="text-[10px] uppercase font-bold tracking-[0.5em] text-slate-400">Voices of our community</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {REVIEWS.map((review, idx) => (
            <div key={idx} className="bg-white p-10 rounded-2xl card-shadow border border-slate-100 flex flex-col h-full text-left">
              <div className="flex mb-6 gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="text-brass fill-current" />
                ))}
              </div>
              <p className="text-navy/70 leading-relaxed font-light mb-auto italic">"{review.content}"</p>
              <div className="mt-8 flex items-center gap-4">
                <div className="w-8 h-[1px] bg-brass"></div>
                <h4 className="font-bold text-navy text-xs uppercase tracking-widest">{review.author}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;
