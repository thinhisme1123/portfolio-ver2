import { Quote } from "lucide-react";

export function TestimonialCarousel() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full z-10 text-center">
      <div className="flex flex-col items-center justify-center p-8 md:p-16 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-xl relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-white/5 blur-[100px] pointer-events-none rounded-full" />
        
        <Quote className="h-12 w-12 text-white/30 mb-8" />
        
        <blockquote className="text-2xl md:text-3xl lg:text-4xl font-medium leading-relaxed text-white mb-10 z-10">
          "Working with them completely transformed our business approach. The attention to detail and professionalism were unmatched."
        </blockquote>
        
        <div className="flex flex-col items-center z-10">
          <div className="font-bold text-white text-lg tracking-wide">Jane Doe</div>
          <div className="text-white/60 font-light mt-1">CEO</div>
        </div>
      </div>
    </section>
  );
}
