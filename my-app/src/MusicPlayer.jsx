import { useState, useRef, useEffect } from 'react';

const TRACKS = [
  {
    id: 'cant-help-falling-in-love',
    title: "Can't Help Falling in Love",
    artist: 'Your Music',
    src: '/Elvis.mp3',
    cover: '/E2.jpg',
  },
  {
    id: 'cant-take-my-eyes-off-you',
    title: "Can't Take My Eyes Off You",
    artist: 'Your Music',
    src: '/Eyes.mp3',
    cover: '/E3.jpg',
  },
  // Add your 3rd track here when ready, e.g.:
  // {
  //   id: 'track-3',
  //   title: 'Track Three',
  //   artist: 'Your Music',
  //   src: '/track-3.mp3',
  //   cover: '/E4.jpg',
  // },
];

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export default function MusicPlayer({ onClose }) {
  const audioRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const currentTrack = TRACKS[currentIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.load();
    setCurrentTime(0);
    setDuration(0);

    if (isPlaying) {
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    }
  }, [currentIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const handleSeek = (event) => {
    const nextTime = Number(event.target.value);
    setCurrentTime(nextTime);
    if (audioRef.current) {
      audioRef.current.currentTime = nextTime;
    }
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <section className="music-player" aria-label="Your Music">
      <audio
        ref={audioRef}
        src={currentTrack.src}
        preload="metadata"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onEnded={handleNext}
      />

      <div className="music-header">
        <span className="music-count">
          {currentIndex + 1} / {TRACKS.length}
        </span>
      </div>

      <div className="music-now-playing">
        <img
          src={currentTrack.cover}
          alt={currentTrack.title}
          className="music-cover"
        />
        <div className="music-meta">
          <div className="music-title">{currentTrack.title}</div>
          <div className="music-artist">{currentTrack.artist}</div>
        </div>
        <button
          type="button"
          className="music-play-btn"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Παύση μουσικής' : 'Αναπαραγωγή μουσικής'}
        >
          {isPlaying ? '❚❚' : '▶'}
        </button>
      </div>

      <div className="music-scrubber">
        <span className="music-time">{formatTime(currentTime)}</span>
        <input
          type="range"
          min={0}
          max={duration || 0}
          step="0.1"
          value={currentTime}
          onChange={handleSeek}
          aria-label="Πρόοδος τραγουδιού"
          className="music-slider"
          style={{ '--progress': `${progressPercent}%` }}
        />
        <span className="music-time">{formatTime(duration)}</span>
      </div>

      <div className="music-controls">
        <button
          type="button"
          className="music-step-btn"
          onClick={handlePrev}
          aria-label="Προηγούμενο τραγούδι"
        >
          ⏮
        </button>
        <button
          type="button"
          className="music-step-btn"
          onClick={handleNext}
          aria-label="Επόμενο τραγούδι"
        >
          ⏭
        </button>
      </div>

      <ul className="music-playlist">
        {TRACKS.map((track, index) => {
          const active = index === currentIndex;
          return (
            <li key={track.id}>
              <button
                type="button"
                className={`music-track-row ${active ? 'active' : ''}`}
                onClick={() => {
                  setCurrentIndex(index);
                  setIsPlaying(true);
                }}
              >
                <span className="music-track-index">
                  {active && isPlaying ? '♪' : index + 1}
                </span>
                <span className="music-track-name">{track.title}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        className="close-letter-btn"
        onClick={onClose}
      >
        Πίσω
      </button>
    </section>
  );
}