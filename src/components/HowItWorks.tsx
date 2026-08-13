import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BauhausBadge } from './bauhaus/BauhausBadge';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'CHOOSE YOUR SEMESTER',
      desc: 'Select your current academic semester from 1st Year (Semester 01 or Semester 02).',
      bgColor: 'bg-white',
      accentColor: 'bg-[#D02020]',
    },
    {
      num: '02',
      title: 'FIND YOUR SUBJECT',
      desc: 'Locate your course notes, laboratory manuals, cover sheets, or general documents.',
      bgColor: 'bg-white',
      accentColor: 'bg-[#1040C0]',
    },
    {
      num: '03',
      title: 'OPEN RESOURCE COLLECTION',
      desc: 'Click "Open Google Drive" to jump straight to the curated Drive folder.',
      bgColor: 'bg-white',
      accentColor: 'bg-[#F0C020]',
    },
    {
      num: '04',
      title: 'STUDY & EXCEL',
      desc: 'Access slides, PYQs, and assignments directly without navigating raw folder trees.',
      bgColor: 'bg-[#D02020]',
      textColor: 'text-white',
      accentColor: 'bg-[#121212]',
    },
  ];

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between pb-4 border-b-2 sm:border-b-4 border-[#121212]">
          <div className="space-y-1">
            <BauhausBadge color="blue" size="sm" shape="square">
              03 / SIMPLE USER JOURNEY
            </BauhausBadge>
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-[#121212] uppercase tracking-tighter">
              HOW IT WORKS
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div 
              key={step.num}
              className={`
                border-2 sm:border-4 border-[#121212] shadow-[6px_6px_0px_0px_#121212] p-6 relative flex flex-col justify-between
                ${step.bgColor || 'bg-white'} ${step.textColor || 'text-[#121212]'}
              `}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 border-2 border-[#121212] flex items-center justify-center font-heading font-black text-2xl text-white shadow-[2px_2px_0px_0px_#121212] ${step.accentColor}`}>
                    {step.num}
                  </div>
                  {index < steps.length - 1 && (
                    <ArrowRight className="hidden lg:block w-5 h-5 text-[#121212]" />
                  )}
                </div>

                <h3 className="text-xl font-heading font-black mb-2 uppercase tracking-tight">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-sm font-medium leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t-2 sm:border-t-4 border-[#121212] text-[10px] font-heading font-black uppercase tracking-widest">
                STEP {step.num} OF 04
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
