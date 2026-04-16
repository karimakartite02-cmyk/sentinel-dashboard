
import { SidebarProvider } from '@/components/ui/sidebar';
import { DashboardSidebar } from '@/components/dashboard/DashboardSidebar';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { KpiCards } from '@/components/dashboard/KpiCards';
import { MachineCard } from '@/components/dashboard/MachineCard';
import { SensorCharts } from '@/components/dashboard/SensorCharts';
import { AlertsPanel } from '@/components/dashboard/AlertsPanel';
import { LoadingSkeleton } from '@/components/dashboard/LoadingSkeleton';
import { useMachineData } from '@/hooks/useMachineData';
import { useTheme } from '@/hooks/useTheme';
import { AlertTriangle } from 'lucide-react';
import { supabase } from '../integrations/supabase/client';

const Dashboard = () => {
  const { dark, toggle } = useTheme();
  const {
    machineData,
    alerts,
    loading,
    error,
    latestByMachine,
    uniqueMachines,
    totalRecords,
    maxTemperature,
    activeAlertCount,
  } = useMachineData();

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <DashboardSidebar dark={dark} onToggleTheme={toggle} />
        <div className="flex-1 flex flex-col min-w-0">
          <DashboardHeader loading={loading} />

          {error && (
            <div className="mx-6 mt-4 p-4 rounded-lg bg-destructive/10 border border-destructive/20 flex items-center gap-3 text-destructive">
              <AlertTriangle className="h-5 w-5 shrink-0" />
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}

          {loading && machineData.length === 0 ? (
            <LoadingSkeleton />
          ) : (
            <main className="flex-1 p-6 space-y-6 overflow-auto">
              <KpiCards
                machineCount={uniqueMachines.length}
                totalRecords={totalRecords}
                maxTemperature={maxTemperature}
                activeAlerts={activeAlertCount}
              />

              <SensorCharts data={machineData} />

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <h2 className="text-sm font-semibold text-foreground mb-3">Machine Status</h2>
                  {uniqueMachines.length === 0 ? (
                    <div className="card-industrial p-8 text-center text-muted-foreground">
                      No machines reporting. Insert data into the machine_data table to see status cards.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {uniqueMachines.map((id, i) => (
                        <MachineCard key={id} data={latestByMachine[id]} index={i} />
                      ))}
                    </div>
                  )}
                </div>
                <div>
                  <AlertsPanel alerts={alerts} activeAlertCount={activeAlertCount} />
                </div>
              </div>
            </main>
          )}
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Dashboard;
