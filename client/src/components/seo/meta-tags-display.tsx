import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { type SEOAnalysis } from "@shared/schema";
import { CheckCircle2, XCircle, Globe, Code, Share2 } from "lucide-react";

interface MetaTagsDisplayProps {
  seoData: SEOAnalysis;
}

export function MetaTagsDisplay({ seoData }: MetaTagsDisplayProps) {
  return (
    <div className="space-y-6">
      <h3 className="text-2xl md:text-3xl font-semibold">Meta Tags Details</h3>
      
      <div className="grid gap-6">
        <EssentialTags seoData={seoData} />
        <TechnicalTags seoData={seoData} />
        <OpenGraphTags seoData={seoData} />
        <TwitterTags seoData={seoData} />
      </div>
    </div>
  );
}

function EssentialTags({ seoData }: MetaTagsDisplayProps) {
  return (
    <Card data-testid="card-essential-tags">
      <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-4">
        <Globe className="h-5 w-5 text-primary" />
        <CardTitle className="text-xl font-semibold">Essential Tags</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <MetaTagRow 
          label="Title" 
          value={seoData.title}
          testId="meta-title"
        />
        <Separator />
        <MetaTagRow 
          label="Description" 
          value={seoData.description}
          testId="meta-description"
        />
        <Separator />
        <MetaTagRow 
          label="Canonical URL" 
          value={seoData.canonical}
          mono
          testId="meta-canonical"
        />
      </CardContent>
    </Card>
  );
}

function TechnicalTags({ seoData }: MetaTagsDisplayProps) {
  return (
    <Card data-testid="card-technical-tags">
      <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-4">
        <Code className="h-5 w-5 text-primary" />
        <CardTitle className="text-xl font-semibold">Technical Tags</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2">
          <MetaTagRow 
            label="Robots" 
            value={seoData.robots}
            testId="meta-robots"
          />
          <MetaTagRow 
            label="Viewport" 
            value={seoData.viewport}
            mono
            testId="meta-viewport"
          />
          <MetaTagRow 
            label="Charset" 
            value={seoData.charset}
            testId="meta-charset"
          />
          <MetaTagRow 
            label="Keywords" 
            value={seoData.keywords}
            testId="meta-keywords"
          />
        </div>
      </CardContent>
    </Card>
  );
}

function OpenGraphTags({ seoData }: MetaTagsDisplayProps) {
  return (
    <Card data-testid="card-opengraph-tags">
      <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-4">
        <Share2 className="h-5 w-5 text-primary" />
        <CardTitle className="text-xl font-semibold">Open Graph Tags</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <MetaTagRow 
          label="og:title" 
          value={seoData.ogTitle}
          testId="meta-og-title"
        />
        <Separator />
        <MetaTagRow 
          label="og:description" 
          value={seoData.ogDescription}
          testId="meta-og-description"
        />
        <Separator />
        <MetaTagRow 
          label="og:image" 
          value={seoData.ogImage}
          mono
          testId="meta-og-image"
        />
        <Separator />
        <div className="grid gap-4 md:grid-cols-2">
          <MetaTagRow 
            label="og:url" 
            value={seoData.ogUrl}
            mono
            testId="meta-og-url"
          />
          <MetaTagRow 
            label="og:type" 
            value={seoData.ogType}
            testId="meta-og-type"
          />
          <MetaTagRow 
            label="og:site_name" 
            value={seoData.ogSiteName}
            testId="meta-og-sitename"
          />
        </div>
      </CardContent>
    </Card>
  );
}

function TwitterTags({ seoData }: MetaTagsDisplayProps) {
  return (
    <Card data-testid="card-twitter-tags">
      <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-4">
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
        <CardTitle className="text-xl font-semibold">Twitter Card Tags</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <MetaTagRow 
          label="twitter:card" 
          value={seoData.twitterCard}
          testId="meta-twitter-card"
        />
        <Separator />
        <MetaTagRow 
          label="twitter:title" 
          value={seoData.twitterTitle}
          testId="meta-twitter-title"
        />
        <Separator />
        <MetaTagRow 
          label="twitter:description" 
          value={seoData.twitterDescription}
          testId="meta-twitter-description"
        />
        <Separator />
        <MetaTagRow 
          label="twitter:image" 
          value={seoData.twitterImage}
          mono
          testId="meta-twitter-image"
        />
        <Separator />
        <div className="grid gap-4 md:grid-cols-2">
          <MetaTagRow 
            label="twitter:site" 
            value={seoData.twitterSite}
            testId="meta-twitter-site"
          />
          <MetaTagRow 
            label="twitter:creator" 
            value={seoData.twitterCreator}
            testId="meta-twitter-creator"
          />
        </div>
      </CardContent>
    </Card>
  );
}

interface MetaTagRowProps {
  label: string;
  value?: string;
  mono?: boolean;
  testId?: string;
}

function MetaTagRow({ label, value, mono = false, testId }: MetaTagRowProps) {
  const hasValue = !!value;
  
  return (
    <div className="flex items-start justify-between gap-4" data-testid={testId}>
      <div className="flex items-center gap-2 min-w-0">
        <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">
          {label}
        </span>
        {hasValue ? (
          <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0" data-testid={`${testId}-status-present`} />
        ) : (
          <XCircle className="h-4 w-4 text-muted-foreground flex-shrink-0" data-testid={`${testId}-status-missing`} />
        )}
      </div>
      <div className="flex-1 min-w-0 text-right">
        {hasValue ? (
          <p className={`text-base break-words ${mono ? 'font-mono text-sm' : ''}`} data-testid={`${testId}-value`}>
            {value}
          </p>
        ) : (
          <Badge variant="secondary" className="font-normal" data-testid={`${testId}-badge-missing`}>
            Not found
          </Badge>
        )}
      </div>
    </div>
  );
}
