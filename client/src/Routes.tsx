import AddCars from "./pages/AddCars";
import Cars from "./pages/Cars";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import SingleCar from "./pages/SingleCar";
import Login from "./pages/User";
import { createBrowserRouter } from "react-router-dom";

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
        path: "secondHand",
        children: [
          {
            path: "cars",
            element: <Cars />,
          },
          {
            path: "cars/:CarId",
            element: <SingleCar />,
          },
          {
            path: "login",
            element: <Login />,
          },
          {
            path: "addCars",
            element: <AddCars />,
          },
        ],
      },
      {
        path: "profile",
        element: <Profile />,
      },
    ],
  },
]);

export default router;