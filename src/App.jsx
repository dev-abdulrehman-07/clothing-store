import './App.css'
import { Routes, Route } from "react-router-dom";
import Home from './PagesComps/HomePage'
import About from './PagesComps/AboutPage'
import LoginPage from './PagesComps/LoginPage';
import NewArrivalPage from './PagesComps/NewArrivalPage';
import ShopLocationsPage from './PagesComps/ShopPage';

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About />} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/new' element={<NewArrivalPage/>} />
        <Route path='/shop' element={<ShopLocationsPage/>} />
      </Routes>
    </>
  )
}

export default App

