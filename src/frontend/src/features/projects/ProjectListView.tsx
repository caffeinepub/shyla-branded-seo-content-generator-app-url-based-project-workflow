import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useListProjects } from '../../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, FileText, Loader2, Lock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface ProjectListViewProps {
  onStartNew: () => void;
  onOpenProject: (projectId: string) => void;
}

export default function ProjectListView({ onStartNew, onOpenProject }: ProjectListViewProps) {
  const { identity } = useInternetIdentity();
  const { data: projects, isLoading } = useListProjects();

  const isAuthenticated = !!identity;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-chart-2/20 text-chart-2 border-chart-2/30';
      case 'completed':
        return 'bg-chart-1/20 text-chart-1 border-chart-1/30';
      case 'draft':
        return 'bg-muted text-muted-foreground border-border';
      case 'archived':
        return 'bg-muted/50 text-muted-foreground/70 border-border/50';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="text-center space-y-4 py-8">
        <h2 className="text-3xl md:text-4xl font-bold text-balance">
          Create SEO-Optimized Content for Shyla
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance">
          Generate professional, search-engine-friendly content with competitor analysis and brand voice customization.
        </p>
        <Button onClick={onStartNew} size="lg" className="gap-2 mt-4">
          <Plus className="w-5 h-5" />
          Start New Project
        </Button>
      </div>

      {/* Projects List */}
      {isAuthenticated && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold">Your Projects</h3>
            {isLoading && <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />}
          </div>

          {!isLoading && projects && projects.length === 0 && (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                <FileText className="w-12 h-12 text-muted-foreground/50 mb-4" />
                <p className="text-muted-foreground mb-4">No projects yet. Start your first one!</p>
                <Button onClick={onStartNew} variant="outline" className="gap-2">
                  <Plus className="w-4 h-4" />
                  Create Project
                </Button>
              </CardContent>
            </Card>
          )}

          {projects && projects.length > 0 && (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <Card
                  key={project.id}
                  className="hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => onOpenProject(project.id)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-lg line-clamp-2">{project.title}</CardTitle>
                      <Badge variant="outline" className={getStatusColor(project.status)}>
                        {project.status}
                      </Badge>
                    </div>
                    <CardDescription className="flex items-center gap-2">
                      <span className="text-xs">
                        {formatDistanceToNow(Number(project.timestamp) / 1000000, { addSuffix: true })}
                      </span>
                      {project.isService && (
                        <Badge variant="secondary" className="text-xs">
                          Service
                        </Badge>
                      )}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Demo Mode Notice */}
      {!isAuthenticated && (
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="flex items-start gap-3 py-6">
            <Lock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
            <div className="space-y-1">
              <p className="font-medium text-foreground">Demo Mode</p>
              <p className="text-sm text-muted-foreground">
                You can create and generate content without logging in, but your projects won't be saved. Login to save and manage your projects.
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
