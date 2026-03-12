import PortalHeader from "@/components/PortalHeader";
import EHSSidebar from "@/components/EHSSidebar";

export default function EHSLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <PortalHeader />
      <div className="flex flex-1">
        <EHSSidebar />
        <main className="flex-1 p-6 bg-gray-50 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
