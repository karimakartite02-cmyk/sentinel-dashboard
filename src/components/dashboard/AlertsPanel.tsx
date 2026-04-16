import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import type { Tables } from '@/integrations/supabase/types';

type Alert = Tables<'alerts'>;

interface AlertsPanelProps {
  alerts: Alert[];
  activeAlertCount: number;
}

export function AlertsPanel({ alerts, activeAlertCount }: AlertsPanelProps) {
  return (
    <div className="card-industrial p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-foreground">Alerts</h3>
        {activeAlertCount > 0 ? (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold status-alert">
            <AlertTriangle className="h-3 w-3" />
            {activeAlertCount} Active
          </span>
        ) : (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold status-normal">
            <CheckCircle className="h-3 w-3" />
            All Clear
          </span>
        )}
      </div>

      {alerts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-8 text-success">
          <CheckCircle className="h-10 w-10 mb-2" />
          <p className="font-medium">All machines operating normally</p>
          <p className="text-sm text-muted-foreground mt-1">No alerts detected</p>
        </div>
      ) : (
        <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
          {alerts.map((alert, i) => (
            <motion.div
  key={alert.id}
  initial={{ opacity: 0, x: -10 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ delay: i * 0.05 }}
  className="flex items-start gap-3 p-3 rounded-lg bg-destructive/5 border border-destructive/20"
>
  <AlertTriangle className="h-4 w-4 text-destructive mt-0.5 shrink-0" />

  <div className="flex-1 min-w-0">
    <p className="text-sm font-medium text-foreground">
      Machine {alert.machine_id}
    </p>

    <p className="text-xs text-muted-foreground">
      {alert.temperature > 40 && "🔥 High Temperature "}
      {alert.vibration > 70 && "📳 High Vibration "}
      {alert.current > 5 && "⚡ High Current "}
    </p>
  </div>

  <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
    <Clock className="h-3 w-3" />
    {alert.timestamp
    
    ? new Date(alert.timestamp).toLocaleTimeString()
      : "--"}
  </div>
</motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
