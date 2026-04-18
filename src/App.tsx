import React from "react";
import { ThemeProvider, useTheme } from "next-themes";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ThemeLoader = () => {
  const { setTheme } = useTheme();

  React.useEffect(() => {
    const saved = localStorage.getItem('schrijf-assistent-settings');
    if (!saved) return;
    try {
      const parsed = JSON.parse(saved);
      if (parsed?.theme) {
        setTheme(parsed.theme);
      }
    } catch {
      // Ignore invalid saved settings
    }
  }, [setTheme]);

  return null;
};

const App = () => (
  <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
    <QueryClientProvider client={queryClient}>
      <ThemeLoader />
      <TooltipProvider>
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;