import React from 'react';
import { Box } from 'lucide-react';

/**
 * Represents a service in the sidebar catalog.
 */
const DraggableItem = ({ type, label, sub, onDragStart }) => (
  <div
    draggable
    onDragStart={(e) => onDragStart(e, type, label)}
    className="flex items-center gap-3 p-3 mb-2 bg-white border border-slate-100 rounded-lg shadow-sm cursor-grab hover:shadow-md hover:border-blue-400 hover:bg-slate-50 transition-all active:cursor-grabbing group"
  >
    <div className="p-1.5 bg-slate-50 rounded-md group-hover:bg-blue-100 transition-colors">
      <Box className="w-4 h-4 text-slate-500 group-hover:text-blue-600" />
    </div>
    <div>
      <h4 className="font-medium text-sm text-slate-700">{label}</h4>
      <p className="text-[10px] text-slate-400">{sub}</p>
    </div>
  </div>
);

export default DraggableItem;