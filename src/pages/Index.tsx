import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Car, QrCode, Shield, Phone } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <Car className="h-7 w-7 text-primary" />
            <span className="text-xl font-bold tracking-tight text-foreground">ParkSafe</span>
          </div>
          <div className="flex gap-3">
            <Link to="/register">
              <Button variant="outline" size="sm">Register Vehicle</Button>
            </Link>
            <Link to="/admin">
              <Button size="sm">Admin Panel</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight text-foreground mb-6 leading-tight">
          Smart Parking<br />
          <span className="text-primary">Contact System</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
          Register your vehicle, get a unique QR code. Anyone who scans it can contact you
          securely — your phone number stays private.
        </p>
        <Link to="/register">
          <Button size="lg" className="text-base px-8 py-6 rounded-xl">
            Register Your Vehicle
          </Button>
        </Link>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 pb-24">
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[
            {
              icon: QrCode,
              title: "Unique QR Code",
              desc: "Each vehicle gets a downloadable QR code linking to its contact page.",
            },
            {
              icon: Shield,
              title: "Phone Masking",
              desc: "Your real phone number is never exposed. Calls go through a secure virtual number.",
            },
            {
              icon: Phone,
              title: "Direct Call",
              desc: "One tap to call the vehicle owner through Twilio's secure voice API.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="bg-card border border-border rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mb-5">
                <f.icon className="h-7 w-7" />
              </div>
              <h3 className="font-semibold text-lg text-foreground mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;
