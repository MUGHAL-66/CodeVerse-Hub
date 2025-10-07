import { motion } from "motion/react";
import { useState } from "react";
import {
  Search,
  Send,
  Paperclip,
  Smile,
  MoreVertical,
  Phone,
  Video,
  Info,
} from "lucide-react";
import { DashboardLayout } from "../DashboardLayout";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { ScrollArea } from "../ui/scroll-area";

interface MessagesPageProps {
  onNavigate: (page: string) => void;
}

interface Conversation {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  online: boolean;
}

interface Message {
  id: string;
  sender: "me" | "other";
  content: string;
  timestamp: string;
}

export function MessagesPage({ onNavigate }: MessagesPageProps) {
  const [selectedConversation, setSelectedConversation] = useState<string>("1");
  const [messageInput, setMessageInput] = useState("");

  const conversations: Conversation[] = [
    {
      id: "1",
      name: "Sarah Johnson",
      avatar: "",
      lastMessage: "Thanks for the update! Looking great.",
      timestamp: "2m ago",
      unread: 2,
      online: true,
    },
    {
      id: "2",
      name: "Michael Chen",
      avatar: "",
      lastMessage: "Can we schedule a meeting tomorrow?",
      timestamp: "1h ago",
      unread: 1,
      online: true,
    },
    {
      id: "3",
      name: "Emily Rodriguez",
      avatar: "",
      lastMessage: "Perfect! I'll review the designs.",
      timestamp: "3h ago",
      unread: 0,
      online: false,
    },
    {
      id: "4",
      name: "Alex Thompson",
      avatar: "",
      lastMessage: "The API integration is complete.",
      timestamp: "Yesterday",
      unread: 0,
      online: false,
    },
    {
      id: "5",
      name: "Lisa Park",
      avatar: "",
      lastMessage: "Great job on the presentation!",
      timestamp: "2d ago",
      unread: 0,
      online: true,
    },
  ];

  const messages: Record<string, Message[]> = {
    "1": [
      {
        id: "1",
        sender: "other",
        content: "Hi! How's the project coming along?",
        timestamp: "10:30 AM",
      },
      {
        id: "2",
        sender: "me",
        content: "Going great! We just finished the authentication module.",
        timestamp: "10:32 AM",
      },
      {
        id: "3",
        sender: "other",
        content: "That's awesome! Can you send me a preview?",
        timestamp: "10:33 AM",
      },
      {
        id: "4",
        sender: "me",
        content: "Sure! I'll share the staging link in a moment.",
        timestamp: "10:35 AM",
      },
      {
        id: "5",
        sender: "me",
        content: "Here you go: https://staging.project.com",
        timestamp: "10:36 AM",
      },
      {
        id: "6",
        sender: "other",
        content: "Thanks for the update! Looking great.",
        timestamp: "10:38 AM",
      },
    ],
    "2": [
      {
        id: "1",
        sender: "other",
        content: "Can we schedule a meeting tomorrow?",
        timestamp: "9:15 AM",
      },
    ],
  };

  const activeConversation = conversations.find((c) => c.id === selectedConversation);
  const activeMessages = messages[selectedConversation] || [];

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      // Handle send message
      setMessageInput("");
    }
  };

  return (
    <DashboardLayout currentPage="messages" onNavigate={onNavigate} showTopBar={false}>
      <div className="flex gap-6 h-[calc(100vh-120px)] max-w-[1600px] mx-auto">
        {/* Conversations List */}
        <Card className="w-80 border-2 flex flex-col">
          <div className="p-4 border-b border-border">
            <h2 className="text-xl mb-4">Messages</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search conversations..." className="pl-10" />
            </div>
          </div>

        <ScrollArea className="flex-1">
          <div className="p-2">
            {conversations.map((conversation) => (
              <motion.button
                key={conversation.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedConversation(conversation.id)}
                className={`w-full p-3 rounded-lg mb-1 text-left transition-colors ${
                  selectedConversation === conversation.id
                    ? "bg-primary/10 border border-primary/20"
                    : "hover:bg-muted"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="relative">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="bg-primary text-white">
                        {conversation.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    {conversation.online && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <div className="text-sm truncate">{conversation.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {conversation.timestamp}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-muted-foreground truncate">
                        {conversation.lastMessage}
                      </p>
                      {conversation.unread > 0 && (
                        <Badge className="ml-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                          {conversation.unread}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </ScrollArea>
      </Card>

      {/* Chat Area */}
      <Card className="flex-1 flex flex-col border-2">
        {activeConversation ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-primary text-white">
                      {activeConversation.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  {activeConversation.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                  )}
                </div>
                <div>
                  <div className="text-sm">{activeConversation.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {activeConversation.online ? "Online" : "Offline"}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon">
                  <Phone className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Video className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Info className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4 max-w-4xl mx-auto">
                {activeMessages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`flex ${
                      message.sender === "me" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-md ${
                        message.sender === "me" ? "order-2" : "order-1"
                      }`}
                    >
                      <div
                        className={`rounded-2xl px-4 py-2 ${
                          message.sender === "me"
                            ? "bg-primary text-white"
                            : "bg-muted text-foreground"
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                      </div>
                      <div
                        className={`text-xs text-muted-foreground mt-1 ${
                          message.sender === "me" ? "text-right" : "text-left"
                        }`}
                      >
                        {message.timestamp}
                      </div>
                    </div>
                  </motion.div>
                ))}

                {/* Typing Indicator */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-2"
                >
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-primary text-white text-xs">
                      {activeConversation.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="bg-muted rounded-2xl px-4 py-2">
                    <div className="flex gap-1">
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity }}
                        className="w-2 h-2 bg-muted-foreground rounded-full"
                      />
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                        className="w-2 h-2 bg-muted-foreground rounded-full"
                      />
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                        className="w-2 h-2 bg-muted-foreground rounded-full"
                      />
                    </div>
                  </div>
                </motion.div>
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="p-4 border-t border-border">
              <div className="flex items-end gap-3 max-w-4xl mx-auto">
                <Button variant="ghost" size="icon" className="flex-shrink-0">
                  <Paperclip className="w-5 h-5" />
                </Button>
                <div className="flex-1 relative">
                  <Input
                    placeholder="Type a message..."
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    className="pr-10"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
                  >
                    <Smile className="w-4 h-4" />
                  </Button>
                </div>
                <Button onClick={handleSendMessage} className="flex-shrink-0">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <p>Select a conversation to start messaging</p>
            </div>
          </div>
        )}
      </Card>
      </div>
    </DashboardLayout>
  );
}
