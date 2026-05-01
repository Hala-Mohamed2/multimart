


function Home() {
return (
    <div className="relative home mt-18 min-h-screen w-full">
        <div className="absolute inset-0 bg-black/45"></div>
            <div className="md:w-111 px-6  text-center md:text-start pt-22 pl-9 text-white relative z-10">
                <h1 className="md:text-4xl text-3xl font-bold">Everything You Need, All in One Place</h1>
                <p className="py-8 font-bold">Discover fashion, electronics, furniture, and more with the best prices.</p>
                <button className="bg-white font-semibold hover:scale-110 transition-all duration-300 cursor-pointer px-6 py-3 rounded-md text-black">Shop Now</button>
            </div>
    </div>
)
}

export default Home
