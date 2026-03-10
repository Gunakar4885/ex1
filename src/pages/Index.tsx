import { AuthGate } from "@/components/AuthGate";
import { Dashboard } from "@/components/Dashboard";

const Index = () => {
  return (
    <AuthGate>
      <Dashboard />
    </AuthGate>
  );
};

export default Index;
