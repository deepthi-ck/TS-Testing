import { filterAndSort as reportFilter } from "../../services/reportingService";

export function filterAndSort(titles: string[], query: string): string[] {
  return reportFilter(titles, query);
}
