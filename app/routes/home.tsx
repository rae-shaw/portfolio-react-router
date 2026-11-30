import type { Route } from "./+types/home";
import Landing from "../components/views/Landing/Landing";
import Header from "../components/shared/header/Header";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <div className="flex flex-col p-4 max-w-[43.75rem] justify-self-center">
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center p-1 text-[#373636]">
        <Landing />
      </main>
    </div>
  );
}
