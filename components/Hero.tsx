
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-white py-24 sm:py-32 hero-pattern border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            Intelligent <span className="gradient-text">Lead Automation</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            A seamless integration architecture connecting WordPress, HubSpot, and Zapier to automate 
            high-intent lead capture and personalized email follow-up sequences.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <a href="#workflow" className="rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
              View Workflow
            </a>
            <a href="#architect" className="text-sm font-semibold leading-6 text-slate-900">
              Talk to Architect <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
