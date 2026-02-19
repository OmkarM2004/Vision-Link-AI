"use client";

import { useEffect, useState, useRef } from "react";
import { useCall } from "@stream-io/video-react-sdk";

export function TranscriptPanel() {
  const call = useCall();
  const [transcripts, setTranscripts] = useState([]);
  const transcriptEndRef = useRef(null);

  // Auto-scroll to bottom when transcript updates
  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [transcripts]);

  useEffect(() => {
    if (!call) {
      console.log("⚠️ Call not ready yet");
      return;
    }

    console.log("🎙 Listening for closed captions...");

    const handleClosedCaption = (event) => {
      if (!event?.closed_caption) return;

      const caption = event.closed_caption;

      const newTranscript = {
        text: caption.text || "",
        speaker:
          caption.user?.name ||
          caption.user?.id ||
          "Unknown",
        timestamp: caption.start_time
          ? new Date(caption.start_time).toLocaleTimeString()
          : new Date().toLocaleTimeString(),
      };

      setTranscripts((prev) => [...prev, newTranscript]);
    };

    // Subscribe to caption events
    call.on("call.closed_caption", handleClosedCaption);

    // Cleanup on unmount
    return () => {
      console.log("🧹 Cleaning up caption listener");
      call.off("call.closed_caption", handleClosedCaption);
    };
  }, [call]);

  return (
    <div className="h-full flex flex-col">
      
      {/* Header */}
      <div className="px-6 py-5 border-b border-gray-700 bg-linear-to-r from-gray-800 to-gray-750">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white">
              Live Transcript
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">
              {transcripts.length}{" "}
              {transcripts.length === 1 ? "message" : "messages"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-xs text-green-500 font-medium">
              Live
            </span>
          </div>
        </div>
      </div>

      {/* Transcript List */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3 bg-gray-850">
        {transcripts.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-4">
            <p className="text-gray-400">
              Start speaking to see live transcription...
            </p>
          </div>
        ) : (
          <>
            {transcripts.map((transcript, idx) => (
              <div
                key={idx}
                className="bg-gray-700 rounded-xl p-4 shadow-md border border-gray-600"
              >
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-blue-400 text-sm">
                    {transcript.speaker}
                  </span>
                  <span className="text-xs text-gray-400">
                    {transcript.timestamp}
                  </span>
                </div>
                <p className="text-gray-100 text-sm leading-relaxed">
                  {transcript.text}
                </p>
              </div>
            ))}
            <div ref={transcriptEndRef} />
          </>
        )}
      </div>
    </div>
  );
}

export default TranscriptPanel;
