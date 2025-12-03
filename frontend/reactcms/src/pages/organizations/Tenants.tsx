import { useState } from "react";
import TenantTable from "@/components/tables/TenantTable";
import AddTenantModal from "@/components/modals/AddTenantModal";
import organizations from "../../../json_data/organizations.json";

export default function Tenants() {
  const [showAddModal, setShowAddModal] = useState(false);
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Tenants</h2>
        <button 
          onClick={() => setShowAddModal(true)} 
          className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 inline-block mr-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Add Tenant
        </button>
      </div>

      {/* Tenant Table */}
      <TenantTable
        tenants={(organizations as any[]).map((org, idx) => ({
          id: (org.id ?? idx + 1) as number,
          name: org.name as string,
          status: org.isActive ? "Active" : "Pending",
          users: Math.floor(Math.random() * 200),
          hotspots: Math.floor(Math.random() * 10) + 1,
          plan: (idx % 3 === 0 ? "Enterprise" : idx % 3 === 1 ? "Business" : "Basic") as string,
          usage: Math.floor(Math.random() * 100),
          contactName: (org.contactName ?? null) as string | null,
          contactEmail: (org.contactEmail ?? null) as string | null,
          createdAt: null,
          updatedAt: null,
          organizationId: (org.id ?? null) as number | null,
        }))}
        onAddTenant={() => setShowAddModal(true)}
      />
      
      {/* Add Tenant Modal */}
      {showAddModal && <AddTenantModal open={showAddModal} onClose={() => setShowAddModal(false)} />}
    </div>
  );
}
