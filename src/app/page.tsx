import { JachoHeader } from '@/components/JachoHeader';
import { JachoLoginForm } from '@/components/JachoLoginForm';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <JachoHeader />
      <main className="flex-grow flex items-center justify-center p-4">
        <JachoLoginForm />
      </main>
    </div>
  );
}
