import FeatureCard from "./FeatureCard.jsx"

const Features = () => {

  const features = [
    {
      title: "Bill Payments",
      desc: "Pay credit card bills instantly."
    },
    {
      title: "Rewards",
      desc: "Get exclusive cashback rewards."
    },
    {
      title: "Credit Score",
      desc: "Track your credit score live."
    },
    {
      title: "UPI Payments",
      desc: "Fast and secure UPI payments."
    },
    {
      title: "CRED Coins",
      desc: "Earn coins for every payment."
    },
    {
      title: "Cashback",
      desc: "Unlock premium cashback offers."
    }
  ]

  return (
    <section className="py-32 px-6 bg-black">

      <h1 className="text-5xl font-bold text-center mb-20">
        Features
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

        {
          features.map((item, index) => (
            <FeatureCard
              key={index}
              title={item.title}
              desc={item.desc}
            />
          ))
        }

      </div>

    </section>
  )
}

export default Features
// git init
// git add README.md
// git commit -m "first commit"
// git branch -M main
// git remote add origin https://github.com/Seenu2943/Crudclone.git
// git push -u origin main