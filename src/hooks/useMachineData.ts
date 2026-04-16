import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import type { Tables } from '@/integrations/supabase/types';

type MachineData = Tables<'machine_data'>;
type Alert = Tables<'alerts'>;

export interface DashboardData {
  machineData: MachineData[];
  alerts: Alert[];
  loading: boolean;
  error: string | null;
  latestByMachine: Record<string, MachineData>;
  uniqueMachines: string[];
  totalRecords: number;
  maxTemperature: number;
  activeAlertCount: number;
}

export function useMachineData() {
  const [machineData, setMachineData] = useState<MachineData[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch Data
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);

      const [machineRes, alertRes] = await Promise.all([
        supabase
          .from('machine_data')
          .select('*')
          .order('timestamp', { ascending: false })
          .limit(500),

        supabase
          .from('alerts')
          .select('*')
          .order('timestamp', { ascending: false })        
         .limit(50),
      ]);

      if (machineRes.error) {
        console.error("Machine Error:", machineRes.error);
        throw machineRes.error;
      }

      if (alertRes.error) {
        console.error("Alert Error:", alertRes.error);
        throw alertRes.error;
      }

      console.log("Machine Data:", machineRes.data);
      console.log("Alerts:", alertRes.data);

      setMachineData(machineRes.data ?? []);
      setAlerts(alertRes.data ?? []);
      setError(null);

    } catch (err: any) {
      console.error("Supabase fetch error:", err);
      setError(err?.message || "Failed to fetch data");
    } finally {
      setLoading(false);
    }
  }, []);

  // Realtime + polling
  useEffect(() => {
    fetchData();

    const machineChannel = supabase
      .channel('machine_data_realtime')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'machine_data' },
        (payload) => {
          console.log("Realtime machine:", payload);
          setMachineData((prev) =>
            [payload.new as MachineData, ...prev].slice(0, 500)
          );
        }
      )
      .subscribe();

    const alertChannel = supabase
      .channel('alerts_realtime')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'alerts' },
        (payload) => {
          console.log("Realtime alert:", payload);
          setAlerts((prev) =>
            [payload.new as Alert, ...prev].slice(0, 50)
          );
        }
      )
      .subscribe();

    const interval = setInterval(fetchData, 5000);

    return () => {
      supabase.removeChannel(machineChannel);
      supabase.removeChannel(alertChannel);
      clearInterval(interval);
    };
  }, [fetchData]);

  // Latest by machine
  const latestByMachine: Record<string, MachineData> = {};

  for (const d of machineData) {
    const machineId = String(d.machine_id);

    if (!latestByMachine[machineId]) {
      latestByMachine[machineId] = d;
    }
  }

  const uniqueMachines = Object.keys(latestByMachine || {});

  const totalRecords = machineData.length;

  const maxTemperature =
    machineData.length > 0
      ? Math.max(...machineData.map((d) => Number(d.temperature) || 0))
      : 0;

  const activeAlertCount = Object.values(latestByMachine).filter(
    (d) => Boolean(d.alert)
  ).length;

  console.log("uniqueMachines:", uniqueMachines);

  return {
    machineData,
    alerts,
    loading,
    error,
    latestByMachine,
    uniqueMachines,
    totalRecords,
    maxTemperature,
    activeAlertCount,
  };
}