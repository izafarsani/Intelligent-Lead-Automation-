
import React from 'react';
import { WorkflowStep } from '../types';

const steps: WorkflowStep[] = [
  {
    id: '1',
    tool: 'WordPress',
    title: 'Lead Capture',
    description: 'High-converting landing pages with optimized forms (WPForms/Gravity) capture visitor intent.',
    icon: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0V12'
  },
  {
    id: '2',
    tool: 'Zapier',
    title: 'Data Routing',
    description: 'Instant webhooks trigger automation, cleaning data and formatting fields before routing.',
    icon: 'M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z'
  },
  {
    id: '3',
    tool: 'HubSpot',
    title: 'CRM Nurture',
    description: 'Lead is created, assigned to a rep, and immediately enrolled in a nurture email sequence.',
    icon: 'M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z'
  }
];

const WorkflowVisualizer: React.FC = () => {
  return (
    <section id="workflow" className="py-24 bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">System Architecture</h2>
          <p className="mt-4 text-lg text-slate-600">Three tools, one powerful automated pipeline.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-blue-200 -z-0"></div>
          
          {steps.map((step, index) => (
            <div key={step.id} className="relative z-10 bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-center w-12 h-12 mb-6 rounded-lg bg-blue-600 text-white">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d={step.icon} />
                </svg>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600">{step.tool}</span>
                <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                <span className="text-xs text-slate-500">Step 0{index + 1}</span>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">{step.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkflowVisualizer;
