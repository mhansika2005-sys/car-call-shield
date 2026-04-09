import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Car, Phone, ArrowLeft, Loader2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const Vehicle = () => {
  const { vehicleId } = useParams<{ vehicleId: string }>();
  const [vehicle, setVehicle] = useState<{ vehicle_number: string; id: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [calling, setCalling] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchVehicle = async () => {
      if (!vehicleId) return;
      const { data, error } = await supabase
        .from("vehicles_public")
        .select("id, vehicle_number")
        .eq("id", vehicleId)
        .single();

      if (error || !data) {
        setNotFound(true);
      } else {
        setVehicle(data);
      }
      setLoading(false);
    };
    fetchVehicle();
  }, [vehicleId]);

  const handleCall = async () => {
    if (!vehicleId) return;
    setCalling(true);
    try {
      const { data, error } = await supabase.functions.invoke("call-owner", {
        body: { vehicleId },
      });

      if (error) throw error;

      toast({
        title: "Call initiated!",
        description: data?.message || "The vehicle owner will receive a call shortly.",
      });
    } catch (err: any) {
      toast({
        title: "Call failed",
        description: err.message || "Could not initiate the call. Please try again.",
        variant: "destructive",
      });
    } finally {
      setCalling(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <Card className="w-full max-w-sm text-center">
          <CardHeader>
            <CardTitle>Vehicle Not Found</CardTitle>
            <CardDescription>This QR code is invalid or the vehicle has been removed.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link to="/"><Button variant="outline">Go Home</Button></Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-2 self-start">
            <ArrowLeft className="h-4 w-4" /> Home
          </Link>
          <div className="flex justify-center mb-3">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary">
              <Car className="h-8 w-8" />
            </div>
          </div>
          <CardTitle className="text-2xl">Vehicle Found</CardTitle>
          <CardDescription>Contact the owner securely</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-secondary/50 rounded-xl p-5 text-center">
            <p className="text-sm text-muted-foreground mb-1">Vehicle Number</p>
            <p className="text-2xl font-bold tracking-wider text-foreground">{vehicle?.vehicle_number}</p>
          </div>

          <Button
            onClick={handleCall}
            disabled={calling}
            className="w-full py-6 text-base rounded-xl gap-2"
          >
            {calling ? (
              <><Loader2 className="h-5 w-5 animate-spin" /> Connecting...</>
            ) : (
              <><Phone className="h-5 w-5" /> Call Owner</>
            )}
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            Your call will be connected through a secure virtual number.
            The owner's phone number will not be shared.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Vehicle;
