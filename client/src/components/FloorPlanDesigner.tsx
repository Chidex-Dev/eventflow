import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  MousePointer, 
  Users, 
  Square, 
  Circle, 
  Save, 
  Eye,
  Grid3X3
} from 'lucide-react';

interface Table {
  id: string;
  type: 'round' | 'rectangular';
  x: number;
  y: number;
  seats: number;
  guests: number;
}

export default function FloorPlanDesigner() {
  // todo: remove mock functionality - this is demo data for prototype
  const [tables, setTables] = useState<Table[]>([
    { id: '1', type: 'round', x: 100, y: 100, seats: 8, guests: 8 },
    { id: '2', type: 'round', x: 250, y: 100, seats: 8, guests: 6 },
    { id: '3', type: 'rectangular', x: 400, y: 100, seats: 10, guests: 10 },
    { id: '4', type: 'round', x: 100, y: 200, seats: 6, guests: 4 },
    { id: '5', type: 'round', x: 250, y: 200, seats: 8, guests: 8 },
    { id: '6', type: 'rectangular', x: 400, y: 200, seats: 12, guests: 12 }
  ]);

  const [selectedTool, setSelectedTool] = useState<'select' | 'round' | 'rectangular'>('select');
  const [selectedTable, setSelectedTable] = useState<string | null>(null);

  const totalTables = tables.length;
  const totalGuests = tables.reduce((sum, table) => sum + table.guests, 0);

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (selectedTool === 'select') return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newTable: Table = {
      id: `${Date.now()}`,
      type: selectedTool as 'round' | 'rectangular',
      x: x - 30, // Center the table
      y: y - 30,
      seats: selectedTool === 'round' ? 8 : 10,
      guests: 0
    };

    setTables([...tables, newTable]);
    console.log('Table added:', newTable);
  };

  const handleTableClick = (tableId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedTool === 'select') {
      setSelectedTable(selectedTable === tableId ? null : tableId);
      console.log('Table selected:', tableId);
    }
  };

  const handleDeleteTable = () => {
    if (selectedTable) {
      setTables(tables.filter(t => t.id !== selectedTable));
      setSelectedTable(null);
      console.log('Table deleted:', selectedTable);
    }
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="secondary" className="mb-4">
            Visual Planning Tools
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-4">
            Design Your Perfect Event Layout
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Create stunning floorplans with our visual designer. Arrange tables, assign seats, and manage your event layout with drag-and-drop simplicity.
          </p>
        </div>

        {/* Design Section */}
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Left Sidebar - Tools */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Design Tools</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Tool Selection */}
                <div className="space-y-2">
                  <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">Tools</h4>
                  <div className="space-y-1">
                    <Button
                      variant={selectedTool === 'select' ? 'default' : 'ghost'}
                      size="sm"
                      className="w-full justify-start"
                      onClick={() => setSelectedTool('select')}
                      data-testid="button-tool-select"
                    >
                      <MousePointer className="w-4 h-4 mr-2" />
                      Select
                    </Button>
                    <Button
                      variant={selectedTool === 'round' ? 'default' : 'ghost'}
                      size="sm"
                      className="w-full justify-start"
                      onClick={() => setSelectedTool('round')}
                      data-testid="button-tool-round"
                    >
                      <Circle className="w-4 h-4 mr-2" />
                      Round Table
                    </Button>
                    <Button
                      variant={selectedTool === 'rectangular' ? 'default' : 'ghost'}
                      size="sm"
                      className="w-full justify-start"
                      onClick={() => setSelectedTool('rectangular')}
                      data-testid="button-tool-rectangular"
                    >
                      <Square className="w-4 h-4 mr-2" />
                      Rectangular Table
                    </Button>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-2">
                  <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">Actions</h4>
                  <div className="space-y-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full justify-start"
                      onClick={() => console.log('Grid toggle clicked')}
                      data-testid="button-toggle-grid"
                    >
                      <Grid3X3 className="w-4 h-4 mr-2" />
                      Toggle Grid
                    </Button>
                    {selectedTable && (
                      <Button
                        variant="destructive"
                        size="sm"
                        className="w-full justify-start"
                        onClick={handleDeleteTable}
                        data-testid="button-delete-table"
                      >
                        Delete Table
                      </Button>
                    )}
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-3 pt-4 border-t">
                  <h4 className="font-medium text-sm">Features</h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="font-medium text-chart-2">Drag & Drop Tables</div>
                    <p>Create round and rectangular tables with customizable seating arrangements. Move tables around with intuitive drag-and-drop controls.</p>
                    
                    <div className="font-medium text-chart-3">Smart Guest Assignment</div>
                    <p>Assign guests to specific tables and seats with automatic conflict detection. Perfect for weddings, conferences, and formal events.</p>
                    
                    <div className="font-medium text-chart-4">Professional Layouts</div>
                    <p>Create professional-looking floorplans with grid snapping, multiple table styles, and flexible room layouts for any venue size.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Canvas Area */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Floor Plan Designer</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Click to add tables • {selectedTool === 'select' ? 'Select' : selectedTool === 'round' ? 'Round Table' : 'Rectangular Table'} tool active
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" data-testid="text-live-preview">
                    <Eye className="w-3 h-3 mr-1" />
                    Live Preview
                  </Badge>
                  <Button size="sm" variant="outline" data-testid="button-save-plan">
                    <Save className="w-4 h-4 mr-1" />
                    Auto-Save
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {/* Canvas */}
                <div 
                  className="relative bg-muted/20 border border-dashed border-border rounded-lg overflow-hidden"
                  style={{ height: '400px', cursor: selectedTool !== 'select' ? 'crosshair' : 'default' }}
                  onClick={handleCanvasClick}
                  data-testid="canvas-floor-plan"
                >
                  {/* Grid Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <svg width="100%" height="100%">
                      <defs>
                        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="1"/>
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#grid)" />
                    </svg>
                  </div>

                  {/* Stage Area */}
                  <div 
                    className="absolute bg-primary/10 border border-primary/30 rounded flex items-center justify-center text-primary font-medium text-sm"
                    style={{ left: '50px', top: '50px', width: '200px', height: '60px' }}
                    data-testid="stage-area"
                  >
                    Stage
                  </div>

                  {/* Tables */}
                  {tables.map((table, index) => (
                    <div
                      key={table.id}
                      className={`absolute flex items-center justify-center text-xs font-medium transition-all duration-200 cursor-pointer
                        ${selectedTable === table.id 
                          ? 'ring-2 ring-primary ring-offset-2 bg-primary text-primary-foreground' 
                          : 'bg-background text-foreground border border-border hover-elevate'
                        }
                        ${table.type === 'round' ? 'rounded-full' : 'rounded-md'}
                      `}
                      style={{
                        left: `${table.x}px`,
                        top: `${table.y}px`,
                        width: '60px',
                        height: '60px'
                      }}
                      onClick={(e) => handleTableClick(table.id, e)}
                      data-testid={`table-${index + 1}`}
                    >
                      {index + 1}
                    </div>
                  ))}

                  {/* Instructions */}
                  {tables.length === 0 && (
                    <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                      <div className="text-center">
                        <div className="text-lg font-medium mb-2">Start designing your floor plan</div>
                        <div className="text-sm">Select a table type and click to add tables</div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t">
                  <div className="flex items-center space-x-6 text-sm">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-primary rounded-full"></div>
                      <span data-testid="text-table-count">{totalTables} Tables</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <span data-testid="text-guest-count">{totalGuests} guests assigned</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Save className="w-4 h-4" />
                    <span>Changes saved automatically</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* CTA */}
            <div className="text-center mt-8">
              <Button 
                size="lg"
                data-testid="button-start-planning-event"
                onClick={() => console.log('Start Planning Your Event clicked')}
              >
                Start Planning Your Event
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}