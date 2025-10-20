// vite.config.ts
import { defineConfig, loadEnv } from "file:///D:/Proyectos_Sintesis/sigcZupermoto/node_modules/.pnpm/vite@5.2.11_q232fjyrpkfhcrmg5coltkhjqi/node_modules/vite/dist/node/index.js";
import react from "file:///D:/Proyectos_Sintesis/sigcZupermoto/node_modules/.pnpm/@vitejs+plugin-react@4.3.0_vite@5.2.11/node_modules/@vitejs/plugin-react/dist/index.mjs";
import path from "path";
import "file:///D:/Proyectos_Sintesis/sigcZupermoto/node_modules/.pnpm/dotenv@16.4.5/node_modules/dotenv/config.js";
var __vite_injected_original_dirname = "D:\\Proyectos_Sintesis\\sigcZupermoto";
var vite_config_default = ({ mode }) => {
  process.env = { ...process.env, ...loadEnv(mode, process.cwd()) };
  const { VITE_NODE_ENV } = process.env;
  return defineConfig({
    mode: VITE_NODE_ENV,
    plugins: [react()],
    base: "/",
    // server: {
    //   port: 4000,
    //   strictPort: true, // opcional: falla si el puerto está ocupado
    // },
    resolve: {
      alias: {
        "@app": path.resolve(__vite_injected_original_dirname, "./src"),
        "@store": path.resolve(__vite_injected_original_dirname, "./src/store"),
        "@components": path.resolve(__vite_injected_original_dirname, "./src/components"),
        "@modules": path.resolve(__vite_injected_original_dirname, "./src/modules"),
        "@pages": path.resolve(__vite_injected_original_dirname, "./src/pages")
      }
    }
  });
};
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJEOlxcXFxQcm95ZWN0b3NfU2ludGVzaXNcXFxcc2lnY1p1cGVybW90b1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiRDpcXFxcUHJveWVjdG9zX1NpbnRlc2lzXFxcXHNpZ2NadXBlcm1vdG9cXFxcdml0ZS5jb25maWcudHNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL0Q6L1Byb3llY3Rvc19TaW50ZXNpcy9zaWdjWnVwZXJtb3RvL3ZpdGUuY29uZmlnLnRzXCI7aW1wb3J0IHsgZGVmaW5lQ29uZmlnLCBsb2FkRW52IH0gZnJvbSBcInZpdGVcIjtcbmltcG9ydCByZWFjdCBmcm9tIFwiQHZpdGVqcy9wbHVnaW4tcmVhY3RcIjtcbmltcG9ydCBwYXRoIGZyb20gXCJwYXRoXCI7XG5pbXBvcnQgXCJkb3RlbnYvY29uZmlnXCI7XG5cbi8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBpbXBvcnQvbm8tYW5vbnltb3VzLWRlZmF1bHQtZXhwb3J0XG5leHBvcnQgZGVmYXVsdCAoeyBtb2RlIH0pID0+IHtcbiAgcHJvY2Vzcy5lbnYgPSB7IC4uLnByb2Nlc3MuZW52LCAuLi5sb2FkRW52KG1vZGUsIHByb2Nlc3MuY3dkKCkpIH07XG5cbiAgY29uc3QgeyBWSVRFX05PREVfRU5WIH0gPSBwcm9jZXNzLmVudjtcblxuICByZXR1cm4gZGVmaW5lQ29uZmlnKHtcbiAgICBtb2RlOiBWSVRFX05PREVfRU5WLFxuICAgIHBsdWdpbnM6IFtyZWFjdCgpXSxcbiAgICBiYXNlOiAnLycsXG4gICAgLy8gc2VydmVyOiB7XG4gICAgLy8gICBwb3J0OiA0MDAwLFxuICAgIC8vICAgc3RyaWN0UG9ydDogdHJ1ZSwgLy8gb3BjaW9uYWw6IGZhbGxhIHNpIGVsIHB1ZXJ0byBlc3RcdTAwRTEgb2N1cGFkb1xuICAgIC8vIH0sXG4gICAgcmVzb2x2ZToge1xuICAgICAgYWxpYXM6IHtcbiAgICAgICAgXCJAYXBwXCI6IHBhdGgucmVzb2x2ZShfX2Rpcm5hbWUsIFwiLi9zcmNcIiksXG4gICAgICAgIFwiQHN0b3JlXCI6IHBhdGgucmVzb2x2ZShfX2Rpcm5hbWUsIFwiLi9zcmMvc3RvcmVcIiksXG4gICAgICAgIFwiQGNvbXBvbmVudHNcIjogcGF0aC5yZXNvbHZlKF9fZGlybmFtZSwgXCIuL3NyYy9jb21wb25lbnRzXCIpLFxuICAgICAgICBcIkBtb2R1bGVzXCI6IHBhdGgucmVzb2x2ZShfX2Rpcm5hbWUsIFwiLi9zcmMvbW9kdWxlc1wiKSxcbiAgICAgICAgXCJAcGFnZXNcIjogcGF0aC5yZXNvbHZlKF9fZGlybmFtZSwgXCIuL3NyYy9wYWdlc1wiKSxcbiAgICAgIH0sXG4gICAgfSxcbiAgfSk7XG59O1xuIl0sCiAgIm1hcHBpbmdzIjogIjtBQUFpUyxTQUFTLGNBQWMsZUFBZTtBQUN2VSxPQUFPLFdBQVc7QUFDbEIsT0FBTyxVQUFVO0FBQ2pCLE9BQU87QUFIUCxJQUFNLG1DQUFtQztBQU16QyxJQUFPLHNCQUFRLENBQUMsRUFBRSxLQUFLLE1BQU07QUFDM0IsVUFBUSxNQUFNLEVBQUUsR0FBRyxRQUFRLEtBQUssR0FBRyxRQUFRLE1BQU0sUUFBUSxJQUFJLENBQUMsRUFBRTtBQUVoRSxRQUFNLEVBQUUsY0FBYyxJQUFJLFFBQVE7QUFFbEMsU0FBTyxhQUFhO0FBQUEsSUFDbEIsTUFBTTtBQUFBLElBQ04sU0FBUyxDQUFDLE1BQU0sQ0FBQztBQUFBLElBQ2pCLE1BQU07QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLElBS04sU0FBUztBQUFBLE1BQ1AsT0FBTztBQUFBLFFBQ0wsUUFBUSxLQUFLLFFBQVEsa0NBQVcsT0FBTztBQUFBLFFBQ3ZDLFVBQVUsS0FBSyxRQUFRLGtDQUFXLGFBQWE7QUFBQSxRQUMvQyxlQUFlLEtBQUssUUFBUSxrQ0FBVyxrQkFBa0I7QUFBQSxRQUN6RCxZQUFZLEtBQUssUUFBUSxrQ0FBVyxlQUFlO0FBQUEsUUFDbkQsVUFBVSxLQUFLLFFBQVEsa0NBQVcsYUFBYTtBQUFBLE1BQ2pEO0FBQUEsSUFDRjtBQUFBLEVBQ0YsQ0FBQztBQUNIOyIsCiAgIm5hbWVzIjogW10KfQo=
