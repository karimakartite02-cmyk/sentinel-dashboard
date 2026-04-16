import { motion } from 'framer-motion';
import { Cpu, Database, Thermometer, AlertTriangle } from 'lucide-react';

interface KpiCardsProps {
  machineCount: number;
  totalRecords: number;
  maxTemperature: number;
  activeAlerts: number;
}

const kpis = [
  { key: 'machines', label: 'Machines', icon: Cpu, color: 'primary' },
  { key: 'records', label: 'Total Records', icon: Database, color: 'primary' },
  { key: 'temp', label: 'Max Temperature', icon: Thermometer, color: 'warning' },
  { key: 'alerts', label: 'Active Alerts', icon: AlertTriangle, color: 'destructive' },
] as const;

export function KpiCards({ machineCount, totalRecords, maxTemperature, activeAlerts }: KpiCardsProps) {
  const values = [machineCount, totalRecords, `${maxTemperature.toFixed(1)}°C`, activeAlerts];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpis.map((kpi, i) => (
        <motion.div
          key={kpi.key}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1, duration: 0.4 }}
          className="kpi-card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground font-medium">{kpi.label}</p>
              <p className="text-3xl font-bold font-mono mt-1 text-foreground">{values[i]}</p>
            </div>
            <div className={`p-3 rounded-lg bg-${kpi.color}/10`}>
              <kpi.icon className={`h-6 w-6 text-${kpi.color}`} />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
