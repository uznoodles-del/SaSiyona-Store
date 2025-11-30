//imports react router dom
import { createBrowserRouter, RouterProvider } from "react-router-dom";
//layout
import MainLayout from "./layout/MainLayout";
//pages
import Home from "./pages/Home";
import Product from "./pages/Product";
import Contact from "./pages/Contact";
import About from "./pages/About"; // <-- added this

function App() {
  const routes = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        { index: true, element: <Home /> },
        { path: "products", element: <Product /> },
        { path: "contact", element: <Contact /> },
        { path: "about", element: <About /> }, // <-- added this
      ],
    },
  ]);

  return <RouterProvider router={routes} />;
}

export default App;