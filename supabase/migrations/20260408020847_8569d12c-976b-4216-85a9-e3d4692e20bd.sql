
CREATE TABLE public.machine_data (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  machine_id TEXT NOT NULL,
  temperature NUMERIC NOT NULL,
  vibration NUMERIC NOT NULL,
  current NUMERIC NOT NULL,
  alert BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

CREATE TABLE public.alerts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  machine_id TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.machine_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.alerts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read machine data" ON public.machine_data FOR SELECT USING (true);
CREATE POLICY "Anyone can read alerts" ON public.alerts FOR SELECT USING (true);
CREATE POLICY "Anyone can insert machine data" ON public.machine_data FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can insert alerts" ON public.alerts FOR INSERT WITH CHECK (true);

ALTER PUBLICATION supabase_realtime ADD TABLE public.machine_data;
ALTER PUBLICATION supabase_realtime ADD TABLE public.alerts;

CREATE INDEX idx_machine_data_machine_id ON public.machine_data(machine_id);
CREATE INDEX idx_machine_data_created_at ON public.machine_data(created_at DESC);
CREATE INDEX idx_alerts_machine_id ON public.alerts(machine_id);
CREATE INDEX idx_alerts_created_at ON public.alerts(created_at DESC);
