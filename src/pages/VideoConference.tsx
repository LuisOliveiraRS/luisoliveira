import { useState, useEffect, useRef, useCallback } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Video, Copy, Check, LogIn, Plus, Users, ExternalLink, Loader2, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

declare global {
  interface Window {
    JitsiMeetExternalAPI: any;
  }
}

const JITSI_DOMAIN = "meet.jit.si";

const generateRoomId = () => {
  return `lo-${Math.random().toString(36).substring(2, 10)}-${Date.now().toString(36)}`;
};

const VideoConference = () => {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const jitsiContainerRef = useRef<HTMLDivElement>(null);
  const jitsiApiRef = useRef<any>(null);

  const [roomName, setRoomName] = useState("");
  const [inputRoom, setInputRoom] = useState("");
  const [isInCall, setIsInCall] = useState(false);
  const [copied, setCopied] = useState(false);
  const [scriptStatus, setScriptStatus] = useState<"loading" | "loaded" | "error">("loading");
  const [embedError, setEmbedError] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      navigate("/auth");
    }
  }, [user, isLoading, navigate]);

  // Load Jitsi script
  useEffect(() => {
    if (window.JitsiMeetExternalAPI) {
      setScriptStatus("loaded");
      return;
    }

    const existing = document.querySelector('script[src*="external_api.js"]');
    if (existing) {
      // Script tag exists but may not have loaded yet
      if (window.JitsiMeetExternalAPI) {
        setScriptStatus("loaded");
      } else {
        existing.addEventListener("load", () => setScriptStatus("loaded"));
        existing.addEventListener("error", () => setScriptStatus("error"));
      }
      return;
    }

    const script = document.createElement("script");
    script.src = `https://${JITSI_DOMAIN}/external_api.js`;
    script.async = true;
    script.onload = () => {
      console.log("Jitsi script loaded successfully");
      setScriptStatus("loaded");
    };
    script.onerror = () => {
      console.error("Failed to load Jitsi script");
      setScriptStatus("error");
    };
    document.head.appendChild(script);
  }, []);

  const startEmbeddedCall = useCallback(
    (room: string) => {
      if (scriptStatus !== "loaded" || !jitsiContainerRef.current || !user) {
        console.log("Cannot start embedded call:", { scriptStatus, hasContainer: !!jitsiContainerRef.current, hasUser: !!user });
        return false;
      }

      try {
        if (jitsiApiRef.current) {
          jitsiApiRef.current.dispose();
          jitsiApiRef.current = null;
        }

        const displayName =
          user.user_metadata?.full_name || user.email?.split("@")[0] || "Participante";

        const api = new window.JitsiMeetExternalAPI(JITSI_DOMAIN, {
          roomName: `LuisOliveiraDesign_${room}`,
          parentNode: jitsiContainerRef.current,
          width: "100%",
          height: "100%",
          configOverwrite: {
            startWithAudioMuted: true,
            startWithVideoMuted: false,
            prejoinPageEnabled: false,
            disableDeepLinking: true,
            defaultLanguage: "ptBR",
          },
          interfaceConfigOverwrite: {
            SHOW_JITSI_WATERMARK: false,
            SHOW_WATERMARK_FOR_GUESTS: false,
            DEFAULT_BACKGROUND: "#0a0a0a",
            TOOLBAR_ALWAYS_VISIBLE: true,
          },
          userInfo: {
            displayName,
            email: user.email || "",
          },
        });

        api.addEventListener("readyToClose", () => {
          setIsInCall(false);
          setEmbedError(false);
          if (jitsiApiRef.current) {
            jitsiApiRef.current.dispose();
            jitsiApiRef.current = null;
          }
        });

        jitsiApiRef.current = api;
        setRoomName(room);
        setIsInCall(true);
        setEmbedError(false);
        return true;
      } catch (err) {
        console.error("Error starting Jitsi embed:", err);
        setEmbedError(true);
        return false;
      }
    },
    [scriptStatus, user]
  );

  const openInNewTab = (room: string) => {
    const url = `https://${JITSI_DOMAIN}/LuisOliveiraDesign_${room}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setRoomName(room);
    setIsInCall(true);
  };

  const handleCreateRoom = () => {
    const newRoom = generateRoomId();
    if (scriptStatus === "loaded") {
      const success = startEmbeddedCall(newRoom);
      if (!success) {
        openInNewTab(newRoom);
      }
    } else {
      openInNewTab(newRoom);
    }
  };

  const handleJoinRoom = () => {
    const room = inputRoom.trim();
    if (!room) {
      toast({ title: "Digite o código da sala", variant: "destructive" });
      return;
    }
    if (scriptStatus === "loaded") {
      const success = startEmbeddedCall(room);
      if (!success) {
        openInNewTab(room);
      }
    } else {
      openInNewTab(room);
    }
  };

  const handleCopyLink = () => {
    const link = `${window.location.origin}/videoconferencia?sala=${roomName}`;
    navigator.clipboard.writeText(link).then(() => {
      setCopied(true);
      toast({ title: "Link copiado!" });
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {
      // Fallback
      toast({ title: "Não foi possível copiar", variant: "destructive" });
    });
  };

  const handleLeave = () => {
    if (jitsiApiRef.current) {
      jitsiApiRef.current.dispose();
      jitsiApiRef.current = null;
    }
    setIsInCall(false);
    setEmbedError(false);
    setRoomName("");
  };

  const handleOpenExternal = () => {
    if (roomName) {
      window.open(`https://${JITSI_DOMAIN}/LuisOliveiraDesign_${roomName}`, "_blank", "noopener,noreferrer");
    }
  };

  // Auto-join from URL param
  useEffect(() => {
    if (!user || isInCall) return;
    const sala = searchParams.get("sala");
    if (sala) {
      if (scriptStatus === "loaded") {
        startEmbeddedCall(sala);
      } else if (scriptStatus === "error") {
        openInNewTab(sala);
      }
      // If still loading, wait
    }
  }, [scriptStatus, user, isInCall, searchParams, startEmbeddedCall]);

  // Cleanup
  useEffect(() => {
    return () => {
      if (jitsiApiRef.current) {
        jitsiApiRef.current.dispose();
        jitsiApiRef.current = null;
      }
    };
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 flex flex-col">
        {!isInCall ? (
          <div className="flex-1 flex items-center justify-center px-4 py-20">
            <div className="max-w-lg w-full space-y-8">
              <div className="text-center space-y-3">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Video className="w-8 h-8 text-primary" />
                </div>
                <h1 className="text-3xl font-display font-bold text-foreground">
                  Sala de Videoconferência
                </h1>
                <p className="text-muted-foreground">
                  Crie uma sala ou entre com um código para iniciar sua reunião.
                </p>
              </div>

              {scriptStatus === "loading" && (
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Carregando recursos de videoconferência...
                </div>
              )}

              {scriptStatus === "error" && (
                <div className="flex items-center gap-2 text-sm text-amber-400 bg-amber-400/10 border border-amber-400/20 rounded-lg px-4 py-3">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>A sala será aberta em uma nova aba para melhor compatibilidade.</span>
                </div>
              )}

              <div className="space-y-4">
                <Button
                  variant="glow"
                  size="xl"
                  className="w-full"
                  onClick={handleCreateRoom}
                >
                  {scriptStatus === "error" ? (
                    <ExternalLink className="w-5 h-5 mr-2" />
                  ) : (
                    <Plus className="w-5 h-5 mr-2" />
                  )}
                  Criar Nova Sala
                </Button>

                <div className="flex items-center gap-3">
                  <div className="flex-1 h-px bg-border" />
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">ou</span>
                  <div className="flex-1 h-px bg-border" />
                </div>

                <div className="flex gap-2">
                  <Input
                    placeholder="Digite o código da sala"
                    value={inputRoom}
                    onChange={(e) => setInputRoom(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleJoinRoom()}
                    className="flex-1"
                  />
                  <Button variant="outline" onClick={handleJoinRoom}>
                    <LogIn className="w-4 h-4 mr-2" />
                    Entrar
                  </Button>
                </div>
              </div>

              <div className="bg-secondary/30 border border-border/50 rounded-xl p-4 space-y-2">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" />
                  Recursos disponíveis
                </h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Vídeo e áudio em alta qualidade</li>
                  <li>• Chat em tempo real</li>
                  <li>• Compartilhamento de tela</li>
                  <li>• Até 100 participantes</li>
                  <li>• Fundos virtuais</li>
                  <li>• Sem limite de tempo</li>
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col">
            <div className="bg-secondary/50 border-b border-border/50 px-4 py-2 flex items-center justify-between gap-3 flex-wrap">
              <span className="text-sm text-muted-foreground">
                Sala: <span className="text-foreground font-mono font-medium">{roomName}</span>
              </span>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={handleCopyLink}>
                  {copied ? <Check className="w-4 h-4 mr-1" /> : <Copy className="w-4 h-4 mr-1" />}
                  {copied ? "Copiado" : "Copiar Link"}
                </Button>
                <Button variant="outline" size="sm" onClick={handleOpenExternal}>
                  <ExternalLink className="w-4 h-4 mr-1" />
                  Abrir no Navegador
                </Button>
                <Button variant="destructive" size="sm" onClick={handleLeave}>
                  Sair da Sala
                </Button>
              </div>
            </div>
            <div ref={jitsiContainerRef} className="flex-1 min-h-[60vh]" />
            {embedError && (
              <div className="p-4 text-center">
                <p className="text-muted-foreground mb-3">Não foi possível carregar a sala embutida.</p>
                <Button variant="glow" onClick={handleOpenExternal}>
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Abrir Sala no Navegador
                </Button>
              </div>
            )}
          </div>
        )}
      </main>
      {!isInCall && <Footer />}
    </div>
  );
};

export default VideoConference;
