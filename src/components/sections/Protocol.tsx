import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Search, Monitor, Rocket } from 'lucide-react';
import { Card } from '../ui/Card';

export const Protocol = () => {
  return (
    <section id="the-protocol" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-32">
          <span className="text-electric font-bold tracking-widest uppercase mb-4 block">THE CLINICAL SOLUTION</span>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-8 tracking-tighter">
            Introducing The Clinical<br />Leak Discovery Protocol™
          </h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            We don't "run ads." We install enterprise-grade AI infrastructure that converts missed noise into booked reconstructive cases.
          </p>
        </div>

        <div className="relative space-y-32">
          {/* Vertical Line */}
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-x-1/2 hidden lg:block" />

          <Step 
            number="01"
            title="The Diagnostic MRI"
            body="We bridge our AI into your existing phone lines for 7 days. We quietly track exactly how many missed calls, lost voicemails, and ghosted inquiries happen while you're operating."
            icon={Search}
            align="right"
          />
          <Step 
            number="02"
            title="The AI Installation"
            body="We deploy your custom 24/7 AI Voice Specialist. Trained on All-on-X clinical protocols, it handles financing, qualifies insurance, and books the consult directly into your PMS."
            icon={Monitor}
            align="left"
          />
          <Step 
            number="03"
            title="The Flow State"
            body="You return to being the Oral Architect. The system packs your calendar with ready-to-buy patients without you or your staff lifting a finger. Your business grows while you operate."
            icon={Rocket}
            align="right"
          />
        </div>
      </div>
    </section>
  );
};

const Step = ({ number, title, body, icon: Icon, align }: any) => (
  <div className={`relative flex flex-col lg:flex-row items-center gap-12 ${align === 'left' ? 'lg:flex-row-reverse' : ''}`}>
    <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full glass border-white/20 items-center justify-center z-10">
      <div className="w-3 h-3 bg-electric rounded-full shadow-[0_0_15px_rgba(0,122,255,1)]" />
    </div>

    <div className="w-full lg:w-1/2">
      <Card border="electric" delay={0.2} className={align === 'right' ? 'lg:mr-10' : 'lg:ml-10'}>
        <div className="flex items-center gap-4 mb-6">
          <span className="text-4xl font-display font-extrabold text-white/5">{number}</span>
          <h3 className="text-2xl font-bold text-white">{title}</h3>
        </div>
        <p className="text-gray-400 text-lg leading-relaxed">{body}</p>
      </Card>
    </div>

    <div className="w-full lg:w-1/2 flex justify-center">
       <div className="w-32 h-32 rounded-3xl glass border-white/10 flex items-center justify-center relative group">
          <div className="absolute inset-0 bg-electric blur-2xl opacity-10 group-hover:opacity-30 transition-opacity" />
          <Icon className="w-12 h-12 text-electric relative z-10" strokeWidth={1} />
       </div>
    </div>
  </div>
);
