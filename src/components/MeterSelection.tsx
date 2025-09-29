import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useMeterData } from "@/hooks/useMeterData";
import { Card, CardContent } from "@/components/ui/card";

export function MeterSelection() {
  const { meters, selectedMeterId, setSelectedMeterId } = useMeterData();
  
  // Get selected meter data
  const selectedMeter = meters.find(meter => meter.id === selectedMeterId);

  const handleMeterIdChange = (meterId: string) => {
    setSelectedMeterId(meterId);
  };

  const handleMeterNameChange = (meterName: string) => {
    const meter = meters.find(m => m.name === meterName);
    if (meter) {
      setSelectedMeterId(meter.id);
    }
  };

  return (
    <Card className="bg-gradient-to-r from-card/80 to-card/60 backdrop-blur-sm border border-border/50 shadow-lg mb-6">
      <CardContent className="p-6">
        <div className="flex items-center gap-8">
          {/* Meter ID Selector */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-muted-foreground">Meter ID:</span>
            <Select value={selectedMeterId} onValueChange={handleMeterIdChange}>
              <SelectTrigger className="w-48 bg-background/50 border-border/60 shadow-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-background/95 backdrop-blur-sm border border-border/50 shadow-lg">
                {meters.map((meter) => (
                  <SelectItem key={meter.id} value={meter.id}>
                    {meter.id}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Meter Name Selector */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-muted-foreground">Meter Name:</span>
            <Select value={selectedMeter?.name || ""} onValueChange={handleMeterNameChange}>
              <SelectTrigger className="w-52 bg-background/50 border-border/60 shadow-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-background/95 backdrop-blur-sm border border-border/50 shadow-lg">
                {meters.map((meter) => (
                  <SelectItem key={meter.name} value={meter.name}>
                    {meter.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}