import React from 'react';
import { Search, ChevronDown, ChevronRight } from 'lucide-react';
import DraggableItem from '../ui/DraggableItem';

const Sidebar = ({ 
  searchQuery, 
  setSearchQuery, 
  filteredCatalog, 
  openCategories, 
  toggleCategory, 
  handleDragStart 
}) => {
  return (
    <aside className="w-72 bg-white border-r border-slate-200 flex flex-col z-10 relative">
      <div className="p-4 border-b border-slate-100">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search services..." 
            className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {filteredCatalog.map((cat, idx) => {
          const isOpen = openCategories[cat.category] || searchQuery.length > 0;
          return (
            <div key={idx} className="border-b border-slate-50 last:border-0">
              <button 
                onClick={() => toggleCategory(cat.category)}
                className="w-full flex items-center justify-between p-3 hover:bg-slate-50 transition-colors text-left"
              >
                <div className="flex items-center gap-2.5">
                  {cat.icon}
                  <span className="text-sm font-semibold text-slate-700">{cat.category}</span>
                </div>
                {isOpen ? <ChevronDown className="w-3 h-3 text-slate-400" /> : <ChevronRight className="w-3 h-3 text-slate-400" />}
              </button>
              
              {isOpen && (
                <div className="px-3 pb-3 animate-in slide-in-from-top-2 duration-200">
                  {cat.items.map(item => (
                    <DraggableItem key={item.type} {...item} onDragStart={handleDragStart} />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
};

export default Sidebar;