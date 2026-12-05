import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.scss";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { CookiesProvider } from "react-cookie";
import Home from "./pages/Home.tsx";
import Game from "./pages/Game/Game.tsx";
import Fight from "./pages/Fight/Fight.tsx";
import ElementMap from "./pages/ElementMap/ElementMap.tsx";
import Games from "./pages/Games/Games.tsx";
import Blogs from "./pages/Blogs/Blogs.tsx";
import BlogPost from "./pages/Blogs/BlogPost.tsx";
import { PlayerProvider } from "./context/PlayerContext";
import { StatusEffectsProvider } from "./context/StatusEffectsContext";

const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/home", element: <Home />},
  { path: "/game", element: <Game />},
  { path: "/fight", element: <Fight />},
  { path: "/element-map", element: <ElementMap />},
  { path: "/games", element: <Games />},
  { path: "/blogs", element: <Blogs />},
  { path: "/blogs/:slug", element: <BlogPost />}
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <CookiesProvider>
    <StatusEffectsProvider>
      <PlayerProvider>
        <body>
          <RouterProvider router={router} />
        </body>
      </PlayerProvider>
    </StatusEffectsProvider>
  </CookiesProvider>
);
