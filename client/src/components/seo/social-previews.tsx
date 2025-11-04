import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type SEOAnalysis } from "@shared/schema";
import { Image as ImageIcon } from "lucide-react";

interface SocialPreviewsProps {
  seoData: SEOAnalysis;
}

export function SocialPreviews({ seoData }: SocialPreviewsProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <OpenGraphPreview seoData={seoData} />
      <TwitterPreview seoData={seoData} />
    </div>
  );
}

function OpenGraphPreview({ seoData }: SocialPreviewsProps) {
  const title = seoData.ogTitle || seoData.title || 'Untitled';
  const description = seoData.ogDescription || seoData.description || '';
  const domain = seoData.url.replace(/^https?:\/\//, '').split('/')[0];
  const hasImage = !!seoData.ogImage;

  return (
    <Card data-testid="card-opengraph-preview">
      <CardHeader className="space-y-1 pb-4">
        <CardTitle className="text-xl font-semibold">Open Graph Preview</CardTitle>
        <p className="text-sm text-muted-foreground">
          Facebook, LinkedIn, Discord
        </p>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border bg-card overflow-hidden">
          <div className="aspect-[1.91/1] bg-muted flex items-center justify-center relative overflow-hidden">
            {hasImage ? (
              <img 
                src={seoData.ogImage} 
                alt={title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const parent = e.currentTarget.parentElement;
                  if (parent) {
                    const fallback = parent.querySelector('.fallback-icon');
                    if (fallback) (fallback as HTMLElement).style.display = 'flex';
                  }
                }}
                data-testid="img-og-image"
              />
            ) : null}
            <div className={`${hasImage ? 'absolute' : ''} fallback-icon inset-0 flex items-center justify-center`}>
              <ImageIcon className="h-12 w-12 text-muted-foreground" />
            </div>
          </div>
          <div className="p-4 space-y-1 bg-card">
            <div className="text-xs text-muted-foreground uppercase" data-testid="text-og-domain">
              {domain}
            </div>
            <h4 className="font-semibold line-clamp-1" data-testid="text-og-title">
              {title}
            </h4>
            {description && (
              <p className="text-sm text-muted-foreground line-clamp-2" data-testid="text-og-description">
                {description}
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function TwitterPreview({ seoData }: SocialPreviewsProps) {
  const title = seoData.twitterTitle || seoData.ogTitle || seoData.title || 'Untitled';
  const description = seoData.twitterDescription || seoData.ogDescription || seoData.description || '';
  const image = seoData.twitterImage || seoData.ogImage;
  const domain = seoData.url.replace(/^https?:\/\//, '').split('/')[0];
  const cardType = seoData.twitterCard || 'summary';
  const isLargeCard = cardType === 'summary_large_image';

  return (
    <Card data-testid="card-twitter-preview">
      <CardHeader className="space-y-1 pb-4">
        <CardTitle className="text-xl font-semibold">Twitter Card Preview</CardTitle>
        <p className="text-sm text-muted-foreground">
          X (Twitter)
        </p>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border bg-card overflow-hidden">
          {isLargeCard ? (
            <>
              <div className="aspect-[2/1] bg-muted flex items-center justify-center relative overflow-hidden">
                {image ? (
                  <img 
                    src={image} 
                    alt={title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      const parent = e.currentTarget.parentElement;
                      if (parent) {
                        const fallback = parent.querySelector('.fallback-icon');
                        if (fallback) (fallback as HTMLElement).style.display = 'flex';
                      }
                    }}
                    data-testid="img-twitter-image"
                  />
                ) : null}
                <div className={`${image ? 'absolute' : ''} fallback-icon inset-0 flex items-center justify-center`}>
                  <ImageIcon className="h-12 w-12 text-muted-foreground" />
                </div>
              </div>
              <div className="p-4 space-y-1">
                <div className="text-xs text-muted-foreground" data-testid="text-twitter-domain">
                  {domain}
                </div>
                <h4 className="font-semibold line-clamp-1" data-testid="text-twitter-title">
                  {title}
                </h4>
                {description && (
                  <p className="text-sm text-muted-foreground line-clamp-2" data-testid="text-twitter-description">
                    {description}
                  </p>
                )}
              </div>
            </>
          ) : (
            <div className="flex gap-4 p-4">
              <div className="flex-1 space-y-1">
                <div className="text-xs text-muted-foreground" data-testid="text-twitter-domain">
                  {domain}
                </div>
                <h4 className="font-semibold line-clamp-2" data-testid="text-twitter-title">
                  {title}
                </h4>
                {description && (
                  <p className="text-sm text-muted-foreground line-clamp-2" data-testid="text-twitter-description">
                    {description}
                  </p>
                )}
              </div>
              <div className="w-24 h-24 bg-muted rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                {image ? (
                  <img 
                    src={image} 
                    alt={title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      const parent = e.currentTarget.parentElement;
                      if (parent) {
                        const fallback = parent.querySelector('.fallback-icon');
                        if (fallback) (fallback as HTMLElement).style.display = 'flex';
                      }
                    }}
                    data-testid="img-twitter-image"
                  />
                ) : null}
                <div className={`${image ? 'absolute' : ''} fallback-icon`}>
                  <ImageIcon className="h-8 w-8 text-muted-foreground" />
                </div>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
