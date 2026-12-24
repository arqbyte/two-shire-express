"use client"

import { useEffect, useState } from "react";
import { auth } from "@/app/firebase"
import { createUserWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
import { useRouter } from "next/navigation";
import Link from "next/link";


export default function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const router = useRouter();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                router.push("/member");
            } else {
                router.push("/register");
            }
        });

        return () => unsubscribe();
    }, [router]);

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null)
        setLoading(true);

        try {
            await createUserWithEmailAndPassword(auth, email, password);
            router.push("/member");

        } catch (err: any) {
            setError(err.message)
            setLoading(false);
        }
    }

    return (
        <main className="mx-auto my-16 w-full max-w-md px-6">
            <section className="rounded-2xl bg-card p-8 shadow-sm">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold">
                        Get Started
                    </h1>

                    <p className="mt-2 text-muted">
                        Register to access your Two Shires Express account.
                    </p>
                </div>

                <form onSubmit={handleSignup} className="space-y-5">
                    <div>
                        <label
                            htmlFor="email"
                            className="mb-2 block text-sm font-medium"
                        >
                            Email Address
                        </label>

                        <input
                            id="email"
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            autoComplete="email"
                            className="w-full rounded-lg border border-border bg-background px-4 py-3  focus:ring-2 focus:ring-primary"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className="mb-2 block text-sm font-medium"
                        >
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            autoComplete="current-password"
                            className="w-full rounded-lg border border-border bg-background px-4 py-3  focus:ring-2 focus:ring-primary"
                        />
                    </div>

                    {error && (
                        <p role="alert" className="text-sm text-red-500">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-primary px-5 py-3 font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading ? "Logging in..." : "Register"}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-muted">
                    Already a member?{" "}
                    <Link
                        href="/login"
                        className="font-medium text-primary underline"
                    >
                        Login here
                    </Link>
                </p>
            </section>
        </main>
    )
}