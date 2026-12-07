import React from 'react';
import { useApp } from '../../context/AppContext';
import { Play, Pause, Volume2, Moon, Music, X } from 'lucide-react';

export const MiniAudioPlayer: React.FC = () => {
  const {
    activeTrack,
    isPlayingAudio,
    toggleAudioPlay,
    pauseTrack,
    audioVolume,
    setAudioVolume,
    sleepTimerMinutes,
    theme,
    language,
  } = useApp();

  if (!activeTrack) return null;

  const isPink = theme === 'pink';

  return (
    <div className="fixed bottom-4 left-4 z-40 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="bg-white/95 backdrop-blur-md rounded-2xl p-3 border border-slate-200/90 shadow-xl flex items-center gap-3 max-w-sm ring-1 ring-slate-900/5">
        {/* Animated Sound Icon */}
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0 ${
            isPlayingAudio
              ? isPink
                ? 'bg-rose-100 text-rose-700 animate-pulse'
                : 'bg-sky-100 text-sky-700 animate-pulse'
              : 'bg-slate-100 text-slate-500'
          }`}
        >
          {isPlayingAudio ? '🎵' : '💤'}
        </div>

        {/* Track Info */}
        <div className="min-w-0 flex-1">
          <p className="text-xs font-extrabold text-slate-800 truncate">
            {activeTrack.title}
          </p>
          <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
            <span className="truncate">{activeTrack.subtitle}</span>
            {sleepTimerMinutes !== null && (
              <span className="text-rose-600 font-bold shrink-0">
                • {sleepTimerMinutes}м қалды
              </span>
            )}
          </div>
        </div>

        {/* Play/Pause Button */}
        <button
          onClick={toggleAudioPlay}
          className={`w-8 h-8 rounded-xl flex items-center justify-center text-white shrink-0 cursor-pointer shadow-xs transition-transform hover:scale-105 ${
            isPink ? 'bg-rose-500 hover:bg-rose-600' : 'bg-sky-500 hover:bg-sky-600'
          }`}
        >
          {isPlayingAudio ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
        </button>

        {/* Volume Slider Mini */}
        <div className="hidden sm:flex items-center gap-1 shrink-0">
          <Volume2 className="w-3.5 h-3.5 text-slate-400" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={audioVolume}
            onChange={(e) => setAudioVolume(parseFloat(e.target.value))}
            className="w-14 accent-rose-500"
          />
        </div>

        {/* Close Mini Player */}
        <button
          onClick={pauseTrack}
          className="text-slate-400 hover:text-slate-600 p-1"
          title="Тоқтату"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
