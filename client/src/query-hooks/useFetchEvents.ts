import { honoClient } from "@/client/honoClient";
import { useQuery } from "@tanstack/react-query";

export function useFetchEvents({
  page,
  startDate,
  endDate,
}: {
  page: number;
  startDate?: string;
  endDate?: string;
}) {
  return useQuery({
    queryKey: ["upcomingEvents"],
    queryFn: async () => {
      const resp = await honoClient.api.events.$get({
        page,
        startDate,
        endDate,
      });

      if (!resp.ok) {
        throw new Error("Failed to fetch events");
      }

      return resp;
    },
  });
}
