import { SidebarTrigger } from '@/components/ui/sidebar';
import { RefreshCw } from 'lucide-react';

interface DashboardHeaderProps {
  loading: boolean;
}

export function DashboardHeader({ loading }: DashboardHeaderProps) {
  return (
    <header className="h-14 flex items-center justify-between border-b border-border px-4 bg-card/50 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
        <div>
          <h1 className="text-lg font-bold text-foreground">Predictive Maintenance</h1>
        </div>
      </div>
      <div className="flex items-center gap-3">
        {loading && (
          <RefreshCw className="h-4 w-4 text-primary animate-spin" />
        )}
        <div className="flex items-center gap-2">
          <div className={`h-2 w-2 rounded-full ${loading ? 'bg-warning animate-pulse' : 'bg-success'}`} />
          <span className="text-xs text-muted-foreground font-medium">
            {loading ? 'Syncing...' : 'Live'}
          </span>
        </div>
      </div>
    </header>
  );
}
