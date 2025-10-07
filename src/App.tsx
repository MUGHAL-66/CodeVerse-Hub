import { useState } from "react";
import { Toaster } from "./components/ui/sonner";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";
import { LandingPage } from "./components/pages/LandingPage";
import { AuthPage } from "./components/pages/AuthPage";
import { DeveloperDashboard } from "./components/pages/DeveloperDashboard";
import { ProjectBoard } from "./components/pages/ProjectBoard";
import { MessagesPage } from "./components/pages/MessagesPage";
import { HirePage } from "./components/pages/HirePage";
import { PortfolioPage } from "./components/pages/PortfolioPage";
import { ContactPage } from "./components/pages/ContactPage";
import { ProfilePage } from "./components/pages/ProfilePage";
import { AboutPage } from "./components/pages/AboutPage";
import { ServicesPage } from "./components/pages/ServicesPage";

type Page =
  | "home"
  | "services"
  | "portfolio"
  | "about"
  | "contact"
  | "hire"
  | "login"
  | "dashboard"
  | "client-dashboard"
  | "project-board"
  | "messages"
  | "team"
  | "profile";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleNavigate = (page: string) => {
    // Handle login - show auth page
    if (page === "login" && !isAuthenticated) {
      setCurrentPage("login");
      return;
    }

    // Handle logout (navigating to home from authenticated pages)
    if (page === "home" && isAuthenticated) {
      setIsAuthenticated(false);
    }

    setCurrentPage(page as Page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAuth = () => {
    setIsAuthenticated(true);
    setCurrentPage("dashboard");
  };

  const renderPage = () => {
    // Show auth page if not authenticated and trying to access protected pages
    if (!isAuthenticated && currentPage === "login") {
      return <AuthPage onNavigate={handleNavigate} onAuth={handleAuth} />;
    }

    switch (currentPage) {
      case "home":
        return <LandingPage onNavigate={handleNavigate} />;
      case "services":
        return <ServicesPage onNavigate={handleNavigate} />;
      case "portfolio":
        return <PortfolioPage onNavigate={handleNavigate} />;
      case "about":
        return <AboutPage onNavigate={handleNavigate} />;
      case "contact":
        return <ContactPage onNavigate={handleNavigate} />;
      case "hire":
        return <HirePage onNavigate={handleNavigate} />;
      case "dashboard":
      case "client-dashboard":
        return <DeveloperDashboard onNavigate={handleNavigate} />;
      case "project-board":
        return <ProjectBoard onNavigate={handleNavigate} />;
      case "messages":
        return <MessagesPage onNavigate={handleNavigate} />;
      case "profile":
        return <ProfilePage onNavigate={handleNavigate} />;
      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  const showNavigation = currentPage !== "dashboard" && 
    currentPage !== "client-dashboard" && 
    currentPage !== "project-board" && 
    currentPage !== "messages" && 
    currentPage !== "profile";

  const showFooter =
    !isAuthenticated &&
    !["dashboard", "client-dashboard", "project-board", "messages", "profile"].includes(
      currentPage
    );

  return (
    <div className="min-h-screen bg-background">
      {showNavigation && (
        <Navigation
          currentPage={currentPage}
          onNavigate={handleNavigate}
          isAuthenticated={isAuthenticated}
        />
      )}
      <main>{renderPage()}</main>
      {showFooter && <Footer onNavigate={handleNavigate} />}
      <Toaster />
    </div>
  );
}
