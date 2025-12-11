import { Navigate, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Detail from "./pages/Detail"
import Header from "./components/Header/Header"
import ErrorPage from "./pages/ErrorPage"
// import Test from "./components/test"

const App = () => {
  return (
    <div className="font-['Libre_Baskerville']">
      {/* <Test/> */}
      <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/details/:name" element={<Detail/>} />
        <Route path="/404" element={<ErrorPage />} />
        <Route path="*" element={<Navigate to="/404" />} />
      </Routes>
    </div>
  )
}

export default App