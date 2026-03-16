import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Layout";
import Home from "./pages/Home";
import Visit from "./pages/Visit";
import Sermons from "./pages/Sermons";
import Events from "./pages/Events";
import About from "./pages/About";
// 1. IMPORT your real Give component here
import Give from "./pages/Give"; 

// 2. DELETE the old "const Give = () => ..." block that was here

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "visit",
        element: <Visit />,
      },
      {
        path: "sermons",
        element: <Sermons />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "events",
        element: <Events />,
      },
      {
        path: "give",
        element: <Give />, // This will now point to your imported file
      },
    ],
  },
]);

export function App() {
  return <RouterProvider router={router} />;
}