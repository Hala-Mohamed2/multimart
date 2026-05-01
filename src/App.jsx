import { Route, Routes } from "react-router-dom"
import Header from "./components/Header/Header"
import Home from "./Pages/Home/Home"
import Perfums from "./Pages/Perfums/Perfums"
import Accessories from "./Pages/Accessories/Accessories"
import Electronics from "./Pages/Electronics/Electronics"
import Furniture from "./Pages/Furniture/Furniture"
import Clothes from "./Pages/Clothes/Clothes"
import Footer from "./components/Footer/Footer"
import { useState } from "react"
import Cart from "./Pages/Cart/Cart"
import Confirm from "./Pages/Confirm/Confirm"



function App() {

  const [cart , setCart] = useState([]);
  const [confirmed , setConfirmed] = useState(false);

  const totalItem = cart.reduce((acc , item) => acc + item.quantity , 0)

  //add to cart
  const addToCart = (product)=>{
    const addalready = cart.find((item) => item.id === product.id) ; 
    if(addalready){
      alert("Item is already in the cart")
      return;
    }
    setCart([...cart , {...product , quantity : 1}])
  }

  //increaseCart
  const handleIncrease = (product) => {
    setCart(cart.map(item => 
      item.id === product.id ? 
      {...item , quantity : item.quantity + 1} : item
    ))
  }

  //decreaseCart
  const handleDecrease = (product) => {
    setCart(cart.map(item => 
      item.id === product.id && item.quantity > 1 ? 
      {...item , quantity : item.quantity - 1} : item
    ))
  }

  //deleteItem
  const handleDelete = (product) => {
    setCart(cart.filter(item => item.id !== product.id))
  }


  return (
    <>
      <Header totalItem={totalItem}/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/perfums" element={<Perfums addToCart={addToCart}/>}/>
        <Route path="/accessories" element={<Accessories addToCart={addToCart}/>}/>
        <Route path="/electronics" element={<Electronics addToCart={addToCart}/>}/>
        <Route path="/furniture" element={<Furniture addToCart={addToCart}/>}/>
        <Route path="/clothes" element={<Clothes addToCart={addToCart}/>}/>
        <Route path="/cart" element={<Cart cart={cart}  setConfirmed={setConfirmed} handleDelete={handleDelete} handleIncrease={handleIncrease} handleDecrease={handleDecrease}/>}/>
      </Routes>
      {confirmed && 
        <Confirm setConfirmed={setConfirmed} setCart={setCart}/>
      }
      <Footer/>
    </>
  )
}

export default App
