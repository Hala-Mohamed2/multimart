

function Confirm({setConfirmed , setCart}) {

    const handleConfirm = () => {
        setConfirmed(false);
        setCart([]);
    }

return (
    <div  className="fixed bg-black/80 z-50 inset-0 flex items-center justify-center">
        <div className="bg-white text-center w-99 p-4 rounded-md">
            <h1 className="text-3xl font-bold">confirmed</h1>
            <p className="text-zinc-600 py-2">Thank you for contacting us.</p>
            <button onClick={handleConfirm} className="bg-zinc-800 text-white px-6 py-3 rounded-sm cursor-pointer mt-3">Close</button>
        </div>
    </div>
)
}

export default Confirm
