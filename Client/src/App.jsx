import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './Componentes/Layout.jsx'
import Home from './Pages/Home.jsx'
import Shop from './Pages/Shop/Shop.jsx'
import Menu from './Pages/Menu/Menu.jsx'
import Detail from './Pages/Detail/Detail.jsx'
import NotFound from './Pages/NotFound.jsx'
import Cart from './Pages/Cart/Cart.jsx'
import Login from './Pages/Login/Login.jsx'
import Register from './Pages/Register/Register.jsx'
import ProtectedRoute from './Componentes/ProtectedRoute.jsx'

function App() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />

            <Route element={<Layout />}>
                <Route path="/shop" element={<Shop />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/product/:id" element={<Detail />} />
                 {/* Pages that need a logged-in user */}
                <Route element={<ProtectedRoute />}>
                    <Route path="/cart" element={<Cart />} />
                    {/* /orders and /profile will be added here later */}
                </Route>
                <Route path="/login" element={<Login />} />
                <Route path='/register' element={<Register/>} />
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    )
}

export default App