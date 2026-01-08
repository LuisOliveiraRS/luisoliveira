import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { toast } from 'sonner';
import { 
  Plus, Pencil, Trash2, FileText, Briefcase, Music, 
  MessageSquare, Loader2, Home, LogOut, Play, Eye, Edit3, Image, Pause, GripVertical
} from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import AdminHeader from '@/components/admin/AdminHeader';
import StatsCard from '@/components/admin/StatsCard';
import FileUpload from '@/components/admin/FileUpload';
import { useFileUpload } from '@/hooks/useFileUpload';
import BlogPreview from '@/components/admin/BlogPreview';
import AudioPreview from '@/components/admin/AudioPreview';
import SortableSongItem from '@/components/admin/SortableSongItem';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';

// Types
interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  image_url: string | null;
  author_name: string;
  published: boolean;
  created_at: string;
}

interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  category: string;
  images: string[];
  technologies: string[];
  link: string | null;
  featured: boolean;
  created_at: string;
}

interface PlaylistSong {
  id: string;
  title: string;
  artist: string;
  album: string | null;
  duration: string | null;
  cover_url: string | null;
  audio_url?: string | null;
  spotify_url: string | null;
  youtube_url: string | null;
  apple_music_url: string | null;
  order: number;
}

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  created_at: string;
}

const Admin = () => {
  const navigate = useNavigate();
  const { user, isAdmin, isLoading: authLoading, signOut } = useAuth();
  const queryClient = useQueryClient();

  // Dialog states
  const [blogDialogOpen, setBlogDialogOpen] = useState(false);
  const [projectDialogOpen, setProjectDialogOpen] = useState(false);
  const [songDialogOpen, setSongDialogOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [editingProject, setEditingProject] = useState<PortfolioProject | null>(null);
  const [editingSong, setEditingSong] = useState<PlaylistSong | null>(null);
  const [blogPreviewMode, setBlogPreviewMode] = useState(false);
  const [playingSongId, setPlayingSongId] = useState<string | null>(null);
  const tableAudioRef = useRef<HTMLAudioElement>(null);

  // DnD sensors
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Form states
  const [blogForm, setBlogForm] = useState({
    title: '', slug: '', excerpt: '', content: '', category: '', image_url: '', published: false
  });
  const [projectForm, setProjectForm] = useState({
    title: '', description: '', category: '', images: '', technologies: '', link: '', featured: false
  });
  const [songForm, setSongForm] = useState({
    title: '', artist: '', album: '', duration: '', cover_url: '', audio_url: '', spotify_url: '', youtube_url: '', apple_music_url: '', order: 0
  });

  // File upload hooks
  const audioUpload = useFileUpload({
    bucket: 'music',
    folder: 'audio',
    maxSizeMB: 50,
    acceptedTypes: ['audio/*'],
  });

  const coverUpload = useFileUpload({
    bucket: 'music',
    folder: 'covers',
    maxSizeMB: 10,
    acceptedTypes: ['image/*'],
  });

  const blogImageUpload = useFileUpload({
    bucket: 'blog-images',
    folder: 'posts',
    maxSizeMB: 10,
    acceptedTypes: ['image/*'],
  });

  // Queries
  const { data: blogs = [], isLoading: blogsLoading } = useQuery({
    queryKey: ['admin-blogs'],
    queryFn: async () => {
      const { data, error } = await supabase.from('blog_posts').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data as BlogPost[];
    },
    enabled: isAdmin,
  });

  const { data: projects = [], isLoading: projectsLoading } = useQuery({
    queryKey: ['admin-projects'],
    queryFn: async () => {
      const { data, error } = await supabase.from('portfolio_projects').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data as PortfolioProject[];
    },
    enabled: isAdmin,
  });

  const { data: songs = [], isLoading: songsLoading } = useQuery({
    queryKey: ['admin-songs'],
    queryFn: async () => {
      const { data, error } = await supabase.from('playlist_songs').select('*').order('order', { ascending: true });
      if (error) throw error;
      return data as PlaylistSong[];
    },
    enabled: isAdmin,
  });

  const { data: leads = [], isLoading: leadsLoading } = useQuery({
    queryKey: ['admin-leads'],
    queryFn: async () => {
      const { data, error } = await supabase.from('leads').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data as Lead[];
    },
    enabled: isAdmin,
  });

  // Mutations
  const blogMutation = useMutation({
    mutationFn: async (data: Partial<BlogPost> & { id?: string }) => {
      if (data.id) {
        const { error } = await supabase.from('blog_posts').update(data).eq('id', data.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('blog_posts').insert([data as any]);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-blogs'] });
      toast.success(editingBlog ? 'Post atualizado!' : 'Post criado!');
      setBlogDialogOpen(false);
      resetBlogForm();
    },
    onError: () => toast.error('Erro ao salvar post'),
  });

  const deleteBlogMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('blog_posts').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-blogs'] });
      toast.success('Post deletado!');
    },
    onError: () => toast.error('Erro ao deletar post'),
  });

  const projectMutation = useMutation({
    mutationFn: async (data: any) => {
      const projectData = {
        ...data,
        images: data.images.split(',').map((s: string) => s.trim()).filter(Boolean),
        technologies: data.technologies.split(',').map((s: string) => s.trim()).filter(Boolean),
      };
      if (data.id) {
        const { error } = await supabase.from('portfolio_projects').update(projectData).eq('id', data.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('portfolio_projects').insert(projectData);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-projects'] });
      toast.success(editingProject ? 'Projeto atualizado!' : 'Projeto criado!');
      setProjectDialogOpen(false);
      resetProjectForm();
    },
    onError: () => toast.error('Erro ao salvar projeto'),
  });

  const deleteProjectMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('portfolio_projects').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-projects'] });
      toast.success('Projeto deletado!');
    },
    onError: () => toast.error('Erro ao deletar projeto'),
  });

  const songMutation = useMutation({
    mutationFn: async (data: Partial<PlaylistSong> & { id?: string }) => {
      if (data.id) {
        const { error } = await supabase.from('playlist_songs').update(data).eq('id', data.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('playlist_songs').insert([data as any]);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-songs'] });
      toast.success(editingSong ? 'Música atualizada!' : 'Música adicionada!');
      setSongDialogOpen(false);
      resetSongForm();
    },
    onError: () => toast.error('Erro ao salvar música'),
  });

  const deleteSongMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('playlist_songs').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-songs'] });
      toast.success('Música removida!');
    },
    onError: () => toast.error('Erro ao remover música'),
  });

  // Reorder mutation
  const reorderSongsMutation = useMutation({
    mutationFn: async (updates: { id: string; order: number }[]) => {
      for (const update of updates) {
        const { error } = await supabase
          .from('playlist_songs')
          .update({ order: update.order })
          .eq('id', update.id);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-songs'] });
      toast.success('Ordem atualizada!');
    },
    onError: () => toast.error('Erro ao reordenar'),
  });

  // Reset forms
  const resetBlogForm = () => {
    setBlogForm({ title: '', slug: '', excerpt: '', content: '', category: '', image_url: '', published: false });
    setEditingBlog(null);
    setBlogPreviewMode(false);
  };

  const resetProjectForm = () => {
    setProjectForm({ title: '', description: '', category: '', images: '', technologies: '', link: '', featured: false });
    setEditingProject(null);
  };

  const resetSongForm = () => {
    setSongForm({ title: '', artist: '', album: '', duration: '', cover_url: '', audio_url: '', spotify_url: '', youtube_url: '', apple_music_url: '', order: 0 });
    setEditingSong(null);
  };

  // Edit handlers
  const handleEditBlog = (blog: BlogPost) => {
    setEditingBlog(blog);
    setBlogForm({
      title: blog.title,
      slug: blog.slug,
      excerpt: blog.excerpt,
      content: blog.content,
      category: blog.category,
      image_url: blog.image_url || '',
      published: blog.published,
    });
    setBlogDialogOpen(true);
  };

  const handleEditProject = (project: PortfolioProject) => {
    setEditingProject(project);
    setProjectForm({
      title: project.title,
      description: project.description,
      category: project.category,
      images: project.images.join(', '),
      technologies: project.technologies.join(', '),
      link: project.link || '',
      featured: project.featured,
    });
    setProjectDialogOpen(true);
  };

  const handleEditSong = (song: PlaylistSong) => {
    setEditingSong(song);
    setSongForm({
      title: song.title,
      artist: song.artist,
      album: song.album || '',
      duration: song.duration || '',
      cover_url: song.cover_url || '',
      audio_url: song.audio_url || '',
      spotify_url: song.spotify_url || '',
      youtube_url: song.youtube_url || '',
      apple_music_url: song.apple_music_url || '',
      order: song.order,
    });
    setSongDialogOpen(true);
  };

  // Submit handlers
  const handleBlogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      ...blogForm,
      author_name: 'Luis Oliveira',
      ...(editingBlog ? { id: editingBlog.id } : {}),
    };
    blogMutation.mutate(data);
  };

  const handleProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      ...projectForm,
      ...(editingProject ? { id: editingProject.id } : {}),
    };
    projectMutation.mutate(data);
  };

  const handleSongSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      ...songForm,
      ...(editingSong ? { id: editingSong.id } : {}),
    };
    songMutation.mutate(data);
  };

  // File upload handlers
  const handleAudioUpload = async (file: File) => {
    const url = await audioUpload.upload(file);
    if (url) {
      setSongForm(prev => ({ ...prev, audio_url: url }));
      toast.success('Arquivo de áudio enviado!');
    }
    return url;
  };

  const handleCoverUpload = async (file: File) => {
    const url = await coverUpload.upload(file);
    if (url) {
      setSongForm(prev => ({ ...prev, cover_url: url }));
      toast.success('Capa enviada!');
    }
    return url;
  };

  const handleBlogImageUpload = async (file: File) => {
    const url = await blogImageUpload.upload(file);
    if (url) {
      setBlogForm(prev => ({ ...prev, image_url: url }));
      toast.success('Imagem enviada!');
    }
    return url;
  };

  // Handle drag end for reordering songs
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (over && active.id !== over.id) {
      const oldIndex = songs.findIndex(s => s.id === active.id);
      const newIndex = songs.findIndex(s => s.id === over.id);
      
      const newOrder = arrayMove(songs, oldIndex, newIndex);
      const updates = newOrder.map((song, index) => ({
        id: song.id,
        order: index + 1,
      }));
      
      reorderSongsMutation.mutate(updates);
    }
  };

  // Handle table audio playback
  const handleTableAudioToggle = (song: PlaylistSong) => {
    if (!song.audio_url || !tableAudioRef.current) return;
    
    if (playingSongId === song.id) {
      tableAudioRef.current.pause();
      setPlayingSongId(null);
    } else {
      tableAudioRef.current.src = song.audio_url;
      tableAudioRef.current.play();
      setPlayingSongId(song.id);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <Loader2 className="h-10 w-10 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <Loader2 className="h-10 w-10 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground mb-4">Verificando autenticação...</p>
          <Button onClick={() => navigate('/auth')} variant="outline">
            Ir para Login
          </Button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="max-w-md border-destructive/30">
          <CardHeader className="text-center">
            <div className="mx-auto h-16 w-16 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
              <LogOut className="h-8 w-8 text-destructive" />
            </div>
            <CardTitle className="text-destructive">Acesso Negado</CardTitle>
            <CardDescription>Você não tem permissão para acessar esta área.</CardDescription>
          </CardHeader>
          <CardContent className="flex gap-3 justify-center">
            <Button onClick={() => navigate('/')} variant="outline">
              <Home className="mr-2 h-4 w-4" />
              Voltar ao site
            </Button>
            <Button variant="destructive" onClick={handleSignOut}>
              <LogOut className="mr-2 h-4 w-4" />
              Sair
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <AdminHeader onSignOut={handleSignOut} />

      <main className="container mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatsCard 
            title="Posts do Blog" 
            value={blogs.length} 
            icon={FileText} 
            color="primary" 
          />
          <StatsCard 
            title="Projetos" 
            value={projects.length} 
            icon={Briefcase} 
            color="accent" 
          />
          <StatsCard 
            title="Músicas" 
            value={songs.length} 
            icon={Music} 
            color="primary" 
          />
          <StatsCard 
            title="Leads" 
            value={leads.length} 
            icon={MessageSquare} 
            color="muted" 
          />
        </div>

        <Tabs defaultValue="blog" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-card/50 backdrop-blur-sm border border-border/50 p-1 h-auto">
            <TabsTrigger 
              value="blog" 
              className="flex items-center gap-2 py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">Blog</span>
            </TabsTrigger>
            <TabsTrigger 
              value="portfolio" 
              className="flex items-center gap-2 py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Briefcase className="h-4 w-4" />
              <span className="hidden sm:inline">Portfólio</span>
            </TabsTrigger>
            <TabsTrigger 
              value="playlist" 
              className="flex items-center gap-2 py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Music className="h-4 w-4" />
              <span className="hidden sm:inline">Playlist</span>
            </TabsTrigger>
            <TabsTrigger 
              value="leads" 
              className="flex items-center gap-2 py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <MessageSquare className="h-4 w-4" />
              <span className="hidden sm:inline">Leads</span>
            </TabsTrigger>
          </TabsList>

          {/* Blog Tab */}
          <TabsContent value="blog">
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 pb-6">
                <div>
                  <CardTitle className="text-xl">Posts do Blog</CardTitle>
                  <CardDescription>Gerencie os artigos do blog</CardDescription>
                </div>
                <Dialog open={blogDialogOpen} onOpenChange={(open) => { setBlogDialogOpen(open); if (!open) resetBlogForm(); }}>
                  <DialogTrigger asChild>
                    <Button className="bg-primary hover:bg-primary/90">
                      <Plus className="mr-2 h-4 w-4" />
                      Novo Post
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] bg-card/95 backdrop-blur-xl border-border/50">
                    <DialogHeader>
                      <DialogTitle>{editingBlog ? 'Editar Post' : 'Novo Post'}</DialogTitle>
                      <DialogDescription>
                        {blogPreviewMode ? 'Visualização do artigo' : 'Preencha os dados do artigo'}
                      </DialogDescription>
                    </DialogHeader>
                    
                    {/* Toggle between Edit and Preview */}
                    <div className="flex gap-2 border-b border-border/50 pb-4">
                      <Button
                        type="button"
                        variant={!blogPreviewMode ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setBlogPreviewMode(false)}
                        className="gap-2"
                      >
                        <Edit3 className="h-4 w-4" />
                        Editar
                      </Button>
                      <Button
                        type="button"
                        variant={blogPreviewMode ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setBlogPreviewMode(true)}
                        className="gap-2"
                      >
                        <Eye className="h-4 w-4" />
                        Pré-visualizar
                      </Button>
                    </div>
                    
                    <ScrollArea className="max-h-[60vh] pr-4">
                      {blogPreviewMode ? (
                        <BlogPreview
                          title={blogForm.title}
                          excerpt={blogForm.excerpt}
                          content={blogForm.content}
                          category={blogForm.category}
                          image_url={blogForm.image_url}
                        />
                      ) : (
                        <form onSubmit={handleBlogSubmit} className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label>Título</Label>
                              <Input 
                                value={blogForm.title} 
                                onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })} 
                                className="bg-background/50"
                                required 
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>Slug (URL)</Label>
                              <Input 
                                value={blogForm.slug} 
                                onChange={(e) => setBlogForm({ ...blogForm, slug: e.target.value })} 
                                className="bg-background/50"
                                required 
                              />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label>Categoria</Label>
                            <Input 
                              value={blogForm.category} 
                              onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })} 
                              className="bg-background/50"
                              required 
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Resumo</Label>
                            <Textarea 
                              value={blogForm.excerpt} 
                              onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })} 
                              className="bg-background/50"
                              required 
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Conteúdo (Markdown)</Label>
                            <Textarea 
                              value={blogForm.content} 
                              onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })} 
                              className="bg-background/50 min-h-[200px]"
                              rows={10} 
                              required 
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Imagem de Capa</Label>
                            <FileUpload
                              onUpload={handleBlogImageUpload}
                              accept="image/*"
                              uploading={blogImageUpload.uploading}
                              progress={blogImageUpload.progress}
                              currentUrl={blogForm.image_url}
                              onClear={() => setBlogForm({ ...blogForm, image_url: '' })}
                              label="Enviar imagem de capa"
                              icon="image"
                            />
                          </div>
                          <div className="flex items-center gap-3 py-2">
                            <Switch 
                              checked={blogForm.published} 
                              onCheckedChange={(checked) => setBlogForm({ ...blogForm, published: checked })} 
                            />
                            <Label>Publicado</Label>
                          </div>
                          <Button type="submit" className="w-full" disabled={blogMutation.isPending}>
                            {blogMutation.isPending && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                            {editingBlog ? 'Atualizar' : 'Criar'} Post
                          </Button>
                        </form>
                      )}
                    </ScrollArea>
                    
                    {/* Footer with save button when in preview mode */}
                    {blogPreviewMode && (
                      <div className="flex gap-3 pt-4 border-t border-border/50">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setBlogPreviewMode(false)}
                          className="flex-1"
                        >
                          <Edit3 className="h-4 w-4 mr-2" />
                          Voltar à Edição
                        </Button>
                        <Button 
                          onClick={handleBlogSubmit as any}
                          disabled={blogMutation.isPending || !blogForm.title || !blogForm.slug || !blogForm.content}
                          className="flex-1"
                        >
                          {blogMutation.isPending && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                          {editingBlog ? 'Atualizar' : 'Criar'} Post
                        </Button>
                      </div>
                    )}
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent className="pt-6">
                {blogsLoading ? (
                  <div className="flex justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  </div>
                ) : (
                  <div className="rounded-lg border border-border/50 overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/30 hover:bg-muted/30">
                          <TableHead className="font-semibold">Título</TableHead>
                          <TableHead className="font-semibold">Categoria</TableHead>
                          <TableHead className="font-semibold">Status</TableHead>
                          <TableHead className="font-semibold">Data</TableHead>
                          <TableHead className="text-right font-semibold">Ações</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {blogs.map((blog) => (
                          <TableRow key={blog.id} className="hover:bg-muted/20">
                            <TableCell className="font-medium">{blog.title}</TableCell>
                            <TableCell>
                              <Badge variant="outline" className="bg-background/50">
                                {blog.category}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge variant={blog.published ? 'default' : 'secondary'}>
                                {blog.published ? 'Publicado' : 'Rascunho'}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-muted-foreground">
                              {format(new Date(blog.created_at), 'dd/MM/yyyy', { locale: ptBR })}
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-1">
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  onClick={() => {
                                    handleEditBlog(blog);
                                    setBlogPreviewMode(true);
                                  }} 
                                  className="h-8 w-8"
                                  title="Pré-visualizar"
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon" onClick={() => handleEditBlog(blog)} className="h-8 w-8" title="Editar">
                                  <Pencil className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon" onClick={() => deleteBlogMutation.mutate(blog.id)} className="h-8 w-8 text-destructive hover:text-destructive" title="Excluir">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                        {blogs.length === 0 && (
                          <TableRow>
                            <TableCell colSpan={5} className="text-center text-muted-foreground py-12">
                              Nenhum post encontrado
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio">
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 pb-6">
                <div>
                  <CardTitle className="text-xl">Projetos do Portfólio</CardTitle>
                  <CardDescription>Gerencie os projetos exibidos no portfólio</CardDescription>
                </div>
                <Dialog open={projectDialogOpen} onOpenChange={(open) => { setProjectDialogOpen(open); if (!open) resetProjectForm(); }}>
                  <DialogTrigger asChild>
                    <Button className="bg-primary hover:bg-primary/90">
                      <Plus className="mr-2 h-4 w-4" />
                      Novo Projeto
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[90vh] bg-card/95 backdrop-blur-xl border-border/50">
                    <DialogHeader>
                      <DialogTitle>{editingProject ? 'Editar Projeto' : 'Novo Projeto'}</DialogTitle>
                      <DialogDescription>Preencha os dados do projeto</DialogDescription>
                    </DialogHeader>
                    <ScrollArea className="max-h-[70vh] pr-4">
                      <form onSubmit={handleProjectSubmit} className="space-y-4">
                        <div className="space-y-2">
                          <Label>Título</Label>
                          <Input 
                            value={projectForm.title} 
                            onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })} 
                            className="bg-background/50"
                            required 
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Descrição</Label>
                          <Textarea 
                            value={projectForm.description} 
                            onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })} 
                            className="bg-background/50"
                            required 
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Categoria</Label>
                          <Input 
                            value={projectForm.category} 
                            onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })} 
                            className="bg-background/50"
                            required 
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>URLs das Imagens (separadas por vírgula)</Label>
                          <Textarea 
                            value={projectForm.images} 
                            onChange={(e) => setProjectForm({ ...projectForm, images: e.target.value })} 
                            className="bg-background/50"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Tecnologias (separadas por vírgula)</Label>
                          <Input 
                            value={projectForm.technologies} 
                            onChange={(e) => setProjectForm({ ...projectForm, technologies: e.target.value })} 
                            className="bg-background/50"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Link do Projeto</Label>
                          <Input 
                            value={projectForm.link} 
                            onChange={(e) => setProjectForm({ ...projectForm, link: e.target.value })} 
                            className="bg-background/50"
                          />
                        </div>
                        <div className="flex items-center gap-3 py-2">
                          <Switch 
                            checked={projectForm.featured} 
                            onCheckedChange={(checked) => setProjectForm({ ...projectForm, featured: checked })} 
                          />
                          <Label>Destaque</Label>
                        </div>
                        <Button type="submit" className="w-full" disabled={projectMutation.isPending}>
                          {projectMutation.isPending && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                          {editingProject ? 'Atualizar' : 'Criar'} Projeto
                        </Button>
                      </form>
                    </ScrollArea>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent className="pt-6">
                {projectsLoading ? (
                  <div className="flex justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  </div>
                ) : (
                  <div className="rounded-lg border border-border/50 overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/30 hover:bg-muted/30">
                          <TableHead className="font-semibold">Título</TableHead>
                          <TableHead className="font-semibold">Categoria</TableHead>
                          <TableHead className="font-semibold">Destaque</TableHead>
                          <TableHead className="font-semibold">Data</TableHead>
                          <TableHead className="text-right font-semibold">Ações</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {projects.map((project) => (
                          <TableRow key={project.id} className="hover:bg-muted/20">
                            <TableCell className="font-medium">{project.title}</TableCell>
                            <TableCell>
                              <Badge variant="outline" className="bg-background/50">
                                {project.category}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge variant={project.featured ? 'default' : 'secondary'}>
                                {project.featured ? 'Sim' : 'Não'}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-muted-foreground">
                              {format(new Date(project.created_at), 'dd/MM/yyyy', { locale: ptBR })}
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-1">
                                <Button variant="ghost" size="icon" onClick={() => handleEditProject(project)} className="h-8 w-8">
                                  <Pencil className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon" onClick={() => deleteProjectMutation.mutate(project.id)} className="h-8 w-8 text-destructive hover:text-destructive">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                        {projects.length === 0 && (
                          <TableRow>
                            <TableCell colSpan={5} className="text-center text-muted-foreground py-12">
                              Nenhum projeto encontrado
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Playlist Tab */}
          <TabsContent value="playlist">
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 pb-6">
                <div>
                  <CardTitle className="text-xl">Playlist</CardTitle>
                  <CardDescription>Gerencie as músicas da playlist (com upload de áudio)</CardDescription>
                </div>
                <Dialog open={songDialogOpen} onOpenChange={(open) => { setSongDialogOpen(open); if (!open) resetSongForm(); }}>
                  <DialogTrigger asChild>
                    <Button className="bg-primary hover:bg-primary/90">
                      <Plus className="mr-2 h-4 w-4" />
                      Nova Música
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[90vh] bg-card/95 backdrop-blur-xl border-border/50">
                    <DialogHeader>
                      <DialogTitle>{editingSong ? 'Editar Música' : 'Nova Música'}</DialogTitle>
                      <DialogDescription>Preencha os dados da música</DialogDescription>
                    </DialogHeader>
                    <ScrollArea className="max-h-[70vh] pr-4">
                      <form onSubmit={handleSongSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Título *</Label>
                            <Input 
                              value={songForm.title} 
                              onChange={(e) => setSongForm({ ...songForm, title: e.target.value })} 
                              className="bg-background/50"
                              required 
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Artista *</Label>
                            <Input 
                              value={songForm.artist} 
                              onChange={(e) => setSongForm({ ...songForm, artist: e.target.value })} 
                              className="bg-background/50"
                              required 
                            />
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Álbum</Label>
                            <Input 
                              value={songForm.album} 
                              onChange={(e) => setSongForm({ ...songForm, album: e.target.value })} 
                              className="bg-background/50"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Duração</Label>
                            <Input 
                              value={songForm.duration} 
                              onChange={(e) => setSongForm({ ...songForm, duration: e.target.value })} 
                              className="bg-background/50"
                              placeholder="3:45" 
                            />
                          </div>
                        </div>

                        {/* Audio Upload Section */}
                        <div className="space-y-2">
                          <Label className="flex items-center gap-2">
                            <Music className="h-4 w-4 text-primary" />
                            Upload do Áudio
                          </Label>
                          <FileUpload
                            onUpload={handleAudioUpload}
                            accept="audio/*"
                            uploading={audioUpload.uploading}
                            progress={audioUpload.progress}
                            currentUrl={songForm.audio_url}
                            onClear={() => setSongForm(prev => ({ ...prev, audio_url: '' }))}
                            label="Selecionar arquivo de áudio (MP3, WAV, etc.)"
                            icon="music"
                          />
                          {/* Audio Preview */}
                          {songForm.audio_url && (
                            <AudioPreview 
                              audioUrl={songForm.audio_url} 
                              title={songForm.title || 'Preview do áudio'} 
                            />
                          )}
                        </div>

                        {/* Cover Upload Section */}
                        <div className="space-y-2">
                          <Label>Capa do Álbum</Label>
                          <FileUpload
                            onUpload={handleCoverUpload}
                            accept="image/*"
                            uploading={coverUpload.uploading}
                            progress={coverUpload.progress}
                            currentUrl={songForm.cover_url}
                            onClear={() => setSongForm(prev => ({ ...prev, cover_url: '' }))}
                            label="Selecionar imagem da capa"
                            icon="image"
                          />
                        </div>

                        <div className="pt-4 border-t border-border/50">
                          <p className="text-sm text-muted-foreground mb-3">Links externos (opcional)</p>
                          <div className="space-y-3">
                            <div className="space-y-2">
                              <Label className="text-sm">Link Spotify</Label>
                              <Input 
                                value={songForm.spotify_url} 
                                onChange={(e) => setSongForm({ ...songForm, spotify_url: e.target.value })} 
                                className="bg-background/50"
                                placeholder="https://open.spotify.com/..."
                              />
                            </div>
                            <div className="space-y-2">
                              <Label className="text-sm">Link YouTube</Label>
                              <Input 
                                value={songForm.youtube_url} 
                                onChange={(e) => setSongForm({ ...songForm, youtube_url: e.target.value })} 
                                className="bg-background/50"
                                placeholder="https://youtube.com/..."
                              />
                            </div>
                            <div className="space-y-2">
                              <Label className="text-sm">Link Apple Music</Label>
                              <Input 
                                value={songForm.apple_music_url} 
                                onChange={(e) => setSongForm({ ...songForm, apple_music_url: e.target.value })} 
                                className="bg-background/50"
                                placeholder="https://music.apple.com/..."
                              />
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label>Ordem</Label>
                          <Input 
                            type="number" 
                            value={songForm.order} 
                            onChange={(e) => setSongForm({ ...songForm, order: parseInt(e.target.value) || 0 })} 
                            className="bg-background/50"
                          />
                        </div>

                        <Button type="submit" className="w-full" disabled={songMutation.isPending || audioUpload.uploading || coverUpload.uploading}>
                          {(songMutation.isPending || audioUpload.uploading || coverUpload.uploading) && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                          {editingSong ? 'Atualizar' : 'Adicionar'} Música
                        </Button>
                      </form>
                    </ScrollArea>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent className="pt-6">
                {songsLoading ? (
                  <div className="flex justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  </div>
                ) : (
                  <>
                    <audio ref={tableAudioRef} onEnded={() => setPlayingSongId(null)} className="hidden" />
                    <div className="rounded-lg border border-border/50 overflow-hidden">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-muted/30 hover:bg-muted/30">
                            <TableHead className="font-semibold w-10"></TableHead>
                            <TableHead className="font-semibold w-12">#</TableHead>
                            <TableHead className="font-semibold">Título</TableHead>
                            <TableHead className="font-semibold">Artista</TableHead>
                            <TableHead className="font-semibold">Álbum</TableHead>
                            <TableHead className="font-semibold">Áudio</TableHead>
                            <TableHead className="font-semibold">Duração</TableHead>
                            <TableHead className="text-right font-semibold">Ações</TableHead>
                          </TableRow>
                        </TableHeader>
                        <DndContext
                          sensors={sensors}
                          collisionDetection={closestCenter}
                          onDragEnd={handleDragEnd}
                        >
                          <SortableContext
                            items={songs.map(s => s.id)}
                            strategy={verticalListSortingStrategy}
                          >
                            <TableBody>
                              {songs.map((song) => (
                                <SortableSongItem
                                  key={song.id}
                                  song={song}
                                  onEdit={handleEditSong}
                                  onDelete={(id) => deleteSongMutation.mutate(id)}
                                  isPlaying={playingSongId === song.id}
                                  onTogglePlay={handleTableAudioToggle}
                                />
                              ))}
                              {songs.length === 0 && (
                                <TableRow>
                                  <TableCell colSpan={8} className="text-center text-muted-foreground py-12">
                                    Nenhuma música encontrada
                                  </TableCell>
                                </TableRow>
                              )}
                            </TableBody>
                          </SortableContext>
                        </DndContext>
                      </Table>
                    </div>
                    {reorderSongsMutation.isPending && (
                      <div className="flex items-center justify-center gap-2 mt-4 text-muted-foreground">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span className="text-sm">Salvando ordem...</span>
                      </div>
                    )}
                  </>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Leads Tab */}
          <TabsContent value="leads">
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
              <CardHeader className="border-b border-border/50 pb-6">
                <CardTitle className="text-xl">Leads / Contatos</CardTitle>
                <CardDescription>Mensagens recebidas pelo formulário de contato</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                {leadsLoading ? (
                  <div className="flex justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  </div>
                ) : (
                  <div className="rounded-lg border border-border/50 overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/30 hover:bg-muted/30">
                          <TableHead className="font-semibold">Nome</TableHead>
                          <TableHead className="font-semibold">Email</TableHead>
                          <TableHead className="font-semibold">Telefone</TableHead>
                          <TableHead className="font-semibold">Mensagem</TableHead>
                          <TableHead className="font-semibold">Data</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {leads.map((lead) => (
                          <TableRow key={lead.id} className="hover:bg-muted/20">
                            <TableCell className="font-medium">{lead.name}</TableCell>
                            <TableCell className="text-primary">{lead.email}</TableCell>
                            <TableCell className="text-muted-foreground">{lead.phone || '-'}</TableCell>
                            <TableCell className="max-w-xs">
                              <p className="truncate text-muted-foreground">{lead.message}</p>
                            </TableCell>
                            <TableCell className="text-muted-foreground">
                              {format(new Date(lead.created_at), 'dd/MM/yyyy HH:mm', { locale: ptBR })}
                            </TableCell>
                          </TableRow>
                        ))}
                        {leads.length === 0 && (
                          <TableRow>
                            <TableCell colSpan={5} className="text-center text-muted-foreground py-12">
                              Nenhum lead encontrado
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Admin;
