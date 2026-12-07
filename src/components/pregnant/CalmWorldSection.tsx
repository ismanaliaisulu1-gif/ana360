import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getTheme } from '../../utils/themeHelper';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Clock,
  Heart,
  Moon,
  Sparkles,
  ShieldAlert,
} from 'lucide-react';
import { AudioTrack, AudioCategory } from '../../types';
import babyMoonImg from '../../assets/images/cute_baby_moon_1793723965077.jpg';

export const CalmWorldSection: React.FC = () => {
  const {
    audioTracks,
    activeTrack,
    isPlayingAudio,
    audioVolume,
    sleepTimerMinutes,
    playTrack,
    toggleAudioPlay,
    setAudioVolume,
    setSleepTimer,
    toggleFavoriteTrack,
    theme,
    language,
  } = useApp();

  const colors = getTheme(theme);
  const isPink = theme === 'pink';

  const [selectedCategory, setSelectedCategory] = useState<AudioCategory | 'all'>('all');

  const categories: { id: AudioCategory | 'all'; labelKk: string; labelRu: string; icon: string }[] = [
    { id: 'all', labelKk: 'Барлығы', labelRu: 'Все треки', icon: '✨' },
    { id: 'sleep', labelKk: 'Тәтті ұйқы', labelRu: 'Сладкий сон', icon: '🌙' },
    { id: 'nature', labelKk: 'Табиғат үні', labelRu: 'Звуки природы', icon: '🌧️' },
    { id: 'rest', labelKk: 'Жайлы демалыс', labelRu: 'Уютный отдых', icon: '☕' },
    { id: 'baby', labelKk: 'Сәбиме әуен', labelRu: 'Мелодии для малыша', icon: '🧸' },
  ];

  const filteredTracks = selectedCategory === 'all'
    ? audioTracks
    : audioTracks.filter((t) => t.category === selectedCategory);

  const timerOptions = [
    { min: null, label: language === 'kk' ? 'Өшірулі' : 'Откл.' },
    { min: 5, label: '5 мин' },
    { min: 15, label: '15 мин' },
    { min: 30, label: '30 мин' },
    { min: 60, label: '60 мин' },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* 1. Header Banner (Moon, Cloud, Stars Atmosphere) */}
      <section
        className="rounded-[24px] p-6 sm:p-8 border shadow-sm transition-all relative overflow-hidden"
        style={{
          backgroundColor: '#FFFFFF',
          borderColor: colors.border,
        }}
      >
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl text-center md:text-left">
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-black shadow-2xs border"
              style={{
                backgroundColor: colors.badgeBg,
                borderColor: colors.border,
                color: colors.primary,
              }}
            >
              <Moon className="w-3.5 h-3.5 fill-current" />
              <span>{language === 'kk' ? 'Тегін релаксация плеері' : 'Бесплатный плеер релаксации'}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight" style={{ color: colors.text }}>
              {language === 'kk' ? 'Өзіңе тыныштық сыйла 🌙' : 'Подари себе умиротворение 🌙'}
            </h2>

            <p className="text-sm sm:text-base leading-relaxed font-medium" style={{ color: colors.muted }}>
              {language === 'kk'
                ? 'Өзіңе ұнайтын әуенді таңда да, жайғасып демал. Web Audio арқылы нақты уақытта синтезделетін жайлы табиғат пен фортепиано үні жүйке жүйесін тыныштандырады.'
                : 'Выбери любимый звук и просто отдохни. Живое звучание дождя, океана и колыбельных дарит покой и глубокий сон.'}
            </p>
          </div>

          {/* Baby Moon Illustration with Stars */}
          <div className="relative shrink-0 w-40 h-40 sm:w-48 sm:h-48 rounded-[24px] overflow-hidden shadow-md border-4 border-white animate-cloud-pulse">
            <img
              src={babyMoonImg}
              alt="Сүйкімді сәби ай үстінде"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />
            <div className="absolute bottom-2.5 left-2.5 right-2.5 text-center text-white text-[10px] font-extrabold backdrop-blur-xs bg-black/30 rounded-[12px] py-1">
              {isPlayingAudio ? '✨ Әуен ойнап жатыр...' : '🌙 Демалуға дайын'}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Now Playing Big Interactive Card */}
      {activeTrack && (
        <section
          className="rounded-[24px] bg-white p-6 sm:p-8 border shadow-sm space-y-6"
          style={{ borderColor: colors.border }}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div
                className="w-18 h-18 rounded-[20px] flex items-center justify-center text-3xl shadow-sm text-white"
                style={{ backgroundColor: colors.primary }}
              >
                {activeTrack.soundType === 'rain'
                  ? '🌧️'
                  : activeTrack.soundType === 'ocean'
                  ? '🌊'
                  : activeTrack.soundType === 'forest'
                  ? '🌲'
                  : activeTrack.soundType === 'harp'
                  ? '🪕'
                  : activeTrack.soundType === 'piano'
                  ? '🎹'
                  : '👶'}
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider" style={{ color: colors.primary }}>
                  {categories.find((c) => c.id === activeTrack.category)?.labelKk || 'Әуен'}
                </span>
                <h3 className="text-xl sm:text-2xl font-black mt-0.5" style={{ color: colors.text }}>
                  {activeTrack.title}
                </h3>
                <p className="text-xs sm:text-sm font-medium" style={{ color: colors.muted }}>
                  {activeTrack.subtitle}
                </p>
              </div>
            </div>

            {/* Big Play/Pause Button */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => toggleFavoriteTrack(activeTrack.id)}
                className="p-3.5 rounded-[16px] border transition-colors cursor-pointer hover:scale-105"
                style={{
                  borderColor: colors.border,
                  backgroundColor: activeTrack.isFavorite ? colors.badgeBg : '#FFFFFF',
                  color: activeTrack.isFavorite ? '#E11D48' : colors.muted,
                }}
              >
                <Heart className={`w-5 h-5 ${activeTrack.isFavorite ? 'fill-rose-500' : ''}`} />
              </button>

              <button
                onClick={toggleAudioPlay}
                className="w-16 h-16 sm:w-18 sm:h-18 rounded-[20px] text-white flex items-center justify-center shadow-lg transition-all hover:scale-105 cursor-pointer active:scale-95"
                style={{ backgroundColor: colors.primary }}
              >
                {isPlayingAudio ? (
                  <Pause className="w-8 h-8 fill-white" />
                ) : (
                  <Play className="w-8 h-8 fill-white translate-x-0.5" />
                )}
              </button>
            </div>
          </div>

          {/* Volume & Sleep Timer Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t" style={{ borderColor: colors.decor }}>
            {/* Volume Control */}
            <div
              className="flex items-center gap-3 p-4 rounded-[16px] border"
              style={{ backgroundColor: colors.decorLight, borderColor: colors.decor }}
            >
              <button
                onClick={() => setAudioVolume(audioVolume === 0 ? 0.7 : 0)}
                className="hover:opacity-80 cursor-pointer"
                style={{ color: colors.primary }}
              >
                {audioVolume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={audioVolume}
                onChange={(e) => setAudioVolume(parseFloat(e.target.value))}
                className="w-full cursor-pointer"
                style={{ accentColor: colors.primary }}
              />
              <span className="text-xs font-extrabold w-10 text-right" style={{ color: colors.text }}>
                {Math.round(audioVolume * 100)}%
              </span>
            </div>

            {/* Sleep Timer */}
            <div
              className="flex items-center justify-between p-4 rounded-[16px] border"
              style={{ backgroundColor: colors.decorLight, borderColor: colors.decor }}
            >
              <div className="flex items-center gap-2 text-xs font-bold" style={{ color: colors.text }}>
                <Clock className="w-4 h-4" style={{ color: colors.primary }} />
                <span>{language === 'kk' ? 'Ұйқы таймері:' : 'Таймер сна:'}</span>
              </div>
              <div className="flex gap-1.5">
                {timerOptions.map((opt, i) => {
                  const isActive = sleepTimerMinutes === opt.min;
                  return (
                    <button
                      key={i}
                      onClick={() => setSleepTimer(opt.min)}
                      className="px-2.5 py-1 rounded-[10px] text-xs font-bold transition-all cursor-pointer border"
                      style={{
                        backgroundColor: isActive ? colors.primary : '#FFFFFF',
                        color: isActive ? '#FFFFFF' : colors.text,
                        borderColor: colors.border,
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. Category Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-[16px] text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap border"
              style={{
                backgroundColor: isActive ? colors.primary : '#FFFFFF',
                color: isActive ? '#FFFFFF' : colors.text,
                borderColor: colors.border,
              }}
            >
              <span>{cat.icon}</span>
              <span>{language === 'kk' ? cat.labelKk : cat.labelRu}</span>
            </button>
          );
        })}
      </div>

      {/* 4. Tracks Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredTracks.map((track) => {
          const isSelected = activeTrack?.id === track.id;
          const isCurrentlyPlaying = isSelected && isPlayingAudio;

          return (
            <div
              key={track.id}
              onClick={() => {
                if (isSelected) {
                  toggleAudioPlay();
                } else {
                  playTrack(track);
                }
              }}
              className="p-6 rounded-[24px] bg-white border shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
              style={{
                borderColor: isSelected ? colors.primary : colors.border,
                backgroundColor: isSelected ? colors.decorLight : '#FFFFFF',
              }}
            >
              <div>
                <div className="flex items-start justify-between mb-3">
                  <div
                    className="w-13 h-13 rounded-[16px] flex items-center justify-center text-2xl transition-transform group-hover:scale-105 shadow-2xs"
                    style={{
                      backgroundColor: isSelected ? colors.primary : colors.badgeBg,
                      color: isSelected ? '#FFFFFF' : colors.primary,
                    }}
                  >
                    {track.soundType === 'rain'
                      ? '🌧️'
                      : track.soundType === 'ocean'
                      ? '🌊'
                      : track.soundType === 'forest'
                      ? '🌲'
                      : track.soundType === 'harp'
                      ? '🪕'
                      : track.soundType === 'piano'
                      ? '🎹'
                      : '👶'}
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavoriteTrack(track.id);
                    }}
                    className="p-2 rounded-[12px] hover:bg-slate-100 cursor-pointer"
                    style={{ color: track.isFavorite ? '#E11D48' : colors.muted }}
                  >
                    <Heart className={`w-4 h-4 ${track.isFavorite ? 'fill-rose-500' : ''}`} />
                  </button>
                </div>

                <h4 className="font-extrabold text-base mb-1" style={{ color: colors.text }}>
                  {track.title}
                </h4>
                <p className="text-xs leading-relaxed line-clamp-2" style={{ color: colors.muted }}>
                  {track.subtitle}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t flex items-center justify-between text-xs" style={{ borderColor: colors.decor }}>
                <span className="font-bold" style={{ color: colors.muted }}>{track.duration}</span>
                <span
                  className="font-black flex items-center gap-1.5"
                  style={{ color: isCurrentlyPlaying ? colors.primary : colors.text }}
                >
                  {isCurrentlyPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5 fill-current" />
                      <span>{language === 'kk' ? 'Ойнап тұр' : 'Играет'}</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{language === 'kk' ? 'Тыңдау' : 'Слушать'}</span>
                    </>
                  )}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 5. Non-clinical Disclaimer */}
      <div
        className="rounded-[18px] p-4 text-xs flex items-center gap-3 border"
        style={{ backgroundColor: colors.decorLight, borderColor: colors.decor, color: colors.muted }}
      >
        <ShieldAlert className="w-4 h-4 shrink-0" style={{ color: colors.primary }} />
        <p>
          {language === 'kk'
            ? 'Ақпараттық ескерту: «Тыныштық әлемі» аудио жазбалары жүкті әйелге демалуға және жағымды көңіл күй сыйлауға арналған. Бұл медициналық емдеудің орнын баспайды.'
            : 'Примечание: Аудиозаписи «Мира спокойствия» предназначены для релаксации и эмоционального комфорта.'}
        </p>
      </div>
    </div>
  );
};
