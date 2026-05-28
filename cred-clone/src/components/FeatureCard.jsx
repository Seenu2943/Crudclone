const FeatureCard = ({ title, desc }) => {
  return (
    <div className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl border border-white/10 hover:-translate-y-3 transition duration-300 shadow-2xl">

      <h1 className="text-2xl font-bold mb-4">
        {title}
      </h1>

      <p className="text-gray-400">
        {desc}
      </p>

    </div>
  )
}

export default FeatureCard