"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import Image from "next/image";

export default function Home() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-500 text-lg">Loading...</p>
      </main>
    );
  }

  if (session) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center gap-4 w-80">
          <Image
            src={session.user?.image!}
            alt="Profile Picture"
            width={80}
            height={80}
            className="rounded-full"
          />
          <h1 className="text-xl font-bold text-gray-800">{session.user?.name}</h1>
          <p className="text-gray-500 text-sm">{session.user?.email}</p>
          <button
            onClick={() => signOut()}
            className="mt-4 w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition"
          >
            Sign Out
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center gap-4 w-80">
        <h1 className="text-2xl font-bold text-gray-800">Welcome</h1>
        <p className="text-gray-500 text-sm">Sign in to continue</p>
        <button
          onClick={() => signIn("google")}
          className="mt-4 w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition"
        >
          Sign in with Google
        </button>
      </div>
    </main>
  );
}