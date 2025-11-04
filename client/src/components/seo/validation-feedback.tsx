import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { type SEOAnalysis, type SEOValidation } from "@shared/schema";
import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react";

interface ValidationFeedbackProps {
  seoData: SEOAnalysis;
}

export function ValidationFeedback({ seoData }: ValidationFeedbackProps) {
  const validations = useMemo(() => generateValidations(seoData), [seoData]);
  
  const totalIssues = validations.length;
  const optimalCount = validations.filter(v => v.status === 'optimal').length;
  const warningCount = validations.filter(v => v.status === 'warning').length;
  const missingCount = validations.filter(v => v.status === 'missing').length;
  const score = Math.round((optimalCount / totalIssues) * 100);

  return (
    <Card data-testid="card-validation-feedback">
      <CardHeader className="space-y-4 pb-6">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-semibold">SEO Health Score</CardTitle>
          <Badge 
            variant={score >= 80 ? "default" : score >= 60 ? "secondary" : "destructive"}
            className="text-lg px-4 py-1"
            data-testid="badge-score"
          >
            {score}%
          </Badge>
        </div>
        <Progress value={score} className="h-2" data-testid="progress-score" />
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-1">
            <CheckCircle2 className="h-4 w-4 text-green-600" />
            <span className="text-muted-foreground">{optimalCount} Optimal</span>
          </div>
          <div className="flex items-center gap-1">
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
            <span className="text-muted-foreground">{warningCount} Warnings</span>
          </div>
          <div className="flex items-center gap-1">
            <XCircle className="h-4 w-4 text-red-600" />
            <span className="text-muted-foreground">{missingCount} Missing</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Accordion type="multiple" className="w-full" defaultValue={["issues"]}>
          <AccordionItem value="issues">
            <AccordionTrigger className="text-base font-semibold" data-testid="accordion-trigger-issues">
              Recommendations
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-3 pt-2">
                {validations.map((validation, index) => (
                  <ValidationItem key={index} validation={validation} index={index} />
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}

interface ValidationItemProps {
  validation: SEOValidation;
  index: number;
}

function ValidationItem({ validation, index }: ValidationItemProps) {
  const Icon = validation.status === 'optimal' 
    ? CheckCircle2 
    : validation.status === 'warning' 
    ? AlertTriangle 
    : XCircle;
  
  const iconColor = validation.status === 'optimal'
    ? 'text-green-600'
    : validation.status === 'warning'
    ? 'text-yellow-600'
    : 'text-red-600';

  return (
    <div 
      className="flex gap-3 p-4 rounded-lg border bg-card"
      data-testid={`validation-item-${index}`}
    >
      <Icon className={`h-5 w-5 flex-shrink-0 mt-0.5 ${iconColor}`} />
      <div className="flex-1 space-y-1">
        <div className="flex items-start justify-between gap-2">
          <p className="font-medium">{validation.message}</p>
          <Badge 
            variant={validation.status === 'optimal' ? 'default' : 'secondary'}
            className="flex-shrink-0"
            data-testid={`validation-status-${index}`}
          >
            {validation.category}
          </Badge>
        </div>
        {validation.recommendation && (
          <p className="text-sm text-muted-foreground" data-testid={`validation-recommendation-${index}`}>
            {validation.recommendation}
          </p>
        )}
        {validation.characterCount && (
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">
              {validation.characterCount.current} / {validation.characterCount.optimal} characters
            </span>
            <Progress 
              value={(validation.characterCount.current / validation.characterCount.max) * 100} 
              className="h-1 flex-1 max-w-[200px]"
            />
          </div>
        )}
      </div>
    </div>
  );
}

function generateValidations(seoData: SEOAnalysis): SEOValidation[] {
  const validations: SEOValidation[] = [];

  if (!seoData.title) {
    validations.push({
      category: 'Essential',
      status: 'missing',
      message: 'Title tag is missing',
      recommendation: 'Add a descriptive title tag (50-60 characters recommended)',
    });
  } else if (seoData.title.length < 30) {
    validations.push({
      category: 'Essential',
      status: 'warning',
      message: 'Title tag is too short',
      recommendation: 'Aim for 50-60 characters for optimal display in search results',
      characterCount: {
        current: seoData.title.length,
        optimal: 60,
        max: 70,
      },
    });
  } else if (seoData.title.length > 70) {
    validations.push({
      category: 'Essential',
      status: 'warning',
      message: 'Title tag is too long',
      recommendation: 'Keep it under 60 characters to avoid truncation in search results',
      characterCount: {
        current: seoData.title.length,
        optimal: 60,
        max: 70,
      },
    });
  } else {
    validations.push({
      category: 'Essential',
      status: 'optimal',
      message: 'Title tag length is optimal',
      characterCount: {
        current: seoData.title.length,
        optimal: 60,
        max: 70,
      },
    });
  }

  if (!seoData.description) {
    validations.push({
      category: 'Essential',
      status: 'missing',
      message: 'Meta description is missing',
      recommendation: 'Add a compelling description (150-160 characters recommended)',
    });
  } else if (seoData.description.length < 120) {
    validations.push({
      category: 'Essential',
      status: 'warning',
      message: 'Meta description is too short',
      recommendation: 'Aim for 150-160 characters to maximize visibility',
      characterCount: {
        current: seoData.description.length,
        optimal: 160,
        max: 160,
      },
    });
  } else if (seoData.description.length > 160) {
    validations.push({
      category: 'Essential',
      status: 'warning',
      message: 'Meta description is too long',
      recommendation: 'Keep it under 160 characters to avoid truncation',
      characterCount: {
        current: seoData.description.length,
        optimal: 160,
        max: 160,
      },
    });
  } else {
    validations.push({
      category: 'Essential',
      status: 'optimal',
      message: 'Meta description length is optimal',
      characterCount: {
        current: seoData.description.length,
        optimal: 160,
        max: 160,
      },
    });
  }

  if (!seoData.canonical) {
    validations.push({
      category: 'Technical',
      status: 'warning',
      message: 'Canonical URL is missing',
      recommendation: 'Add a canonical tag to prevent duplicate content issues',
    });
  } else {
    validations.push({
      category: 'Technical',
      status: 'optimal',
      message: 'Canonical URL is set',
    });
  }

  if (!seoData.ogTitle) {
    validations.push({
      category: 'Social',
      status: 'missing',
      message: 'Open Graph title is missing',
      recommendation: 'Add og:title for better social media sharing',
    });
  } else {
    validations.push({
      category: 'Social',
      status: 'optimal',
      message: 'Open Graph title is set',
    });
  }

  if (!seoData.ogDescription) {
    validations.push({
      category: 'Social',
      status: 'missing',
      message: 'Open Graph description is missing',
      recommendation: 'Add og:description for social media previews',
    });
  } else {
    validations.push({
      category: 'Social',
      status: 'optimal',
      message: 'Open Graph description is set',
    });
  }

  if (!seoData.ogImage) {
    validations.push({
      category: 'Social',
      status: 'warning',
      message: 'Open Graph image is missing',
      recommendation: 'Add og:image (1200x630px recommended) for eye-catching social previews',
    });
  } else {
    validations.push({
      category: 'Social',
      status: 'optimal',
      message: 'Open Graph image is set',
    });
  }

  if (!seoData.twitterCard) {
    validations.push({
      category: 'Social',
      status: 'warning',
      message: 'Twitter Card type is missing',
      recommendation: 'Add twitter:card (summary_large_image recommended)',
    });
  } else {
    validations.push({
      category: 'Social',
      status: 'optimal',
      message: 'Twitter Card type is set',
    });
  }

  if (!seoData.viewport) {
    validations.push({
      category: 'Technical',
      status: 'warning',
      message: 'Viewport meta tag is missing',
      recommendation: 'Add viewport tag for mobile responsiveness',
    });
  } else {
    validations.push({
      category: 'Technical',
      status: 'optimal',
      message: 'Viewport meta tag is set',
    });
  }

  return validations;
}
