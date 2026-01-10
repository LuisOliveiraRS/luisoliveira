import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Play, Pause, Music, Clock, Heart, Volume2, SkipBack, SkipForward, Shuffle, Repeat, Loader2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

interface PlaylistSong {
  id: string;
  title: string;
  artist: string;
  album: string | null;
  duration: string | null;
  cover_url: string | null;
  audio_url: string | null;
  order: number;
}

const Playlist = () => {
  const [currentTrack, setCurrentTrack] = useState<PlaylistSong | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState([75]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Fetch songs from database
  const { data: songs = [], isLoading, error } = useQuery({
    queryKey: ['playlist-songs'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('playlist_songs')
        .select('*')
        .order('order', { ascending: true });
      if (error) {
        console.error('Error fetching playlist songs:', error);
        throw error;
      }
      console.log('Fetched songs:', data);
      return data as PlaylistSong[];
    },
    staleTime: 0,
    refetchOnMount: true,
  });

  // Log for debugging
  useEffect(() => {
    console.log('Playlist state:', { isLoading, songs: songs.length, error });
  }, [isLoading, songs, error]);

  // Set first track as current when songs load
  useEffect(() => {
    if (songs.length > 0 && !currentTrack) {
      setCurrentTrack(songs[0]);
    }
  }, [songs, currentTrack]);

  // Handle audio time update
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      const duration = audio.duration || 1;
      setProgress((audio.currentTime / duration) * 100);
    };

    const handleEnded = () => {
      nextTrack();
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentTrack, songs]);

  // Handle volume change
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume[0] / 100;
    }
  }, [volume]);

  const togglePlay = () => {
    if (audioRef.current && currentTrack?.audio_url) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const playTrack = (track: PlaylistSong) => {
    if (!track.audio_url) return;
    setCurrentTrack(track);
    setIsPlaying(true);
    setProgress(0);
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play();
      }
    }, 100);
  };

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const nextTrack = () => {
    if (!currentTrack || songs.length === 0) return;
    const currentIndex = songs.findIndex(t => t.id === currentTrack.id);
    const nextIndex = (currentIndex + 1) % songs.length;
    playTrack(songs[nextIndex]);
  };

  const prevTrack = () => {
    if (!currentTrack || songs.length === 0) return;
    const currentIndex = songs.findIndex(t => t.id === currentTrack.id);
    const prevIndex = currentIndex === 0 ? songs.length - 1 : currentIndex - 1;
    playTrack(songs[prevIndex]);
  };

  const handleProgressChange = (value: number[]) => {
    if (audioRef.current) {
      const duration = audioRef.current.duration || 1;
      audioRef.current.currentTime = (value[0] / 100) * duration;
      setProgress(value[0]);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getCurrentTime = () => {
    if (!audioRef.current) return '0:00';
    return formatTime(audioRef.current.currentTime);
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

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center py-16">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-16">
            <Music className="h-16 w-16 mx-auto text-destructive/50 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Erro ao carregar músicas</h3>
            <p className="text-muted-foreground">Por favor, tente novamente mais tarde.</p>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && songs.length === 0 && (
          <div className="text-center py-16">
            <Music className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Nenhuma música ainda</h3>
            <p className="text-muted-foreground">A playlist será atualizada em breve!</p>
          </div>
        )}

        {/* Player Section */}
        {!isLoading && !error && songs.length > 0 && currentTrack && (
          <section className="py-12">
            <div className="container mx-auto px-6">
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Now Playing */}
                <div className="lg:col-span-1">
                  <div className="sticky top-24 p-6 rounded-3xl bg-card/80 backdrop-blur-sm border border-border/50">
                    <h3 className="font-display font-semibold text-lg mb-6 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                      Tocando Agora
                    </h3>
                    
                    {/* Album Art */}
                    <div className="relative mb-6 group">
                      <img
                        src={currentTrack.cover_url || 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop'}
                        alt={currentTrack.title}
                        className="w-full aspect-square rounded-2xl object-cover shadow-2xl"
                      />
                      <div className="absolute inset-0 rounded-2xl bg-background/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Button
                          size="lg"
                          variant="hero"
                          className="rounded-full w-16 h-16"
                          onClick={togglePlay}
                          disabled={!currentTrack.audio_url}
                        >
                          {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
                        </Button>
                      </div>
                      {currentTrack.album && (
                        <span className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium bg-primary/90 text-primary-foreground">
                          {currentTrack.album}
                        </span>
                      )}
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
                        onValueChange={handleProgressChange}
                        max={100}
                        step={0.1}
                        className="mb-2"
                      />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>{getCurrentTime()}</span>
                        <span>{currentTrack.duration || '0:00'}</span>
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
                        disabled={!currentTrack.audio_url}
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

                    <audio ref={audioRef} src={currentTrack.audio_url || undefined} />
                  </div>
                </div>

                {/* Playlist */}
                <div className="lg:col-span-2">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-display font-semibold text-lg">
                      Todas as Músicas ({songs.length})
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {songs.map((track, index) => (
                      <div
                        key={track.id}
                        onClick={() => track.audio_url && playTrack(track)}
                        className={`group flex items-center gap-4 p-4 rounded-xl transition-all duration-300 ${
                          currentTrack.id === track.id
                            ? "bg-primary/10 border border-primary/30"
                            : track.audio_url 
                              ? "bg-card/50 border border-border/50 hover:bg-card hover:border-primary/20 cursor-pointer"
                              : "bg-card/30 border border-border/30 opacity-60"
                        }`}
                        style={{ transitionDelay: `${index * 50}ms` }}
                      >
                        {/* Track Number / Play */}
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                          track.audio_url 
                            ? "bg-secondary group-hover:bg-primary group-hover:text-primary-foreground" 
                            : "bg-muted"
                        }`}>
                          {currentTrack.id === track.id && isPlaying ? (
                            <div className="flex items-center gap-0.5">
                              <span className="w-0.5 h-3 bg-primary-foreground rounded animate-pulse" />
                              <span className="w-0.5 h-4 bg-primary-foreground rounded animate-pulse delay-75" />
                              <span className="w-0.5 h-2 bg-primary-foreground rounded animate-pulse delay-150" />
                            </div>
                          ) : (
                            <span className="text-sm font-medium group-hover:hidden">{index + 1}</span>
                          )}
                          {track.audio_url && <Play className="w-4 h-4 hidden group-hover:block" />}
                        </div>

                        {/* Cover */}
                        <img
                          src={track.cover_url || 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop'}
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

                        {/* Album */}
                        {track.album && (
                          <span className="hidden sm:block px-3 py-1 rounded-full text-xs bg-secondary text-muted-foreground">
                            {track.album}
                          </span>
                        )}

                        {/* Duration */}
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          <span className="text-sm">{track.duration || '--:--'}</span>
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
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Playlist;