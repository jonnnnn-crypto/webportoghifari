"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: 'ghifariazhar', password }),
            });

            if (res.ok) {
                router.push('/dashboardadmin');
                router.refresh();
            } else {
                setError('Invalid password');
            }
        } catch (err) {
            setError('An error occurred');
        }
    };

    return (
        <div className="min-h-screen bg-black text-white flex justify-center items-center p-4">
            <div className="w-full max-w-md p-8 border border-white/10 rounded-xl bg-neutral-900/50 backdrop-blur-md">
                <h1 className="text-3xl font-syne font-bold uppercase mb-8 text-center">Admin Access</h1>

                <form onSubmit={handleLogin} className="flex flex-col gap-6">
                    <div>
                        <label className="block text-sm font-space uppercase tracking-wider text-white/60 mb-2">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full p-4 bg-black/50 border border-white/20 rounded-lg text-white focus:outline-none focus:border-accent transition-colors"
                            placeholder="Enter password..."
                        />
                    </div>

                    {error && <p className="text-red-500 text-sm font-space">{error}</p>}

                    <button
                        type="submit"
                        className="w-full py-4 bg-white text-black font-syne font-bold uppercase hover:bg-accent transition-colors rounded-lg"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}
