import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { TableRow, TableCell } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GripVertical, Pencil, Trash2, Play, Pause } from 'lucide-react';

interface PlaylistSong {
  id: string;
  title: string;
  artist: string;
  album: string | null;
  duration: string | null;
  cover_url: string | null;
  audio_url?: string | null;
  order: number;
}

interface SortableSongItemProps {
  song: PlaylistSong;
  onEdit: (song: PlaylistSong) => void;
  onDelete: (id: string) => void;
  isPlaying: boolean;
  onTogglePlay: (song: PlaylistSong) => void;
}

const SortableSongItem = ({ 
  song, 
  onEdit, 
  onDelete, 
  isPlaying, 
  onTogglePlay 
}: SortableSongItemProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: song.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <TableRow 
      ref={setNodeRef} 
      style={style} 
      className={`hover:bg-muted/20 ${isDragging ? 'bg-muted/30' : ''}`}
    >
      <TableCell className="w-10">
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing p-1 hover:bg-muted rounded"
        >
          <GripVertical className="h-4 w-4 text-muted-foreground" />
        </button>
      </TableCell>
      <TableCell className="font-mono text-muted-foreground w-12">{song.order}</TableCell>
      <TableCell className="font-medium">{song.title}</TableCell>
      <TableCell>{song.artist}</TableCell>
      <TableCell className="text-muted-foreground">{song.album || '-'}</TableCell>
      <TableCell>
        {song.audio_url ? (
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => onTogglePlay(song)}
            >
              {isPlaying ? (
                <Pause className="h-4 w-4 text-primary" />
              ) : (
                <Play className="h-4 w-4 text-primary" />
              )}
            </Button>
            <Badge variant="default" className="bg-green-500/20 text-green-500 border-green-500/30">
              Uploaded
            </Badge>
          </div>
        ) : (
          <Badge variant="outline" className="text-muted-foreground">
            Sem áudio
          </Badge>
        )}
      </TableCell>
      <TableCell className="text-muted-foreground">{song.duration || '-'}</TableCell>
      <TableCell className="text-right">
        <div className="flex justify-end gap-1">
          <Button variant="ghost" size="icon" onClick={() => onEdit(song)} className="h-8 w-8">
            <Pencil className="h-4 w-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => onDelete(song.id)} 
            className="h-8 w-8 text-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
};

export default SortableSongItem;