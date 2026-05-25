import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./Pages/Home/Home"
import Nav from "./components/NavBar/Nav"
import ReactLenis from "lenis/react"
import 'lenis/dist/lenis.css'

const App = () => {
  return (
    <ReactLenis root>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </ReactLenis>
  )
}

export default App