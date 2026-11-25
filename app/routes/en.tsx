import { HomePage } from "~/HomePage";
import { buildMeta } from "~/meta";

export function meta() {
  return buildMeta("en");
}

export default function HomeEn() {
  return <HomePage lang="en" />;
}
