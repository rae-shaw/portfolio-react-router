import { type RouteConfig, route, index } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("about", "routes/about.tsx"),
  route("blog", "routes/blog.tsx"),
  route("experiments", "routes/experiments.tsx"),
  route("work", "routes/work.tsx"),
] satisfies RouteConfig;
