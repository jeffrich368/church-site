import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Layout";
import Home from "./pages/Home";
import Visit from "./pages/Visit";
import Sermons from "./pages/Sermons";
import Events from "./pages/Events";
import About from "./pages/About";
import Give from "./pages/Give"; 

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <Layout />,
      // This fixes the "Hey Developer" screen by providing a custom UI for errors
      errorElement: (
        <div className="min-h-screen flex items-center justify-center bg-stone-50 font-serif">
          <div className="text-center px-6">
            <h1 className="text-4xl font-bold text-stone-900 mb-4">404</h1>
            <p className="text-stone-600 mb-8 text-lg">We couldn't find the page you're looking for.</p>
            <a 
              href="/church-site" 
              className="inline-block px-8 py-3 bg-emerald-600 text-white rounded-full font-bold hover:bg-emerald-700 transition-colors"
            >
              Back to Home
            </a>
          </div>
        </div>
      ),
      children: [
        { index: true, element: <Home /> },
        { path: "visit", element: <Visit /> },
        { path: "sermons", element: <Sermons /> },
        { path: "about", element: <About /> },
        { path: "events", element: <Events /> },
        { path: "give", element: <Give /> },
      ],
    },
  ],
  { 
    // CRITICAL FIX: This tells the router it's living in a subfolder
    basename: "/church-site" 
  }
);

export function App() {
  return <RouterProvider router={router} />;
}