import { Link } from "react-router-dom"
import { GiShoppingCart } from "react-icons/gi";
import { FaHeart } from "react-icons/fa";
import { useState } from "react";
import { FiMenu } from "react-icons/fi";
import { RiCloseLine } from "react-icons/ri";

function Header({totalItem}) {

    const category = 
    [{btn:'Home' , to:'/'} , {btn:'Perfums' , to:'/perfums'} 
    , {btn:'Accessories' , to:'/accessories'} , {btn:'Electronics' , to:'/electronics'} 
    , {btn:'Furniture' , to:'/furniture'} , {btn:'Clothes', to:'/clothes'}]
    const [active , setActive] = useState('Home');
    const [showMenu , setShowMenu] = useState(false);


return (
    <header className=" z-30 bg-white fixed top-0 right-0 left-0">
        <div className="container mx-auto  flex items-center justify-between py-5">
            <div>
                <h1 className="text-2xl font-bold">Multi<span className="text-yellow-300">Mart</span></h1>
            </div>
            <nav className="hidden md:flex gap-6 font-semibold text-md">
                {category.map((cate , index)=>(
                    <Link key={cate.to} onClick={()=> setActive(cate.btn)} className={`${active === cate.btn ? "text-yellow-400" : "text-black"}`} to={cate.to}>{cate.btn}</Link>
                ))}
            </nav>
            <div className="flex items-center gap-4">
                <FiMenu onClick={()=> setShowMenu(!showMenu)} className="flex md:hidden text-2xl cursor-pointer"/>
                <Link to='/cart' className="cursor-pointer relative text-3xl">
                    <GiShoppingCart/>
                    {totalItem > 0 && (
                        <span className="bg-red-500 top-5 right-0 w-5 h-5 rounded-full text-white flex items-center justify-center text-[12px] absolute">{totalItem}</span>
                    )}
                </Link>
            </div>
        </div>
        {showMenu && (
            <div className=" md:hidden bg-gray-800 fixed inset-0 p-3 ">
                <RiCloseLine onClick={()=> setShowMenu(false)} className="text-3xl text-white absolute right-4 cursor-pointer"/>
                <nav className="flex flex-col text-center py-14 gap-6 font-semibold text-md">
                    {category.map((cate)=>(
                        <Link key={cate.to} onClick={()=> setActive(cate.btn)} className={`${active === cate.btn ? "text-yellow-400" : "text-white"}`} to={cate.to}>{cate.btn}</Link>
                    ))}
                </nav>
            </div>
        )}
    </header>
)
}

export default Header
