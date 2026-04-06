import { RouterProvider } from "react-router-dom"
import router from "./Routes"
import { UserContextProvider } from "./context/UserContext"

const App = () => {
  return (
    <>
      <UserContextProvider>
        <RouterProvider router={router} />
      </UserContextProvider>
    </>
  )
}

export default App
