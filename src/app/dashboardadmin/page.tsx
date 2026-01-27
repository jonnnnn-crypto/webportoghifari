"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState<'certifications' | 'hallOfFame'>('certifications');
    const [data, setData] = useState<any>({ certifications: [], hallOfFame: [] });
    const [isLoading, setIsLoading] = useState(true);

    // Form States
    const [uploading, setUploading] = useState(false);
    const [newItem, setNewItem] = useState<any>({});
    const [file, setFile] = useState<File | null>(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const res = await fetch('/api/content');
            const json = await res.json();
            setData(json);
            setIsLoading(false);
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (type: string, id: number) => {
        if (!confirm('Are you sure?')) return;

        await fetch(`/api/content?type=${type}&id=${id}`, { method: 'DELETE' });
        fetchData();
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setUploading(true);

        try {
            let fileUrl = '';

            // Upload file if exists and needed (for certifications)
            if (activeTab === 'certifications' && file) {
                const formData = new FormData();
                formData.append('file', file);

                const uploadRes = await fetch('/api/upload', {
                    method: 'POST',
                    body: formData
                });

                if (!uploadRes.ok) {
                    throw new Error('File upload failed');
                }

                const uploadJson = await uploadRes.json();
                fileUrl = uploadJson.url;
            }

            // Submit Item
            const itemPayload = {
                ...newItem,
                ...(fileUrl && { file: fileUrl })
            };

            const res = await fetch('/api/content', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ type: activeTab, item: itemPayload })
            });

            if (!res.ok) {
                throw new Error('Failed to save item');
            }

            alert('Item added successfully!');
            setNewItem({});
            setFile(null);
            fetchData();
            // Reset form
            (e.target as HTMLFormElement).reset();

        } catch (error) {
            console.error(error);
            alert('Failed to add item. Please try again.');
        } finally {
            setUploading(false);
        }
    };

    if (isLoading) return <div className="p-10 text-white">Loading...</div>;

    return (
        <div className="min-h-screen bg-black text-white p-8">
            <div className="max-w-6xl mx-auto">
                <header className="flex justify-between items-center mb-12 border-b border-white/10 pb-6">
                    <h1 className="text-3xl font-syne font-bold uppercase">Admin Dashboard</h1>
                    <div className="flex gap-4">
                        <Link href="/" className="px-4 py-2 border border-white/20 rounded hover:bg-white hover:text-black transition-colors">View Site</Link>
                        {/* Logout is handled by middleware/cookie clearing, simple reload usually enough or a logout api */}
                    </div>
                </header>

                {/* Tabs */}
                <div className="flex gap-4 mb-8">
                    <button
                        onClick={() => setActiveTab('certifications')}
                        className={`px-6 py-3 rounded-t-lg font-space uppercase tracking-wider ${activeTab === 'certifications' ? 'bg-accent text-black' : 'bg-neutral-900 border border-white/10'}`}
                    >
                        Startups & Bug Bounties
                    </button>
                    <button
                        onClick={() => setActiveTab('hallOfFame')}
                        className={`px-6 py-3 rounded-t-lg font-space uppercase tracking-wider ${activeTab === 'hallOfFame' ? 'bg-accent text-black' : 'bg-neutral-900 border border-white/10'}`}
                    >
                        Hall of Fame
                    </button>
                </div>

                {/* Content Area */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* List */}
                    <div className="lg:col-span-2 space-y-4">
                        {data[activeTab]?.map((item: any) => (
                            <div key={item.id} className="p-6 bg-neutral-900/50 border border-white/10 rounded flex justify-between items-center">
                                <div>
                                    <h3 className="font-bold text-xl mb-1">{item.title || item.name}</h3>
                                    <p className="text-sm text-white/50">{item.file || item.url}</p>
                                </div>
                                <button
                                    onClick={() => handleDelete(activeTab, item.id)}
                                    className="text-red-500 hover:text-red-400 font-space text-sm uppercase"
                                >
                                    Delete
                                </button>
                            </div>
                        ))}
                        {data[activeTab]?.length === 0 && <p className="text-white/40 italic">No items found.</p>}
                    </div>

                    {/* Add New Form */}
                    <div className="lg:col-span-1">
                        <div className="bg-neutral-900 border border-white/10 p-6 rounded sticky top-8">
                            <h3 className="font-syne font-bold uppercase text-xl mb-6">Add New {activeTab === 'certifications' ? 'Certificate' : 'Entry'}</h3>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                {activeTab === 'certifications' && (
                                    <>
                                        <input
                                            type="text"
                                            placeholder="Title (e.g. Google VRP)"
                                            className="w-full p-3 bg-black border border-white/20 rounded text-white"
                                            onChange={e => setNewItem({ ...newItem, title: e.target.value })}
                                            required
                                        />
                                        <select
                                            className="w-full p-3 bg-black border border-white/20 rounded text-white"
                                            onChange={e => setNewItem({ ...newItem, type: e.target.value })}
                                            required
                                        >
                                            <option value="">Select Type</option>
                                            <option value="PDF">PDF Document</option>
                                            <option value="Image">Image</option>
                                        </select>
                                        <input
                                            type="text"
                                            placeholder="Date (e.g. 2024)"
                                            className="w-full p-3 bg-black border border-white/20 rounded text-white"
                                            onChange={e => setNewItem({ ...newItem, date: e.target.value })}
                                            required
                                        />
                                        <div className="border border-dashed border-white/30 p-4 rounded text-center">
                                            <p className="text-sm mb-2 text-white/60">Upload Certificate File</p>
                                            <input type="file" onChange={handleFileChange} required />
                                        </div>
                                    </>
                                )}

                                {activeTab === 'hallOfFame' && (
                                    <>
                                        <input
                                            type="text"
                                            placeholder="Organization Name"
                                            className="w-full p-3 bg-black border border-white/20 rounded text-white"
                                            onChange={e => setNewItem({ ...newItem, name: e.target.value })}
                                            required
                                        />
                                        <input
                                            type="url"
                                            placeholder="Acknowledgement URL"
                                            className="w-full p-3 bg-black border border-white/20 rounded text-white"
                                            onChange={e => setNewItem({ ...newItem, url: e.target.value })}
                                            required
                                        />
                                    </>
                                )}

                                <button
                                    type="submit"
                                    disabled={uploading}
                                    className="w-full py-3 bg-white text-black font-bold uppercase hover:bg-accent transition-colors rounded disabled:opacity-50"
                                >
                                    {uploading ? 'Processsing...' : 'Add Item'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
