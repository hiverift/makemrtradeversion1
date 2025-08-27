import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { TrendingUp, Building2, Users, DollarSign, CheckCircle, AlertTriangle, Eye, Edit3 } from "lucide-react";

export function TradingManagement() {
  const tradingStats = [
    { label: 'Total Trading Accounts', value: '18,726', icon: Building2 },
    { label: 'Master Traders', value: '1,247', icon: Users },
    { label: 'Total Volume (24h)', value: '$2.4M', icon: DollarSign },
    { label: 'Active Trades', value: '8,452', icon: TrendingUp }
  ];

  const masterApplications = [
    {
      id: 'app_001',
      name: 'Alex Thompson',
      email: 'alex.t@email.com',
      experience: '5 years',
      winRate: '78%',
      avgReturn: '15.2%',
      status: 'pending',
      submittedDate: '2024-01-24'
    },
    {
      id: 'app_002',
      name: 'Maria Santos',
      email: 'maria.s@email.com',
      experience: '3 years',
      winRate: '82%',
      avgReturn: '18.7%',
      status: 'under_review',
      submittedDate: '2024-01-23'
    }
  ];

  const recentTrades = [
    {
      id: 'trade_001',
      trader: 'John Smith',
      account: 'MT5-789123',
      instrument: 'EUR/USD',
      volume: '$50,000',
      pnl: '+$2,340',
      pnlColor: 'text-green-600',
      copiers: 45,
      status: 'Active',
      statusColor: 'bg-green-100 text-green-800'
    },
    {
      id: 'trade_002',
      trader: 'Sarah Johnson',
      account: 'MT4-456789',
      instrument: 'GBP/USD',
      volume: '$25,000',
      pnl: '-$890',
      pnlColor: 'text-red-600',
      copiers: 23,
      status: 'Closed',
      statusColor: 'bg-red-100 text-red-800'
    },
    {
      id: 'trade_003',
      trader: 'Mike Rodriguez',
      account: 'MT5-321654',
      instrument: 'USD/JPY',
      volume: '$75,000',
      pnl: '+$1,250',
      pnlColor: 'text-green-600',
      copiers: 38,
      status: 'Active',
      statusColor: 'bg-green-100 text-green-800'
    }
  ];

  // Mobile Trading Card Component
  const MobileTradingCard = ({ trade }: { trade: typeof recentTrades[0] }) => (
    <div className="border rounded-lg p-4 mb-4 bg-white">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-sm">{trade.trader}</h4>
          <p className="text-xs text-gray-500">{trade.account}</p>
        </div>
        <Badge className={`${trade.statusColor} text-xs`}>
          {trade.status}
        </Badge>
      </div>
      
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div>
          <p className="text-gray-600">Instrument</p>
          <p className="font-medium">{trade.instrument}</p>
        </div>
        <div>
          <p className="text-gray-600">Volume</p>
          <p className="font-medium">{trade.volume}</p>
        </div>
        <div>
          <p className="text-gray-600">P&L</p>
          <p className={`font-medium ${trade.pnlColor}`}>{trade.pnl}</p>
        </div>
        <div>
          <p className="text-gray-600">Copiers</p>
          <p className="font-medium">{trade.copiers}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-4 space-y-6">
      {/* Stats Cards - Fully Responsive */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {tradingStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="h-fit">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <Icon size={24} className="text-brand-blue flex-shrink-0" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Content - Responsive Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Master Trader Applications */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Master Trader Applications</CardTitle>
            <CardDescription>Review and approve master trader applications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {masterApplications.map((app) => (
                <div key={app.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0 mr-3">
                      <h4 className="font-medium">{app.name}</h4>
                      <p className="text-sm text-gray-600">{app.email}</p>
                    </div>
                    <Badge variant="outline" className="text-yellow-600 text-xs whitespace-nowrap">
                      {app.status.replace('_', ' ').toUpperCase()}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 text-sm mb-4">
                    <div>
                      <p className="text-gray-600">Experience</p>
                      <p className="font-medium">{app.experience}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Win Rate</p>
                      <p className="font-medium text-green-600">{app.winRate}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Avg Return</p>
                      <p className="font-medium text-blue-600">{app.avgReturn}</p>
                    </div>
                  </div>
                  
                  {/* Responsive Button Layout */}
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Button size="sm" variant="outline" className="flex-1 sm:flex-none">
                      <Eye size={16} className="mr-2" />
                      Review
                    </Button>
                    <Button size="sm" className="bg-green-600 hover:bg-green-700 flex-1 sm:flex-none">
                      <CheckCircle size={16} className="mr-2" />
                      Approve
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 flex-1 sm:flex-none">
                      <AlertTriangle size={16} className="mr-2" />
                      Reject
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Trading Account Overview */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Trading Account Overview</CardTitle>
            <CardDescription>Monitor MT4/MT5 account connections and status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex-1 min-w-0 mr-3">
                  <p className="font-medium">MT4 Connections</p>
                  <p className="text-sm text-gray-600">12,450 active accounts</p>
                </div>
                <div className="text-green-600 flex-shrink-0">
                  <CheckCircle size={24} />
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex-1 min-w-0 mr-3">
                  <p className="font-medium">MT5 Connections</p>
                  <p className="text-sm text-gray-600">6,276 active accounts</p>
                </div>
                <div className="text-blue-600 flex-shrink-0">
                  <CheckCircle size={24} />
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <div className="flex-1 min-w-0 mr-3">
                  <p className="font-medium">Connection Issues</p>
                  <p className="text-sm text-gray-600">23 accounts need attention</p>
                </div>
                <div className="text-yellow-600 flex-shrink-0">
                  <AlertTriangle size={24} />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Trading Activity - Responsive Table/Cards */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Trading Activity</CardTitle>
          <CardDescription>Monitor live trading activity and performance</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Desktop Table - lg and above */}
          <div className="hidden lg:block">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Trader</TableHead>
                    <TableHead>Account</TableHead>
                    <TableHead>Instrument</TableHead>
                    <TableHead>Volume</TableHead>
                    <TableHead>P&L</TableHead>
                    <TableHead>Copiers</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentTrades.map((trade) => (
                    <TableRow key={trade.id}>
                      <TableCell className="font-medium">{trade.trader}</TableCell>
                      <TableCell>{trade.account}</TableCell>
                      <TableCell>{trade.instrument}</TableCell>
                      <TableCell>{trade.volume}</TableCell>
                      <TableCell className={trade.pnlColor}>{trade.pnl}</TableCell>
                      <TableCell>{trade.copiers}</TableCell>
                      <TableCell>
                        <Badge className={trade.statusColor}>{trade.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Tablet View - md screens */}
          <div className="hidden md:block lg:hidden">
            <div className="space-y-4">
              {recentTrades.map((trade) => (
                <div key={trade.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0 mr-3">
                      <h4 className="font-medium">{trade.trader}</h4>
                      <p className="text-sm text-gray-600">{trade.account}</p>
                    </div>
                    <Badge className={trade.statusColor}>
                      {trade.status}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Instrument</p>
                      <p className="font-medium">{trade.instrument}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Volume</p>
                      <p className="font-medium">{trade.volume}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">P&L</p>
                      <p className={`font-medium ${trade.pnlColor}`}>{trade.pnl}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Copiers</p>
                      <p className="font-medium">{trade.copiers}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile View - sm and below */}
          <div className="md:hidden">
            {recentTrades.map((trade) => (
              <MobileTradingCard key={trade.id} trade={trade} />
            ))}
          </div>

          {/* Empty State */}
          {recentTrades.length === 0 && (
            <div className="text-center py-12">
              <TrendingUp size={48} className="mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No recent trading activity</h3>
              <p className="text-gray-500">Trading activity will appear here as it happens.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}