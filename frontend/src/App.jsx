import { Component, useCallback, useState } from "react";
import { Toaster } from "sonner";
import useLenis from "@/hooks/useLenis";
import { useTheme } from "@/hooks/useTheme";
import Sidebar from "@/components/Sidebar";
import MobileNav from "@/components/MobileNav";
import ProfileCard from "@/components/ProfileCard";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Certificates from "@/components/Certificates";
import ContactModal from "@/components/ContactModal";
import FloatingActions from "@/components/FloatingActions";
import Footer from "@/components/Footer";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error) {
    console.error(error);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="p-10 font-mono text-sm text-text-secondary" data-testid="app-error-boundary">
          Something went wrong. Please refresh the page.
        </div>
      );
    }
    return this.props.children;
  }
}

function Portfolio() {
  const [contactOpen, setContactOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  useLenis();
  const openContact = useCallback(() => setContactOpen(true), []);
  const closeContact = useCallback(() => setContactOpen(false), []);

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-200">
      <Sidebar theme={theme} onToggleTheme={toggleTheme} onContact={openContact} />
      <ProfileCard />

      <div className="manuscript-shell">
        <MobileNav theme={theme} onToggleTheme={toggleTheme} onContact={openContact} />

        <main className="manuscript">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Certificates />
        </main>
      </div>

      <div className="min-[901px]:pl-[var(--sidebar-width)]">
        <Footer onContact={openContact} />
      </div>

      <FloatingActions />
      <ContactModal open={contactOpen} onClose={closeContact} />
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            borderRadius: 0,
            border: "1px solid rgb(var(--border))",
            background: "rgb(var(--bg-paper))",
            color: "rgb(var(--foreground))",
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: "13px",
          },
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <Portfolio />
    </ErrorBoundary>
  );
}
