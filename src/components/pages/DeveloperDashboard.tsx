import { useState } from "react";
import { motion } from "motion/react";
import {
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle2,
  DollarSign,
  Activity,
  Calendar,
  MoreVertical,
  Star,
  GitBranch,
  Code,
  Users,
  Target,
  Award,
  Zap,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  Play,
  Pause,
} from "lucide-react";
import { DashboardLayout } from "../DashboardLayout";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Avatar, AvatarFallback } from "../ui/avatar";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

interface DeveloperDashboardProps {
  onNavigate: (page: string) => void;
}

export function DeveloperDashboard({ onNavigate }: DeveloperDashboardProps) {
  const [timeTracking, setTimeTracking] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");

  // Revenue data for area chart
  const revenueData = [
    { month: "Jan", revenue: 4200, expenses: 2400 },
    { month: "Feb", revenue: 5100, expenses: 2800 },
    { month: "Mar", revenue: 6300, expenses: 3200 },
    { month: "Apr", revenue: 5800, expenses: 2900 },
    { month: "May", revenue: 7200, expenses: 3500 },
    { month: "Jun", revenue: 8100, expenses: 3800 },
  ];

  // Project status data for pie chart
  const projectStatusData = [
    { name: "Completed", value: 12, color: "#10B981" },
    { name: "In Progress", value: 8, color: "#2D4ED8" },
    { name: "Pending", value: 5, color: "#F59E0B" },
    { name: "On Hold", value: 2, color: "#EF4444" },
  ];

  // Tasks completion data for bar chart
  const tasksData = [
    { day: "Mon", completed: 12, pending: 8 },
    { day: "Tue", completed: 15, pending: 5 },
    { day: "Wed", completed: 10, pending: 10 },
    { day: "Thu", completed: 18, pending: 6 },
    { day: "Fri", completed: 14, pending: 9 },
    { day: "Sat", completed: 8, pending: 4 },
    { day: "Sun", completed: 5, pending: 2 },
  ];

  // Performance metrics
  const performanceData = [
    { week: "Week 1", efficiency: 75 },
    { week: "Week 2", efficiency: 82 },
    { week: "Week 3", efficiency: 78 },
    { week: "Week 4", efficiency: 88 },
    { week: "Week 5", efficiency: 92 },
    { week: "Week 6", efficiency: 85 },
  ];

  // Skills radar data
  const skillsData = [
    { skill: "React", level: 95 },
    { skill: "TypeScript", level: 88 },
    { skill: "Node.js", level: 82 },
    { skill: "UI/UX", level: 78 },
    { skill: "DevOps", level: 72 },
    { skill: "Testing", level: 85 },
  ];

  const stats = [
    {
      title: "Total Revenue",
      value: "$45,231",
      change: "+20.1%",
      trend: "up",
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Active Projects",
      value: "8",
      change: "+2",
      trend: "up",
      icon: Target,
      color: "text-primary",
      bgColor: "bg-blue-100",
    },
    {
      title: "Completed Tasks",
      value: "142",
      change: "+12%",
      trend: "up",
      icon: CheckCircle2,
      color: "text-secondary",
      bgColor: "bg-cyan-100",
    },
    {
      title: "Hours Tracked",
      value: "328h",
      change: "-5.2%",
      trend: "down",
      icon: Clock,
      color: "text-accent",
      bgColor: "bg-amber-100",
    },
  ];

  const recentProjects = [
    {
      id: 1,
      name: "E-Commerce Platform",
      client: "TechCorp Inc",
      progress: 75,
      status: "In Progress",
      priority: "high",
      dueDate: "Mar 15, 2025",
      team: 4,
    },
    {
      id: 2,
      name: "Mobile Banking App",
      client: "FinanceHub",
      progress: 45,
      status: "In Progress",
      priority: "medium",
      dueDate: "Apr 02, 2025",
      team: 3,
    },
    {
      id: 3,
      name: "Analytics Dashboard",
      client: "DataViz Co",
      progress: 90,
      status: "Review",
      priority: "high",
      dueDate: "Mar 08, 2025",
      team: 2,
    },
    {
      id: 4,
      name: "Portfolio Website",
      client: "Creative Studio",
      progress: 100,
      status: "Completed",
      priority: "low",
      dueDate: "Feb 28, 2025",
      team: 1,
    },
  ];

  const upcomingTasks = [
    {
      id: 1,
      title: "Review design mockups",
      project: "E-Commerce Platform",
      time: "Today, 2:00 PM",
      priority: "high",
    },
    {
      id: 2,
      title: "Client meeting",
      project: "Mobile Banking App",
      time: "Tomorrow, 10:00 AM",
      priority: "medium",
    },
    {
      id: 3,
      title: "Deploy to staging",
      project: "Analytics Dashboard",
      time: "Tomorrow, 3:30 PM",
      priority: "high",
    },
    {
      id: 4,
      title: "Code review session",
      project: "E-Commerce Platform",
      time: "Mar 10, 11:00 AM",
      priority: "medium",
    },
  ];

  const activityFeed = [
    {
      id: 1,
      action: "completed",
      item: "Payment integration",
      project: "E-Commerce Platform",
      time: "2 hours ago",
      icon: CheckCircle2,
      color: "text-green-600",
    },
    {
      id: 2,
      action: "started",
      item: "User authentication flow",
      project: "Mobile Banking App",
      time: "4 hours ago",
      icon: Code,
      color: "text-blue-600",
    },
    {
      id: 3,
      action: "pushed",
      item: "23 commits to main branch",
      project: "Analytics Dashboard",
      time: "6 hours ago",
      icon: GitBranch,
      color: "text-purple-600",
    },
    {
      id: 4,
      action: "received",
      item: "Client feedback on design",
      project: "Portfolio Website",
      time: "Yesterday",
      icon: Star,
      color: "text-amber-600",
    },
  ];

  const priorityColors = {
    low: "bg-blue-100 text-blue-700 border-blue-200",
    medium: "bg-amber-100 text-amber-700 border-amber-200",
    high: "bg-red-100 text-red-700 border-red-200",
  };

  const statusColors = {
    "In Progress": "bg-blue-100 text-blue-700",
    Review: "bg-purple-100 text-purple-700",
    Completed: "bg-green-100 text-green-700",
    Pending: "bg-amber-100 text-amber-700",
  };

  return (
    <DashboardLayout currentPage="dashboard" onNavigate={onNavigate}>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl mb-2">Dashboard Overview</h1>
            <p className="text-muted-foreground">
              Welcome back, Alex! Here's what's happening with your projects.
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2">
              <Calendar className="w-4 h-4" />
              This Month
            </Button>
            <Button className="gap-2">
              <Award className="w-4 h-4" />
              View Reports
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-2 hover:shadow-lg transition-all hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-1">
                        {stat.title}
                      </p>
                      <h3 className="text-2xl mb-2">{stat.value}</h3>
                      <div className="flex items-center gap-1">
                        {stat.trend === "up" ? (
                          <ArrowUpRight className="w-4 h-4 text-green-600" />
                        ) : (
                          <ArrowDownRight className="w-4 h-4 text-red-600" />
                        )}
                        <span
                          className={`text-sm ${
                            stat.trend === "up"
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          {stat.change}
                        </span>
                      </div>
                    </div>
                    <div className={`${stat.bgColor} ${stat.color} p-3 rounded-xl`}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Revenue Overview</CardTitle>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Export Data</DropdownMenuItem>
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                      <DropdownMenuItem>Share Report</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2D4ED8" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#2D4ED8" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E6EEF8" />
                    <XAxis dataKey="month" stroke="#64748B" />
                    <YAxis stroke="#64748B" />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#2D4ED8"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorRevenue)"
                    />
                    <Area
                      type="monotone"
                      dataKey="expenses"
                      stroke="#F59E0B"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorExpenses)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Project Status Chart */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="border-2">
              <CardHeader>
                <CardTitle>Project Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={projectStatusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {projectStatusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Tasks and Performance */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Weekly Tasks Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="border-2">
              <CardHeader>
                <CardTitle>Weekly Task Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={tasksData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E6EEF8" />
                    <XAxis dataKey="day" stroke="#64748B" />
                    <YAxis stroke="#64748B" />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="completed" fill="#2D4ED8" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="pending" fill="#F59E0B" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Performance Trend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="border-2">
              <CardHeader>
                <CardTitle>Performance Efficiency</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E6EEF8" />
                    <XAxis dataKey="week" stroke="#64748B" />
                    <YAxis stroke="#64748B" />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="efficiency"
                      stroke="#06B6D4"
                      strokeWidth={3}
                      dot={{ fill: "#06B6D4", r: 6 }}
                      activeDot={{ r: 8 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Skills Radar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Skill Proficiency</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart data={skillsData}>
                  <PolarGrid stroke="#E6EEF8" />
                  <PolarAngleAxis dataKey="skill" stroke="#64748B" />
                  <PolarRadiusAxis stroke="#64748B" />
                  <Radar
                    name="Proficiency"
                    dataKey="level"
                    stroke="#8B5CF6"
                    fill="#8B5CF6"
                    fillOpacity={0.5}
                  />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Card className="border-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Recent Projects</CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onNavigate("project-board")}
                >
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    whileHover={{ scale: 1.02, x: 4 }}
                    className="p-4 border-2 border-border rounded-xl hover:border-primary hover:shadow-md transition-all cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h4 className="text-base">{project.name}</h4>
                          <Badge
                            variant="outline"
                            className={priorityColors[project.priority]}
                          >
                            {project.priority}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {project.client}
                        </p>
                      </div>
                      <Badge className={statusColors[project.status]}>
                        {project.status}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="text-primary">{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} className="h-2" />
                      <div className="flex items-center justify-between text-sm text-muted-foreground mt-3">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          <span>{project.team} team members</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{project.dueDate}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Bottom Row: Tasks and Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upcoming Tasks */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Card className="border-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Upcoming Tasks</CardTitle>
                  <Button
                    variant={timeTracking ? "default" : "outline"}
                    size="sm"
                    className="gap-2"
                    onClick={() => setTimeTracking(!timeTracking)}
                  >
                    {timeTracking ? (
                      <>
                        <Pause className="w-4 h-4" />
                        Stop
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" />
                        Start Timer
                      </>
                    )}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingTasks.map((task, index) => (
                    <motion.div
                      key={task.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index }}
                      whileHover={{ x: 4 }}
                      className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted transition-colors cursor-pointer"
                    >
                      <div className="mt-1">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            task.priority === "high"
                              ? "bg-red-500"
                              : "bg-amber-500"
                          }`}
                        ></div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm mb-1">{task.title}</p>
                        <p className="text-xs text-muted-foreground mb-1">
                          {task.project}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          {task.time}
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <CheckCircle2 className="w-4 h-4" />
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Activity Feed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <Card className="border-2">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activityFeed.map((activity, index) => (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index }}
                      className="flex gap-4"
                    >
                      <div className={`${activity.color} mt-1`}>
                        <activity.icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm mb-1">
                          <span className="text-muted-foreground">
                            {activity.action}
                          </span>{" "}
                          <span>{activity.item}</span>
                        </p>
                        <p className="text-xs text-muted-foreground mb-1">
                          {activity.project}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {activity.time}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
}
