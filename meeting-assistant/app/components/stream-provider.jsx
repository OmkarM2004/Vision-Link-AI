"use client";

import { StreamVideo, StreamVideoClient } from "@stream-io/video-react-sdk";
import { useEffect, useState } from "react";

const apiKey = process.env.NEXT_PUBLIC_STREAM_API_KEY;

export default function StreamProvider({ children, user, token }) {
  const [client, setClient] = useState(null);

  useEffect(() => {
    if (!user || !token) return;

    const videoClient = new StreamVideoClient({
      apiKey,
      user,
      token,
    });

    setClient(videoClient);

    return () => {
      videoClient.disconnectUser();
    };
  }, [user, token]);

  if (!client) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-gray-900">
        <div className="text-center">
          <div className="mb-4 inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-500/20 border-2 border-blue-500">
            <div className="w-10 h-10 rounded-full border-4 border-gray-700 border-t-blue-500 animate-spin"></div>
          </div>
          <p className="text-white text-lg font-semibold">
            Connecting to meeting...
          </p>
        </div>
      </div>
    );
  }

  return (
    <StreamVideo client={client}>
      {children}
    </StreamVideo>
  );
}
