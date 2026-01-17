import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Index from "./pages/Index";
import Login from "./pages/Login";
import PoliceDashboard from "./pages/PoliceDashboard";
import MissingPersons from "./pages/MissingPersons";
import NotFound from "./pages/NotFound";

import AlertsList from "./AlertsList";  // <-- Import AlertsList component

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/police/dashboard" element={<PoliceDashboard />} />
          <Route path="/missing-persons" element={<MissingPersons />} />
          <Route path="/alerts" element={<AlertsList />} />    {/* <-- New route for alerts */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
