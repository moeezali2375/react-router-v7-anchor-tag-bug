import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("test-loop/", "routes/test-loop.tsx"),
] satisfies RouteConfig;
