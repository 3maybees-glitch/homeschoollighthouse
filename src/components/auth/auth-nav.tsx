"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";

type AuthNavState = {
  email?: string;
  hasAuthConfig: boolean;
  ready: boolean;
};

export function AuthNav() {
  const [state, setState] = useState<AuthNavState>({ hasAuthConfig: false, ready: false });

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) {
      setState({ hasAuthConfig: false, ready: true });
      return;
    }

    let cancelled = false;

    supabase.auth.getUser().then(({ data: { user } }) => {
      if (cancelled) return;
      setState({
        hasAuthConfig: true,
        ready: true,
        email: user?.email ?? undefined,
      });
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setState({
        hasAuthConfig: true,
        ready: true,
        email: session?.user?.email ?? undefined,
      });
    });

    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, []);

  if (!state.ready) {
    return <div className="hidden h-9 w-28 md:block" aria-hidden />;
  }

  if (state.email) {
    return (
      <div className="hidden items-center gap-3 md:flex">
        <span className="max-w-[12rem] truncate text-sm text-slate-600">{state.email}</span>
        {state.hasAuthConfig ? (
          <form action="/auth/signout" method="post">
            <Button type="submit" variant="outline" size="sm">
              Sign Out
            </Button>
          </form>
        ) : null}
      </div>
    );
  }

  if (!state.hasAuthConfig) return null;

  return (
    <div className="hidden items-center gap-3 md:flex">
      <Link href="/login" className="text-sm font-medium text-slate-700 hover:text-amber-700">
        Sign In
      </Link>
      <Button asChild size="sm" variant="outline">
        <Link href="/signup">Sign Up</Link>
      </Button>
    </div>
  );
}