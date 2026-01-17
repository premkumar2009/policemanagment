import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Shield, LogOut, User } from "lucide-react";
import { isAuthenticated, clearAuthToken } from "@/lib/auth";

export function Header() {
  const navigate = useNavigate();
  const authenticated = isAuthenticated();

  const handleLogout = () => {
    clearAuthToken();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="p-2 rounded-lg bg-primary transition-colors group-hover:bg-primary/90">
            <Shield className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg tracking-tight text-foreground">
            SafeFind
          </span>
        </Link>

        <nav className="flex items-center gap-4">
          <Link to="/missing-persons">
            <Button variant="ghost" size="sm">
              Missing Persons
            </Button>
          </Link>

          {authenticated ? (
            <>
              <Link to="/police/dashboard">
                <Button variant="ghost" size="sm">
                  <User className="w-4 h-4 mr-1" />
                  Dashboard
                </Button>
              </Link>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-1" />
                Logout
              </Button>
            </>
          ) : (
            <Link to="/login">
              <Button variant="navy" size="sm">
                <Shield className="w-4 h-4 mr-1" />
                Police Login
              </Button>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
