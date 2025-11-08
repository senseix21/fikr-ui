import { parseISO, formatDistanceStrict, isValid } from "date-fns";

export default function (dateString?: string) {
  try {
    const parsed = parseISO((dateString ?? Date.now().toString()) + "Z");
    if (!isValid(parsed)) {
      return "unknown";
    }
    return formatDistanceStrict(parsed, new Date(), {
      addSuffix: true,
    });
  } catch {
    return "unknown";
  }
}
