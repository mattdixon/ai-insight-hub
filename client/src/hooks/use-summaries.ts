import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

export function useSummaries() {
  return useQuery({
    queryKey: [api.summaries.list.path],
    queryFn: async () => {
      const res = await fetch(api.summaries.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch summaries");
      const data = await res.json();
      
      const parsed = api.summaries.list.responses[200].safeParse(data);
      if (!parsed.success) {
        console.error("[Zod] summaries.list validation failed:", parsed.error.format());
        throw new Error("Invalid response format from server");
      }
      return parsed.data;
    },
  });
}

export function useCreateSummary() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: z.infer<typeof api.summaries.create.input>) => {
      const validated = api.summaries.create.input.parse(data);
      
      const res = await fetch(api.summaries.create.path, {
        method: api.summaries.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const errorData = await res.json();
          const error = api.summaries.create.responses[400].parse(errorData);
          throw new Error(error.message);
        }
        throw new Error("Failed to generate summary. Please try again.");
      }

      const responseData = await res.json();
      return api.summaries.create.responses[201].parse(responseData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.summaries.list.path] });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
