import { Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { SolanaProvider } from "@/lib/solana-client";
import NotFound from "./pages/NotFound";
import Index from "./pages/Index";

const App = () => {
  return (
    <SolanaProvider>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster />
    </SolanaProvider>
  );
};

export default App;
