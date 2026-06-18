"use client";

import { Button } from "@/components/ui/button";

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export function ContactUniversal() {
  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10 pb-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 rounded-[2.5rem] bg-white/5 border border-white/10 p-8 md:p-12 lg:p-16 backdrop-blur-xl relative overflow-hidden">
        
        {/* Decorative glow */}
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-white/5 blur-[120px] pointer-events-none rounded-full" />

        {/* Left Side: Heading & Socials */}
        <div className="flex flex-col justify-between z-10">
          <div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6">
              Ready to start your next project?
            </h2>
            <p className="text-lg text-white/70 max-w-md font-light leading-relaxed">
              Whether you have a concrete vision or just a spark of an idea, let&apos;s connect and make it happen.
            </p>
          </div>
          
          <div className="mt-12 lg:mt-0 flex gap-4">
            <a href="#" className="h-14 w-14 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors">
              <LinkedinIcon className="h-5 w-5" />
            </a>
            <a href="#" className="h-14 w-14 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors">
              <TwitterIcon className="h-5 w-5" />
            </a>
            <a href="#" className="h-14 w-14 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors">
              <InstagramIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="bg-transparent z-10 lg:pl-8">
          <form className="flex flex-col gap-8" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex flex-col">
                <label htmlFor="name" className="text-sm font-medium text-white/60 mb-2 uppercase tracking-wider">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  placeholder="John Doe"
                  className="w-full bg-transparent border-0 border-b border-white/20 px-0 py-3 text-white placeholder:text-white/30 focus:border-white focus:outline-none focus:ring-0 transition-colors"
                />
              </div>
              <div className="flex flex-col">
                <label htmlFor="email" className="text-sm font-medium text-white/60 mb-2 uppercase tracking-wider">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  placeholder="john@example.com"
                  className="w-full bg-transparent border-0 border-b border-white/20 px-0 py-3 text-white placeholder:text-white/30 focus:border-white focus:outline-none focus:ring-0 transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col relative">
              <label htmlFor="subject" className="text-sm font-medium text-white/60 mb-2 uppercase tracking-wider">Subject</label>
              <select 
                id="subject"
                className="w-full bg-transparent border-0 border-b border-white/20 px-0 py-3 text-white focus:border-white focus:outline-none focus:ring-0 transition-colors appearance-none cursor-pointer"
              >
                <option value="general" className="bg-neutral-900 text-white">General Inquiry</option>
                <option value="booking" className="bg-neutral-900 text-white">Booking</option>
                <option value="support" className="bg-neutral-900 text-white">Support</option>
              </select>
              <div className="pointer-events-none absolute right-0 top-[40px] flex items-center px-2 text-white/60">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                </svg>
              </div>
            </div>

            <div className="flex flex-col">
              <label htmlFor="message" className="text-sm font-medium text-white/60 mb-2 uppercase tracking-wider">Message</label>
              <textarea 
                id="message" 
                rows={4}
                placeholder="Tell me about your project..."
                className="w-full bg-transparent border-0 border-b border-white/20 px-0 py-3 text-white placeholder:text-white/30 focus:border-white focus:outline-none focus:ring-0 transition-colors resize-none"
              ></textarea>
            </div>

            <Button type="button" size="lg" className="w-full sm:w-auto self-start rounded-full bg-white text-black hover:bg-white/90 font-medium h-14 px-10 mt-4">
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
