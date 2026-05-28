import { FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa"

const Footer = () => {
  return (
    <footer className="py-10 border-t border-white/10 bg-zinc-950">

      <div className="flex flex-col md:flex-row justify-between items-center px-6">

        <h1 className="text-2xl font-bold">
          CRED
        </h1>

        <div className="flex gap-6 mt-6 md:mt-0 text-2xl">

          <FaInstagram />
          <FaTwitter />
          <FaYoutube />

        </div>

      </div>

    </footer>
  )
}

export default Footer