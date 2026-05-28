import { motion } from "framer-motion"

const Hero = () => {
  return (
    <section className="h-screen flex items-center justify-center bg-black relative overflow-hidden px-6">

      <div className="absolute w-[500px] h-[500px] bg-purple-500 rounded-full blur-[150px] opacity-20"></div>

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center z-10"
      >
        <h1 className="text-5xl md:text-8xl font-black leading-tight">
          rewards for <br />
          the ones who pay.
        </h1>

        <p className="text-gray-400 mt-6 max-w-xl mx-auto">
          Join India's most premium credit card experience.
        </p>

        <button className="mt-10 bg-white text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition duration-300">
          Download CRED
        </button>
      </motion.div>

    </section>
  )
}

export default Hero
