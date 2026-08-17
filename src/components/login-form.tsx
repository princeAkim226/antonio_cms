"use client";

import { useActionState } from "react";
import { loginAction, type AuthState } from "@/lib/auth/actions";

export function LoginForm() {
  const [state, action, pending] = useActionState<AuthState, FormData>(loginAction, {});

  return (
    <form action={action} className="space-y-5">
      <div className="field">
        <label htmlFor="username">Identifiant</label>
        <input id="username" name="username" autoComplete="username" required />
      </div>
      <div className="field">
        <label htmlFor="password">Mot de passe</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required />
      </div>
      {state.error ? <p className="text-sm text-red-300">{state.error}</p> : null}
      <button className="btn w-full" type="submit" disabled={pending}>
        {pending ? "Connexion…" : "Entrer"}
      </button>
    </form>
  );
}
