import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("lapor", "routes/lapor.tsx"),
  route("publikasi", "routes/publikasi.tsx"),
  route("developer", "routes/developer.tsx"),
  route("staff/:section?", "routes/staff.tsx"),
] satisfies RouteConfig;
