import { 
  Zap, 
  TrendingUp, 
  Activity, 
  BarChart3,
  Gauge,
  Timer,
  Battery,
  Power
} from "lucide-react";
import { MetricCard } from "@/components/MetricCard";
import { PhaseCard } from "@/components/PhaseCard";
import { EnergyCharts } from "@/components/EnergyCharts";
import { MeterSelection } from "@/components/MeterSelection";
import { useMeterData, getKeyMetrics, getAdditionalMetrics, getPhaseData } from "@/hooks/useMeterData";

const Index = () => {
  const { meters, selectedMeterId } = useMeterData();
  const keyMetrics = getKeyMetrics(meters, selectedMeterId);
  const additionalMetrics = getAdditionalMetrics(meters, selectedMeterId);
  const phaseData = getPhaseData(meters, selectedMeterId);

  return (
    <div className="p-6 space-y-6">
      {/* Meter Selection */}
      <MeterSelection />
      
      {/* Key Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Incoming Energy"
          value={keyMetrics.incomingEnergy.value}
          unit={keyMetrics.incomingEnergy.unit}
          trend={keyMetrics.incomingEnergy.trend}
          variant="default"
          icon={<Zap className="w-6 h-6" />}
        />
        <MetricCard
          title="Today's Consumption"
          value={keyMetrics.todaysConsumption.value}
          unit={keyMetrics.todaysConsumption.unit}
          trend={keyMetrics.todaysConsumption.trend}
          variant="default"
          icon={<Timer className="w-6 h-6" />}
        />
        <MetricCard
          title="Live Consumption"
          value={keyMetrics.liveConsumption.value}
          unit={keyMetrics.liveConsumption.unit}
          trend={keyMetrics.liveConsumption.trend}
          variant="default"
          icon={<Activity className="w-6 h-6" />}
        />
        <MetricCard
          title="Total Units Consumed"
          value={keyMetrics.totalUnits.value}
          unit={keyMetrics.totalUnits.unit}
          trend={keyMetrics.totalUnits.trend}
          variant="default"
          icon={<BarChart3 className="w-6 h-6" />}
        />
      </div>

      {/* Additional Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <MetricCard
          title="Avg VLL"
          value={additionalMetrics.avgVLL.value}
          unit={additionalMetrics.avgVLL.unit}
          icon={<Gauge className="w-6 h-6" />}
        />
        <MetricCard
          title="Avg VLN"
          value={additionalMetrics.avgVLN.value}
          unit={additionalMetrics.avgVLN.unit}
          icon={<Gauge className="w-6 h-6" />}
        />
        <MetricCard
          title="Avg Current"
          value={additionalMetrics.avgCurrent.value}
          unit={additionalMetrics.avgCurrent.unit}
          icon={<Power className="w-6 h-6" />}
        />
        <MetricCard
          title="Avg Power Factor"
          value={additionalMetrics.avgPowerFactor.value}
          unit={additionalMetrics.avgPowerFactor.unit}
          icon={<Battery className="w-6 h-6" />}
        />
        <MetricCard
          title="Avg Load %"
          value={additionalMetrics.avgLoad.value}
          unit={additionalMetrics.avgLoad.unit}
          variant={additionalMetrics.avgLoad.value > 80 ? "warning" : "default"}
          icon={<TrendingUp className="w-6 h-6" />}
        />
      </div>

      {/* Phase-wise Consumption */}
      <div>
        <h2 className="text-xl font-bold text-energy-primary mb-6">Phase-wise Consumption</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {phaseData.map(({ phase, data }) => (
            <PhaseCard key={phase} phase={phase} data={data} />
          ))}
        </div>
      </div>

      {/* Charts Section */}
      <div>
        <h2 className="text-xl font-bold text-energy-primary mb-6">Energy Analytics</h2>
        <EnergyCharts />
      </div>
    </div>
  );
};

export default Index;
