import type React from "react"
import Navbar from "./Navbar"
import { Outlet } from "react-router-dom"
import Footer from "./Footer"

const Dashboard: React.FC = () => {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
  
        <main className="flex-1">
          <Outlet />
        </main>
  
        <Footer />
      </div>
    )
  }
  
export default Dashboard