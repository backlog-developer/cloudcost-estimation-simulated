import React, { useState, useMemo } from 'react';
import { LayoutDashboard } from 'lucide-react';

// Import local files based on the file structure created
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import AnalyticsPanel from './components/layout/AnalyticsPanel';
import ConfigPanel from './components/ui/ConfigPanel';
import WelcomeModal from './components/modals/WelcomeModal';
import TourHighlight from './components/ui/TourHighlight';
// Hooks & Constants
import { SERVICE_CATALOG } from './constants/ServiceCatalog.jsx';
import { PRICING_DATA } from './constants/pricingData';
import { useCloudCosts } from './hooks/useCloudCosts';


export default function App() {
  const [services, setServices] = useState([]);
  const [dragOver, setDragOver] = useState(false);
  const [pricingStrategy, setPricingStrategy] = useState('pay_as_you_go'); 
  const [searchQuery, setSearchQuery] = useState('');
  const [openCategories, setOpenCategories] = useState({ 'Featured Products': true, 'Compute': true });
  
  // Onboarding State
  const [showWelcome, setShowWelcome] = useState(true);
  const [tourStep, setTourStep] = useState(0); 

  const toggleCategory = (cat) => {
    setOpenCategories(prev => ({...prev, [cat]: !prev[cat]}));
  };

  const handleDragStart = (e, type, label) => {
    e.dataTransfer.setData('serviceType', type);
    e.dataTransfer.setData('serviceLabel', label);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const type = e.dataTransfer.getData('serviceType');
    const label = e.dataTransfer.getData('serviceLabel');
    
    if (type) {
      addService(type, label);
    }
  };

  const addService = (type, label) => {
    let config = {};

    // Default Config Generation
    if (type === 'ec2') config = { instanceType: 't3.micro', count: 1 };
    else if (type === 's3') config = { storageClass: 'standard', storageGB: 100 };
    else if (type === 'rds') config = { instanceType: 'db.t3.micro', count: 1 };
    else {
      config = { units: 10 };
    }

    const newService = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      name: label,
      config
    };
    setServices([...services, newService]);
  };

  const updateService = (id, newConfig) => {
    setServices(services.map(s => s.id === id ? { ...s, config: newConfig } : s));
  };

  const removeService = (id) => {
    setServices(services.filter(s => s.id !== id));
  };

  // Filter Catalog
  const filteredCatalog = useMemo(() => {
    if (!searchQuery) return SERVICE_CATALOG;
    return SERVICE_CATALOG.map(cat => ({
      ...cat,
      items: cat.items.filter(item => 
        item.label.toLowerCase().includes(searchQuery.toLowerCase()) || 
        item.sub.toLowerCase().includes(searchQuery.toLowerCase())
      )
    })).filter(cat => cat.items.length > 0);
  }, [searchQuery]);

  // Calculate Costs via Custom Hook
  const stats = useCloudCosts(services, pricingStrategy);

  // Onboarding Handlers
  const handleStartTour = () => {
    setShowWelcome(false);
    setTourStep(1);
  };

  const handleSkipTour = () => setShowWelcome(false);
  const handleNextStep = () => setTourStep(prev => prev + 1);
  const handleFinishTour = () => setTourStep(0);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col h-screen overflow-hidden relative">
      
      {/* Onboarding */}
      {showWelcome && <WelcomeModal onProceed={handleStartTour} onSkip={handleSkipTour} />}
      {tourStep > 0 && <TourHighlight step={tourStep} onNext={handleNextStep} onFinish={handleFinishTour} />}

      {/* Header */}
      <Header 
        stats={stats} 
        pricingStrategy={pricingStrategy} 
        setPricingStrategy={setPricingStrategy} 
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          filteredCatalog={filteredCatalog}
          openCategories={openCategories}
          toggleCategory={toggleCategory}
          handleDragStart={handleDragStart}
        />

        {/* Main Canvas Area */}
        <main 
          className="flex-1 overflow-y-auto bg-slate-50/50 p-6 relative custom-scrollbar z-0"
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
        >
          {services.length === 0 ? (
            <div className={`h-[80vh] border-2 border-dashed rounded-3xl flex flex-col items-center justify-center text-center transition-all duration-300 ${
              dragOver ? 'border-blue-500 bg-blue-50/50 scale-[0.99]' : 'border-slate-300 hover:border-slate-400'
            }`}>
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-lg shadow-slate-200/50 mb-6">
                <LayoutDashboard className="w-10 h-10 text-slate-400" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-3">Your Architecture Canvas</h3>
              <p className="text-slate-500 max-w-md mx-auto leading-relaxed mb-8">
                Drag services from the complete catalog on the left.
                <br/>
                <span className="text-xs mt-2 inline-block bg-blue-50 text-blue-600 px-3 py-1 rounded-full border border-blue-100">
                  Tip: Use the tabs above to switch pricing models
                </span>
              </p>
            </div>
          ) : (
            <div className="max-w-7xl mx-auto">
               <div className="flex items-center justify-between mb-6">
                 <h2 className="text-lg font-semibold text-slate-800">Active Resources ({services.length})</h2>
                 <button onClick={() => setServices([])} className="text-xs text-red-500 hover:text-red-700 font-medium hover:underline">Clear All</button>
               </div>
              <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-24 transition-all duration-300 ${dragOver ? 'opacity-50 blur-sm' : ''}`}>
                {services.map(service => (
                  <ConfigPanel 
                    key={service.id} 
                    service={service} 
                    updateService={updateService}
                    removeService={removeService}
                    pricingStrategy={pricingStrategy}
                  />
                ))}
              </div>
            </div>
          )}

          {dragOver && services.length > 0 && (
            <div className="absolute inset-0 bg-blue-50/90 z-50 flex items-center justify-center border-4 border-blue-400 border-dashed rounded-xl m-4 backdrop-blur-sm">
              <div className="text-3xl font-bold text-blue-600 animate-pulse bg-white px-8 py-4 rounded-full shadow-xl">Drop Service Here</div>
            </div>
          )}
        </main>

        {/* Analytics Panel */}
        <AnalyticsPanel 
          stats={stats} 
          pricingStrategy={pricingStrategy} 
        />
      </div>
    </div>
  );
}