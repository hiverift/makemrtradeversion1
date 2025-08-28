import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { History } from "lucide-react";



import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { 
  Users, 
  TrendingUp, 
  DollarSign, 
  Building2, 
  GraduationCap,
  UserPlus,
  BarChart3,
  Shield,
  Settings,
  LogOut,
  ChevronDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  FileText,
  Globe,
  UserCheck,
  Wallet,
  BookOpen,
  Link,
  Activity,
  Bell,
  Calendar,
  Target,
  TrendingDown
} from "lucide-react";
import { useAdmin } from "../AdminContext";
import { UserManagement } from "./UserManagement";
import { TradingManagement } from "./TradingManagement";
import { AcademyManagement } from "./AcademyManagement";
import  AffiliateManagement from "./AffiliateManagement";
import { ReportsAnalytics } from "./ReportsAnalytics";
import { SecurityCompliance } from "./SecurityCompliance";
import { AccountSettings } from "./AccountSettings";
// import { ActivityLog } from "./ActivityLog";
import { Activitylog } from "./Activitylog";


type AdminSection = 
  | 'overview'
  | 'users' 
  | 'trading'
  | 'account-settings'
  | 'academy'
  | 'affiliates'
  | 'reports'
  | 'security'
  | 'settings';



  
export function AdminDashboard() {


  const { adminUser, adminLogout,acccountSetting, hasPermission } = useAdmin();
  const [currentSection, setCurrentSection] = useState<AdminSection>('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  console.log("hasPermission:", hasPermission);  
    console.log("adminLogout User:", adminLogout);  
      console.log("AdmiadminUsern User:", adminUser);  
// Helper function to safely format dates
const formatDate = (date: Date | string | undefined) => {
  if (!date) return 'Never';
  try {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleDateString();
  } catch (error) {
    return 'Invalid date';
  }
};

 
  const formatTime = (date: Date | string | undefined) => {
    if (!date) return '';
    try {
      const dateObj = typeof date === 'string' ? new Date(date) : date;
      return dateObj.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      });
    } catch (error) {
      return '';
    }
  };


  const menuItems = [
    { 
      id: 'overview' as AdminSection, 
      label: 'Dashboard Overview', 
      icon: BarChart3, 
      permission: '*'
    },
    // {
    //   id: 'account-settings' as AdminSection, 
    //   label: 'Account Settings', 
    //   icon: Settings, 
    //   permission: 'account.view'
    // },
    { 
      id: 'users' as AdminSection, 
      label: 'User Management', 
      icon: Users, 
      permission: 'users.view'
    },
    { 
      id: 'trading' as AdminSection, 
      label: 'Trading Management', 
      icon: TrendingUp, 
      permission: 'trading.view'
    },
    { 
      id: 'academy' as AdminSection, 
      label: 'Academy Management', 
      icon: GraduationCap, 
      permission: 'academy.view'
    },
    { 
      id: 'affiliates' as AdminSection, 
      label: 'Affiliate Management', 
      icon: UserPlus, 
      permission: 'affiliate.view'
    },
    { 
      id: 'reports' as AdminSection, 
      label: 'Reports & Analytics', 
      icon: FileText, 
      permission: 'reports.view'
    },
    { 
      id: 'security' as AdminSection, 
      label: 'Security & Compliance', 
      icon: Shield, 
      permission: 'security.view'
    }
  ];

  // Role-based overview stats
  const getOverviewStats = () => {
    const baseStats = [
      {
        title: "Total Users",
        value: "52,341",
        change: "+12.5%",
        changeType: "positive" as "positive" | "negative" | "neutral",
        icon: Users,
        color: "bg-brand-blue"
      },
      {
        title: "Platform Revenue",
        value: "$2.8M",
        change: "+18.3%",
        changeType: "positive" as const,
        icon: DollarSign,
        color: "bg-brand-orange"
      }
    ];

    // Role-specific stats
    if (adminUser?.role === 'finance-manager') {
      return [
        ...baseStats,
        {
          title: "Monthly Revenue",
          value: "$847K",
          change: "+23.7%",
          changeType: "positive" as const,
          icon: TrendingUp,
          color: "bg-green-500"
        },
        {
          title: "Pending Payouts",
          value: "$45,230",
          change: "8 pending",
          changeType: "neutral" as "positive" | "negative" | "neutral",
          icon: Wallet,
          color: "bg-yellow-500"
        }
      ];
    }

    if (adminUser?.role === 'affiliate-manager' || adminUser?.role === 'affiliate-data-manager') {
      return [
        ...baseStats,
        {
          title: "Active Affiliates",
          value: "2,847",
          change: "+23.1%",
          changeType: "positive" as const,
          icon: UserPlus,
          color: "bg-purple-500"
        },
        {
          title: "Conversion Rate",
          value: "73.2%",
          change: "+5.4%",
          changeType: "positive" as const,
          icon: Target,
          color: "bg-green-500"
        }
      ];
    }

    if (adminUser?.role === 'course-manager') {
      return [
        ...baseStats,
        {
          title: "Active Courses",
          value: "24",
          change: "+3 new",
          changeType: "positive" as const,
          icon: BookOpen,
          color: "bg-purple-500"
        },
        {
          title: "Students Enrolled",
          value: "12,456",
          change: "+15.2%",
          changeType: "positive" as const,
          icon: GraduationCap,
          color: "bg-green-500"
        }
      ];
    }

    // Default stats for other roles
    return [
      ...baseStats,
      {
        title: "Active Trading Accounts",
        value: "18,726",
        change: "+8.2%",
        changeType: "positive" as const,
        icon: Building2,
        color: "bg-green-500"
      },
      {
        title: "System Uptime",
        value: "99.9%",
        change: "All systems operational",
        changeType: "positive" as const,
        icon: CheckCircle,
        color: "bg-green-500"
      }
    ];
  };

  const recentActivities = [
    {
      type: "user_registration",
      message: "145 new users registered today",
      time: "2 minutes ago",
      icon: UserCheck,
      color: "text-green-600"
    },
    {
      type: "trading_account",
      message: "23 new MT4/MT5 accounts connected",
      time: "15 minutes ago",
      icon: Building2,
      color: "text-brand-blue"
    },
    {
      type: "affiliate_payout",
      message: "$45,230 in affiliate commissions processed",
      time: "1 hour ago",
      icon: Wallet,
      color: "text-brand-orange"
    },
    {
      type: "course_completion",
      message: "67 users completed trading courses",
      time: "2 hours ago",
      icon: BookOpen,
      color: "text-purple-600"
    },
    {
      type: "master_application",
      message: "5 new master trader applications submitted",
      time: "3 hours ago",
      icon: TrendingUp,
      color: "text-brand-blue"
    },
    {
      type: "security_scan",
      message: "Security scan completed - no issues found",
      time: "4 hours ago",
      icon: Shield,
      color: "text-green-600"
    }
  ];

  const getPendingTasks = () => {
    const baseTasks = [
      {
        title: "User Verifications Pending",
        count: 47,
        urgency: "high" as const,
        link: "users",
        description: "KYC documents awaiting review"
      }
    ];

    // Role-specific tasks
    if (adminUser?.role === 'finance-manager') {
      return [
        ...baseTasks,
        {
          title: "Payout Approvals",
          count: 8,
          urgency: "high" as const,
          link: "affiliates",
          description: "Affiliate commission payments"
        },
        {
          title: "Transaction Reviews",
          count: 23,
          urgency: "medium" as const,
          link: "reports",
          description: "Large transactions requiring approval"
        }
      ];
    }

    if (adminUser?.role === 'affiliate-manager') {
      return [
        ...baseTasks,
        {
          title: "Partner Applications",
          count: 15,
          urgency: "medium" as const,
          link: "affiliates",
          description: "New affiliate partnership requests"
        },
        {
          title: "Campaign Reviews",
          count: 6,
          urgency: "low" as const,
          link: "affiliates",
          description: "Marketing campaigns pending approval"
        }
      ];
    }

    if (adminUser?.role === 'affiliate-data-manager') {
      return [
        {
          title: "Data Export Requests",
          count: 12,
          urgency: "medium" as const,
          link: "reports",
          description: "Affiliate performance data exports"
        },
        {
          title: "Fraud Detection Alerts",
          count: 3,
          urgency: "high" as const,
          link: "security",
          description: "Suspicious affiliate activities"
        },
        {
          title: "Conversion Analysis",
          count: 5,
          urgency: "low" as const,
          link: "reports",
          description: "Weekly conversion reports due"
        }
      ];
    }

    if (adminUser?.role === 'course-manager') {
      return [
        ...baseTasks,
        {
          title: "Course Content Reviews",
          count: 5,
          urgency: "medium" as const,
          link: "academy",
          description: "New lessons awaiting approval"
        },
        {
          title: "Student Progress Reports",
          count: 18,
          urgency: "low" as const,
          link: "academy",
          description: "Weekly progress summaries"
        }
      ];
    }

    // Default tasks
    return [
      ...baseTasks,
      {
        title: "Master Trader Applications",
        count: 12,
        urgency: "medium" as const,
        link: "trading",
        description: "Applications awaiting review"
      },
      {
        title: "System Maintenance",
        count: 2,
        urgency: "low" as const,
        link: "security",
        description: "Scheduled maintenance tasks"
      }
    ];
  };

  const renderOverview = () => (
    <div className="space-y-6">




{/* Welcome Section */}
<div className="bg-gradient-to-r from-brand-blue to-brand-orange rounded-lg p-6 text-white">
  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
    {/* Left side - User Info */}
    <div>
      <h2 className="text-2xl font-bold mb-2">
        Welcome back, {adminUser?.name}!
      </h2>
      <p className="text-white/90 mb-1">
        {adminUser?.role.replace('-', ' ').toUpperCase()} - {adminUser?.department}
      </p>
      <p className="text-white/80 text-sm">
        Last login: {formatDate(adminUser?.lastLogin)} at {formatTime(adminUser?.lastLogin)}
      </p>
    </div>

    {/* Right side - Date & Time */}
    <div className="text-left md:text-right">
      <div className="text-3xl font-bold">
        {new Date().toLocaleDateString('en-US', { 
          weekday: 'short', 
          month: 'short', 
          day: 'numeric' 
        })}
      </div>
      <div className="text-white/80">
        {new Date().toLocaleTimeString('en-US', { 
          hour: '2-digit', 
          minute: '2-digit' 
        })}
      </div>
    </div>
  </div>
</div>






    {/* Stats Grid */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
  {getOverviewStats().map((stat, index) => {
    const Icon = stat.icon;
    return (
      <Card key={index} className="hover:shadow-lg transition-shadow">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
              <p className="text-2xl font-bold text-brand-black">{stat.value}</p>
              <p
                className={`text-sm font-medium ${
                  stat.changeType === "positive"
                    ? "text-green-600"
                    : stat.changeType === "negative"
                    ? "text-red-600"
                    : "text-gray-600"
                }`}
              >
                {stat.change}
              </p>
            </div>
            <div
              className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}
            >
              <Icon size={24} className="text-white" />
            </div>
          </div>
        </CardContent>
      </Card>
    );
  })}
</div>





<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
  {/* Recent Activities */}
  <Card>
    <CardHeader>
      <CardTitle className="flex items-center space-x-2">
        <Activity size={20} className="text-brand-blue" />
        <span>Recent Activities</span>
      </CardTitle>
      <CardDescription>
        Real-time platform activities and updates
      </CardDescription>
    </CardHeader>
    <CardContent>
      <div className="space-y-4">
        {recentActivities.slice(0, 6).map((activity, index) => {
          const Icon = activity.icon;
          return (
            <div
              key={index}
              className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Icon size={16} className={activity.color} />
              <div className="flex-1">
                <p className="text-sm font-medium">{activity.message}</p>
                <p className="text-xs text-gray-500">{activity.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </CardContent>
  </Card>

  {/* Pending Tasks */}
  <Card>
    <CardHeader>
      <CardTitle className="flex items-center space-x-2">
        <Clock size={20} className="text-brand-orange" />
        <span>Your Pending Tasks</span>
      </CardTitle>
      <CardDescription>Tasks requiring your attention</CardDescription>
    </CardHeader>
    <CardContent>
      <div className="space-y-3">
        {getPendingTasks().map((task, index) => (
          <div
            key={index}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors border-l-4"
            style={{
              borderLeftColor:
                task.urgency === "high"
                  ? "#ef4444"
                  : task.urgency === "medium"
                  ? "#f59e0b"
                  : "#10b981",
            }}
            onClick={() => setCurrentSection(task.link as AdminSection)}
          >
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <div
                  className={`w-2 h-2 rounded-full ${
                    task.urgency === "high"
                      ? "bg-red-500"
                      : task.urgency === "medium"
                      ? "bg-yellow-500"
                      : "bg-green-500"
                  }`}
                />
                <span className="text-sm font-medium">{task.title}</span>
                <Badge variant="outline" className="text-xs">
                  {task.count}
                </Badge>
              </div>
              <p className="text-xs text-gray-600 mt-1 ml-4">
                {task.description}
              </p>
            </div>
            <Button variant="ghost" size="sm" className="self-start sm:self-auto">
              <Eye size={16} />
            </Button>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
</div>







    {/* Quick Actions */}
<Card>
  <CardHeader>
    <CardTitle>Quick Actions</CardTitle>
    <CardDescription>
      Frequently used administrative functions
    </CardDescription>
  </CardHeader>
  <CardContent>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
      {hasPermission("users.manage") && (
        <Button
          variant="outline"
          className="h-20 flex flex-col items-center justify-center space-y-2 w-full"
          onClick={() => setCurrentSection("users")}
        >
          <UserPlus size={24} className="text-brand-blue" />
          <span className="text-sm text-center">Add User</span>
        </Button>
      )}
      {hasPermission("reports.view") && (
        <Button
          variant="outline"
          className="h-20 flex flex-col items-center justify-center space-y-2 w-full"
          onClick={() => setCurrentSection("reports")}
        >
          <FileText size={24} className="text-brand-orange" />
          <span className="text-sm text-center">Generate Report</span>
        </Button>
      )}
      {hasPermission("affiliate.manage") && (
        <Button
          variant="outline"
          className="h-20 flex flex-col items-center justify-center space-y-2 w-full"
          onClick={() => setCurrentSection("affiliates")}
        >
          <Link size={24} className="text-purple-600" />
          <span className="text-sm text-center">Manage Affiliates</span>
        </Button>
      )}
      {hasPermission("academy.manage") && (
        <Button
          variant="outline"
          className="h-20 flex flex-col items-center justify-center space-y-2 w-full"
          onClick={() => setCurrentSection("academy")}
        >
          <BookOpen size={24} className="text-green-600" />
          <span className="text-sm text-center">Course Management</span>
        </Button>
      )}
    </div>
  </CardContent>
</Card>





    </div>
  );

  const renderContent = () => {
    console.log("Current Section:", currentSection);
    switch (currentSection) {
      case 'users':
        return <UserManagement />;
      case 'trading':
        return <TradingManagement />;
      case 'academy':
        return <AcademyManagement />;
      case 'affiliates':
        return <AffiliateManagement />;
      case 'reports':
        return <ReportsAnalytics />;
      case 'security':
        return <SecurityCompliance />;
      case 'account-settings':
        return <AccountSettings />;
       case "Activitylog":          
      return <Activitylog />;  

      default:
        return renderOverview();
    }
  };

  const getCurrentSectionTitle = () => {
    const section = menuItems.find(item => item.id === currentSection);
    return section?.label || 'Dashboard Overview';
  };

  return (


   <div className="min-h-screen bg-gray-50 flex flex-col">
  {/* Header */}
  <header className="bg-white shadow-sm border-b">
    <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
      {/* Left - Logo */}
      <div className="flex items-center space-x-3">
        {/* Mobile Menu Button */}
<Button 
  variant="ghost" 
  size="sm" 
  className="sm:hidden "
  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
>
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
</Button>

        
        <div className="w-10 h-10 bg-gradient-to-br from-brand-blue to-brand-orange rounded-lg flex items-center justify-center">
          
          <Shield size={24} className="text-white" />
        </div>
        <div className="hidden sm:block">
          <h1 className="text-lg sm:text-xl font-bold text-brand-black">Make My Trade</h1>
          <p className="text-xs sm:text-sm text-gray-600">Admin Portal</p>
        </div>
      </div>

      {/* Right - Actions */}
      <div className="flex items-center space-x-3 sm:space-x-4">
        {/* Notifications */}


        
        <Button variant="ghost" size="sm" className="relative">
          <Bell size={20} className="text-gray-600" />
          <Badge className="absolute -top-1 -right-1 bg-brand-orange text-white text-xs w-5 h-5 rounded-full flex items-center justify-center p-0">
            {getPendingTasks().reduce((acc, task) => acc + task.count, 0)}
          </Badge>
        </Button>

        {/* Role Badge */}
        <Badge className="hidden sm:inline bg-brand-blue text-white px-2 sm:px-3 py-1">
          {adminUser?.role.replace("-", " ").toUpperCase()}
        </Badge>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center space-x-2 sm:space-x-3">
              <Avatar className="w-8 h-8">
                <AvatarImage src={adminUser?.avatar} />
                <AvatarFallback className="bg-brand-blue text-white">
                  {adminUser?.name.split(" ").map((n) => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <div className="hidden lg:block text-left">
                <p className="font-medium">{adminUser?.name}</p>
                <p className="text-xs text-gray-500">{adminUser?.department}</p>
              </div>
              <ChevronDown size={16} className="hidden sm:block" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <div className="px-3 py-2">
              <p className="font-medium">{adminUser?.name}</p>
              <p className="text-sm text-gray-500">{adminUser?.email}</p>
              <p className="text-xs text-gray-400">Joined {adminUser?.joinDate}</p>
            </div>
            <DropdownMenuSeparator />
         <DropdownMenuItem onClick={() => setCurrentSection("account-settings")}>
  <Settings size={16} className="mr-2" />
  Account Settings
</DropdownMenuItem>

           
         <DropdownMenuItem onClick={() => setCurrentSection("Activitylog")}>
  <History size={16} className="mr-2" />
  Activity Log
</DropdownMenuItem>


            
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={adminLogout} className="text-red-600">
              <LogOut size={16} className="mr-2" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  </header>

  <div className="flex flex-1">
    {/* Sidebar (hidden on mobile, shown on md+) */}
    <aside className="hidden md:block w-64 bg-white shadow-sm  overflow-y-auto">
      <nav className="p-4">
        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentSection === item.id;
            const hasAccess = hasPermission(item.permission) || hasPermission("*");

            if (!hasAccess) return null;

            return (
              <Button
                key={item.id}
                variant={isActive ? "default" : "ghost"}
                className={`w-full justify-start ${
                  isActive
                    ? "bg-brand-blue text-white hover:bg-brand-blue/90"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
                onClick={() => setCurrentSection(item.id)}
              >
                <Icon size={18} className="mr-3" />
                {item.label}
              </Button>
            );
          })}
        </div>
      </nav>
    </aside>


    {/* Mobile Sidebar Overlay */}
{isSidebarOpen && (
  <div className="fixed inset-0 z-40 flex">
    {/* Sidebar */}
    <div className="w-64 bg-white shadow-lg h-full overflow-y-auto">
      <nav className="p-4">
        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentSection === item.id;
            const hasAccess = hasPermission(item.permission) || hasPermission("*");

            if (!hasAccess) return null;

            return (
              <Button
                key={item.id}
                variant={isActive ? "default" : "ghost"}
                className={`w-full justify-start ${
                  isActive
                    ? "bg-brand-blue text-white hover:bg-brand-blue/90"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
                onClick={() => {
                  setCurrentSection(item.id);
                  setIsSidebarOpen(false); // sidebar close after click
                }}
              >
                <Icon size={18} className="mr-3" />
                {item.label}
              </Button>
            );
          })}
        </div>
      </nav>
    </div>

    {/* Overlay Background */}
    <div 
      className="flex-1 bg-black/50"
      onClick={() => setIsSidebarOpen(false)}
    />
  </div>
)}


    {/* Main Content */}
    <main className="flex-1 p-4 sm:p-6">
      <div className="mb-4 sm:mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-brand-black">
          {getCurrentSectionTitle()}
        </h2>
        <p className="text-sm sm:text-base text-gray-600">
          {currentSection === "overview" &&
            `Welcome to your personalized admin dashboard, ${adminUser?.name}`}
          {currentSection === "users" && "Manage user accounts, roles, and permissions"}
          {currentSection === "trading" && "Monitor trading activities and manage master traders"}
          {currentSection === "academy" && "Manage educational content and student progress"}
          {currentSection === "affiliates" && "Handle affiliate partnerships and performance tracking"}
          {currentSection === "reports" && "Generate comprehensive analytics and reports"}
          {currentSection === "security" && "Monitor security and ensure platform compliance"}
            {currentSection === "account-settings" && "Manage your account settings"} 
        </p>
      </div>

      {renderContent()}
    </main>
  </div>
</div>




  );





}