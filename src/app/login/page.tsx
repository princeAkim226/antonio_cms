import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <main className="grid min-h-dvh place-items-center px-6">
      <div className="w-full max-w-sm border border-[var(--line)] bg-ink-2 p-8">
        <p className="text-[0.68rem] tracking-[0.28em] uppercase text-gold">Antonio</p>
        <h1 className="mt-3 text-4xl">CMS</h1>
        <p className="mt-2 mb-8 text-sm text-mist">Espace de gestion du site public. Accès réservé.</p>
        <LoginForm />
      </div>
    </main>
  );
}
