import { Card } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  color: 'primary' | 'accent' | 'destructive' | 'muted';
}

const StatsCard = ({ title, value, icon: Icon, color }: StatsCardProps) => {
  const colorClasses = {
    primary: 'from-primary/20 to-primary/5 text-primary',
    accent: 'from-accent/20 to-accent/5 text-accent',
    destructive: 'from-destructive/20 to-destructive/5 text-destructive',
    muted: 'from-muted to-muted/50 text-muted-foreground',
  };

  const iconBgClasses = {
    primary: 'bg-primary/10',
    accent: 'bg-accent/10',
    destructive: 'bg-destructive/10',
    muted: 'bg-muted',
  };

  return (
    <Card className={cn(
      'relative overflow-hidden border-border/50 bg-gradient-to-br',
      colorClasses[color]
    )}>
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground font-medium">{title}</p>
            <p className="text-3xl font-bold mt-1 text-foreground">{value}</p>
          </div>
          <div className={cn('p-3 rounded-xl', iconBgClasses[color])}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
      </div>
    </Card>
  );
};

export default StatsCard;
