import { Plane } from 'lucide-react';

export function JachoHeader() {
  return (
    <header className="py-4 px-6 bg-card shadow-md sticky top-0 z-10">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Plane className="text-primary h-8 w-8" />
          <h1 className="text-2xl font-bold font-headline text-foreground">Aero Club Manager</h1>
        </div>
        <p className="text-lg font-semibold text-primary font-headline">Aero Club del Ecuador</p>
      </div>
    </header>
  );
}
