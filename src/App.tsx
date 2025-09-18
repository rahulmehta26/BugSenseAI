import { Route, Routes } from "react-router-dom"
import Layout from "./layout/Layout"
import Home from "./pages/home/Home"
import Dashboard from "./pages/dashboard/Dashboard"
import IssueDetails from "./pages/issueDetails/IssueDetails"

const App = () => {
  return (
    <Routes>

      <Route element={<Layout />} >

        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/issue/:id" element={<IssueDetails />} />

      </Route>

    </Routes>
  )
}

export default App