import { useState } from 'react';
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
import { toast } from 'sonner';
import { 
  LogOut, Plus, Pencil, Trash2, FileText, Briefcase, Music, 
  MessageSquare, Loader2, Home, Eye
} from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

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

  // Form states
  const [blogForm, setBlogForm] = useState({
    title: '', slug: '', excerpt: '', content: '', category: '', image_url: '', published: false
  });
  const [projectForm, setProjectForm] = useState({
    title: '', description: '', category: '', images: '', technologies: '', link: '', featured: false
  });
  const [songForm, setSongForm] = useState({
    title: '', artist: '', album: '', duration: '', cover_url: '', spotify_url: '', youtube_url: '', apple_music_url: '', order: 0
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

  // Reset forms
  const resetBlogForm = () => {
    setBlogForm({ title: '', slug: '', excerpt: '', content: '', category: '', image_url: '', published: false });
    setEditingBlog(null);
  };

  const resetProjectForm = () => {
    setProjectForm({ title: '', description: '', category: '', images: '', technologies: '', link: '', featured: false });
    setEditingProject(null);
  };

  const resetSongForm = () => {
    setSongForm({ title: '', artist: '', album: '', duration: '', cover_url: '', spotify_url: '', youtube_url: '', apple_music_url: '', order: 0 });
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

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    navigate('/auth');
    return null;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Acesso Negado</CardTitle>
            <CardDescription>Você não tem permissão para acessar esta área.</CardDescription>
          </CardHeader>
          <CardContent className="flex gap-2">
            <Button onClick={() => navigate('/')}>
              <Home className="mr-2 h-4 w-4" />
              Voltar ao site
            </Button>
            <Button variant="outline" onClick={handleSignOut}>
              <LogOut className="mr-2 h-4 w-4" />
              Sair
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Admin Panel
            </h1>
            <Badge variant="secondary">Luis Oliveira</Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => navigate('/')}>
              <Eye className="mr-2 h-4 w-4" />
              Ver site
            </Button>
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              <LogOut className="mr-2 h-4 w-4" />
              Sair
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="blog" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="blog" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Blog
            </TabsTrigger>
            <TabsTrigger value="portfolio" className="flex items-center gap-2">
              <Briefcase className="h-4 w-4" />
              Portfólio
            </TabsTrigger>
            <TabsTrigger value="playlist" className="flex items-center gap-2">
              <Music className="h-4 w-4" />
              Playlist
            </TabsTrigger>
            <TabsTrigger value="leads" className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              Leads
            </TabsTrigger>
          </TabsList>

          {/* Blog Tab */}
          <TabsContent value="blog">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Posts do Blog</CardTitle>
                  <CardDescription>Gerencie os artigos do blog</CardDescription>
                </div>
                <Dialog open={blogDialogOpen} onOpenChange={(open) => { setBlogDialogOpen(open); if (!open) resetBlogForm(); }}>
                  <DialogTrigger asChild>
                    <Button><Plus className="mr-2 h-4 w-4" />Novo Post</Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>{editingBlog ? 'Editar Post' : 'Novo Post'}</DialogTitle>
                      <DialogDescription>Preencha os dados do artigo</DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleBlogSubmit} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Título</Label>
                          <Input value={blogForm.title} onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })} required />
                        </div>
                        <div className="space-y-2">
                          <Label>Slug (URL)</Label>
                          <Input value={blogForm.slug} onChange={(e) => setBlogForm({ ...blogForm, slug: e.target.value })} required />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>Categoria</Label>
                        <Input value={blogForm.category} onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })} required />
                      </div>
                      <div className="space-y-2">
                        <Label>Resumo</Label>
                        <Textarea value={blogForm.excerpt} onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })} required />
                      </div>
                      <div className="space-y-2">
                        <Label>Conteúdo (Markdown)</Label>
                        <Textarea value={blogForm.content} onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })} rows={10} required />
                      </div>
                      <div className="space-y-2">
                        <Label>URL da Imagem</Label>
                        <Input value={blogForm.image_url} onChange={(e) => setBlogForm({ ...blogForm, image_url: e.target.value })} />
                      </div>
                      <div className="flex items-center gap-2">
                        <Switch checked={blogForm.published} onCheckedChange={(checked) => setBlogForm({ ...blogForm, published: checked })} />
                        <Label>Publicado</Label>
                      </div>
                      <Button type="submit" className="w-full" disabled={blogMutation.isPending}>
                        {blogMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                        {editingBlog ? 'Atualizar' : 'Criar'} Post
                      </Button>
                    </form>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                {blogsLoading ? (
                  <div className="flex justify-center py-8"><Loader2 className="h-8 w-8 animate-spin" /></div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Título</TableHead>
                        <TableHead>Categoria</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Data</TableHead>
                        <TableHead className="text-right">Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {blogs.map((blog) => (
                        <TableRow key={blog.id}>
                          <TableCell className="font-medium">{blog.title}</TableCell>
                          <TableCell>{blog.category}</TableCell>
                          <TableCell>
                            <Badge variant={blog.published ? 'default' : 'secondary'}>
                              {blog.published ? 'Publicado' : 'Rascunho'}
                            </Badge>
                          </TableCell>
                          <TableCell>{format(new Date(blog.created_at), 'dd/MM/yyyy', { locale: ptBR })}</TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="icon" onClick={() => handleEditBlog(blog)}>
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => deleteBlogMutation.mutate(blog.id)}>
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                      {blogs.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                            Nenhum post encontrado
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Projetos do Portfólio</CardTitle>
                  <CardDescription>Gerencie os projetos exibidos no portfólio</CardDescription>
                </div>
                <Dialog open={projectDialogOpen} onOpenChange={(open) => { setProjectDialogOpen(open); if (!open) resetProjectForm(); }}>
                  <DialogTrigger asChild>
                    <Button><Plus className="mr-2 h-4 w-4" />Novo Projeto</Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>{editingProject ? 'Editar Projeto' : 'Novo Projeto'}</DialogTitle>
                      <DialogDescription>Preencha os dados do projeto</DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleProjectSubmit} className="space-y-4">
                      <div className="space-y-2">
                        <Label>Título</Label>
                        <Input value={projectForm.title} onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })} required />
                      </div>
                      <div className="space-y-2">
                        <Label>Descrição</Label>
                        <Textarea value={projectForm.description} onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })} required />
                      </div>
                      <div className="space-y-2">
                        <Label>Categoria</Label>
                        <Input value={projectForm.category} onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })} required />
                      </div>
                      <div className="space-y-2">
                        <Label>URLs das Imagens (separadas por vírgula)</Label>
                        <Textarea value={projectForm.images} onChange={(e) => setProjectForm({ ...projectForm, images: e.target.value })} />
                      </div>
                      <div className="space-y-2">
                        <Label>Tecnologias (separadas por vírgula)</Label>
                        <Input value={projectForm.technologies} onChange={(e) => setProjectForm({ ...projectForm, technologies: e.target.value })} />
                      </div>
                      <div className="space-y-2">
                        <Label>Link do Projeto</Label>
                        <Input value={projectForm.link} onChange={(e) => setProjectForm({ ...projectForm, link: e.target.value })} />
                      </div>
                      <div className="flex items-center gap-2">
                        <Switch checked={projectForm.featured} onCheckedChange={(checked) => setProjectForm({ ...projectForm, featured: checked })} />
                        <Label>Destaque</Label>
                      </div>
                      <Button type="submit" className="w-full" disabled={projectMutation.isPending}>
                        {projectMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                        {editingProject ? 'Atualizar' : 'Criar'} Projeto
                      </Button>
                    </form>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                {projectsLoading ? (
                  <div className="flex justify-center py-8"><Loader2 className="h-8 w-8 animate-spin" /></div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Título</TableHead>
                        <TableHead>Categoria</TableHead>
                        <TableHead>Destaque</TableHead>
                        <TableHead>Data</TableHead>
                        <TableHead className="text-right">Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {projects.map((project) => (
                        <TableRow key={project.id}>
                          <TableCell className="font-medium">{project.title}</TableCell>
                          <TableCell>{project.category}</TableCell>
                          <TableCell>
                            <Badge variant={project.featured ? 'default' : 'secondary'}>
                              {project.featured ? 'Sim' : 'Não'}
                            </Badge>
                          </TableCell>
                          <TableCell>{format(new Date(project.created_at), 'dd/MM/yyyy', { locale: ptBR })}</TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="icon" onClick={() => handleEditProject(project)}>
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => deleteProjectMutation.mutate(project.id)}>
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                      {projects.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                            Nenhum projeto encontrado
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Playlist Tab */}
          <TabsContent value="playlist">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Playlist</CardTitle>
                  <CardDescription>Gerencie as músicas da playlist</CardDescription>
                </div>
                <Dialog open={songDialogOpen} onOpenChange={(open) => { setSongDialogOpen(open); if (!open) resetSongForm(); }}>
                  <DialogTrigger asChild>
                    <Button><Plus className="mr-2 h-4 w-4" />Nova Música</Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>{editingSong ? 'Editar Música' : 'Nova Música'}</DialogTitle>
                      <DialogDescription>Preencha os dados da música</DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleSongSubmit} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Título</Label>
                          <Input value={songForm.title} onChange={(e) => setSongForm({ ...songForm, title: e.target.value })} required />
                        </div>
                        <div className="space-y-2">
                          <Label>Artista</Label>
                          <Input value={songForm.artist} onChange={(e) => setSongForm({ ...songForm, artist: e.target.value })} required />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Álbum</Label>
                          <Input value={songForm.album} onChange={(e) => setSongForm({ ...songForm, album: e.target.value })} />
                        </div>
                        <div className="space-y-2">
                          <Label>Duração</Label>
                          <Input value={songForm.duration} onChange={(e) => setSongForm({ ...songForm, duration: e.target.value })} placeholder="3:45" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>URL da Capa</Label>
                        <Input value={songForm.cover_url} onChange={(e) => setSongForm({ ...songForm, cover_url: e.target.value })} />
                      </div>
                      <div className="space-y-2">
                        <Label>Link Spotify</Label>
                        <Input value={songForm.spotify_url} onChange={(e) => setSongForm({ ...songForm, spotify_url: e.target.value })} />
                      </div>
                      <div className="space-y-2">
                        <Label>Link YouTube</Label>
                        <Input value={songForm.youtube_url} onChange={(e) => setSongForm({ ...songForm, youtube_url: e.target.value })} />
                      </div>
                      <div className="space-y-2">
                        <Label>Link Apple Music</Label>
                        <Input value={songForm.apple_music_url} onChange={(e) => setSongForm({ ...songForm, apple_music_url: e.target.value })} />
                      </div>
                      <div className="space-y-2">
                        <Label>Ordem</Label>
                        <Input type="number" value={songForm.order} onChange={(e) => setSongForm({ ...songForm, order: parseInt(e.target.value) || 0 })} />
                      </div>
                      <Button type="submit" className="w-full" disabled={songMutation.isPending}>
                        {songMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                        {editingSong ? 'Atualizar' : 'Adicionar'} Música
                      </Button>
                    </form>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                {songsLoading ? (
                  <div className="flex justify-center py-8"><Loader2 className="h-8 w-8 animate-spin" /></div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>#</TableHead>
                        <TableHead>Título</TableHead>
                        <TableHead>Artista</TableHead>
                        <TableHead>Álbum</TableHead>
                        <TableHead>Duração</TableHead>
                        <TableHead className="text-right">Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {songs.map((song) => (
                        <TableRow key={song.id}>
                          <TableCell>{song.order}</TableCell>
                          <TableCell className="font-medium">{song.title}</TableCell>
                          <TableCell>{song.artist}</TableCell>
                          <TableCell>{song.album || '-'}</TableCell>
                          <TableCell>{song.duration || '-'}</TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="icon" onClick={() => handleEditSong(song)}>
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => deleteSongMutation.mutate(song.id)}>
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                      {songs.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                            Nenhuma música encontrada
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Leads Tab */}
          <TabsContent value="leads">
            <Card>
              <CardHeader>
                <CardTitle>Leads / Contatos</CardTitle>
                <CardDescription>Mensagens recebidas pelo formulário de contato</CardDescription>
              </CardHeader>
              <CardContent>
                {leadsLoading ? (
                  <div className="flex justify-center py-8"><Loader2 className="h-8 w-8 animate-spin" /></div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Nome</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Telefone</TableHead>
                        <TableHead>Mensagem</TableHead>
                        <TableHead>Data</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {leads.map((lead) => (
                        <TableRow key={lead.id}>
                          <TableCell className="font-medium">{lead.name}</TableCell>
                          <TableCell>{lead.email}</TableCell>
                          <TableCell>{lead.phone || '-'}</TableCell>
                          <TableCell className="max-w-xs truncate">{lead.message}</TableCell>
                          <TableCell>{format(new Date(lead.created_at), 'dd/MM/yyyy HH:mm', { locale: ptBR })}</TableCell>
                        </TableRow>
                      ))}
                      {leads.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                            Nenhum lead encontrado
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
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
