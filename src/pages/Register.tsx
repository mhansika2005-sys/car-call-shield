import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { toast } from "@/hooks/use-toast";
import { Car, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import QRCodeDisplay from "@/components/QRCodeDisplay";

const schema = z.object({
  owner_name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  vehicle_number: z.string().trim().min(2, "Vehicle number is required").max(20),
  phone_number: z.string().trim().regex(/^\+?[1-9]\d{6,14}$/, "Enter a valid phone number (e.g. +919876543210)"),
});

type FormValues = z.infer<typeof schema>;

const Register = () => {
  const navigate = useNavigate();
  const [registeredId, setRegisteredId] = useState<string | null>(null);
  const [vehicleNum, setVehicleNum] = useState("");

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { owner_name: "", vehicle_number: "", phone_number: "" },
  });

  const onSubmit = async (values: FormValues) => {
    const insertData = {
      owner_name: values.owner_name,
      vehicle_number: values.vehicle_number,
      phone_number: values.phone_number,
    };
    const { data, error } = await supabase
      .from("vehicles")
      .insert([insertData])
      .select("id")
      .single();

    if (error) {
      toast({
        title: "Registration failed",
        description: error.message.includes("duplicate")
          ? "This vehicle number is already registered."
          : error.message,
        variant: "destructive",
      });
      return;
    }

    setRegisteredId(data.id);
    setVehicleNum(values.vehicle_number);
    toast({ title: "Vehicle registered!", description: "Your QR code is ready." });
  };

  if (registeredId) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Registration Complete!</CardTitle>
            <CardDescription>Vehicle {vehicleNum} has been registered</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-6">
            <QRCodeDisplay vehicleId={registeredId} />
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => { setRegisteredId(null); form.reset(); }}>
                Register Another
              </Button>
              <Link to="/">
                <Button>Home</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-2">
            <ArrowLeft className="h-4 w-4" /> Back
          </Link>
          <div className="flex items-center gap-2 mb-1">
            <Car className="h-6 w-6 text-primary" />
            <CardTitle className="text-2xl">Register Vehicle</CardTitle>
          </div>
          <CardDescription>Enter your details to generate a parking QR code</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <FormField control={form.control} name="owner_name" render={({ field }) => (
                <FormItem>
                  <FormLabel>Owner Name</FormLabel>
                  <FormControl><Input placeholder="John Doe" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="vehicle_number" render={({ field }) => (
                <FormItem>
                  <FormLabel>Vehicle Number</FormLabel>
                  <FormControl><Input placeholder="KA-01-AB-1234" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="phone_number" render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl><Input placeholder="+919876543210" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? "Registering..." : "Register & Generate QR"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Register;
