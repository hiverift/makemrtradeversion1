import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Switch } from "../ui/switch";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Checkbox } from "../ui/checkbox";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "../ui/sheet";
import { 
  Users, 
  UserPlus, 
  Search, 
  Filter, 
  MoreVertical, 
  Edit3, 
  Trash2, 
  Shield, 
  Eye,
  UserCheck,
  UserX,
  Download,
  Upload,
  Mail,
  Phone,
  Calendar,
  MapPin,
  AlertTriangle,
  Menu
} from "lucide-react";
import { useAdmin, AdminRole } from "../AdminContext";
import { toast } from "sonner";

interface User {
  id: string;
  name: string;
  email: string;
  role: 'master' | 'copier' | 'student' | 'affiliate' | 'staff';
  adminRole?: AdminRole;
  status: 'active' | 'inactive' | 'pending' | 'suspended';
  joinDate: string;
  lastLogin?: string;
  tradingAccounts: number;
  totalVolume?: number;
  kycStatus: 'verified' | 'pending' | 'rejected' | 'not-submitted';
  country: string;
  phone?: string;
  avatar?: string;
}

const permissions = [
  { id: 'users.view', label: 'View Users', category: 'User Management' },
  { id: 'users.manage', label: 'Manage Users', category: 'User Management' },
  { id: 'users.delete', label: 'Delete Users', category: 'User Management' },
  { id: 'finance.view', label: 'View Finance', category: 'Finance' },
  { id: 'finance.manage', label: 'Manage Finance', category: 'Finance' },
  { id: 'trading.view', label: 'View Trading', category: 'Trading' },
  { id: 'trading.manage', label: 'Manage Trading', category: 'Trading' },
  { id: 'academy.view', label: 'View Academy', category: 'Academy' },
  { id: 'academy.manage', label: 'Manage Academy', category: 'Academy' },
  { id: 'affiliate.view', label: 'View Affiliates', category: 'Affiliate' },
  { id: 'affiliate.manage', label: 'Manage Affiliates', category: 'Affiliate' },
  { id: 'affiliate.data', label: 'Affiliate Data Access', category: 'Affiliate' },
  { id: 'reports.view', label: 'View Reports', category: 'Reports' },
  { id: 'reports.finance', label: 'Finance Reports', category: 'Reports' },
  { id: 'reports.affiliate', label: 'Affiliate Reports', category: 'Reports' },
  { id: 'security.view', label: 'View Security', category: 'Security' },
  { id: 'security.manage', label: 'Manage Security', category: 'Security' }
];

export function UserManagement() {
  const { hasPermission } = useAdmin();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showUserDialog, setShowUserDialog] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'copier' as User['role'],
    adminRole: '' as AdminRole | '',
    permissions: [] as string[],
    country: '',
    phone: ''
  });

  // Mock user data
  const users: User[] = [
    {
      id: 'usr_001',
      name: 'John Smith',
      email: 'john.smith@email.com',
      role: 'master',
      status: 'active',
      joinDate: '2024-01-15',
      lastLogin: '2024-01-26',
      tradingAccounts: 3,
      totalVolume: 125000,
      kycStatus: 'verified',
      country: 'United States',
      phone: '+1-555-0123'
    },
    {
      id: 'usr_002',
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      role: 'copier',
      status: 'active',
      joinDate: '2024-01-20',
      lastLogin: '2024-01-26',
      tradingAccounts: 1,
      totalVolume: 15000,
      kycStatus: 'verified',
      country: 'Canada'
    },
    {
      id: 'usr_003',
      name: 'Mike Data Manager',
      email: 'data@makemytrade.com',
      role: 'staff',
      adminRole: 'affiliate-data-manager',
      status: 'active',
      joinDate: '2024-01-10',
      lastLogin: '2024-01-26',
      tradingAccounts: 0,
      kycStatus: 'verified',
      country: 'United Kingdom'
    },
    {
      id: 'usr_004',
      name: 'Emily Wilson',
      email: 'emily.w@email.com',
      role: 'student',
      status: 'pending',
      joinDate: '2024-01-25',
      tradingAccounts: 0,
      kycStatus: 'pending',
      country: 'Australia'
    },
    {
      id: 'usr_005',
      name: 'David Rodriguez',
      email: 'david.r@email.com',
      role: 'affiliate',
      status: 'active',
      joinDate: '2024-01-12',
      lastLogin: '2024-01-25',
      tradingAccounts: 0,
      kycStatus: 'verified',
      country: 'Spain'
    }
  ];

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    
    return matchesSearch && matchesStatus && matchesRole;
  });

  const handleCreateUser = () => {
    if (!newUser.name || !newUser.email) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Simulate API call
    toast.success('User created successfully');
    setShowCreateDialog(false);
    setNewUser({
      name: '',
      email: '',
      role: 'copier',
      adminRole: '',
      permissions: [],
      country: '',
      phone: ''
    });
  };

  const getStatusBadgeColor = (status: User['status']) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'suspended': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getKycStatusColor = (status: User['kycStatus']) => {
    switch (status) {
      case 'verified': return 'text-green-600';
      case 'pending': return 'text-yellow-600';
      case 'rejected': return 'text-red-600';
      case 'not-submitted': return 'text-gray-600';
      default: return 'text-gray-600';
    }
  };

  const getRoleColor = (role: User['role']) => {
    switch (role) {
      case 'master': return 'bg-brand-blue text-white';
      case 'copier': return 'bg-brand-orange text-white';
      case 'student': return 'bg-purple-100 text-purple-800';
      case 'affiliate': return 'bg-green-100 text-green-800';
      case 'staff': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const userStats = [
    { label: 'Total Users', value: users.length, icon: Users },
    { label: 'Active Users', value: users.filter(u => u.status === 'active').length, icon: UserCheck },
    { label: 'Pending KYC', value: users.filter(u => u.kycStatus === 'pending').length, icon: AlertTriangle },
    { label: 'Masters', value: users.filter(u => u.role === 'master').length, icon: Shield }
  ];

  // Mobile User Card Component
  const MobileUserCard = ({ user }: { user: User }) => (
    <Card className="mb-4">
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3 flex-1">
            <Avatar className="w-10 h-10 flex-shrink-0">
              <AvatarImage src={user.avatar} />
              <AvatarFallback>
                {user.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-sm truncate">{user.name}</p>
              <p className="text-xs text-gray-500 truncate">{user.email}</p>
              <div className="flex flex-wrap gap-1 mt-2">
                <Badge className={`${getRoleColor(user.role)} text-xs px-2 py-1`}>
                  {user.role.toUpperCase()}
                </Badge>
                <Badge variant="outline" className={`${getStatusBadgeColor(user.status)} text-xs px-2 py-1`}>
                  {user.status.toUpperCase()}
                </Badge>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end space-y-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSelectedUser(user);
                setShowUserDialog(true);
              }}
              className="h-8 w-8 p-0"
            >
              <Eye size={14} />
            </Button>
            {hasPermission('users.manage') && (
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <Edit3 size={14} />
              </Button>
            )}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 mt-3 pt-3 border-t">
          <div>
            <p className="text-xs text-gray-600">Join Date</p>
            <p className="text-xs font-medium">{user.joinDate}</p>
          </div>
          <div>
            <p className="text-xs text-gray-600">KYC Status</p>
            <p className={`text-xs font-medium ${getKycStatusColor(user.kycStatus)}`}>
              {user.kycStatus.replace('-', ' ').toUpperCase()}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-600">Accounts</p>
            <p className="text-xs font-medium">{user.tradingAccounts}</p>
          </div>
          <div>
            <p className="text-xs text-gray-600">Last Login</p>
            <p className="text-xs font-medium">{user.lastLogin || 'Never'}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-4 sm:space-y-6 p-2 sm:p-0">
      {/* Stats Cards - Responsive Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {userStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-3 sm:p-4">
                <div className="flex items-center justify-between">
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm text-gray-500 truncate">{stat.label}</p>
                    <p className="text-lg sm:text-xl lg:text-2xl font-bold">{stat.value}</p>
                  </div>
                  <Icon size={20} className="text-brand-blue flex-shrink-0 sm:w-6 sm:h-6 lg:w-7 lg:h-7" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* User Management Interface */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
            <div>
              <CardTitle className="text-lg sm:text-xl">User Management</CardTitle>
              <CardDescription className="text-sm">Manage user accounts, roles, and permissions</CardDescription>
            </div>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
              <Button variant="outline" size="sm" className="text-xs sm:text-sm">
                <Download size={14} className="mr-1 sm:mr-2" />
                Export
              </Button>
              {hasPermission('users.manage') && (
                <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
                  <DialogTrigger asChild>
                    <Button className="bg-brand-blue hover:bg-brand-blue/90 text-xs sm:text-sm">
                      <UserPlus size={14} className="mr-1 sm:mr-2" />
                      Add User
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="w-[95vw] max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Create New User</DialogTitle>
                      <DialogDescription>
                        Add a new user to the platform with appropriate role and permissions.
                      </DialogDescription>
                    </DialogHeader>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4">
                      <div>
                        <Label htmlFor="name" className="text-sm">Full Name *</Label>
                        <Input
                          id="name"
                          value={newUser.name}
                          onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                          placeholder="Enter full name"
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-sm">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={newUser.email}
                          onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                          placeholder="Enter email address"
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="role" className="text-sm">User Role</Label>
                        <Select value={newUser.role} onValueChange={(value) => setNewUser({...newUser, role: value as User['role']})}>
                          <SelectTrigger className="mt-1">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="copier">Copier</SelectItem>
                            <SelectItem value="master">Master Trader</SelectItem>
                            <SelectItem value="student">Student</SelectItem>
                            <SelectItem value="affiliate">Affiliate Partner</SelectItem>
                            <SelectItem value="staff">Staff Member</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      {newUser.role === 'staff' && (
                        <div>
                          <Label htmlFor="adminRole" className="text-sm">Admin Role</Label>
                          <Select value={newUser.adminRole} onValueChange={(value) => setNewUser({...newUser, adminRole: value as AdminRole})}>
                            <SelectTrigger className="mt-1">
                              <SelectValue placeholder="Select admin role" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="finance-manager">Finance Manager</SelectItem>
                              <SelectItem value="course-manager">Course Manager</SelectItem>
                              <SelectItem value="affiliate-manager">Affiliate Manager</SelectItem>
                              <SelectItem value="affiliate-data-manager">Affiliate Data Manager</SelectItem>
                              <SelectItem value="support-team">Support Team</SelectItem>
                              <SelectItem value="compliance-officer">Compliance Officer</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      )}
                      <div>
                        <Label htmlFor="country" className="text-sm">Country</Label>
                        <Input
                          id="country"
                          value={newUser.country}
                          onChange={(e) => setNewUser({...newUser, country: e.target.value})}
                          placeholder="Enter country"
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone" className="text-sm">Phone Number</Label>
                        <Input
                          id="phone"
                          value={newUser.phone}
                          onChange={(e) => setNewUser({...newUser, phone: e.target.value})}
                          placeholder="Enter phone number"
                          className="mt-1"
                        />
                      </div>
                    </div>

                    {newUser.role === 'staff' && newUser.adminRole && (
                      <div>
                        <Label className="text-sm">Permissions</Label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2 max-h-48 overflow-y-auto border rounded p-4">
                          {Object.entries(
                            permissions.reduce((acc, perm) => {
                              if (!acc[perm.category]) acc[perm.category] = [];
                              acc[perm.category].push(perm);
                              return acc;
                            }, {} as Record<string, typeof permissions>)
                          ).map(([category, perms]) => (
                            <div key={category}>
                              <h4 className="font-medium text-sm mb-2">{category}</h4>
                              <div className="space-y-2">
                                {perms.map((perm) => (
                                  <div key={perm.id} className="flex items-center space-x-2">
                                    <Checkbox
                                      id={perm.id}
                                      checked={newUser.permissions.includes(perm.id)}
                                      onCheckedChange={(checked) => {
                                        if (checked) {
                                          setNewUser({
                                            ...newUser,
                                            permissions: [...newUser.permissions, perm.id]
                                          });
                                        } else {
                                          setNewUser({
                                            ...newUser,
                                            permissions: newUser.permissions.filter(p => p !== perm.id)
                                          });
                                        }
                                      }}
                                    />
                                    <Label htmlFor={perm.id} className="text-sm">{perm.label}</Label>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <DialogFooter className="flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                      <Button variant="outline" onClick={() => setShowCreateDialog(false)} className="w-full sm:w-auto">
                        Cancel
                      </Button>
                      <Button onClick={handleCreateUser} className="bg-brand-blue hover:bg-brand-blue/90 w-full sm:w-auto">
                        Create User
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          {/* Search and Filters */}
          <div className="space-y-3 mb-4 sm:mb-6">
            {/* Search Bar */}
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search users by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 text-sm"
              />
            </div>
            
            {/* Filters - Desktop */}
            <div className="hidden sm:flex gap-3">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-36">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                </SelectContent>
              </Select>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-36">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="master">Masters</SelectItem>
                  <SelectItem value="copier">Copiers</SelectItem>
                  <SelectItem value="student">Students</SelectItem>
                  <SelectItem value="affiliate">Affiliates</SelectItem>
                  <SelectItem value="staff">Staff</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Filters - Mobile */}
            <div className="sm:hidden">
              <Sheet open={showFilters} onOpenChange={setShowFilters}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="w-full">
                    <Filter size={16} className="mr-2" />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="bottom" className="h-[40vh]">
                  <SheetHeader>
                    <SheetTitle>Filter Users</SheetTitle>
                  </SheetHeader>
                  <div className="space-y-4 mt-4">
                    <div>
                      <Label className="text-sm">Status</Label>
                      <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="suspended">Suspended</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-sm">Role</Label>
                      <Select value={roleFilter} onValueChange={setRoleFilter}>
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Roles</SelectItem>
                          <SelectItem value="master">Masters</SelectItem>
                          <SelectItem value="copier">Copiers</SelectItem>
                          <SelectItem value="student">Students</SelectItem>
                          <SelectItem value="affiliate">Affiliates</SelectItem>
                          <SelectItem value="staff">Staff</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>

          {/* Users Table - Desktop */}
          <div className="hidden lg:block border rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>KYC Status</TableHead>
                    <TableHead>Join Date</TableHead>
                    <TableHead>Last Login</TableHead>
                    <TableHead className="w-24">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <Avatar className="w-8 h-8">
                            <AvatarImage src={user.avatar} />
                            <AvatarFallback>
                              {user.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-sm text-gray-500">{user.email}</p>
                            {user.adminRole && (
                              <Badge variant="outline" className="text-xs mt-1">
                                {user.adminRole.replace('-', ' ').toUpperCase()}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getRoleColor(user.role)}>
                          {user.role.toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getStatusBadgeColor(user.status)}>
                          {user.status.toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <span className={`text-sm font-medium ${getKycStatusColor(user.kycStatus)}`}>
                          {user.kycStatus.replace('-', ' ').toUpperCase()}
                        </span>
                      </TableCell>
                      <TableCell className="text-sm">{user.joinDate}</TableCell>
                      <TableCell className="text-sm">{user.lastLogin || 'Never'}</TableCell>
                      <TableCell>
                        <div className="flex space-x-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setSelectedUser(user);
                              setShowUserDialog(true);
                            }}
                            className="h-8 w-8 p-0"
                          >
                            <Eye size={14} />
                          </Button>
                          {hasPermission('users.manage') && (
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <Edit3 size={14} />
                            </Button>
                          )}
                          {hasPermission('users.delete') && (
                            <Button variant="ghost" size="sm" className="text-red-600 h-8 w-8 p-0">
                              <Trash2 size={14} />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Mobile Cards - Tablet and below */}
          <div className="lg:hidden">
            {filteredUsers.map((user) => (
              <MobileUserCard key={user.id} user={user} />
            ))}
          </div>

          {/* Empty State */}
          {filteredUsers.length === 0 && (
            <div className="text-center py-12">
              <Users size={48} className="mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No users found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* User Details Dialog - Responsive */}
      <Dialog open={showUserDialog} onOpenChange={setShowUserDialog}>
        <DialogContent className="w-[95vw] max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>User Details</DialogTitle>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
                <Avatar className="w-16 h-16 mx-auto sm:mx-0">
                  <AvatarImage src={selectedUser.avatar} />
                  <AvatarFallback>
                    {selectedUser.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="text-center sm:text-left">
                  <h3 className="text-lg font-bold">{selectedUser.name}</h3>
                  <p className="text-gray-600 break-all sm:break-normal">{selectedUser.email}</p>
                  <div className="flex items-center justify-center sm:justify-start space-x-2 mt-2">
                    <Badge className={getRoleColor(selectedUser.role)}>
                      {selectedUser.role.toUpperCase()}
                    </Badge>
                    <Badge variant="outline" className={getStatusBadgeColor(selectedUser.status)}>
                      {selectedUser.status.toUpperCase()}
                    </Badge>
                  </div>
                  {selectedUser.adminRole && (
                    <Badge variant="outline" className="mt-2">
                      {selectedUser.adminRole.replace('-', ' ').toUpperCase()}
                    </Badge>
                  )}
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="space-y-3">
                  <h4 className="font-medium text-gray-900">Contact Information</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <MapPin size={16} className="text-gray-400 flex-shrink-0" />
                      <span className="text-sm">{selectedUser.country}</span>
                    </div>
                    {selectedUser.phone && (
                      <div className="flex items-center space-x-2">
                        <Phone size={16} className="text-gray-400 flex-shrink-0" />
                        <span className="text-sm">{selectedUser.phone}</span>
                      </div>
                    )}
                    <div className="flex items-center space-x-2">
                      <Mail size={16} className="text-gray-400 flex-shrink-0" />
                      <span className="text-sm break-all">{selectedUser.email}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar size={16} className="text-gray-400 flex-shrink-0" />
                      <span className="text-sm">Joined {selectedUser.joinDate}</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-medium text-gray-900">Account Details</h4>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-600">Trading Accounts</p>
                      <p className="font-medium">{selectedUser.tradingAccounts}</p>
                    </div>
                    {selectedUser.totalVolume && (
                      <div>
                        <p className="text-sm text-gray-600">Total Volume</p>
                        <p className="font-medium">${selectedUser.totalVolume.toLocaleString()}</p>
                      </div>
                    )}
                    <div>
                      <p className="text-sm text-gray-600">KYC Status</p>
                      <p className={`font-medium ${getKycStatusColor(selectedUser.kycStatus)}`}>
                        {selectedUser.kycStatus.replace('-', ' ').toUpperCase()}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Last Login</p>
                      <p className="font-medium">{selectedUser.lastLogin || 'Never'}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons - Mobile Responsive */}
              <div className="flex flex-col sm:flex-row gap-2 pt-4 border-t">
                {hasPermission('users.manage') && (
                  <Button variant="outline" className="w-full sm:w-auto">
                    <Edit3 size={16} className="mr-2" />
                    Edit User
                  </Button>
                )}
                <Button variant="outline" className="w-full sm:w-auto">
                  <Mail size={16} className="mr-2" />
                  Send Email
                </Button>
                {selectedUser.status === 'active' ? (
                  <Button variant="outline" className="w-full sm:w-auto text-yellow-600 border-yellow-600 hover:bg-yellow-50">
                    <UserX size={16} className="mr-2" />
                    Suspend User
                  </Button>
                ) : (
                  <Button variant="outline" className="w-full sm:w-auto text-green-600 border-green-600 hover:bg-green-50">
                    <UserCheck size={16} className="mr-2" />
                    Activate User
                  </Button>
                )}
              </div>
            </div>
          )}
          <DialogFooter className="flex-col sm:flex-row space-y-2 sm:space-y-0">
            <Button variant="outline" onClick={() => setShowUserDialog(false)} className="w-full sm:w-auto">
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}