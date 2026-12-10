"use client"

import { useEffect, useState } from "react";
import { auth } from "@/app/firebase"
import { createUserWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
import { useRouter } from "next/navigation";

export default function Register() {
    const [user, setUser] = useState<any>(null);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null> (null);
    const router = useRouter();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                router.push("/account")
            } else {
                router.push("/register")
            }
        });

        return () => unsubscribe();
    }, [router]);

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null)
        try {
            await createUserWithEmailAndPassword(auth, email, password);
            router.push("/account");

        } catch (err: any) {
            setError(err.message)
        }
    }

    return (
        <div>
            <h1>Login Page</h1>

                  <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <p>{error}</p>

                <button onClick={handleSignup}>
                    Sign Up
                </button>
        </div>
    )
}