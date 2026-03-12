import { companyName } from "@/config/portal-config";

export default function PrintingPage() {
  return (
    <div className="p-4">
      <div className="bg-white border border-gray-200 rounded shadow-sm">
        <div className="bg-[#003399] text-white text-xs font-bold px-3 py-2 rounded-t">
          3D Printing Portal
        </div>
        <div className="p-8 flex flex-col items-center justify-center text-center">
          <div className="text-5xl mb-3">🖨️</div>
          <h2 className="text-base font-semibold text-gray-700 mb-1">3D Printing Services</h2>
          <p className="text-xs text-gray-500 max-w-sm">
            Access {companyName} 3D printing request management system. Submit, track, and manage
            3D printing requests for your department.
          </p>
          <button className="mt-4 px-4 py-2 bg-[#003399] text-white text-xs rounded hover:bg-[#0044CC]">
            Launch Application
          </button>
        </div>
      </div>
    </div>
  );
}
