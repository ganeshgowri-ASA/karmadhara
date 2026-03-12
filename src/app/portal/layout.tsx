import AuthGuard from "@/components/AuthGuard";
import PortalShell from "@/components/portal/PortalShell";
import { ToastProvider } from "@/components/portal/Toast";

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <ToastProvider>
        <PortalShell>{children}</PortalShell>
      </ToastProvider>
    </AuthGuard>
  );
}
