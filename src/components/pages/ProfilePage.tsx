import { motion } from "motion/react";
import { Camera, Save, X } from "lucide-react";
import { DashboardLayout } from "../DashboardLayout";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Switch } from "../ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

interface ProfilePageProps {
  onNavigate: (page: string) => void;
}

export function ProfilePage({ onNavigate }: ProfilePageProps) {
  const skills = [
    "React",
    "TypeScript",
    "Node.js",
    "Python",
    "UI/UX Design",
    "PostgreSQL",
    "AWS",
    "Docker",
  ];

  return (
    <DashboardLayout currentPage="profile" onNavigate={onNavigate} showTopBar={false}>
      <div className="max-w-5xl mx-auto">

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 max-w-md">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="preferences">Preferences</TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <div className="space-y-6">
              {/* Profile Header */}
              <Card className="p-8 border-2 border-border">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="relative group">
                    <Avatar className="w-32 h-32">
                      <AvatarFallback className="text-3xl bg-primary text-white">
                        AD
                      </AvatarFallback>
                    </Avatar>
                    <button className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Camera className="w-8 h-8 text-white" />
                    </button>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h1 className="text-3xl mb-2">Alex Developer</h1>
                        <p className="text-muted-foreground">Senior Full Stack Developer</p>
                      </div>
                      <Badge className="bg-green-100 text-green-700 border-green-200">
                        Available
                      </Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                      <div>
                        <div className="text-2xl text-foreground">47</div>
                        <div className="text-sm text-muted-foreground">Projects</div>
                      </div>
                      <div>
                        <div className="text-2xl text-foreground">98%</div>
                        <div className="text-sm text-muted-foreground">Success Rate</div>
                      </div>
                      <div>
                        <div className="text-2xl text-foreground">4.9</div>
                        <div className="text-sm text-muted-foreground">Rating</div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Personal Info */}
              <Card className="p-6 border-2 border-border">
                <h2 className="text-xl mb-6">Personal Information</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" defaultValue="Alex" className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" defaultValue="Developer" className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      defaultValue="alex@codeversehub.com"
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      defaultValue="+1 (555) 123-4567"
                      className="mt-2"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      rows={4}
                      defaultValue="Passionate full-stack developer with 8+ years of experience building scalable web applications. Specialized in React, Node.js, and cloud infrastructure."
                      className="mt-2"
                    />
                  </div>
                </div>
              </Card>

              {/* Skills */}
              <Card className="p-6 border-2 border-border">
                <h2 className="text-xl mb-4">Skills & Expertise</h2>
                <div className="flex flex-wrap gap-2 mb-4">
                  {skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-sm px-4 py-2">
                      {skill}
                      <button className="ml-2 hover:text-destructive">
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
                <Button variant="outline" size="sm">
                  + Add Skill
                </Button>
              </Card>

              {/* Portfolio Links */}
              <Card className="p-6 border-2 border-border">
                <h2 className="text-xl mb-6">Portfolio & Links</h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="github">GitHub</Label>
                    <Input
                      id="github"
                      placeholder="github.com/username"
                      defaultValue="github.com/alexdev"
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="linkedin">LinkedIn</Label>
                    <Input
                      id="linkedin"
                      placeholder="linkedin.com/in/username"
                      defaultValue="linkedin.com/in/alexdev"
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="portfolio">Portfolio Website</Label>
                    <Input
                      id="portfolio"
                      placeholder="yourportfolio.com"
                      defaultValue="alexdev.com"
                      className="mt-2"
                    />
                  </div>
                </div>
              </Card>

              <div className="flex justify-end gap-3">
                <Button variant="outline">Cancel</Button>
                <Button>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Account Tab */}
          <TabsContent value="account">
            <div className="space-y-6">
              <Card className="p-6 border-2 border-border">
                <h2 className="text-xl mb-6">Change Password</h2>
                <div className="space-y-4 max-w-md">
                  <div>
                    <Label htmlFor="currentPassword">Current Password</Label>
                    <Input id="currentPassword" type="password" className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="newPassword">New Password</Label>
                    <Input id="newPassword" type="password" className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="confirmPassword">Confirm New Password</Label>
                    <Input id="confirmPassword" type="password" className="mt-2" />
                  </div>
                  <Button>Update Password</Button>
                </div>
              </Card>

              <Card className="p-6 border-2 border-border border-destructive/20">
                <h2 className="text-xl mb-4 text-destructive">Danger Zone</h2>
                <p className="text-muted-foreground mb-4">
                  Once you delete your account, there is no going back. Please be certain.
                </p>
                <Button variant="destructive">Delete Account</Button>
              </Card>
            </div>
          </TabsContent>

          {/* Preferences Tab */}
          <TabsContent value="preferences">
            <div className="space-y-6">
              <Card className="p-6 border-2 border-border">
                <h2 className="text-xl mb-6">Notifications</h2>
                <div className="space-y-4">
                  {[
                    { label: "Email Notifications", description: "Receive email updates about your projects" },
                    { label: "Push Notifications", description: "Get push notifications on your devices" },
                    { label: "Task Reminders", description: "Remind me about upcoming deadlines" },
                    { label: "Weekly Digest", description: "Receive a weekly summary of your activity" },
                  ].map((pref) => (
                    <div key={pref.label} className="flex items-center justify-between p-4 rounded-lg border border-border">
                      <div>
                        <div className="text-sm mb-1">{pref.label}</div>
                        <div className="text-xs text-muted-foreground">{pref.description}</div>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6 border-2 border-border">
                <h2 className="text-xl mb-6">Availability</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                    <div>
                      <div className="text-sm mb-1">Available for Hire</div>
                      <div className="text-xs text-muted-foreground">
                        Show that you're available for new projects
                      </div>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div>
                    <Label htmlFor="hourlyRate">Hourly Rate ($)</Label>
                    <Input
                      id="hourlyRate"
                      type="number"
                      defaultValue="150"
                      className="mt-2 max-w-xs"
                    />
                  </div>
                </div>
              </Card>

              <div className="flex justify-end gap-3">
                <Button variant="outline">Cancel</Button>
                <Button>
                  <Save className="w-4 h-4 mr-2" />
                  Save Preferences
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
