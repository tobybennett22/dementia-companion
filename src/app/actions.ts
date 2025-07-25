"use server";

import { summarizeArticle } from "@/ai/flows/summarize-article";
import { z } from "zod";

const SummarizeArticleSchema = z.object({
  url: z.string().url({ message: "Please enter a valid URL." }),
});

interface ActionState {
  error?: string | null;
  summary?: string | null;
}

export async function getSummary(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const validatedFields = SummarizeArticleSchema.safeParse({
    url: formData.get("url"),
  });

  if (!validatedFields.success) {
    return {
      error:
        validatedFields.error.flatten().fieldErrors.url?.[0] ||
        "Invalid input.",
    };
  }

  try {
    const result = await summarizeArticle({ url: validatedFields.data.url });
    return { summary: result.summary };
  } catch (error) {
    console.error("Error summarizing article:", error);
    return {
      error:
        "Failed to summarize the article. Please check the URL and try again.",
    };
  }
}
