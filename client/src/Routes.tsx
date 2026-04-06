import AddCars from "./pages/AddCars";
import Cars from "./pages/Cars";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/User";
import { createBrowserRouter } from "react-router-dom"

const router = createBrowserRouter([
  {
    path: "/",
    element: <Dashboard />,
    children: [
      {
        index: true,
        element: <Cars />,
      },
      {
        path: "cars",
        element: <Cars />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "addCars",
        element: <AddCars />
      }
    ]
  }
])

export default router