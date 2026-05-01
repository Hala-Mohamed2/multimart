import { FaFacebookSquare , FaInstagram , FaTwitter , FaWhatsapp} from "react-icons/fa";

function Footer() {
return (
    <footer className="bg-zinc-200 py-7 ">
        <div className="flex items-center justify-center gap-4 cursor-pointer text-2xl">
            <FaFacebookSquare/>
            <FaInstagram />
            <FaTwitter />
            <FaWhatsapp/>
        </div>
        <div></div>
    </footer>
)
}

export default Footer
