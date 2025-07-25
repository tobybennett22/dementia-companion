"use client";

import { useFormState, useFormStatus } from "react-dom";
import { getSummary } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, Loader2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const initialState = {
  summary: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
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

  return (
    <div className="flex flex-col gap-6">
      <form action={formAction} className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-2">
          <Input
            name="url"
            placeholder="https://example.com/article-on-dementia"
            required
            type="url"
            className="flex-grow"
          />
          <SubmitButton />
        </div>
        {state.error && (
          <p className="text-sm text-destructive">{state.error}</p>
        )}
      </form>

      {state.summary && (
        <Card className="bg-background">
          <CardHeader>
            <CardTitle>Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground/90 whitespace-pre-wrap">
              {state.summary}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
