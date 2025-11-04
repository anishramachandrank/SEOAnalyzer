import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type SEOAnalysis } from "@shared/schema";

interface GooglePreviewProps {
  seoData: SEOAnalysis;
}

export function GooglePreview({ seoData }: GooglePreviewProps) {
  const displayUrl = seoData.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const title = seoData.title || seoData.ogTitle || 'Untitled Page';
  const description = seoData.description || seoData.ogDescription || '';

  return (
    <Card className="overflow-hidden" data-testid="card-google-preview">
      <CardHeader className="space-y-1 pb-4">
        <CardTitle className="text-xl font-semibold">Google Search Preview</CardTitle>
        <p className="text-sm text-muted-foreground">
          How your page appears in Google search results
        </p>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border bg-card p-6 space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center text-xs font-medium">
              {displayUrl.charAt(0).toUpperCase()}
            </div>
            <div className="flex flex-col">
              <span className="text-sm text-foreground font-medium line-clamp-1">
                {displayUrl.split('/')[0]}
              </span>
            </div>
          </div>
          
          <div className="text-xs text-muted-foreground mb-2" data-testid="text-google-url">
            {displayUrl}
          </div>
          
          <h3 className="text-xl text-[#1a0dab] hover:underline cursor-pointer font-normal line-clamp-2 leading-snug" data-testid="text-google-title">
            {title}
          </h3>
          
          {description && (
            <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed" data-testid="text-google-description">
              {description}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
