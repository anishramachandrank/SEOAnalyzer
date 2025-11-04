import type { Express } from "express";
import { createServer, type Server } from "http";
import axios from "axios";
import * as cheerio from "cheerio";
import { analyzeUrlSchema, type SEOAnalysis } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/analyze", async (req, res) => {
    try {
      const validatedData = analyzeUrlSchema.parse(req.body);
      const url = validatedData.url;

      const response = await axios.get(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; SEOAnalyzer/1.0; +http://seoanalyzer.example.com)',
        },
        timeout: 10000,
        maxRedirects: 5,
      });

      const html = response.data;
      const $ = cheerio.load(html);

      const seoData: SEOAnalysis = {
        url,
        title: $('title').first().text() || $('meta[property="og:title"]').attr('content'),
        description: $('meta[name="description"]').attr('content'),
        canonical: $('link[rel="canonical"]').attr('href'),
        robots: $('meta[name="robots"]').attr('content'),
        viewport: $('meta[name="viewport"]').attr('content'),
        charset: $('meta[charset]').attr('charset') || $('meta[http-equiv="Content-Type"]').attr('content')?.match(/charset=(.+)/)?.[1],
        keywords: $('meta[name="keywords"]').attr('content'),
        author: $('meta[name="author"]').attr('content'),
        
        ogTitle: $('meta[property="og:title"]').attr('content'),
        ogDescription: $('meta[property="og:description"]').attr('content'),
        ogImage: $('meta[property="og:image"]').attr('content'),
        ogUrl: $('meta[property="og:url"]').attr('content'),
        ogType: $('meta[property="og:type"]').attr('content'),
        ogSiteName: $('meta[property="og:site_name"]').attr('content'),
        
        twitterCard: $('meta[name="twitter:card"]').attr('content'),
        twitterTitle: $('meta[name="twitter:title"]').attr('content'),
        twitterDescription: $('meta[name="twitter:description"]').attr('content'),
        twitterImage: $('meta[name="twitter:image"]').attr('content'),
        twitterSite: $('meta[name="twitter:site"]').attr('content'),
        twitterCreator: $('meta[name="twitter:creator"]').attr('content'),
      };

      res.json(seoData);
    } catch (error) {
      console.error('Error analyzing URL:', error);
      
      if (axios.isAxiosError(error)) {
        if (error.code === 'ENOTFOUND' || error.code === 'ETIMEDOUT') {
          return res.status(400).json({ 
            error: 'Unable to reach the website. Please check the URL and try again.' 
          });
        }
        if (error.response?.status === 404) {
          return res.status(404).json({ 
            error: 'Website not found. Please verify the URL is correct.' 
          });
        }
        if (error.response?.status && error.response.status >= 500) {
          return res.status(502).json({ 
            error: 'The website is currently unavailable. Please try again later.' 
          });
        }
      }
      
      res.status(500).json({ 
        error: 'Failed to analyze the website. Please try again.' 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
