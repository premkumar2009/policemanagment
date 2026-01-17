import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { EmergencyButton } from "@/components/EmergencyButton";
import { Button } from "@/components/ui/button";
import { Search, Users, Shield, ArrowRight } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-emergency/5" />
        <div className="container relative py-20 md:py-32">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="space-y-4 animate-fade-in">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
                Help Bring Them{" "}
                <span className="text-primary">Home</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                A public safety platform connecting communities with law
                enforcement to locate missing persons and provide emergency
                assistance.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <Link to="/missing-persons">
                <Button variant="navy" size="xl" className="w-full sm:w-auto">
                  <Search className="w-5 h-5" />
                  View Missing Persons
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <EmergencyButton />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card border-y border-border">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4 p-6 rounded-xl animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <Search className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Search & Find</h3>
              <p className="text-muted-foreground">
                Browse missing person reports with photos and contact information
                for reporting sightings.
              </p>
            </div>

            <div className="text-center space-y-4 p-6 rounded-xl animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="w-14 h-14 rounded-full bg-emergency/10 flex items-center justify-center mx-auto">
                <Shield className="w-7 h-7 text-emergency" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Emergency Alert</h3>
              <p className="text-muted-foreground">
                One-tap emergency button sends your location to authorities when
                you need immediate help.
              </p>
            </div>

            <div className="text-center space-y-4 p-6 rounded-xl animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <div className="w-14 h-14 rounded-full bg-safe/10 flex items-center justify-center mx-auto">
                <Users className="w-7 h-7 text-safe" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Community Support</h3>
              <p className="text-muted-foreground">
                Work together with law enforcement to help reunite families and
                keep our community safe.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2 className="text-3xl font-bold text-foreground">
              Are You a Law Enforcement Officer?
            </h2>
            <p className="text-muted-foreground">
              Access the police dashboard to post and manage missing person
              cases in your jurisdiction.
            </p>
            <Link to="/login">
              <Button variant="navy" size="lg">
                <Shield className="w-5 h-5" />
                Police Portal Login
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 bg-card">
        <div className="container text-center text-muted-foreground text-sm">
          <p>© 2024 SafeFind. Helping communities stay safe.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
