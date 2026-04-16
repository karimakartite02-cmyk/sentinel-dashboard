import { motion } from 'framer-motion';
import { Thermometer, Activity, Zap } from 'lucide-react';
import type { Tables } from '@/integrations/supabase/types';

type MachineData = Tables<'machine_data'>;

interface MachineCardProps {
  data: MachineData;
  index: number;
}

export function MachineCard({ data, index }: MachineCardProps) {
  const isAlert = data.alert;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className={`card-industrial p-5 ${isAlert ? 'border-destructive glow-alert' : ''}`}
      style={isAlert ? { boxShadow: '0 0 20px hsl(0 72% 51% / 0.2)' } : {}}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground font-mono text-sm">{data.machine_id}</h3>
        <span
          className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
            isAlert ? 'status-alert' : 'status-normal'
          }`}
        >
          {isAlert ? 'ALERT' : 'Normal'}
        </span>
      </div>
      <div className="space-y-3">
        <MetricRow icon={Thermometer} label="Temperature" value={`${data.temperature.toFixed(1)}°C`} alert={data.temperature > 80} />
        <MetricRow icon={Activity} label="Vibration" value={`${data.vibration.toFixed(2)} mm/s`} alert={data.vibration > 5} />
        <MetricRow icon={Zap} label="Current" value={`${data.current.toFixed(2)} A`} alert={data.current > 15} />
      </div>
    </motion.div>
  );
}

function MetricRow({ icon: Icon, label, value, alert }: { icon: typeof Thermometer; label: string; value: string; alert: boolean }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <div className="flex items-center gap-2 text-muted-foreground">
        <Icon className="h-3.5 w-3.5" />
        <span>{label}</span>
      </div>
      <span className={`font-mono font-medium ${alert ? 'text-destructive' : 'text-foreground'}`}>
        {value}
      </span>
    </div>
  );
}
