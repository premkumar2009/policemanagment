import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { AlertTriangle, MapPin, Loader2, Phone } from "lucide-react";
import { emergencyApi } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

export function EmergencyButton() {
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleEmergencyClick = () => {
    setShowConfirm(true);
  };

  const handleConfirm = async () => {
    setIsLoading(true);

    try {
      // Request location permission
      const position = await new Promise<GeolocationPosition>(
        (resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0,
          });
        }
      );

      // Send emergency alert
      await emergencyApi.sendAlert({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      });

      toast({
        title: "Emergency Alert Sent",
        description:
          "Help is on the way. Stay calm and stay where you are if safe.",
        variant: "default",
      });
    } catch (error) {
      if (error instanceof GeolocationPositionError) {
        toast({
          title: "Location Access Required",
          description:
            "Please enable location access to send emergency alerts.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Alert Failed",
          description: "Could not send emergency alert. Please try again.",
          variant: "destructive",
        });
      }
    } finally {
      setIsLoading(false);
      setShowConfirm(false);
    }
  };

  return (
    <>
      <Button
        variant="emergency"
        size="xl"
        onClick={handleEmergencyClick}
        className="rounded-full shadow-2xl hover:scale-105 transition-transform"
      >
        <AlertTriangle className="w-6 h-6" />
        Emergency Help
      </Button>

      <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
        <AlertDialogContent className="border-emergency/20">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-emergency">
              <AlertTriangle className="w-5 h-5" />
              Emergency Confirmation
            </AlertDialogTitle>
            <AlertDialogDescription className="text-base">
              Are you in danger and need immediate help?
              <br />
              <span className="text-muted-foreground text-sm mt-2 block">
                <MapPin className="w-4 h-4 inline mr-1" />
                Your location will be shared with emergency services.
              </span>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isLoading}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirm}
              disabled={isLoading}
              className="bg-emergency text-emergency-foreground hover:bg-emergency/90"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Phone className="w-4 h-4" />
                  Yes, Send Help
                </>
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
