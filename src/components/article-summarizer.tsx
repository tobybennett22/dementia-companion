"use client";

import * as React from "react";
import { useFormState, useFormStatus } from "react-dom";
import { getSummary } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, RotateCcw } from "lucide-react";

const initialState = {
  summary: null,
  error: null,
};

const sampleArticles = [
  {
    label: "NIA: What Is Dementia?",
    url: "https://www.nia.nih.gov/health/alzheimers-and-dementia/what-is-dementia-symptoms-types-and-diagnosis",
  },
  {
    label: "CDC: About Dementia",
    url: "https://www.cdc.gov/alzheimers-dementia/about/index.html",
  },
];

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90"
    >
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Summarizing...
        </>
      ) : (
        "Summarize"
      )}
    </Button>
  );
}

export default function ArticleSummarizer() {
  const [state, formAction] = useFormState(getSummary, initialState);
  const [urlValue, setUrlValue] = React.useState("");
  const [dismissed, setDismissed] = React.useState(false);

  const handleAction = (formData: FormData) => {
    setDismissed(false);
    formAction(formData);
  };

  const handleClear = () => {
    setUrlValue("");
    setDismissed(true);
  };

  const showError = !dismissed && state.error;
  const showSummary = !dismissed && state.summary;

  return (
    <div className="flex flex-col gap-6">
      <form action={handleAction} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="article-url" className="text-sm font-medium">
            Article URL
          </Label>
          <div className="flex flex-col sm:flex-row gap-2">
            <Input
              id="article-url"
              name="url"
              value={urlValue}
              onChange={(e) => setUrlValue(e.target.value)}
              placeholder="https://example.com/article-on-dementia"
              required
              type="url"
              aria-describedby={showError ? "article-url-error" : undefined}
              className="flex-grow"
            />
            <SubmitButton />
            {(urlValue || showSummary || showError) && (
              <Button
                type="button"
                variant="outline"
                onClick={handleClear}
                className="w-full sm:w-auto"
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Clear
              </Button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span>Try an example:</span>
          {sampleArticles.map((sample) => (
            <Button
              key={sample.url}
              type="button"
              variant="secondary"
              size="sm"
              className="h-7 text-xs"
              onClick={() => {
                setUrlValue(sample.url);
                setDismissed(true);
              }}
            >
              {sample.label}
            </Button>
          ))}
        </div>

        {showError && (
          <p id="article-url-error" role="alert" className="text-sm text-destructive">
            {state.error}
          </p>
        )}
      </form>

      {showSummary && (
        <Card className="bg-background">
          <CardHeader>
            <CardTitle>Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground/90 whitespace-pre-wrap leading-relaxed">
              {state.summary}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
