import { JachoHeader } from '@/components/JachoHeader';
import { JachoRegistrationForm } from '@/components/JachoRegistrationForm';

export default function DashboardPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <JachoHeader />
      <main className="flex-grow flex items-center justify-center p-4">
        <JachoRegistrationForm />
      </main>
    </div>
  );
}
