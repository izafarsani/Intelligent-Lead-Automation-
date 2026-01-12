
import React from 'react';
import Hero from './components/Hero';
import WorkflowVisualizer from './components/WorkflowVisualizer';
import GeminiExpert from './components/GeminiExpert';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">L</div>
              <span className="text-xl font-bold text-slate-900">LeadConnect</span>
            </div>
            <div className="hidden sm:flex items-center gap-8">
              <a href="#workflow" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Workflow</a>
              <a href="#architect" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">AI Architect</a>
              <button className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 transition-colors">
                Contact Developer
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        <Hero />
        <WorkflowVisualizer />
        
        {/* Project Features Detail */}
        <div className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl lg:text-center">
              <h2 className="text-base font-semibold leading-7 text-blue-600">Full Integration</h2>
              <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                More than just a connection.
              </p>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                This project solved the gap between marketing effort and sales response by ensuring 
                every lead is handled within seconds, not hours.
              </p>
            </div>
            <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
              <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                <div className="flex flex-col">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                    <svg className="h-5 w-5 flex-none text-blue-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                    </svg>
                    WP Webhook Sync
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                    <p className="flex-auto">Real-time synchronization using WordPress webhooks to eliminate CSV exports and manual data entry.</p>
                  </dd>
                </div>
                <div className="flex flex-col">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                    <svg className="h-5 w-5 flex-none text-blue-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                    </svg>
                    Custom HubSpot Properties
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                    <p className="flex-auto">Architected a schema of 15+ custom HubSpot properties to track specific project interests and budget levels.</p>
                  </dd>
                </div>
                <div className="flex flex-col">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                    <svg className="h-5 w-5 flex-none text-blue-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                    </svg>
                    Automated Drip Sequences
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                    <p className="flex-auto">Multi-stage conditional workflows in HubSpot that send personalized follow-ups based on Zapier-delivered metadata.</p>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <GeminiExpert />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-t border-slate-800 pt-8">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">L</div>
              <span className="text-white font-semibold">LeadConnect</span>
            </div>
            <p className="text-sm">&copy; 2024 Integration Case Study. Developed with React & Gemini AI.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white">GitHub</a>
              <a href="#" className="hover:text-white">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
