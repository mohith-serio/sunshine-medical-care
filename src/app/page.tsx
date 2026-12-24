import { site } from "@/data/site";
import CountdownPage from "./countdown/page";

export default function Home() {
  if (site.mode === "countdown") {
    return <CountdownPage />;
  }

  return (
    <main className="container preview-placeholder">
      <p>Sunshine Medical Care</p>
      <h1>Full website preview</h1>
    </main>
  );
}
