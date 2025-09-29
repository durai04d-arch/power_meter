import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Download } from "lucide-react";

// Meter mapping
const meterMapping = {
  "METER001": "Main Panel",
  "METER002": "DG Supply", 
  "METER003": "Sub Panel",
  "METER004": "Lighting Load",
  "METER005": "AC Plant"
};

const meterNameToId = {
  "Main Panel": "METER001",
  "DG Supply": "METER002",
  "Sub Panel": "METER003",
  "Lighting Load": "METER004",
  "AC Plant": "METER005"
};

// Sample data generator
const generateSampleData = (rows = 50) => {
  const data = [];
  const startDate = new Date('2025-09-01');
  
  for (let i = 0; i < rows; i++) {
    const date = new Date(startDate);
    date.setHours(8 + (i % 16)); // Vary hours from 8 to 23
    date.setDate(startDate.getDate() + Math.floor(i / 16)); // Increment days
    
    data.push({
      sno: i + 1,
      dateTime: date.toISOString().slice(0, 16).replace('T', ' '),
      incomingEnergy: (100 + Math.random() * 50).toFixed(2),
      todayConsumption: (10 + Math.random() * 20).toFixed(2),
      liveConsumption: Math.floor(1000 + Math.random() * 4000),
      unitsConsumed: (110 + Math.random() * 40).toFixed(2),
      v12: (228 + Math.random() * 6).toFixed(1),
      v23: (230 + Math.random() * 4).toFixed(1),
      v31: (229 + Math.random() * 5).toFixed(1),
      avgVLL: (229 + Math.random() * 3).toFixed(1),
      v1n: (230 + Math.random() * 4).toFixed(1),
      v2n: (231 + Math.random() * 3).toFixed(1),
      v3n: (229 + Math.random() * 5).toFixed(1),
      avgVLN: (230 + Math.random() * 2).toFixed(1),
      i1: (8 + Math.random() * 6).toFixed(2),
      i2: (9 + Math.random() * 5).toFixed(2),
      i3: (7 + Math.random() * 7).toFixed(2),
      avgI: (8 + Math.random() * 4).toFixed(2),
      p1: (4.5 + Math.random() * 2).toFixed(2),
      p2: (5.0 + Math.random() * 1.5).toFixed(2),
      p3: (4.8 + Math.random() * 1.8).toFixed(2),
      avgP: (4.8 + Math.random() * 1).toFixed(2),
      loadP1: (40 + Math.random() * 20).toFixed(1),
      loadP2: (45 + Math.random() * 15).toFixed(1),
      loadP3: (42 + Math.random() * 18).toFixed(1),
      avgLoad: (42 + Math.random() * 10).toFixed(1),
    });
  }
  return data;
};

const Reports = () => {
  const [selectedMeter, setSelectedMeter] = useState<string>("METER001");
  const [selectedMeterName, setSelectedMeterName] = useState<string>("Main Panel");
  const [fromDate, setFromDate] = useState<string>("2025-09-01");
  const [toDate, setToDate] = useState<string>("2025-09-07");
  const [reportData] = useState(() => generateSampleData(100));

  const handleMeterIdChange = (meterId: string) => {
    setSelectedMeter(meterId);
    setSelectedMeterName(meterMapping[meterId as keyof typeof meterMapping]);
  };

  const handleMeterNameChange = (meterName: string) => {
    setSelectedMeterName(meterName);
    setSelectedMeter(meterNameToId[meterName as keyof typeof meterNameToId]);
  };

  const formatMeterDisplay = (meterId: string) => {
    const meterName = meterMapping[meterId as keyof typeof meterMapping];
    const idNumber = meterId.replace('METER', '');
    return `${meterName} | ${meterId} (ID: ${idNumber})`;
  };

  const downloadCSV = () => {
    const meterName = meterMapping[selectedMeter as keyof typeof meterMapping];
    const filename = `Reports_${selectedMeter}_${meterName.replace(/\s+/g, '')}_${fromDate}_to_${toDate}.csv`;
    const timestamp = new Date().toLocaleString();
    
    // CSV Header
    let csvContent = `Report for: ${formatMeterDisplay(selectedMeter)}\n`;
    csvContent += `Date: ${fromDate} to ${toDate}\n`;
    csvContent += `Generated: ${timestamp}\n\n`;
    
    // CSV Column Headers
    const headers = [
      "S.No", "Date & Time", "Incoming Energy Kwh", "Today's Consumption Kwh", 
      "Live Consumption W", "Units Consumed", "V12", "V23", "V31", "Avg VLL",
      "V1N", "V2N", "V3N", "Avg VLN", "I1", "I2", "I3", "Avg I",
      "P1", "P2", "P3", "Avg P", "Load% P1", "Load% P2", "Load% P3", "Avg Load%"
    ];
    csvContent += headers.join(",") + "\n";
    
    // CSV Data Rows
    reportData.forEach(row => {
      const csvRow = [
        row.sno, row.dateTime, row.incomingEnergy, row.todayConsumption,
        row.liveConsumption, row.unitsConsumed, row.v12, row.v23, row.v31, row.avgVLL,
        row.v1n, row.v2n, row.v3n, row.avgVLN, row.i1, row.i2, row.i3, row.avgI,
        row.p1, row.p2, row.p3, row.avgP, row.loadP1, row.loadP2, row.loadP3, row.avgLoad
      ];
      csvContent += csvRow.join(",") + "\n";
    });
    
    // CSV Footer
    csvContent += "\n--- End of Report ---\n";
    csvContent += `${formatMeterDisplay(selectedMeter)}\n`;
    csvContent += `Date: ${fromDate} to ${toDate}\n`;
    csvContent += `Generated: ${timestamp}\n`;
    
    // Download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex-1 space-y-4 p-6">
      {/* Page Title */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
      </div>

      {/* Meter & Date Selection Section */}
      <Card className="w-full">
        <CardHeader className="pb-4">
          <CardTitle>Reports Configuration</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {/* Meter ID Dropdown */}
            <div className="space-y-2">
              <Label htmlFor="meter-select">Meter ID</Label>
              <Select value={selectedMeter} onValueChange={handleMeterIdChange}>
                <SelectTrigger id="meter-select">
                  <SelectValue placeholder="Select Meter ID" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="METER001">METER001</SelectItem>
                  <SelectItem value="METER002">METER002</SelectItem>
                  <SelectItem value="METER003">METER003</SelectItem>
                  <SelectItem value="METER004">METER004</SelectItem>
                  <SelectItem value="METER005">METER005</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Meter Name Dropdown */}
            <div className="space-y-2">
              <Label htmlFor="meter-name-select">Meter Name</Label>
              <Select value={selectedMeterName} onValueChange={handleMeterNameChange}>
                <SelectTrigger id="meter-name-select">
                  <SelectValue placeholder="Select Meter Name" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Main Panel">Main Panel</SelectItem>
                  <SelectItem value="DG Supply">DG Supply</SelectItem>
                  <SelectItem value="Sub Panel">Sub Panel</SelectItem>
                  <SelectItem value="Lighting Load">Lighting Load</SelectItem>
                  <SelectItem value="AC Plant">AC Plant</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* From Date */}
            <div className="space-y-2">
              <Label htmlFor="from-date">From Date</Label>
              <Input
                id="from-date"
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
              />
            </div>

            {/* To Date */}
            <div className="space-y-2">
              <Label htmlFor="to-date">To Date</Label>
              <Input
                id="to-date"
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
              />
            </div>

            {/* Download Button */}
            <div className="space-y-2">
              <Label>&nbsp;</Label>
              <Button onClick={downloadCSV} className="w-full">
                <Download className="w-4 h-4 mr-2" />
                Download Report
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reports Table */}
      <Card className="flex-1">
        <CardHeader className="pb-4">
          {/* Meter Name Display */}
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center px-4 py-2 bg-muted rounded-lg">
              <span className="text-sm font-medium text-muted-foreground mr-2">Report for:</span>
              <span className="font-semibold text-primary">
                {formatMeterDisplay(selectedMeter)}
              </span>
            </div>
            <Button onClick={downloadCSV} variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Download Report
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="border border-border rounded-lg overflow-hidden">
            <ScrollArea className="h-[500px] w-full">
              <div className="overflow-x-auto">
                <Table className="relative border-collapse">
                  <TableHeader className="sticky top-0 bg-background z-20 border-b border-border">
                    <TableRow className="border-b border-border">
                      <TableHead className="text-center border-r border-border min-w-[60px] font-bold" style={{ borderColor: '#d3d3d3' }}>S.No</TableHead>
                      <TableHead className="text-center border-r border-border min-w-[140px] font-bold" style={{ borderColor: '#d3d3d3' }}>Date & Time</TableHead>
                      <TableHead className="text-center border-r border-border min-w-[120px] font-bold" style={{ borderColor: '#d3d3d3' }}>Incoming Energy Kwh</TableHead>
                      <TableHead className="text-center border-r border-border min-w-[140px] font-bold" style={{ borderColor: '#d3d3d3' }}>Today's Consumption Kwh</TableHead>
                      <TableHead className="text-center border-r border-border min-w-[120px] font-bold" style={{ borderColor: '#d3d3d3' }}>Live Consumption W</TableHead>
                      <TableHead className="text-center border-r border-border min-w-[120px] font-bold" style={{ borderColor: '#d3d3d3' }}>Units Consumed</TableHead>
                      <TableHead className="text-center border-r border-border min-w-[200px] font-bold" style={{ borderColor: '#d3d3d3' }}>
                        <div>Voltage(VLL) Volts</div>
                        <div className="grid grid-cols-4 gap-1 mt-1 text-xs">
                          <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>V12</span>
                          <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>V23</span>
                          <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>V31</span>
                          <span>Avg VLL</span>
                        </div>
                      </TableHead>
                      <TableHead className="text-center border-r border-border min-w-[200px] font-bold" style={{ borderColor: '#d3d3d3' }}>
                        <div>Voltage(VLN) Volts</div>
                        <div className="grid grid-cols-4 gap-1 mt-1 text-xs">
                          <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>V1N</span>
                          <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>V2N</span>
                          <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>V3N</span>
                          <span>Avg VLN</span>
                        </div>
                      </TableHead>
                      <TableHead className="text-center border-r border-border min-w-[200px] font-bold" style={{ borderColor: '#d3d3d3' }}>
                        <div>Current(I) Ampere</div>
                        <div className="grid grid-cols-4 gap-1 mt-1 text-xs">
                          <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>I1</span>
                          <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>I2</span>
                          <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>I3</span>
                          <span>Avg I</span>
                        </div>
                      </TableHead>
                      <TableHead className="text-center border-r border-border min-w-[200px] font-bold" style={{ borderColor: '#d3d3d3' }}>
                        <div>Active Power(P) Kw</div>
                        <div className="grid grid-cols-4 gap-1 mt-1 text-xs">
                          <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>P1</span>
                          <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>P2</span>
                          <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>P3</span>
                          <span>Avg P</span>
                        </div>
                      </TableHead>
                      <TableHead className="text-center min-w-[200px] font-bold" style={{ borderColor: '#d3d3d3' }}>
                        <div>Load %</div>
                        <div className="grid grid-cols-4 gap-1 mt-1 text-xs">
                          <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>P1</span>
                          <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>P2</span>
                          <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>P3</span>
                          <span>Avg Load %</span>
                        </div>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {reportData.map((row) => (
                      <TableRow key={row.sno} className="border-b" style={{ borderColor: '#d3d3d3' }}>
                        <TableCell className="text-center border-r" style={{ borderColor: '#d3d3d3' }}>{row.sno}</TableCell>
                        <TableCell className="text-center border-r" style={{ borderColor: '#d3d3d3' }}>{row.dateTime}</TableCell>
                        <TableCell className="text-center border-r" style={{ borderColor: '#d3d3d3' }}>{row.incomingEnergy}</TableCell>
                        <TableCell className="text-center border-r" style={{ borderColor: '#d3d3d3' }}>{row.todayConsumption}</TableCell>
                        <TableCell className="text-center border-r" style={{ borderColor: '#d3d3d3' }}>{row.liveConsumption}</TableCell>
                        <TableCell className="text-center border-r" style={{ borderColor: '#d3d3d3' }}>{row.unitsConsumed}</TableCell>
                        <TableCell className="border-r" style={{ borderColor: '#d3d3d3' }}>
                          <div className="grid grid-cols-4 gap-1 text-center text-sm">
                            <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>{row.v12}</span>
                            <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>{row.v23}</span>
                            <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>{row.v31}</span>
                            <span className="font-medium">{row.avgVLL}</span>
                          </div>
                        </TableCell>
                        <TableCell className="border-r" style={{ borderColor: '#d3d3d3' }}>
                          <div className="grid grid-cols-4 gap-1 text-center text-sm">
                            <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>{row.v1n}</span>
                            <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>{row.v2n}</span>
                            <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>{row.v3n}</span>
                            <span className="font-medium">{row.avgVLN}</span>
                          </div>
                        </TableCell>
                        <TableCell className="border-r" style={{ borderColor: '#d3d3d3' }}>
                          <div className="grid grid-cols-4 gap-1 text-center text-sm">
                            <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>{row.i1}</span>
                            <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>{row.i2}</span>
                            <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>{row.i3}</span>
                            <span className="font-medium">{row.avgI}</span>
                          </div>
                        </TableCell>
                        <TableCell className="border-r" style={{ borderColor: '#d3d3d3' }}>
                          <div className="grid grid-cols-4 gap-1 text-center text-sm">
                            <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>{row.p1}</span>
                            <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>{row.p2}</span>
                            <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>{row.p3}</span>
                            <span className="font-medium">{row.avgP}</span>
                          </div>
                        </TableCell>
                        <TableCell style={{ borderColor: '#d3d3d3' }}>
                          <div className="grid grid-cols-4 gap-1 text-center text-sm">
                            <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>{row.loadP1}%</span>
                            <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>{row.loadP2}%</span>
                            <span className="border-r border-border pr-1" style={{ borderColor: '#d3d3d3' }}>{row.loadP3}%</span>
                            <span className="font-medium">{row.avgLoad}%</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </ScrollArea>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Reports;