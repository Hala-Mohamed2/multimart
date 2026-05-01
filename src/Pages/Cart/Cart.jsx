import { FaMinus, FaPlus, FaStar, FaTrash } from "react-icons/fa"


function Cart({cart , handleIncrease , handleDecrease , handleDelete  , setConfirmed}) {



    
return (
    <div className="min-h-screen bg-zinc-100">
        <div className="flex flex-col items-center gap-8 justify-center py-33">
            {cart.length === 0 ? (
                <p className="text-2xl font-semibold">Your Cart is empty</p>
            ) : (
                cart.map((product)=> (
                    <div key={product.id} className="flex flex-col md:flex-row gap-6 px-6 md:px-0">
                <img className="w-99 h-90 rounded-2xl " src={product.img} alt="" />
                <div className="md:pt-14 pt-6 md:w-122">
                    <h1 className="text-3xl font-bold">{product.title}</h1>
                    <div className="flex items-center gap-3 py-3">
                        <span className="font-bold text-xl">${(product.price * product.quantity).toFixed(2)} </span>
                        {product.oldPrice && (
                            <span className="text-zinc-400 line-through font-semibold">${product.oldPrice.toFixed(2)}</span>
                        )}
                        <button onClick={()=> handleDelete(product)} className="text-red-400 cursor-pointer text-2xl"><FaTrash/></button>
                    </div>
                    {product.rating && (
                        <div className="text-yellow-400 flex gap-1 pb-2">
                            {[...Array(5)].map((_,index) => (
                                <FaStar key={index} className={index < product.rating ? "text-yellow-400" : "text-zinc-300"}/>
                            ))}
                        </div>
                    )}
                    <div className="md:mt-5 mt-5 flex items-center gap-8">
                        <button onClick={()=> handleDecrease(product)} className="bg-yellow-400 p-3 rounded-md cursor-pointer"><FaMinus/></button>
                        <span>{product.quantity}</span>
                        <button onClick={()=> handleIncrease(product)} className="bg-yellow-400 p-3 rounded-md cursor-pointer"><FaPlus/></button>
                    </div>
                    
                </div>
                    </div>
                ))
                
            )}
            {cart.length > 0 && (
                <button onClick={()=> setConfirmed(true)} className="bg-black px-8 py-3 md:mt-16 mt-14 rounded-md cursor-pointer text-white font-semibold">Order confirmation</button>
            )}
        </div>
        
    </div>
)
}

export default Cart
