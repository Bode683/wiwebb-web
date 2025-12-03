import { useState } from "react";
import HotspotTable from "@/components/tables/HotspotTable";
import AddHotspotModal from "@/components/modals/AddHotspotModal";
import hotspotsSeed from "../../../json_data/hotspots.json";

export default function Hotspots() {
  const [showAddModal, setShowAddModal] = useState(false);
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Hotspots</h2>
        <button 
          onClick={() => setShowAddModal(true)} 
          className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 inline-block mr-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Add Hotspot
        </button>
      </div>

      {/* Hotspot Table */}
      <HotspotTable hotspots={hotspotsSeed as any[]} onAddHotspot={() => setShowAddModal(true)} />
      
      {/* Add Hotspot Modal */}
      {showAddModal && <AddHotspotModal open={showAddModal} onClose={() => setShowAddModal(false)} />}
    </div>
  );
}
