'use client';

import { useEffect, useRef } from "react";

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const targetRate = 1 / 7;
    
    const setPlaybackRate = () => {
      if (video.playbackRate !== targetRate) {
        video.playbackRate = targetRate;
      }
    };

    // Set on multiple events to ensure it's always slow
    const events = ['loadeddata', 'canplay', 'playing', 'ratechange', 'play'];
    events.forEach(event => {
      video.addEventListener(event, setPlaybackRate);
    });

    // Also set it immediately if video is already loaded
    if (video.readyState >= 2) {
      setPlaybackRate();
    }

    // Monitor and reset playback rate periodically to ensure it stays slow
    const interval = setInterval(() => {
      if (video.playbackRate !== targetRate) {
        video.playbackRate = targetRate;
      }
    }, 100);

    return () => {
      events.forEach(event => {
        video.removeEventListener(event, setPlaybackRate);
      });
      clearInterval(interval);
    };
  }, []);


  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white font-sans p-8">
      <img src="/rabbit.png" className="fixed top-4 right-4 w-16 h-16 rounded-full z-10" alt="Rabbit Logo" />
      <h1 className="mb-4 text-4xl font-bold text-zinc-900">
        Rabbit Hole
      </h1>

      <video
        ref={videoRef}
        src="/RabbitHole.mp4"
        width={1000}
        height={750}
        className="mb-8 rounded-lg"
        autoPlay
        loop
        muted
        playsInline
        onLoadedData={(e) => {
          (e.target as HTMLVideoElement).playbackRate = 1 / 7;
        }}
        onPlay={(e) => {
          (e.target as HTMLVideoElement).playbackRate = 1 / 7;
        }}
        onRateChange={(e) => {
          const video = e.target as HTMLVideoElement;
          if (video.playbackRate !== 1 / 7) {
            video.playbackRate = 1 / 7;
          }
        }}
      />


      <p className="mb-8 text-lg text-zinc-500 text-center max-w-2xl">
        Organize and visualize your browsing paths by allowing creation of related web pages collections. Whether you're researching, planning a trip, or just exploring, Rabbit Hole makes it easy to track your journey!
      </p>

      <p className="mb-8 text-lg text-zinc-500 text-center max-w-2xl">
        Take advantage of all Rabbit Hole has to offer with building relationships with websites, note taking, tab management, and having the ability to oversee the whole  rabbit hole you have dug up!
      </p>
      
       <div className="flex space-x-4">
        <a
          href="https://chromewebstore.google.com/detail/rabbit-hole/ioncdpmmlcegncggljkekjchnniflnai" // Replace with actual Chrome Web Store URL
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Download on Chrome
        </a>
      </div>
      <div className="mt-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Coming Soon</h2>
        <p className="text-lg text-zinc-500 max-w-2xl mx-auto">
          Be first in line for new features such as collaboration with peers and friends to sharing your Rabbit Hole with the World.
        </p>

        <a
          href="https://preview.mailerlite.io/forms/2036204/176503900546794662/share"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 px-8 py-4 border-2 border-purple-500 text-purple-600 rounded-full hover:bg-purple-500 hover:text-white transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 inline-block"
        >
          📧 Join Our Newsletter
        </a>

      </div>

      
    </div>
  );
}
