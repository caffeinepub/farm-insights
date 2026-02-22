import { BookOpen, GraduationCap, Sprout, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useGetAllAcademySections } from '../hooks/useQueries';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function Academy() {
  const { data: sections, isLoading, error } = useGetAllAcademySections();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Banner */}
      <div className="relative w-full h-64 md:h-80 overflow-hidden bg-gradient-to-r from-primary/20 to-secondary/20">
        <img
          src="/assets/generated/academy-hero.dim_1200x400.png"
          alt="Farm Academy - Learning Resources"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-4 px-4">
            <div className="flex justify-center">
              <div className="h-20 w-20 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center">
                <GraduationCap className="h-10 w-10 text-primary" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-display text-foreground">
              Farm Academy
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Learn modern farming techniques and best practices to maximize your harvest
            </p>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container py-12">
        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <div className="text-center space-y-4">
              <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
              <p className="text-muted-foreground">Loading educational content...</p>
            </div>
          </div>
        )}

        {error && (
          <Alert variant="destructive" className="max-w-2xl mx-auto">
            <AlertDescription>
              Failed to load academy content. Please try again later.
            </AlertDescription>
          </Alert>
        )}

        {!isLoading && !error && sections && sections.length === 0 && (
          <div className="text-center py-12 space-y-4">
            <div className="flex justify-center">
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                <BookOpen className="h-8 w-8 text-muted-foreground" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-foreground">No Content Available</h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Educational modules are being prepared. Check back soon for farming tips and best practices.
            </p>
          </div>
        )}

        {!isLoading && !error && sections && sections.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sections.map(([id, section]) => (
              <Card key={id.toString()} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Sprout className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-xl font-display line-clamp-2">
                        {section.title}
                      </CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed whitespace-pre-wrap">
                    {section.content}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
