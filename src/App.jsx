import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Layout";
import DefaultPage from "./views/DefaultPage";
import Create from "./views/Create";
import MyPlants from "./views/MyPlants";
import About from "./views/About";
import SearchField from "./components/SearchField";
import Update from "./views/update";



const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <DefaultPage /> },
      { path: "Create", element: <Create /> },
      { path: "MyPlants", element: <MyPlants /> },
      { path: "About", element: <About /> },
      { path: "Update/:id", element: <Update /> },
    ]
  }
], { basename: "/Flower-Plant" });

export default function App() {
  return <RouterProvider router={router} />;
}