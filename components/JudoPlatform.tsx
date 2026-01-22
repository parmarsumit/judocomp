import { useState } from 'react';
import { RoleCards } from './RoleCards';
import { SiteMapView } from './SiteMapView';
import { WorkflowView } from './WorkflowView';
import { PagePreview } from './PagePreview';
import { Map, Workflow, LayoutGrid, Eye } from 'lucide-react';

export function JudoPlatform() {
  const [activeView, setActiveView] = useState('roles');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-4xl">
              🥋
            </div>
            <div>
              <h1 className="text-4xl mb-2">Irish Judo Platform</h1>
              <p className="text-indigo-100 text-lg">
                Complete Frontend Architecture & Design System
              </p>
            </div>
          </div>
          
          {/* Navigation Tabs */}
          <div className="flex flex-wrap gap-3 mt-8">
            <button
              onClick={() => setActiveView('roles')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all ${
                activeView === 'roles'
                  ? 'bg-white text-indigo-600 shadow-lg'
                  : 'bg-white/10 backdrop-blur-sm text-white hover:bg-white/20'
              }`}
            >
              <LayoutGrid className="w-5 h-5" />
              <span>User Roles</span>
            </button>
            <button
              onClick={() => setActiveView('sitemap')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all ${
                activeView === 'sitemap'
                  ? 'bg-white text-indigo-600 shadow-lg'
                  : 'bg-white/10 backdrop-blur-sm text-white hover:bg-white/20'
              }`}
            >
              <Map className="w-5 h-5" />
              <span>Site Map</span>
            </button>
            <button
              onClick={() => setActiveView('workflow')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all ${
                activeView === 'workflow'
                  ? 'bg-white text-indigo-600 shadow-lg'
                  : 'bg-white/10 backdrop-blur-sm text-white hover:bg-white/20'
              }`}
            >
              <Workflow className="w-5 h-5" />
              <span>Workflow</span>
            </button>
            <button
              onClick={() => setActiveView('pages')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all ${
                activeView === 'pages'
                  ? 'bg-white text-indigo-600 shadow-lg'
                  : 'bg-white/10 backdrop-blur-sm text-white hover:bg-white/20'
              }`}
            >
              <Eye className="w-5 h-5" />
              <span>Page Examples</span>
            </button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeView === 'roles' && <RoleCards />}
        {activeView === 'sitemap' && <SiteMapView />}
        {activeView === 'workflow' && <WorkflowView />}
        {activeView === 'pages' && <PagePreview />}
      </div>
    </div>
  );
}
