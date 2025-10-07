import { motion } from "motion/react";
import { useState } from "react";
import {
  Upload,
  Calendar,
  DollarSign,
  FileText,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Badge } from "../ui/badge";

interface HirePageProps {
  onNavigate: (page: string) => void;
}

export function HirePage({ onNavigate }: HirePageProps) {
  const [step, setStep] = useState(1);

  const steps = [
    { number: 1, title: "Project Details", icon: FileText },
    { number: 2, title: "Budget & Timeline", icon: DollarSign },
    { number: 3, title: "Requirements", icon: Upload },
  ];

  return (
    <div className="min-h-screen bg-background pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            Start Your Project
          </Badge>
          <h1 className="text-4xl mb-4">Hire Expert Developers</h1>
          <p className="text-lg text-muted-foreground">
            Tell us about your project and we'll match you with the perfect team
          </p>
        </motion.div>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between max-w-2xl mx-auto">
            {steps.map((s, index) => (
              <div key={s.number} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all ${
                      step >= s.number
                        ? "bg-primary text-white shadow-lg"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {step > s.number ? (
                      <CheckCircle2 className="w-6 h-6" />
                    ) : (
                      <s.icon className="w-6 h-6" />
                    )}
                  </div>
                  <span
                    className={`text-sm ${
                      step >= s.number ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {s.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-0.5 w-full mx-4 transition-all ${
                      step > s.number ? "bg-primary" : "bg-border"
                    }`}
                  ></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
        >
          <Card className="p-8 border-2 border-border">
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <Label htmlFor="project-name">Project Name</Label>
                  <Input
                    id="project-name"
                    placeholder="E.g., E-Commerce Mobile App"
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="project-type">Project Type</Label>
                  <Select>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select project type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="web">Web Application</SelectItem>
                      <SelectItem value="mobile">Mobile Application</SelectItem>
                      <SelectItem value="both">Web & Mobile</SelectItem>
                      <SelectItem value="design">UI/UX Design</SelectItem>
                      <SelectItem value="ai">AI/ML Solution</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="description">Project Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your project, goals, and target audience..."
                    rows={6}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="industry">Industry</Label>
                  <Select>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select your industry" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ecommerce">E-Commerce</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="fintech">FinTech</SelectItem>
                      <SelectItem value="education">Education</SelectItem>
                      <SelectItem value="saas">SaaS</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <Label htmlFor="budget">Budget Range</Label>
                  <Select>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select your budget" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5-10">$5,000 - $10,000</SelectItem>
                      <SelectItem value="10-25">$10,000 - $25,000</SelectItem>
                      <SelectItem value="25-50">$25,000 - $50,000</SelectItem>
                      <SelectItem value="50-100">$50,000 - $100,000</SelectItem>
                      <SelectItem value="100+">$100,000+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="timeline">Expected Timeline</Label>
                  <Select>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select timeline" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-2">1-2 months</SelectItem>
                      <SelectItem value="2-3">2-3 months</SelectItem>
                      <SelectItem value="3-6">3-6 months</SelectItem>
                      <SelectItem value="6+">6+ months</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="start-date">Preferred Start Date</Label>
                  <Input id="start-date" type="date" className="mt-2" />
                </div>

                <div>
                  <Label>Team Size Preference</Label>
                  <div className="grid grid-cols-3 gap-3 mt-2">
                    {["Small (2-3)", "Medium (4-6)", "Large (7+)"].map((size) => (
                      <Card
                        key={size}
                        className="p-4 cursor-pointer hover:border-primary hover:shadow-md transition-all border-2 text-center"
                      >
                        <div className="text-sm">{size}</div>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <Label>Required Skills</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                    {[
                      "React",
                      "Node.js",
                      "Python",
                      "React Native",
                      "UI/UX Design",
                      "DevOps",
                      "AI/ML",
                      "PostgreSQL",
                      "AWS",
                    ].map((skill) => (
                      <Card
                        key={skill}
                        className="p-3 cursor-pointer hover:border-primary hover:bg-primary/5 transition-all border-2 text-center"
                      >
                        <div className="text-sm">{skill}</div>
                      </Card>
                    ))}
                  </div>
                </div>

                <div>
                  <Label htmlFor="attachments">Attachments (Optional)</Label>
                  <div className="mt-2 border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                    <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                    <p className="text-sm text-muted-foreground mb-2">
                      Drop files here or click to upload
                    </p>
                    <p className="text-xs text-muted-foreground">
                      PDF, DOC, or images up to 10MB
                    </p>
                  </div>
                </div>

                <div>
                  <Label htmlFor="additional">Additional Requirements</Label>
                  <Textarea
                    id="additional"
                    placeholder="Any other specific requirements or questions..."
                    rows={4}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="contact">Contact Email</Label>
                  <Input
                    id="contact"
                    type="email"
                    placeholder="your.email@company.com"
                    className="mt-2"
                  />
                </div>
              </div>
            )}

            <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
              <Button
                variant="outline"
                onClick={() => {
                  if (step > 1) setStep(step - 1);
                  else onNavigate("home");
                }}
              >
                {step === 1 ? "Cancel" : "Previous"}
              </Button>

              {step < 3 ? (
                <Button onClick={() => setStep(step + 1)}>
                  Next Step
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              ) : (
                <Button onClick={() => onNavigate("client-dashboard")} className="group">
                  Submit Project
                  <CheckCircle2 className="ml-2 w-4 h-4 group-hover:scale-110 transition-transform" />
                </Button>
              )}
            </div>
          </Card>
        </motion.div>

        {/* Help Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-center"
        >
          <p className="text-sm text-muted-foreground">
            Need help? Contact our team at{" "}
            <a href="mailto:hello@codeversehub.com" className="text-primary hover:underline">
              hello@codeversehub.com
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
