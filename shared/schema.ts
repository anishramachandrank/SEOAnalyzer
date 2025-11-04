import { z } from "zod";

export const seoAnalysisSchema = z.object({
  url: z.string().url(),
  title: z.string().optional(),
  description: z.string().optional(),
  canonical: z.string().optional(),
  robots: z.string().optional(),
  viewport: z.string().optional(),
  charset: z.string().optional(),
  keywords: z.string().optional(),
  author: z.string().optional(),
  
  ogTitle: z.string().optional(),
  ogDescription: z.string().optional(),
  ogImage: z.string().optional(),
  ogUrl: z.string().optional(),
  ogType: z.string().optional(),
  ogSiteName: z.string().optional(),
  
  twitterCard: z.string().optional(),
  twitterTitle: z.string().optional(),
  twitterDescription: z.string().optional(),
  twitterImage: z.string().optional(),
  twitterSite: z.string().optional(),
  twitterCreator: z.string().optional(),
});

export type SEOAnalysis = z.infer<typeof seoAnalysisSchema>;

export const analyzeUrlSchema = z.object({
  url: z.string().url("Please enter a valid URL"),
});

export type AnalyzeUrl = z.infer<typeof analyzeUrlSchema>;

export interface SEOValidation {
  category: string;
  status: 'optimal' | 'warning' | 'missing';
  message: string;
  recommendation?: string;
  characterCount?: {
    current: number;
    optimal: number;
    max: number;
  };
}
