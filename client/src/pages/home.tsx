import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Search, Sparkles } from "lucide-react";
import { analyzeUrlSchema, type AnalyzeUrl, type SEOAnalysis } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { MetaTagsDisplay } from "@/components/seo/meta-tags-display";
import { GooglePreview } from "@/components/seo/google-preview";
import { SocialPreviews } from "@/components/seo/social-previews";
import { ValidationFeedback } from "@/components/seo/validation-feedback";
import { ResultsSkeleton } from "@/components/seo/results-skeleton";

export default function Home() {
  const [seoData, setSeoData] = useState<SEOAnalysis | null>(null);
  
  const form = useForm<AnalyzeUrl>({
    resolver: zodResolver(analyzeUrlSchema),
    defaultValues: {
      url: "",
    },
  });

  const analyzeMutation = useMutation({
    mutationFn: async (data: AnalyzeUrl) => {
      const res = await apiRequest("POST", "/api/analyze", data);
      return await res.json() as SEOAnalysis;
    },
    onMutate: () => {
      setSeoData(null);
    },
    onSuccess: (data) => {
      setSeoData(data);
    },
    onError: () => {
      setSeoData(null);
    },
  });

  const onSubmit = (data: AnalyzeUrl) => {
    analyzeMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center px-6">
          <div className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            <h1 className="text-2xl font-bold tracking-tight">SEO Analyzer</h1>
          </div>
        </div>
      </header>

      <main className="container py-8 md:py-12 px-6">
        <div className="mx-auto max-w-3xl space-y-8">
          <div className="space-y-4 text-center">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
              Analyze Your SEO Meta Tags
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Enter any website URL to see how it appears on Google and social media.
              Get instant feedback on your SEO implementation.
            </p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="url"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <div className="relative flex-1">
                          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                          <Input
                            {...field}
                            type="url"
                            placeholder="Enter website URL (e.g., https://example.com)"
                            className="h-14 pl-12 pr-4 text-base rounded-xl"
                            data-testid="input-url"
                          />
                        </div>
                        <Button
                          type="submit"
                          size="lg"
                          className="h-14 px-8 rounded-xl font-semibold"
                          disabled={analyzeMutation.isPending}
                          data-testid="button-analyze"
                        >
                          {analyzeMutation.isPending ? "Analyzing..." : "Analyze"}
                        </Button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>

          {analyzeMutation.isError && (
            <div className="rounded-xl border border-destructive/50 bg-destructive/10 p-6" data-testid="error-message">
              <p className="text-sm font-medium text-destructive">
                Failed to analyze URL. Please check the URL and try again.
              </p>
            </div>
          )}

          {analyzeMutation.isPending && <ResultsSkeleton />}

          {!analyzeMutation.isPending && !analyzeMutation.isError && seoData && (
            <div className="space-y-8 animate-in fade-in duration-500">
              <ValidationFeedback seoData={seoData} />
              
              <div className="space-y-6">
                <h3 className="text-2xl md:text-3xl font-semibold">Preview Results</h3>
                
                <GooglePreview seoData={seoData} />
                
                <SocialPreviews seoData={seoData} />
              </div>

              <MetaTagsDisplay seoData={seoData} />
            </div>
          )}

          {!analyzeMutation.isPending && !seoData && !analyzeMutation.isError && (
            <div className="text-center py-12">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground" data-testid="empty-state">
                Enter a URL above to start analyzing SEO meta tags
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
