import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { Tables } from '@/integrations/supabase/types';

type MachineData = Tables<'machine_data'>;

interface SensorChartsProps {
  data: MachineData[];
}

export function SensorCharts({ data }: SensorChartsProps) {
  // Take last 50 records, reversed for chronological order
  const chartData = [...data]
    .slice(0, 50)
    .reverse()
    .map((d) => ({
      time: new Date(d.created_at).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      temperature: d.temperature,
      vibration: d.vibration,
      current: d.current,
      machine: d.machine_id,
    }));

  const charts = [
    { key: 'temperature', label: 'Temperature (°C)', color: 'hsl(25, 95%, 53%)', unit: '°C' },
    { key: 'vibration', label: 'Vibration (mm/s)', color: 'hsl(190, 90%, 50%)', unit: ' mm/s' },
    { key: 'current', label: 'Current (A)', color: 'hsl(152, 69%, 40%)', unit: ' A' },
  ] as const;

  if (chartData.length === 0) {
    return (
      <div className="card-industrial p-8 text-center text-muted-foreground">
        No sensor data available yet. Data will appear here as machines report readings.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
      {charts.map((chart) => (
        <div key={chart.key} className="card-industrial p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">{chart.label}</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 25%)" opacity={0.3} />
              <XAxis
                dataKey="time"
                tick={{ fontSize: 10, fill: 'hsl(220, 10%, 55%)' }}
                tickLine={false}
                axisLine={false}
                interval="preserveStartEnd"
              />
              <YAxis
                tick={{ fontSize: 10, fill: 'hsl(220, 10%, 55%)' }}
                tickLine={false}
                axisLine={false}
                width={40}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(220, 25%, 12%)',
                  border: '1px solid hsl(220, 20%, 20%)',
                  borderRadius: '8px',
                  color: 'hsl(220, 10%, 90%)',
                  fontSize: '12px',
                }}
                formatter={(value: number) => [`${value.toFixed(2)}${chart.unit}`, chart.label]}
              />
              <Line
                type="monotone"
                dataKey={chart.key}
                stroke={chart.color}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: chart.color }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ))}
    </div>
  );
}
