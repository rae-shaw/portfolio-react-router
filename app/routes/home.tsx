import type { Route } from "./+types/home";
import Landing from "../components/views/Landing/Landing";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Rachael Shaw's Portfolio" },
    { name: "description", content: "Welcome to Rachael Shaw's Portfolio!" },
  ];
}

export default function Home() {
  return <Landing />;
}
