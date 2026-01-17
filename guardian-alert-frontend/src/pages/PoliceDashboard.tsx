import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { MissingPersonCard } from "@/components/MissingPersonCard";
import { AddMissingPersonForm } from "@/components/AddMissingPersonForm";
import { isAuthenticated } from "@/lib/auth";
import { missingPersonApi } from "@/lib/api";
import { MissingPerson } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Users } from "lucide-react";

const PoliceDashboard = () => {
  const [persons, setPersons] = useState<MissingPerson[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login");
      return;
    }
    fetchPersons();
  }, [navigate]);

  const fetchPersons = async () => {
    try {
      const data = await missingPersonApi.getOfficerPersons();
      setPersons(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load missing persons.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleMarkSafe = async (id: number) => {
    setUpdatingId(id);
    try {
      await missingPersonApi.markAsSafe(id);
      setPersons((prev) =>
        prev.map((p) => (p.id === id ? { ...p, status: "SAFE" as const } : p))
      );
      toast({
        title: "Status Updated",
        description: "Person has been marked as safe.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update status.",
        variant: "destructive",
      });
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Officer Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Manage missing person reports in your jurisdiction
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Add Form */}
          <div className="lg:col-span-1">
            <AddMissingPersonForm onSuccess={fetchPersons} />
          </div>

          {/* List */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold text-foreground">Your Reports</h2>
            </div>

            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : persons.length === 0 ? (
              <div className="text-center py-12 bg-muted/50 rounded-lg">
                <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No reports yet. Add your first missing person report.</p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-4">
                {persons.map((person) => (
                  <MissingPersonCard
                    key={person.id}
                    person={person}
                    showActions
                    onMarkSafe={handleMarkSafe}
                    isUpdating={updatingId === person.id}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default PoliceDashboard;
