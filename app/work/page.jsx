import { permanentRedirect } from "next/navigation";

// The selected work gallery is now the home page; keep old /work links working.
export default function WorkPage() {
  permanentRedirect("/");
}
