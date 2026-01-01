import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Upload, X, Music, Image as ImageIcon, File } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FileUploadProps {
  onUpload: (file: File) => Promise<string | null>;
  accept?: string;
  uploading?: boolean;
  progress?: number;
  currentUrl?: string;
  onClear?: () => void;
  label?: string;
  icon?: 'music' | 'image' | 'file';
}

const FileUpload = ({
  onUpload,
  accept = '*/*',
  uploading = false,
  progress = 0,
  currentUrl,
  onClear,
  label = 'Selecionar arquivo',
  icon = 'file',
}: FileUploadProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);

  const IconComponent = {
    music: Music,
    image: ImageIcon,
    file: File,
  }[icon];

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await onUpload(file);
    }
    // Reset input
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const file = e.dataTransfer.files?.[0];
    if (file) {
      await onUpload(file);
    }
  };

  return (
    <div className="space-y-2">
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="hidden"
        disabled={uploading}
      />
      
      {currentUrl ? (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50 border border-border">
          <IconComponent className="h-5 w-5 text-primary" />
          <span className="flex-1 text-sm truncate text-muted-foreground">
            {currentUrl.split('/').pop()}
          </span>
          {onClear && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={onClear}
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      ) : (
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={cn(
            'relative flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-lg cursor-pointer transition-all',
            dragActive 
              ? 'border-primary bg-primary/5' 
              : 'border-border hover:border-primary/50 hover:bg-muted/30',
            uploading && 'pointer-events-none opacity-50'
          )}
        >
          <IconComponent className="h-8 w-8 text-muted-foreground mb-2" />
          <p className="text-sm text-muted-foreground text-center">
            {uploading ? 'Enviando...' : label}
          </p>
          <p className="text-xs text-muted-foreground/60 mt-1">
            Arraste ou clique para selecionar
          </p>
        </div>
      )}

      {uploading && (
        <Progress value={progress} className="h-1" />
      )}
    </div>
  );
};

export default FileUpload;
