"use client"

import StreamProvider from '@/app/components/stream-provider';
import { useSearchParams, useParams, useRouter } from 'next/navigation';
import React, { useState, useEffect } from "react";
import { StreamTheme } from "@stream-io/video-react-sdk";
import MeetingRoom from "@/app/components/meeting-room";

const MeetingPage = () => {
  const searchParams = useSearchParams();
  const params = useParams();
  const router = useRouter();
  
  const name = searchParams.get('name') || 'Anonymous';
  const callId = params.id;
  
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [error, setError] = useState(null);

  const handleLeave = () => {
  router.push("/");
};

  useEffect(() => {
    setUser({
      id: name.toLowerCase().replace(/\s+/g, "-"),
      name,
    });
  }, [name]);

  useEffect(() => {
    if (!user) return;

    fetch("/api/token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: user.id }),
      
    }).then((res) => res.json())
      .then((data) => {
        if (data.token) setToken(data.token);
        else setError("No token returned");
      })
      .catch((err) => setError(err.message));
  }, [user]);

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-gray-900">
        <div className="max-w-md w-full mx-4">
          <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-8 text-center">
            <div className="mb-4 inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/20">
              <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4v2m0-10a8 8 0 110 16 8 8 0 010-16z" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-white mb-2">Connection Error</h2>
            <p className="text-red-300 mb-6 text-sm">{error}</p>
            <button
              onClick={() => router.push("/")}
              className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!token || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-gray-900">
        <div className="text-center">
          <div className="mb-6 inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-500/20 border-2 border-blue-500">
            <div className="w-12 h-12 rounded-full border-4 border-gray-700 border-t-blue-500 animate-spin"></div>
          </div>
          <h2 className="text-2xl font-semibold text-white mb-2">Preparing Meeting</h2>
          <p className="text-gray-400">Connecting and authenticating...</p>
        </div>
      </div>
    )
  }
 


  return <StreamProvider user={user} token={token}>
    <StreamTheme >
      <MeetingRoom callId={callId} onLeave={handleLeave} userId={user.id} />
   </StreamTheme>
 </StreamProvider>
}

export default MeetingPage
