import { HomePage } from "~/HomePage";
import { buildMeta } from "~/meta";

export function meta() {
  return buildMeta("no");
}

export default function Home() {
  return <HomePage lang="no" />;
}
