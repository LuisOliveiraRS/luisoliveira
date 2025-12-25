import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, Calendar, User, Clock, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

// Dados estáticos para demonstração enquanto não há posts no banco
const staticPosts = [
  {
    id: '1',
    slug: 'tendencias-ia-2024',
    title: 'Tendências de IA para 2024',
    excerpt: 'Descubra as principais tendências de Inteligência Artificial que vão revolucionar o mercado nos próximos anos.',
    content: `
# Tendências de IA para 2024

A Inteligência Artificial está transformando rapidamente o mundo dos negócios e a tecnologia. Neste artigo, exploramos as principais tendências que moldarão o cenário da IA em 2024.

## 1. IA Generativa Avançada

A IA generativa, como o ChatGPT e o DALL-E, continuará evoluindo com modelos mais sofisticados e capazes de criar conteúdo ainda mais realista e útil.

### Aplicações práticas:
- Criação de conteúdo automatizada
- Design assistido por IA
- Geração de código
- Assistentes virtuais mais inteligentes

## 2. Automação Empresarial

Empresas estão adotando IA para automatizar processos complexos, desde atendimento ao cliente até análise de dados financeiros.

## 3. IA Ética e Responsável

Com o crescimento da IA, também cresce a preocupação com seu uso ético. Regulamentações e frameworks de governança serão essenciais.

## 4. Edge AI

O processamento de IA diretamente em dispositivos (edge computing) permitirá aplicações mais rápidas e privadas.

## Conclusão

2024 será um ano decisivo para a IA, com avanços significativos que impactarão todos os setores da economia.
    `,
    category: 'Inteligência Artificial',
    image_url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop&q=60',
    author_name: 'Luis Oliveira',
    created_at: '2024-01-15T10:00:00Z',
    published: true,
  },
  {
    id: '2',
    slug: 'design-sistemas-modernos',
    title: 'Design Systems: O Futuro do Design',
    excerpt: 'Como design systems estão revolucionando a forma como criamos interfaces digitais consistentes e escaláveis.',
    content: `
# Design Systems: O Futuro do Design

Design Systems são coleções de componentes reutilizáveis, guias e padrões que permitem criar interfaces digitais consistentes e escaláveis.

## Por que Design Systems são importantes?

### Consistência
Mantém a experiência do usuário uniforme em todos os produtos e plataformas.

### Eficiência
Acelera o desenvolvimento ao reutilizar componentes prontos.

### Escalabilidade
Facilita o crescimento do produto mantendo a qualidade.

## Elementos de um Design System

1. **Tokens de Design**: cores, tipografia, espaçamentos
2. **Componentes**: botões, inputs, cards, modais
3. **Padrões**: layouts, navegação, formulários
4. **Documentação**: guias de uso e boas práticas

## Ferramentas populares

- Figma
- Storybook
- Tailwind CSS
- Radix UI

## Conclusão

Investir em um Design System é investir na qualidade e escalabilidade do seu produto.
    `,
    category: 'Design',
    image_url: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&auto=format&fit=crop&q=60',
    author_name: 'Luis Oliveira',
    created_at: '2024-01-10T10:00:00Z',
    published: true,
  },
  {
    id: '3',
    slug: 'react-19-novidades',
    title: 'React 19: Novidades e Melhorias',
    excerpt: 'Conheça as principais novidades do React 19 e como elas vão impactar o desenvolvimento de aplicações.',
    content: `
# React 19: Novidades e Melhorias

O React 19 traz diversas melhorias de performance e novas APIs que facilitam o desenvolvimento de aplicações modernas.

## Principais Novidades

### 1. Actions

Uma nova forma de lidar com mutações de dados e estados de formulário.

### 2. Server Components

Melhorias significativas nos React Server Components para renderização no servidor.

### 3. Asset Loading

Nova API para carregamento de recursos como imagens e scripts.

### 4. Document Metadata

Suporte nativo para gerenciar tags de metadata no head do documento.

## Melhorias de Performance

- Renderização mais rápida
- Menor tamanho do bundle
- Melhor hidratação

## Conclusão

React 19 representa uma evolução significativa do framework, tornando-o ainda mais poderoso e eficiente.
    `,
    category: 'Desenvolvimento',
    image_url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=60',
    author_name: 'Luis Oliveira',
    created_at: '2024-01-05T10:00:00Z',
    published: true,
  },
];

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();

  const { data: post, isLoading } = useQuery({
    queryKey: ['blog-post', slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('slug', slug)
        .eq('published', true)
        .maybeSingle();
      
      if (error) throw error;
      
      // Se não encontrar no banco, busca nos dados estáticos
      if (!data) {
        const staticPost = staticPosts.find(p => p.slug === slug);
        return staticPost || null;
      }
      
      return data;
    },
  });

  const { data: relatedPosts } = useQuery({
    queryKey: ['related-posts', post?.category],
    queryFn: async () => {
      if (!post) return [];
      
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('category', post.category)
        .eq('published', true)
        .neq('id', post.id)
        .limit(3);
      
      if (error) throw error;
      
      // Se não encontrar no banco, busca nos dados estáticos
      if (!data || data.length === 0) {
        return staticPosts.filter(p => p.category === post.category && p.slug !== slug).slice(0, 3);
      }
      
      return data;
    },
    enabled: !!post,
  });

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  const handleShare = (platform: string) => {
    const text = post?.title || '';
    let url = '';
    
    switch (platform) {
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
        break;
      case 'twitter':
        url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`;
        break;
      case 'linkedin':
        url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
        break;
    }
    
    window.open(url, '_blank', 'width=600,height=400');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-20">
          <Skeleton className="h-8 w-32 mb-8" />
          <Skeleton className="h-12 w-3/4 mb-4" />
          <Skeleton className="h-6 w-1/2 mb-8" />
          <Skeleton className="h-96 w-full mb-8" />
          <Skeleton className="h-6 w-full mb-2" />
          <Skeleton className="h-6 w-full mb-2" />
          <Skeleton className="h-6 w-3/4" />
        </main>
        <Footer />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl font-bold mb-4">Artigo não encontrado</h1>
          <p className="text-muted-foreground mb-8">O artigo que você procura não existe ou foi removido.</p>
          <Button asChild>
            <Link to="/#blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar ao blog
            </Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-20">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Button variant="ghost" asChild className="p-0 h-auto hover:bg-transparent">
            <Link to="/#blog" className="flex items-center text-muted-foreground hover:text-primary transition-colors">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar ao blog
            </Link>
          </Button>
        </div>

        <article className="max-w-4xl mx-auto">
          {/* Header do artigo */}
          <header className="mb-8">
            <Badge className="mb-4">{post.category}</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">{post.title}</h1>
            
            <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{post.author_name}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{format(new Date(post.created_at), "d 'de' MMMM, yyyy", { locale: ptBR })}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>~{Math.ceil(post.content.split(' ').length / 200)} min de leitura</span>
              </div>
            </div>
          </header>

          {/* Imagem principal */}
          {post.image_url && (
            <div className="relative aspect-video mb-8 rounded-xl overflow-hidden">
              <img 
                src={post.image_url} 
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Conteúdo */}
          <div className="prose prose-lg dark:prose-invert max-w-none mb-12">
            {post.content.split('\n').map((paragraph, index) => {
              if (paragraph.startsWith('# ')) {
                return <h1 key={index} className="text-3xl font-bold mt-8 mb-4">{paragraph.replace('# ', '')}</h1>;
              }
              if (paragraph.startsWith('## ')) {
                return <h2 key={index} className="text-2xl font-bold mt-6 mb-3">{paragraph.replace('## ', '')}</h2>;
              }
              if (paragraph.startsWith('### ')) {
                return <h3 key={index} className="text-xl font-bold mt-4 mb-2">{paragraph.replace('### ', '')}</h3>;
              }
              if (paragraph.startsWith('- ')) {
                return <li key={index} className="ml-4">{paragraph.replace('- ', '')}</li>;
              }
              if (paragraph.trim() === '') {
                return null;
              }
              return <p key={index} className="mb-4 text-foreground/80 leading-relaxed">{paragraph}</p>;
            })}
          </div>

          {/* Compartilhar */}
          <div className="border-t border-b border-border py-6 mb-12">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Share2 className="h-5 w-5" />
                <span>Compartilhar:</span>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" onClick={() => handleShare('facebook')}>
                  <Facebook className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={() => handleShare('twitter')}>
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={() => handleShare('linkedin')}>
                  <Linkedin className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </article>

        {/* Artigos relacionados */}
        {relatedPosts && relatedPosts.length > 0 && (
          <section className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold mb-8">Artigos Relacionados</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <Card key={relatedPost.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                  <Link to={`/blog/${relatedPost.slug}`}>
                    <div className="aspect-video overflow-hidden">
                      <img 
                        src={relatedPost.image_url || 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&auto=format&fit=crop&q=60'} 
                        alt={relatedPost.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardHeader>
                      <Badge variant="outline" className="w-fit mb-2">{relatedPost.category}</Badge>
                      <CardTitle className="line-clamp-2 group-hover:text-primary transition-colors">
                        {relatedPost.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-sm line-clamp-2">{relatedPost.excerpt}</p>
                    </CardContent>
                  </Link>
                </Card>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default BlogPost;
