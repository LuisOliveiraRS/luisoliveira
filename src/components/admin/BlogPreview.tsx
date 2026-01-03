import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, User, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface BlogPreviewProps {
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image_url: string;
  author_name?: string;
}

const BlogPreview = ({ 
  title, 
  excerpt, 
  content, 
  category, 
  image_url, 
  author_name = 'Luis Oliveira' 
}: BlogPreviewProps) => {
  const wordCount = content.split(' ').filter(Boolean).length;
  const readTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <Card className="bg-background/50 border-border/50 overflow-hidden">
      <CardContent className="p-0">
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="space-y-4">
            {category && (
              <Badge variant="default" className="bg-primary text-primary-foreground">
                {category}
              </Badge>
            )}
            
            <h1 className="text-2xl md:text-3xl font-bold leading-tight">
              {title || 'Título do post'}
            </h1>
            
            <p className="text-muted-foreground text-sm leading-relaxed">
              {excerpt || 'Resumo do post aparecerá aqui...'}
            </p>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground border-t border-border/50 pt-4">
              <div className="flex items-center gap-1.5">
                <User className="h-4 w-4" />
                <span>{author_name}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                <span>{format(new Date(), "d 'de' MMMM, yyyy", { locale: ptBR })}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                <span>~{readTime} min de leitura</span>
              </div>
            </div>
          </div>

          {/* Image */}
          {image_url && (
            <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
              <img 
                src={image_url} 
                alt={title || 'Imagem do post'}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
          )}

          {/* Content Preview */}
          <div className="prose prose-sm dark:prose-invert max-w-none space-y-3">
            {content ? (
              content.split('\n').map((paragraph, index) => {
                if (!paragraph.trim()) return null;
                
                if (paragraph.startsWith('# ')) {
                  return (
                    <h1 key={index} className="text-xl font-bold mt-6 mb-3 text-foreground">
                      {paragraph.replace('# ', '')}
                    </h1>
                  );
                }
                if (paragraph.startsWith('## ')) {
                  return (
                    <h2 key={index} className="text-lg font-bold mt-4 mb-2 text-foreground">
                      {paragraph.replace('## ', '')}
                    </h2>
                  );
                }
                if (paragraph.startsWith('### ')) {
                  return (
                    <h3 key={index} className="text-base font-bold mt-3 mb-2 text-foreground">
                      {paragraph.replace('### ', '')}
                    </h3>
                  );
                }
                if (paragraph.startsWith('- ')) {
                  return (
                    <li key={index} className="ml-4 text-foreground/80">
                      {paragraph.replace('- ', '')}
                    </li>
                  );
                }
                if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                  return (
                    <p key={index} className="font-bold text-foreground">
                      {paragraph.replace(/\*\*/g, '')}
                    </p>
                  );
                }
                return (
                  <p key={index} className="text-foreground/80 leading-relaxed">
                    {paragraph}
                  </p>
                );
              })
            ) : (
              <p className="text-muted-foreground italic">
                O conteúdo do post aparecerá aqui...
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default BlogPreview;
