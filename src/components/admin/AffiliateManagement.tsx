import React, { useState } from "react";
import { 
  UserPlus, 
  DollarSign, 
  TrendingUp, 
  Link, 
  Eye, 
  Edit3, 
  Download, 
  Upload,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Target,
  MousePointer,
  Users,
  Calendar,
  BarChart3,
  FileText,
  Globe,
  Mail,
  Phone,
  Menu,
  X,
  ChevronDown
} from "lucide-react";

export default function AffiliateManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedAffiliate, setSelectedAffiliate] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('affiliates');
  const [selectOpen, setSelectOpen] = useState(false);

  // Mock admin context
  const adminUser = { role: 'admin' };
  const hasPermission = (permission: string) => true;
  const isAffiliateDataManager = adminUser?.role === 'affiliate-data-manager';
  const isAffiliateManager = adminUser?.role === 'affiliate-manager';

  const affiliateStats = [
    { label: 'Total Affiliates', value: '2,847', change: '+15.3%', icon: UserPlus },
    { label: 'Total Commissions Paid', value: '$847K', change: '+23.7%', icon: DollarSign },
    { label: 'Monthly Growth', value: '+23.1%', change: 'vs last month', icon: TrendingUp },
    { label: 'Active Campaigns', value: '12', change: '3 pending', icon: Link }
  ];

  const topAffiliates = [
    {
      id: 'aff_001',
      name: 'TradingGuru Network',
      email: 'partnerships@tradingguru.com',
      phone: '+1-555-0123',
      website: 'tradingguru.com',
      type: 'Media Company',
      joinDate: '2023-02-15',
      referrals: 1247,
      conversions: 892,
      conversionRate: 71.5,
      clicks: 15420,
      commissionRate: 25,
      commissionEarned: 45230,
      lastActivity: '2024-01-26',
      status: 'active',
      tier: 'platinum',
      countries: ['US', 'CA', 'UK'],
      manager: 'Lisa Affiliate'
    },
    {
      id: 'aff_002',
      name: 'Forex Academy Pro',
      email: 'partnership@forexacademy.com',
      phone: '+44-20-7123-4567',
      website: 'forexacademypro.com',
      type: 'Educational Platform',
      joinDate: '2023-04-10',
      referrals: 856,
      conversions: 623,
      conversionRate: 72.8,
      clicks: 11250,
      commissionRate: 30,
      commissionEarned: 31150,
      lastActivity: '2024-01-25',
      status: 'active',
      tier: 'gold',
      countries: ['UK', 'EU', 'AU'],
      manager: 'Lisa Affiliate'
    },
    {
      id: 'aff_003',
      name: 'CryptoSignals Hub',
      email: 'admin@cryptosignals.io',
      phone: '+1-555-0789',
      website: 'cryptosignals.io',
      type: 'Signal Provider',
      joinDate: '2023-06-22',
      referrals: 445,
      conversions: 234,
      conversionRate: 52.6,
      clicks: 8760,
      commissionRate: 20,
      commissionEarned: 18920,
      lastActivity: '2024-01-24',
      status: 'active',
      tier: 'silver',
      countries: ['US', 'CA'],
      manager: 'David Data'
    },
    {
      id: 'aff_004',
      name: 'Investment Influencer',
      email: 'business@investinfluencer.com',
      phone: '+1-555-0456',
      website: 'investinfluencer.com',
      type: 'Influencer',
      joinDate: '2023-08-15',
      referrals: 234,
      conversions: 89,
      conversionRate: 38.0,
      clicks: 5890,
      commissionRate: 15,
      commissionEarned: 8450,
      lastActivity: '2024-01-23',
      status: 'under_review',
      tier: 'bronze',
      countries: ['US'],
      manager: 'Lisa Affiliate'
    }
  ];

  const pendingPayouts = [
    {
      affiliateId: 'aff_001',
      affiliateName: 'TradingGuru Network',
      amount: 5420,
      period: 'January 2024',
      conversions: 127,
      status: 'pending_review',
      submittedDate: '2024-01-25',
      dueDate: '2024-02-01'
    },
    {
      affiliateId: 'aff_002',
      affiliateName: 'Forex Academy Pro',
      amount: 3890,
      period: 'January 2024',
      conversions: 98,
      status: 'approved',
      submittedDate: '2024-01-24',
      dueDate: '2024-02-01'
    },
    {
      affiliateId: 'aff_003',
      affiliateName: 'CryptoSignals Hub',
      amount: 2340,
      period: 'January 2024',
      conversions: 45,
      status: 'processing',
      submittedDate: '2024-01-23',
      dueDate: '2024-02-01'
    }
  ];

  const fraudAlerts = [
    {
      affiliateId: 'aff_005',
      affiliateName: 'Suspicious Partner XYZ',
      type: 'Click Fraud',
      severity: 'high',
      description: 'Unusual click patterns detected - 89% clicks from same IP range',
      detectedDate: '2024-01-25',
      status: 'investigating'
    },
    {
      affiliateId: 'aff_006',
      affiliateName: 'Quick Traffic Inc',
      type: 'Invalid Conversions',
      severity: 'medium',
      description: 'Multiple accounts created with similar details',
      detectedDate: '2024-01-24',
      status: 'resolved'
    }
  ];

  const campaignData = [
    {
      id: 'camp_001',
      name: 'Q1 2024 Bonus Campaign',
      type: 'Deposit Bonus',
      startDate: '2024-01-01',
      endDate: '2024-03-31',
      status: 'active',
      participants: 145,
      conversions: 67,
      revenue: 23450
    },
    {
      id: 'camp_002',
      name: 'Forex Education Series',
      type: 'Educational Content',
      startDate: '2024-01-15',
      endDate: '2024-02-15',
      status: 'active',
      participants: 89,
      conversions: 34,
      revenue: 15670
    }
  ];

  // Custom components
  const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
    <div className={`bg-white rounded-lg border border-gray-200 shadow-sm ${className}`}>
      {children}
    </div>
  );

  const CardHeader = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
    <div className={`p-4 sm:p-6 ${className}`}>
      {children}
    </div>
  );

  const CardContent = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
    <div className={`p-4 sm:p-6 pt-0 ${className}`}>
      {children}
    </div>
  );

  const CardTitle = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
    <h3 className={`text-lg sm:text-xl font-semibold leading-none tracking-tight ${className}`}>
      {children}
    </h3>
  );

  const CardDescription = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
    <p className={`text-sm text-gray-600 mt-1.5 ${className}`}>
      {children}
    </p>
  );

  const Button = ({ 
    children, 
    className = "", 
    variant = "default", 
    size = "default",
    onClick,
    ...props 
  }: { 
    children: React.ReactNode; 
    className?: string;
    variant?: "default" | "outline" | "ghost";
    size?: "default" | "sm";
    onClick?: () => void;
    [key: string]: any;
  }) => {
    const baseClasses = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
    
    const variants = {
      default: "bg-blue-600 text-white hover:bg-blue-700",
      outline: "border border-gray-300 bg-transparent hover:bg-gray-50",
      ghost: "hover:bg-gray-100 hover:text-gray-900"
    };
    
    const sizes = {
      default: "h-10 py-2 px-4",
      sm: "h-9 px-3 text-sm"
    };

    return (
      <button
        className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
        onClick={onClick}
        {...props}
      >
        {children}
      </button>
    );
  };

  const Badge = ({ 
    children, 
    className = "", 
    variant = "default" 
  }: { 
    children: React.ReactNode; 
    className?: string;
    variant?: "default" | "outline";
  }) => {
    const baseClasses = "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2";
    const variants = {
      default: "border-transparent bg-gray-900 text-gray-50",
      outline: "text-gray-950 border-gray-200"
    };

    return (
      <div className={`${baseClasses} ${variants[variant]} ${className}`}>
        {children}
      </div>
    );
  };

  const Input = ({ 
    className = "", 
    placeholder = "",
    value,
    onChange,
    ...props 
  }: { 
    className?: string;
    placeholder?: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    [key: string]: any;
  }) => (
    <input
      className={`flex h-10 w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      {...props}
    />
  );

  const Select = ({ 
    children,
    value,
    onValueChange
  }: { 
    children: React.ReactNode;
    value?: string;
    onValueChange?: (value: string) => void;
  }) => (
    <div className="relative">
      <button
        className="flex h-10 w-full items-center justify-between rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm ring-offset-background placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        onClick={() => setSelectOpen(!selectOpen)}
      >
        <span>{value === 'all' ? 'All Status' : value?.replace('_', ' ').toUpperCase()}</span>
        <ChevronDown className="h-4 w-4 opacity-50" />
      </button>
      {selectOpen && (
        <div className="absolute z-50 mt-1 w-full rounded-md border border-gray-300 bg-white shadow-lg">
          <div className="py-1">
            {['all', 'active', 'pending', 'under_review', 'suspended'].map((option) => (
              <button
                key={option}
                className="relative flex w-full cursor-pointer select-none items-center py-1.5 pl-8 pr-2 text-sm outline-none hover:bg-gray-100 focus:bg-gray-100"
                onClick={() => {
                  onValueChange?.(option);
                  setSelectOpen(false);
                }}
              >
                {option === 'all' ? 'All Status' : option.replace('_', ' ').toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const Progress = ({ value = 0, className = "" }: { value?: number; className?: string }) => (
    <div className={`relative h-4 w-full overflow-hidden rounded-full bg-gray-200 ${className}`}>
      <div
        className="h-full w-full flex-1 bg-blue-600 transition-all"
        style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
      />
    </div>
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'under_review': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'suspended': return 'bg-red-100 text-red-800 border-red-200';
      case 'inactive': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'platinum': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'gold': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'silver': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'bronze': return 'bg-orange-100 text-orange-800 border-orange-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const filteredAffiliates = topAffiliates.filter(affiliate => {
    const matchesSearch = affiliate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         affiliate.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || affiliate.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Mobile-friendly affiliate cards
  const AffiliateCard = ({ affiliate }: { affiliate: any }) => (
    <Card className="mb-4 lg:hidden">
      <CardContent className="p-3 sm:p-4">
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-gray-900 text-sm sm:text-base truncate">{affiliate.name}</h3>
              <p className="text-xs sm:text-sm text-gray-500 truncate">{affiliate.email}</p>
              <p className="text-xs text-gray-400 truncate">{affiliate.website}</p>
            </div>
            <div className="flex flex-row sm:flex-col gap-1">
              <Badge variant="outline" className={`${getTierColor(affiliate.tier)} text-xs`}>
                {affiliate.tier.toUpperCase()}
              </Badge>
              <Badge variant="outline" className={`${getStatusColor(affiliate.status)} text-xs`}>
                {affiliate.status.replace('_', ' ').toUpperCase()}
              </Badge>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-2 sm:gap-3 text-xs sm:text-sm">
            <div>
              <p className="text-gray-600 mb-1">Type</p>
              <p className="font-medium">{affiliate.type}</p>
            </div>
            <div>
              <p className="text-gray-600 mb-1">Countries</p>
              <p className="font-medium">{affiliate.countries.join(', ')}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:gap-3 text-xs sm:text-sm">
            <div>
              <p className="text-gray-600 mb-1">Clicks</p>
              <p className="font-medium">{affiliate.clicks.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-gray-600 mb-1">Conversion Rate</p>
              <p className="font-medium text-blue-600">{affiliate.conversionRate}%</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:gap-3 text-xs sm:text-sm">
            <div>
              <p className="text-gray-600 mb-1">Commission Earned</p>
              <p className="font-medium text-green-600">${affiliate.commissionEarned.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-gray-600 mb-1">Commission Rate</p>
              <p className="font-medium">{affiliate.commissionRate}%</p>
            </div>
          </div>

          <div className="flex space-x-2 pt-2">
            <Button variant="ghost" size="sm" className="flex-1 text-xs sm:text-sm">
              <Eye size={14} className="mr-1 sm:mr-2" />
              View
            </Button>
            <Button variant="ghost" size="sm" className="flex-1 text-xs sm:text-sm">
              <Edit3 size={14} className="mr-1 sm:mr-2" />
              Edit
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const tabs = [
    { id: 'affiliates', label: 'Affiliates' },
    { id: 'payouts', label: 'Payouts' },
    { id: 'campaigns', label: 'Campaigns' },
    { id: 'analytics', label: 'Analytics' },
    ...(isAffiliateDataManager || hasPermission('*') ? [{ id: 'fraud', label: 'Fraud Detection' }] : [])
  ];

  return (
    <div className="space-y-4 sm:space-y-6 p-4 sm:p-6 min-h-screen bg-gray-50 ">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 ">
        {affiliateStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-3 sm:p-4 ">
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0 sm:pt-3 pt-2">
                    <p className="text-xs sm:text-sm text-gray-600 truncate">{stat.label}</p>
                    <p className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-xs sm:text-sm text-green-600 font-medium">{stat.change}</p>
                  </div>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 ml-2">
                    <Icon size={18} className="text-white sm:w-6 sm:h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Tab Navigation */}
      <Card>
        <CardContent className="p-2">





  {/* Desktop Tab Navigation */}

          <div className="flex flex-col sm:flex-row sm:justify-between sm:space-x-1 space-y-2 sm:space-y-0  mt-5">
  {tabs.map((tab) => (
    <button
      key={tab.id}
      className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
        activeTab === tab.id 
          ? 'bg-blue-600 text-white' 
          : 'text-gray-700 hover:bg-gray-100'
      }`}
      onClick={() => setActiveTab(tab.id)}
    >
      {tab.label}
    </button>
  ))}
</div>







          {/* Mobile Tab Navigation */}
          <div className="lg:hidden">
            <Button
              variant="outline"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-full justify-between mb-2"
            >
              <span className="text-sm">Navigation Menu</span>
              {isMobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </Button>
            {isMobileMenuOpen && (
              <div className="space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    className={`w-full text-left px-4 py-2 text-sm rounded-md transition-colors ${
                      activeTab === tab.id 
                        ? 'bg-blue-600 text-white' 
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            )}
          </div>

        













        </CardContent>
      </Card>

      {/* Tab Content */}
      {activeTab === 'affiliates' && (
        <Card>
          <CardHeader>
            <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
              <div>
                <CardTitle className="text-gray-900">Affiliate Partners</CardTitle>
                <CardDescription>Manage affiliate partnerships and performance</CardDescription>
              </div>
              <div className="flex flex-col  sm:flex-row md:justify-between gap-2">
                <Button variant="outline" size="sm" className="text-xs sm:text-sm">
                  <Upload size={14} className="mr-1 sm:mr-2" />
                  Import
                </Button>
                <Button variant="outline" size="sm" className="text-xs sm:text-sm">
                  <Download size={14} className="mr-1 sm:mr-2" />
                  Export
                </Button>
                <Button className="text-xs sm:text-sm">
                  <UserPlus size={14} className="mr-1 sm:mr-2" />
                  Add Partner
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4 sm:mb-6">
              <div className="flex-1">
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <Input
                    placeholder="Search affiliates by name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 text-sm"
                  />
                </div>
              </div>
              {/* <div className="w-full sm:w-40">
                <Select value={statusFilter} onValueChange={setStatusFilter} />
              </div> */}
            </div>

            {/* Mobile Cards */}
            <div className="lg:hidden">
              {filteredAffiliates.map((affiliate) => (
                <AffiliateCard key={affiliate.id} affiliate={affiliate} />
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden lg:block border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[280px]">Partner</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[150px]">Type</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[200px]">Performance</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[120px]">Commission</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[100px]">Status</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[100px]">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredAffiliates.map((affiliate) => (
                      <tr key={affiliate.id} className="hover:bg-gray-50">
                        <td className="px-4 py-4">
                          <div className="space-y-1">
                            <div className="flex items-center space-x-3">
                              <div className="min-w-0 flex-1">
                                <p className="font-medium text-gray-900">{affiliate.name}</p>
                                <p className="text-sm text-gray-500">{affiliate.email}</p>
                                <p className="text-xs text-gray-400">{affiliate.website}</p>
                              </div>
                              <Badge variant="outline" className={getTierColor(affiliate.tier)}>
                                {affiliate.tier.toUpperCase()}
                              </Badge>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div>
                            <p className="text-sm font-medium">{affiliate.type}</p>
                            <p className="text-xs text-gray-500">{affiliate.countries.join(', ')}</p>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <MousePointer size={14} className="text-gray-400" />
                              <span className="text-sm">{affiliate.clicks.toLocaleString()} clicks</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Users size={14} className="text-gray-400" />
                              <span className="text-sm">{affiliate.referrals.toLocaleString()} referrals</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Target size={14} className="text-blue-600" />
                              <span className="text-sm font-medium text-blue-600">
                                {affiliate.conversionRate}% conversion
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div>
                            <p className="font-medium text-green-600">
                              ${affiliate.commissionEarned.toLocaleString()}
                            </p>
                            <p className="text-xs text-gray-500">
                              {affiliate.commissionRate}% rate
                            </p>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <Badge variant="outline" className={getStatusColor(affiliate.status)}>
                            {affiliate.status.replace('_', ' ').toUpperCase()}
                          </Badge>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex space-x-2">
                            <Button variant="ghost" size="sm">
                              <Eye size={16} />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit3 size={16} />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === 'payouts' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-gray-900">Pending Payouts</CardTitle>
              <CardDescription>Commission payments awaiting approval</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 sm:space-y-4">
                {pendingPayouts.map((payout, index) => (
                  <div key={index} className="border rounded-lg p-3 sm:p-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3 mb-3">
                      <div className="min-w-0 flex-1">
                        <h4 className="font-medium text-gray-900 text-sm sm:text-base truncate">{payout.affiliateName}</h4>
                        <p className="text-xs sm:text-sm text-gray-600">{payout.period}</p>
                      </div>
                      <Badge 
                        variant="outline" 
                        className={`self-start text-xs ${
                          payout.status === 'approved' ? 'text-green-600 border-green-600' :
                          payout.status === 'processing' ? 'text-blue-600 border-blue-600' :
                          'text-yellow-600 border-yellow-600'
                        }`}
                      >
                        {payout.status.replace('_', ' ').toUpperCase()}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 text-xs sm:text-sm mb-3 sm:mb-4">
                      <div>
                        <p className="text-gray-600 mb-1">Amount</p>
                        <p className="font-bold text-green-600">${payout.amount.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-600 mb-1">Conversions</p>
                        <p className="font-medium">{payout.conversions}</p>
                      </div>
                      <div>
                        <p className="text-gray-600 mb-1">Due Date</p>
                        <p className="font-medium">{payout.dueDate}</p>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <Button size="sm" className="bg-green-600 hover:bg-green-700 flex-1 sm:flex-none text-xs sm:text-sm">
                        <CheckCircle size={14} className="mr-1 sm:mr-2" />
                        Approve
                      </Button>
                      <Button variant="outline" size="sm" className="text-red-600 border-red-600 flex-1 sm:flex-none text-xs sm:text-sm">
                        <XCircle size={14} className="mr-1 sm:mr-2" />
                        Reject
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-gray-900">Payout Statistics</CardTitle>
              <CardDescription>Monthly commission overview</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 sm:space-y-6">
                <div>
                  <div className="flex justify-between text-xs sm:text-sm mb-2">
                    <span>January 2024 Payouts</span>
                    <span className="font-medium">$11,650</span>
                  </div>
                  <Progress value={75} className="h-2" />
                  <p className="text-xs text-gray-500 mt-1">75% processed</p>
                </div>
                
                <div className="grid grid-cols-2 gap-3 sm:gap-4 text-center">
                  <div className="p-3 bg-green-50 rounded-lg">
                    <p className="text-lg sm:text-xl lg:text-2xl font-bold text-green-600">$847K</p>
                    <p className="text-xs sm:text-sm text-gray-600">Total Paid (YTD)</p>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="text-lg sm:text-xl lg:text-2xl font-bold text-blue-600">$23K</p>
                    <p className="text-xs sm:text-sm text-gray-600">Avg Monthly</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3 text-sm sm:text-base">Top Earners This Month</h4>
                  <div className="space-y-2">
                    {topAffiliates.slice(0, 3).map((affiliate, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span className="text-xs sm:text-sm truncate flex-1 mr-2">{affiliate.name}</span>
                        <span className="font-medium text-green-600 flex-shrink-0 text-xs sm:text-sm">
                          ${(affiliate.commissionEarned * 0.1).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'campaigns' && (
        <Card>
          <CardHeader>
            <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
              <div>
                <CardTitle className="text-gray-900">Marketing Campaigns</CardTitle>
                <CardDescription>Manage promotional campaigns and tracking</CardDescription>
              </div>
              <Button className="bg-orange-600 hover:bg-orange-700 text-xs sm:text-sm">
                <Link size={14} className="mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Create Campaign</span>
                <span className="sm:hidden">Create</span>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 sm:space-y-4">
              {campaignData.map((campaign) => (
                <div key={campaign.id} className="border rounded-lg p-3 sm:p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3 mb-3">
                    <div className="min-w-0 flex-1">
                      <h4 className="font-medium text-gray-900 text-sm sm:text-base truncate">{campaign.name}</h4>
                      <p className="text-xs sm:text-sm text-gray-600">{campaign.type}</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800 self-start text-xs">
                      {campaign.status.toUpperCase()}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 text-xs sm:text-sm">
                    <div>
                      <p className="text-gray-600 mb-1">Duration</p>
                      <p className="font-medium break-words">{campaign.startDate} - {campaign.endDate}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 mb-1">Participants</p>
                      <p className="font-medium">{campaign.participants}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 mb-1">Conversions</p>
                      <p className="font-medium text-blue-600">{campaign.conversions}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 mb-1">Revenue</p>
                      <p className="font-medium text-green-600">${campaign.revenue.toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === 'analytics' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-gray-900">Conversion Analytics</CardTitle>
              <CardDescription>Detailed performance metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div className="text-center p-3 sm:p-4 bg-blue-50 rounded-lg">
                    <p className="text-lg sm:text-xl lg:text-2xl font-bold text-blue-600">73.2%</p>
                    <p className="text-xs sm:text-sm text-gray-600">Avg Conversion Rate</p>
                  </div>
                  <div className="text-center p-3 sm:p-4 bg-orange-50 rounded-lg">
                    <p className="text-lg sm:text-xl lg:text-2xl font-bold text-orange-600">$127</p>
                    <p className="text-xs sm:text-sm text-gray-600">Avg Revenue per Click</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-3 text-sm sm:text-base">Top Converting Countries</h4>
                  <div className="space-y-2">
                    {[
                      { country: 'United States', rate: 78.5 },
                      { country: 'United Kingdom', rate: 72.3 },
                      { country: 'Canada', rate: 69.8 },
                      { country: 'Australia', rate: 67.2 }
                    ].map((item, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span className="text-xs sm:text-sm truncate flex-1 mr-2">{item.country}</span>
                        <div className="flex items-center space-x-2 flex-shrink-0">
                          <div className="w-12 sm:w-16 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${item.rate}%` }}
                            />
                          </div>
                          <span className="text-xs sm:text-sm font-medium w-8 sm:w-10 text-right">{item.rate}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-gray-900">Traffic Sources</CardTitle>
              <CardDescription>Affiliate traffic breakdown</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 sm:space-y-4">
                {[
                  { source: 'Organic Search', percentage: 35, traffic: 12450 },
                  { source: 'Social Media', percentage: 28, traffic: 9980 },
                  { source: 'Email Marketing', percentage: 22, traffic: 7830 },
                  { source: 'Direct', percentage: 15, traffic: 5340 }
                ].map((source, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-xs sm:text-sm font-medium truncate flex-1 mr-2">{source.source}</span>
                      <span className="text-xs sm:text-sm text-gray-600 flex-shrink-0">{source.percentage}%</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Progress value={source.percentage} className="flex-1 h-2" />
                      <span className="text-xs text-gray-500 flex-shrink-0 w-10 sm:w-12 text-right">
                        {source.traffic.toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'fraud' && (isAffiliateDataManager || hasPermission('*')) && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-gray-900">
              <AlertTriangle size={18} className="text-red-600 flex-shrink-0 sm:w-5 sm:h-5" />
              <span>Fraud Detection & Security</span>
            </CardTitle>
            <CardDescription>Monitor suspicious activities and protect platform integrity</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                <div className="text-center p-3 sm:p-4 bg-red-50 rounded-lg border border-red-200">
                  <p className="text-lg sm:text-xl lg:text-2xl font-bold text-red-600">2</p>
                  <p className="text-xs sm:text-sm text-gray-600">Active Alerts</p>
                </div>
                <div className="text-center p-3 sm:p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <p className="text-lg sm:text-xl lg:text-2xl font-bold text-yellow-600">8</p>
                  <p className="text-xs sm:text-sm text-gray-600">Under Investigation</p>
                </div>
                <div className="text-center p-3 sm:p-4 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-lg sm:text-xl lg:text-2xl font-bold text-green-600">23</p>
                  <p className="text-xs sm:text-sm text-gray-600">Resolved This Month</p>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-3 sm:mb-4 text-sm sm:text-base">Recent Fraud Alerts</h4>
                <div className="space-y-3 sm:space-y-4">
                  {fraudAlerts.map((alert, index) => (
                    <div key={index} className="border rounded-lg p-3 sm:p-4 border-l-4 border-l-red-500">
                      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3 sm:gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                            <Badge 
                              variant="outline" 
                              className={`self-start text-xs ${
                                alert.severity === 'high' ? 'text-red-600 border-red-600' :
                                'text-yellow-600 border-yellow-600'
                              }`}
                            >
                              {alert.severity.toUpperCase()}
                            </Badge>
                            <span className="font-medium text-xs sm:text-sm">{alert.type}</span>
                          </div>
                          <h5 className="font-medium text-gray-900 text-sm sm:text-base truncate mb-1">{alert.affiliateName}</h5>
                          <p className="text-xs sm:text-sm text-gray-600 mb-2">{alert.description}</p>
                          <p className="text-xs text-gray-500">
                            Detected: {alert.detectedDate} | Status: {alert.status}
                          </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-2 lg:flex-shrink-0">
                          <Button variant="outline" size="sm" className="flex-1 sm:flex-none text-xs sm:text-sm">
                            <Eye size={14} className="mr-1 sm:mr-2" />
                            <span className="hidden sm:inline">Investigate</span>
                            <span className="sm:hidden">View</span>
                          </Button>
                          <Button size="sm" className="bg-red-600 hover:bg-red-700 flex-1 sm:flex-none text-xs sm:text-sm">
                            <XCircle size={14} className="mr-1 sm:mr-2" />
                            Block
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}