import { createFileRoute, Navigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth/client";
import { GROK_PROVIDERS, signIn } from "@/lib/auth/client";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { LoadingScreen } from "@/components/shell";
import { Button, ErrorNote, Field } from "@/components/ui";
import { LanguageSwitch, useI18n } from "@/lib/i18n";
import { emptyPokemonSearch } from "@/lib/pokopia/types";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

function LoginPage() {
  const { user, isPending } = useCurrentUserState();
  const [mode, setMode] = useState<"sign-in" | "create">("sign-in");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const { m } = useI18n();

  if (isPending) return <LoadingScreen label={m.common.checkingSession} />;
  if (user) return <Navigate to="/" search={emptyPokemonSearch} />;

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    if (!email.trim() || password.length < 8) {
      setError(m.login.invalid);
      return;
    }
    if (mode === "create" && !name.trim()) {
      setError(m.login.needName);
      return;
    }
    setPending(true);
    try {
      const result =
        mode === "create"
          ? await authClient.signUp.email({
              name: name.trim(),
              email: email.trim(),
              password,
              callbackURL: "/",
            })
          : await authClient.signIn.email({
              email: email.trim(),
              password,
              callbackURL: "/",
            });
      if (result.error) {
        setError(result.error.message || m.login.failedCheck);
        setPending(false);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : m.login.failed);
      setPending(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-paper px-4 py-10 text-ink">
      <div className="w-full max-w-md rounded-xl bg-card p-6 shadow-card sm:p-8">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-wide text-moss uppercase">{m.brand.kicker}</p>
            <h1 className="mt-1 text-4xl">{m.brand.title}</h1>
          </div>
          <LanguageSwitch />
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted">{m.login.intro}</p>
        <form className="mt-6 space-y-3" onSubmit={onSubmit}>
          {mode === "create" ? (
            <Field label={m.common.name}>
              <input className="control" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" />
            </Field>
          ) : null}
          <Field label={m.login.email}>
            <input className="control" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" />
          </Field>
          <Field label={m.login.password} hint={m.login.passwordHint}>
            <input className="control" type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete={mode === "create" ? "new-password" : "current-password"} />
          </Field>
          {error ? <ErrorNote>{error}</ErrorNote> : null}
          <Button type="submit" className="w-full" disabled={pending}>
            {pending ? m.common.pleaseWait : mode === "create" ? m.login.create : m.login.signIn}
          </Button>
        </form>
        <button
          type="button"
          className="mt-3 text-sm font-semibold text-moss"
          onClick={() => {
            setMode(mode === "create" ? "sign-in" : "create");
            setError(null);
          }}
        >
          {mode === "create" ? m.login.haveAccount : m.login.newHere}
        </button>
        <div className="my-5 h-px bg-line" />
        <div className="space-y-2">
          {GROK_PROVIDERS.map((provider) => (
            <Button
              key={provider.providerId}
              type="button"
              variant="secondary"
              className="w-full"
              onClick={() => signIn(provider.providerId, { callbackURL: "/" })}
            >
              {m.login.continueWith(provider.label)}
            </Button>
          ))}
        </div>
      </div>
    </main>
  );
}
