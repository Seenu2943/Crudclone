import { motion } from "framer-motion"

const About = () => {
  return (
    <section className="py-32 px-6 md:px-20 bg-zinc-950">

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="grid md:grid-cols-2 gap-10 items-center"
      >

        <div>
          <h1 className="text-5xl font-bold mb-6">
            members-only club
          </h1>

          <p className="text-gray-400 text-lg leading-8">
            CRED is built for trustworthy and premium users who
            pay credit card bills on time.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-3xl h-[400px] border border-white/10"></div>

      </motion.div>

    </section>
  )
}

export default About