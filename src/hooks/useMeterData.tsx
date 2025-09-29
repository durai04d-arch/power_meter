import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface MeterData {
  id: string;
  name: string;
  location: string;
  status: 'online' | 'warning' | 'offline';
  lastReading: string;
  power: number;
  voltage: number;
  vln: number;
  current: number;
  powerFactor: number;
  loadPercentage: number;
}

interface MeterDataContextType {
  meters: MeterData[];
  selectedMeterId: string;
  setSelectedMeterId: (id: string) => void;
  lastUpdate: Date;
  refreshData: () => void;
  refreshRate: number;
  setRefreshRate: (rate: number) => void;
}

const MeterDataContext = createContext<MeterDataContextType | undefined>(undefined);

// Base meter data configuration
const baseMeterData: MeterData[] = [
  {
    id: "METER-001",
    name: "Building A - Floor 1",
    location: "Main Electrical Room",
    status: "online",
    lastReading: "2 minutes ago",
    power: 2450,
    voltage: 415.2,
    vln: 240.1,
    current: 12.8,
    powerFactor: 0.92,
    loadPercentage: 68
  },
  {
    id: "METER-002", 
    name: "Building A - Floor 2",
    location: "Secondary Distribution",
    status: "online",
    lastReading: "1 minute ago",
    power: 1890,
    voltage: 418.1,
    vln: 241.3,
    current: 9.2,
    powerFactor: 0.89,
    loadPercentage: 52
  },
  {
    id: "METER-003",
    name: "Building B - Floor 1", 
    location: "Basement Electrical",
    status: "warning",
    lastReading: "15 minutes ago",
    power: 3120,
    voltage: 401.8,
    vln: 232.1,
    current: 15.6,
    powerFactor: 0.85,
    loadPercentage: 89
  },
  {
    id: "METER-004",
    name: "Building C - Basement",
    location: "Emergency Backup Panel",
    status: "online",
    lastReading: "1 minute ago",
    power: 2100,
    voltage: 412.7,
    vln: 238.9,
    current: 10.5,
    powerFactor: 0.91,
    loadPercentage: 75
  },
  {
    id: "METER-005",
    name: "Building D - Rooftop",
    location: "Solar Panel Controller",
    status: "online",
    lastReading: "2 minutes ago",
    power: 1650,
    voltage: 416.8,
    vln: 242.1,
    current: 8.7,
    powerFactor: 0.94,
    loadPercentage: 45
  }
];

// Generate real-time variations
const generateRealTimeData = (): MeterData[] => {
  return baseMeterData.map(meter => {
    // Add small random variations to simulate real-time data for all active meters
    const powerVariation = Math.floor(Math.random() * 100 - 50);
    const voltageVariation = Math.random() * 10 - 5;
    const vlnVariation = Math.random() * 5 - 2.5;
    const currentVariation = Math.random() * 2 - 1;
    const loadVariation = Math.floor(Math.random() * 10 - 5);

    return {
      ...meter,
      power: Math.max(0, meter.power + powerVariation),
      voltage: meter.voltage + voltageVariation,
      vln: meter.vln + vlnVariation,
      current: Math.max(0, meter.current + currentVariation),
      loadPercentage: Math.max(0, Math.min(100, meter.loadPercentage + loadVariation)),
      lastReading: meter.status === 'warning' ? "15 minutes ago" : "2 minutes ago"
    };
  });
};

export function MeterDataProvider({ children }: { children: ReactNode }) {
  const [meters, setMeters] = useState<MeterData[]>(generateRealTimeData());
  const [selectedMeterId, setSelectedMeterId] = useState("METER-001");
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [refreshRate, setRefreshRate] = useState(30000); // Default 30 seconds

  const refreshData = () => {
    setMeters(generateRealTimeData());
    setLastUpdate(new Date());
  };

  useEffect(() => {
    // Auto-refresh based on selected refresh rate
    const interval = setInterval(() => {
      refreshData();
    }, refreshRate);

    return () => clearInterval(interval);
  }, [refreshRate]);

  return (
    <MeterDataContext.Provider value={{ meters, selectedMeterId, setSelectedMeterId, lastUpdate, refreshData, refreshRate, setRefreshRate }}>
      {children}
    </MeterDataContext.Provider>
  );
}

export function useMeterData() {
  const context = useContext(MeterDataContext);
  if (context === undefined) {
    throw new Error('useMeterData must be used within a MeterDataProvider');
  }
  return context;
}

// Helper functions to get specific data for selected meter
export function getKeyMetrics(meters: MeterData[], selectedMeterId: string) {
  const selectedMeter = meters.find(m => m.id === selectedMeterId) || meters[0];
  
  return {
    incomingEnergy: { value: Math.round(selectedMeter.power * 1.2), unit: "kWh", trend: { value: 12, isPositive: true } },
    todaysConsumption: { value: Math.round(selectedMeter.power * 0.65), unit: "kWh", trend: { value: 8, isPositive: true } },
    liveConsumption: { value: selectedMeter.power, unit: "W", trend: { value: 3, isPositive: false } },
    totalUnits: { value: Math.round(selectedMeter.power * 6.4), unit: "Units", trend: { value: 15, isPositive: true } },
  };
}

export function getAdditionalMetrics(meters: MeterData[], selectedMeterId: string) {
  const selectedMeter = meters.find(m => m.id === selectedMeterId) || meters[0];

  return {
    avgVLL: { value: selectedMeter.voltage, unit: "V" },
    avgVLN: { value: selectedMeter.vln, unit: "V" },
    avgCurrent: { value: selectedMeter.current, unit: "A" },
    avgPowerFactor: { value: selectedMeter.powerFactor, unit: "P.F" },
    avgLoad: { value: selectedMeter.loadPercentage, unit: "%" },
  };
}

export function getPhaseData(meters: MeterData[], selectedMeterId: string) {
  const selectedMeter = meters.find(m => m.id === selectedMeterId) || meters[0];
  
  // Generate phase data based on the selected meter's values with small variations
  const phaseVariations = [
    { power: 0.9, voltage: 0.98, vln: 0.97, current: 0.95 },
    { power: 1.1, voltage: 1.02, vln: 1.03, current: 1.05 },
    { power: 1.0, voltage: 1.0, vln: 1.0, current: 1.0 },
  ];

  return phaseVariations.map((variation, index) => ({
    phase: index + 1,
    data: {
      power: Math.round(selectedMeter.power * variation.power),
      vll: selectedMeter.voltage * variation.voltage,
      vln: selectedMeter.vln * variation.vln,
      current: selectedMeter.current * variation.current,
      loadPercentage: Math.round(selectedMeter.loadPercentage * variation.power),
    }
  }));
}