const Security = () => {
  return (
    <section className="py-32 px-6 bg-black">

      <h1 className="text-5xl font-bold text-center mb-20">
        Security First
      </h1>

      <div className="grid md:grid-cols-3 gap-10">

        <div className="bg-white/10 p-8 rounded-3xl">
          <h2 className="text-2xl font-bold mb-4">
            Encryption
          </h2>

          <p className="text-gray-400">
            Your data is encrypted securely.
          </p>
        </div>

        <div className="bg-white/10 p-8 rounded-3xl">
          <h2 className="text-2xl font-bold mb-4">
            Secure Payments
          </h2>

          <p className="text-gray-400">
            Protected transactions every time.
          </p>
        </div>

        <div className="bg-white/10 p-8 rounded-3xl">
          <h2 className="text-2xl font-bold mb-4">
            Privacy
          </h2>

          <p className="text-gray-400">
            We protect your personal information.
          </p>
        </div>

      </div>

    </section>
  )
}

export default Security