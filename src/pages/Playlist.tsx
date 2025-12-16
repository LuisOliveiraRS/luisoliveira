import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Play, Pause, Music, Clock, Heart, Volume2, SkipBack, SkipForward, Shuffle, Repeat } from "lucide-react";
import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useScrollAnimation, animationVariants } from "@/hooks/useScrollAnimation";

const playlist = [
  {
    id: 1,
    title: "Lofi Study Beats",
    artist: "ChillHop Music",
    duration: "3:45",
    cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop",
    genre: "Lo-Fi",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: 2,
    title: "Ambient Workspace",
    artist: "Focus Flow",
    duration: "4:20",
    cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    genre: "Ambient",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: 3,
    title: "Coffee Shop Jazz",
    artist: "Jazz Cafe",
    duration: "5:12",
    cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop",
    genre: "Jazz",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  },
  {
    id: 4,
    title: "Electronic Dreams",
    artist: "Synthwave Collective",
    duration: "4:55",
    cover: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300&h=300&fit=crop",
    genre: "Electronic",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
  },
  {
    id: 5,
    title: "Acoustic Morning",
    artist: "Peaceful Strings",
    duration: "3:30",
    cover: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=300&h=300&fit=crop",
    genre: "Acoustic",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
  },
  {
    id: 6,
    title: "Night Drive",
    artist: "Retrowave FM",
    duration: "4:10",
    cover: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop",
    genre: "Synthwave",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
  },
  {
    id: 7,
    title: "Piano Meditation",
    artist: "Classical Dreams",
    duration: "6:00",
    cover: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=300&h=300&fit=crop",
    genre: "Classical",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
  },
  {
    id: 8,
    title: "Deep Focus",
    artist: "Concentration Station",
    duration: "5:45",
    cover: "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=300&h=300&fit=crop",
    genre: "Focus",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
  },
];

const Playlist = () => {
  const [currentTrack, setCurrentTrack] = useState(playlist[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState([75]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const audioRef = useRef<HTMLAudioElement>(null);
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const playTrack = (track: typeof playlist[0]) => {
    setCurrentTrack(track);
    setIsPlaying(true);
    setProgress(0);
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play();
      }
    }, 100);
  };

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const nextTrack = () => {
    const currentIndex = playlist.findIndex(t => t.id === currentTrack.id);
    const nextIndex = (currentIndex + 1) % playlist.length;
    playTrack(playlist[nextIndex]);
  };

  const prevTrack = () => {
    const currentIndex = playlist.findIndex(t => t.id === currentTrack.id);
    const prevIndex = currentIndex === 0 ? playlist.length - 1 : currentIndex - 1;
    playTrack(playlist[prevIndex]);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-card to-accent/10" />
          <div className="absolute inset-0 bg-grid opacity-20" />
          
          {/* Glow effects */}
          <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/20 rounded-full blur-[150px]" />
          <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent/20 rounded-full blur-[150px]" />

          <div className="container mx-auto px-6 relative z-10">
            <div className="text-center">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
                <Music className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">Música para Trabalhar</span>
              </span>
              <h1 className="font-display font-bold text-4xl md:text-6xl mb-6">
                Nossa{" "}
                <span className="gradient-text">Playlist</span>
              </h1>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                Uma seleção especial de músicas para acompanhar você enquanto trabalha, cria e se inspira. Relaxe e aproveite!
              </p>
            </div>
          </div>
        </section>

        {/* Player Section */}
        <section ref={ref} className="py-12">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Now Playing */}
              <div className={`lg:col-span-1 transition-all duration-700 ${isVisible ? animationVariants.visible : animationVariants.fadeRight}`}>
                <div className="sticky top-24 p-6 rounded-3xl bg-card/80 backdrop-blur-sm border border-border/50">
                  <h3 className="font-display font-semibold text-lg mb-6 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    Tocando Agora
                  </h3>
                  
                  {/* Album Art */}
                  <div className="relative mb-6 group">
                    <img
                      src={currentTrack.cover}
                      alt={currentTrack.title}
                      className="w-full aspect-square rounded-2xl object-cover shadow-2xl"
                    />
                    <div className="absolute inset-0 rounded-2xl bg-background/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Button
                        size="lg"
                        variant="hero"
                        className="rounded-full w-16 h-16"
                        onClick={togglePlay}
                      >
                        {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
                      </Button>
                    </div>
                    <span className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium bg-primary/90 text-primary-foreground">
                      {currentTrack.genre}
                    </span>
                  </div>

                  {/* Track Info */}
                  <div className="text-center mb-6">
                    <h4 className="font-display font-bold text-xl mb-1">{currentTrack.title}</h4>
                    <p className="text-muted-foreground">{currentTrack.artist}</p>
                  </div>

                  {/* Progress */}
                  <div className="mb-4">
                    <Slider
                      value={[progress]}
                      onValueChange={(value) => setProgress(value[0])}
                      max={100}
                      step={1}
                      className="mb-2"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>0:00</span>
                      <span>{currentTrack.duration}</span>
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="flex items-center justify-center gap-4 mb-6">
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                      <Shuffle className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={prevTrack}>
                      <SkipBack className="w-5 h-5" />
                    </Button>
                    <Button
                      size="lg"
                      variant="hero"
                      className="rounded-full w-14 h-14"
                      onClick={togglePlay}
                    >
                      {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
                    </Button>
                    <Button variant="ghost" size="icon" onClick={nextTrack}>
                      <SkipForward className="w-5 h-5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                      <Repeat className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Volume */}
                  <div className="flex items-center gap-3">
                    <Volume2 className="w-4 h-4 text-muted-foreground" />
                    <Slider
                      value={volume}
                      onValueChange={setVolume}
                      max={100}
                      step={1}
                      className="flex-1"
                    />
                  </div>

                  <audio ref={audioRef} src={currentTrack.audioUrl} />
                </div>
              </div>

              {/* Playlist */}
              <div className={`lg:col-span-2 transition-all duration-700 delay-200 ${isVisible ? animationVariants.visible : animationVariants.fadeLeft}`}>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-display font-semibold text-lg">
                    Todas as Músicas ({playlist.length})
                  </h3>
                </div>

                <div className="space-y-3">
                  {playlist.map((track, index) => (
                    <div
                      key={track.id}
                      onClick={() => playTrack(track)}
                      className={`group flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all duration-300 ${
                        currentTrack.id === track.id
                          ? "bg-primary/10 border border-primary/30"
                          : "bg-card/50 border border-border/50 hover:bg-card hover:border-primary/20"
                      }`}
                      style={{ transitionDelay: `${index * 50}ms` }}
                    >
                      {/* Track Number / Play */}
                      <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        {currentTrack.id === track.id && isPlaying ? (
                          <div className="flex items-center gap-0.5">
                            <span className="w-0.5 h-3 bg-primary-foreground rounded animate-pulse" />
                            <span className="w-0.5 h-4 bg-primary-foreground rounded animate-pulse delay-75" />
                            <span className="w-0.5 h-2 bg-primary-foreground rounded animate-pulse delay-150" />
                          </div>
                        ) : (
                          <span className="text-sm font-medium group-hover:hidden">{index + 1}</span>
                        )}
                        <Play className="w-4 h-4 hidden group-hover:block" />
                      </div>

                      {/* Cover */}
                      <img
                        src={track.cover}
                        alt={track.title}
                        className="w-12 h-12 rounded-lg object-cover"
                      />

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <h4 className={`font-medium truncate ${currentTrack.id === track.id ? "text-primary" : "text-foreground"}`}>
                          {track.title}
                        </h4>
                        <p className="text-sm text-muted-foreground truncate">{track.artist}</p>
                      </div>

                      {/* Genre */}
                      <span className="hidden sm:block px-3 py-1 rounded-full text-xs bg-secondary text-muted-foreground">
                        {track.genre}
                      </span>

                      {/* Duration */}
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm">{track.duration}</span>
                      </div>

                      {/* Favorite */}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(track.id);
                        }}
                      >
                        <Heart
                          className={`w-4 h-4 ${favorites.includes(track.id) ? "fill-primary text-primary" : ""}`}
                        />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Playlist;
