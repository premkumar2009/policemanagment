import { MissingPerson } from "@/lib/types";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Phone, CheckCircle, User } from "lucide-react";

interface MissingPersonCardProps {
  person: MissingPerson;
  showActions?: boolean;
  onMarkSafe?: (id: number) => void;
  isUpdating?: boolean;
}

export function MissingPersonCard({
  person,
  showActions = false,
  onMarkSafe,
  isUpdating = false,
}: MissingPersonCardProps) {
  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg animate-fade-in group">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={person.photoUrl}
          alt={person.name}
          className="object-cover w-full h-full transition-transform group-hover:scale-105"
        />
        <Badge
          variant={person.status === "MISSING" ? "missing" : "safe"}
          className="absolute top-3 right-3 shadow-md"
        >
          {person.status}
        </Badge>
      </div>

      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-semibold text-lg text-foreground leading-tight">
              {person.name}
            </h3>
            <p className="text-muted-foreground text-sm flex items-center gap-1 mt-1">
              <User className="w-3 h-3" />
              {person.age} years old
            </p>
          </div>
        </div>

        <a
          href={`tel:${person.policePhone}`}
          className="flex items-center gap-2 mt-3 text-sm text-primary hover:text-primary/80 transition-colors"
        >
          <Phone className="w-4 h-4" />
          {person.policePhone}
        </a>
      </CardContent>

      {showActions && person.status === "MISSING" && onMarkSafe && (
        <CardFooter className="p-4 pt-0">
          <Button
            variant="safe"
            size="sm"
            className="w-full"
            onClick={() => onMarkSafe(person.id)}
            disabled={isUpdating}
          >
            <CheckCircle className="w-4 h-4" />
            Mark as Safe
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
