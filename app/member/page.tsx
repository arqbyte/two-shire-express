
"use client";

import { useEffect, useState } from "react";
import { auth } from "@/app/firebase";
import { onAuthStateChanged, signOut, type User } from "firebase/auth";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
        setLoading(false);
      } else {
        router.replace("/login");
      }
    });

    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    setLoggingOut(true);

    try {
      await signOut(auth);
      router.push("/");
    } catch (error) {
      console.error("Logout failed:", error);
      setLoggingOut(false);
    }
  };

  if (loading || !user) {
    return (
      <main className="mx-auto my-16 max-w-md px-6">
        <div className="rounded-2xl bg-card p-8 text-center">
          <p className="text-muted">Loading your account...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto my-16 w-full max-w-2xl px-6">
      <section className="rounded-2xl bg-card p-8 shadow-sm md:p-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">
            Welcome to your Dashboard
          </h1>

          <p className="mt-3 text-muted">
            Welcome back, {user.email}.
          </p>
        </div>

        <div className="rounded-xl bg-background p-5">
          <h2 className="text-xl font-semibold">
            Your Account
          </h2>

          <p className="mt-2 text-sm text-muted">
            You are logged in and have access to the members area
            of The Two Shires Express.
          </p>

          <p className="mt-4 text-sm">
            <span className="font-medium">Email:</span>{" "}
            {user.email}
          </p>
        </div>

        <div className="rounded-xl bg-background p-5 mt-5">
          <h2 className="text-xl font-semibold">
            Your Free Ticket
          </h2>

          <p className="mt-2 text-sm text-muted">
            This is a one time free ticket for your new account. It can be used on any of our stations.
          </p>

          <p className="mt-4 text-sm">
            <span className="font-medium">Ticket ID:</span>{" "}
            7YHI7JYIJ
          </p>
        </div>
        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="mt-8 w-full rounded-lg bg-primary px-5 py-3 font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loggingOut ? "Logging out..." : "Log Out"}
        </button>
      </section>
    </main>
  );
}
