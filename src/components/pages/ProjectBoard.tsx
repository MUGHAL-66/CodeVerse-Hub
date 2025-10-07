import { motion } from "motion/react";
import { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Calendar,
  MessageSquare,
  Paperclip,
  User,
} from "lucide-react";
import { DashboardLayout } from "../DashboardLayout";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Avatar, AvatarFallback } from "../ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

interface ProjectBoardProps {
  onNavigate: (page: string) => void;
}

interface Task {
  id: string;
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  assignees: { name: string; avatar: string }[];
  dueDate: string;
  comments: number;
  attachments: number;
  tags: string[];
}

export function ProjectBoard({ onNavigate }: ProjectBoardProps) {
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  const [selectedColumn, setSelectedColumn] = useState("");

  const [columns] = useState([
    { id: "backlog", title: "Backlog", color: "bg-slate-500" },
    { id: "todo", title: "To Do", color: "bg-blue-500" },
    { id: "inprogress", title: "In Progress", color: "bg-amber-500" },
    { id: "review", title: "Review", color: "bg-purple-500" },
    { id: "done", title: "Done", color: "bg-green-500" },
  ]);

  const [tasks] = useState<Record<string, Task[]>>({
    backlog: [
      {
        id: "1",
        title: "User authentication system",
        description: "Implement JWT-based authentication",
        priority: "high",
        assignees: [{ name: "JD", avatar: "" }],
        dueDate: "Mar 12",
        comments: 3,
        attachments: 1,
        tags: ["Backend", "Security"],
      },
      {
        id: "2",
        title: "Payment gateway integration",
        description: "Integrate Stripe payment processing",
        priority: "medium",
        assignees: [
          { name: "AS", avatar: "" },
          { name: "MC", avatar: "" },
        ],
        dueDate: "Mar 20",
        comments: 5,
        attachments: 2,
        tags: ["Backend", "Payment"],
      },
    ],
    todo: [
      {
        id: "3",
        title: "Product catalog page",
        description: "Design and develop product listing UI",
        priority: "high",
        assignees: [{ name: "ER", avatar: "" }],
        dueDate: "Mar 08",
        comments: 2,
        attachments: 3,
        tags: ["Frontend", "UI"],
      },
      {
        id: "4",
        title: "Email notification service",
        description: "Setup automated email notifications",
        priority: "low",
        assignees: [{ name: "LP", avatar: "" }],
        dueDate: "Mar 18",
        comments: 1,
        attachments: 0,
        tags: ["Backend"],
      },
    ],
    inprogress: [
      {
        id: "5",
        title: "Shopping cart functionality",
        description: "Build add to cart and checkout flow",
        priority: "high",
        assignees: [
          { name: "KJ", avatar: "" },
          { name: "NP", avatar: "" },
        ],
        dueDate: "Mar 10",
        comments: 8,
        attachments: 4,
        tags: ["Frontend", "Backend"],
      },
    ],
    review: [
      {
        id: "6",
        title: "Product search feature",
        description: "Implement search with filters and sorting",
        priority: "medium",
        assignees: [{ name: "RF", avatar: "" }],
        dueDate: "Mar 8",
        comments: 4,
        attachments: 2,
        tags: ["Frontend"],
      },
    ],
    done: [
      {
        id: "7",
        title: "Homepage redesign",
        description: "New hero section and layout",
        priority: "high",
        assignees: [
          { name: "JD", avatar: "" },
          { name: "AS", avatar: "" },
        ],
        dueDate: "Mar 5",
        comments: 12,
        attachments: 8,
        tags: ["Design", "Frontend"],
      },
    ],
  });

  const priorityColors = {
    low: "bg-blue-100 text-blue-700 border-blue-200",
    medium: "bg-amber-100 text-amber-700 border-amber-200",
    high: "bg-red-100 text-red-700 border-red-200",
  };

  const handleAddTask = (columnId: string) => {
    setSelectedColumn(columnId);
    setIsAddTaskOpen(true);
  };

  return (
    <DashboardLayout currentPage="project-board" onNavigate={onNavigate}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl mb-2">E-Commerce Platform</h1>
            <p className="text-muted-foreground">Project Board • TechCorp Inc</p>
          </div>

          <div className="flex gap-3">
            <div className="relative flex-1 md:flex-none md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search tasks..." className="pl-10" />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="w-4 h-4" />
            </Button>
            <Dialog open={isAddTaskOpen} onOpenChange={setIsAddTaskOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="w-4 h-4" />
                  <span className="hidden sm:inline">Add Task</span>
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Task</DialogTitle>
                  <DialogDescription>
                    Add a new task to your project board
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 mt-4">
                  <div>
                    <Label htmlFor="task-title">Task Title</Label>
                    <Input id="task-title" placeholder="Enter task title..." />
                  </div>
                  <div>
                    <Label htmlFor="task-description">Description</Label>
                    <Textarea
                      id="task-description"
                      placeholder="Enter task description..."
                      rows={3}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="task-priority">Priority</Label>
                      <Select>
                        <SelectTrigger id="task-priority">
                          <SelectValue placeholder="Select priority" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="task-due">Due Date</Label>
                      <Input id="task-due" type="date" />
                    </div>
                  </div>
                  <div className="flex justify-end gap-3">
                    <Button
                      variant="outline"
                      onClick={() => setIsAddTaskOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button onClick={() => setIsAddTaskOpen(false)}>
                      Create Task
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Kanban Board */}
        <div className="overflow-x-auto pb-4">
          <div className="inline-flex gap-6 min-w-full">
            {columns.map((column) => (
              <motion.div
                key={column.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex-shrink-0 w-80"
              >
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${column.color}`}></div>
                      <h3 className="text-sm">{column.title}</h3>
                      <Badge variant="secondary" className="text-xs">
                        {tasks[column.id]?.length || 0}
                      </Badge>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => handleAddTask(column.id)}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  {tasks[column.id]?.map((task, index) => (
                    <motion.div
                      key={task.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.02, y: -4 }}
                      className="cursor-move"
                    >
                      <Card className="p-4 border-2 border-border hover:border-primary hover:shadow-lg transition-all group">
                        <div className="flex items-start justify-between mb-3">
                          <Badge
                            variant="outline"
                            className={`text-xs ${priorityColors[task.priority]}`}
                          >
                            {task.priority}
                          </Badge>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6 -mt-1 -mr-1 opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <MoreVertical className="w-3 h-3" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>Edit Task</DropdownMenuItem>
                              <DropdownMenuItem>Assign To</DropdownMenuItem>
                              <DropdownMenuItem>Change Priority</DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive">
                                Delete Task
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>

                        <h4 className="text-sm mb-2">{task.title}</h4>
                        <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                          {task.description}
                        </p>

                        <div className="flex flex-wrap gap-1 mb-3">
                          {task.tags.map((tag) => (
                            <Badge
                              key={tag}
                              variant="secondary"
                              className="text-xs px-2 py-0"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex -space-x-2">
                            {task.assignees.map((assignee, i) => (
                              <Avatar key={i} className="w-6 h-6 border-2 border-white">
                                <AvatarFallback className="bg-primary text-white text-xs">
                                  {assignee.name}
                                </AvatarFallback>
                              </Avatar>
                            ))}
                          </div>
                          <div className="flex items-center gap-3 text-muted-foreground">
                            <div className="flex items-center gap-1 text-xs">
                              <MessageSquare className="w-3 h-3" />
                              <span>{task.comments}</span>
                            </div>
                            {task.attachments > 0 && (
                              <div className="flex items-center gap-1 text-xs">
                                <Paperclip className="w-3 h-3" />
                                <span>{task.attachments}</span>
                              </div>
                            )}
                            <div className="flex items-center gap-1 text-xs">
                              <Calendar className="w-3 h-3" />
                              <span>{task.dueDate}</span>
                            </div>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}

                  {(!tasks[column.id] || tasks[column.id].length === 0) && (
                    <div className="text-center py-8 text-sm text-muted-foreground border-2 border-dashed border-border rounded-lg">
                      Drop tasks here
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
