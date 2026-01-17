import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { MissingPersonCard } from "@/components/MissingPersonCard";
import { EmergencyButton } from "@/components/EmergencyButton";
import { missingPersonApi } from "@/lib/api";
import { MissingPerson } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Search, AlertCircle } from "lucide-react";
import { Input } from "@/components/ui/input";

const MissingPersons = () => {
  const [persons, setPersons] = useState<MissingPerson[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    fetchPersons();
  }, []);

  const fetchPersons = async () => {
    try {
      const data = await missingPersonApi.getPublicPersons();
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

  const filteredPersons = persons.filter((person) =>
    person.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Missing Persons</h1>
            <p className="text-muted-foreground mt-1">
              Help us find these individuals. If you have any information, please
              contact the listed officer.
            </p>
          </div>
          <EmergencyButton />
        </div>

        {/* Search */}
        <div className="relative max-w-md mb-8">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Alert Banner */}
        <div className="bg-missing/10 border border-missing/20 rounded-lg p-4 mb-8 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-missing shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-foreground">Have you seen someone?</p>
            <p className="text-sm text-muted-foreground">
              If you recognize any of these individuals, please contact the police
              officer listed on their card immediately.
            </p>
          </div>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : filteredPersons.length === 0 ? (
          <div className="text-center py-12 bg-muted/50 rounded-lg">
            <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              {searchQuery
                ? "No missing persons match your search."
                : "No missing persons reported at this time."}
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredPersons.map((person, index) => (
              <div
                key={person.id}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <MissingPersonCard person={person} />
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8 bg-card mt-12">
        <div className="container text-center text-muted-foreground text-sm">
          <p>© 2024 SafeFind. Helping communities stay safe.</p>
        </div>
      </footer>
    </div>
  );
};

export default MissingPersons;
