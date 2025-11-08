import { format, parseISO, isValid } from "date-fns";

export default function formatDate(input: string) {
  try {
    const parsed = parseISO(input + "Z");
    if (!isValid(parsed)) {
      return "Invalid date";
    }
    return format(parsed, "PPPPpppp");
  } catch (e) {
    return "Invalid date";
  }
}
