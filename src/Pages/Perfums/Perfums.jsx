import productPer from "./ListPerfums";
import { MdOutlineShoppingCart } from "react-icons/md";
import { FaStar } from "react-icons/fa6";
import { motion } from "framer-motion";


const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3, // كل كارت يتأخر عن اللي قبله بـ 0.2 ثانية
    },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: "tween", ease:"easeOut",  duration: 0.8 } 
    },
};

function Perfums({addToCart}) {
return (
    <div className="mt-18 min-h-screen w-full">
        <div className="perfums h-60 p-6">
            <h1 className="text-3xl font-bold">Perfums</h1>
        </div>
        <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount:  'some' }}
        className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 my-18 gap-8">
            {productPer.map((product)=>(
                <motion.div variants={itemVariants} key={product.id} className="border border-zinc-200 rounded-lg p-4">
                    <img className="w-full h-48 object-cover md:h-60 rounded-md" src={product.img} alt="" />
                    <h4 className="text-lg font-semibold py-3">{product.title}</h4>
                    <div className="text-yellow-400 flex gap-1 pb-2">
                        {[...Array(5)].map((_,index) => (
                            <FaStar key={index} className={index < product.rating ? "text-yellow-400" : "text-zinc-300"}/>
                        ))}
                    </div>
                    <div className="flex items-center gap-x-3">
                        <span className="font-bold text-xl">${product.price.toFixed(2)}</span>
                        <span className="text-zinc-400 line-through font-semibold">${product.oldPrice.toFixed(2)}</span>
                    </div>
                    <button onClick={()=> addToCart(product)} className="flex items-center justify-center py-3 mt-3 gap-3 bg-black text-white rounded-md cursor-pointer w-full">
                        <MdOutlineShoppingCart/> Add To Cart
                    </button>
                </motion.div>
            ))}
        </motion.div>
    </div>
)
}

export default Perfums
