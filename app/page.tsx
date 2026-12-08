import Image from "next/image";

export default function Home() {
  const assets = "/homepage-assets";

  const services = [
    {
      title: "Birth Doulas",
      description: "Labor. Birth. Beyond.",
      image: "birth-doulas.png",
    },
    {
      title: "Postpartum Doulas",
      description: "Rest. Recover. Thrive.",
      image: "postpartum-doulas.png",
    },
    {
      title: "Family Support",
      description: "Personalized. Local. Trusted.",
      image: "family-support.png",
    },
  ];

  return (
    <main className="min-h-screen bg-[#faf6f0] text-[#202720]">
      <header className="flex flex-wrap items-center justify-between gap-5 px-[4%] py-2">
        <Image
          src={`${assets}/logo.png`}
          alt="The Doula Hub Collective"
          width={240}
          height={95}
          className="h-auto w-52"
        />

        <nav className="flex flex-wrap items-center gap-6 text-sm font-medium">
          <a href="#community">Our Community ⌄</a>
          <a href="#community">For Families ⌄</a>
          <span>For Doulas ⌄</span>
          <span>About ⌄</span>
          <span aria-label="Search" className="text-2xl">⌕</span>
          <button className="rounded-full border border-[#718575] px-5 py-2">
            Log In
          </button>
          <button className="rounded-full bg-[#506749] px-5 py-2 text-white">
            Join Today
          </button>
        </nav>
      </header>

      <section className="relative grid overflow-hidden bg-[#f1e4da] md:grid-cols-2">
        <div className="relative flex flex-col justify-center px-[12%] py-16">
          <Image
            src={`${assets}/hero-leaves.png`}
            alt=""
            width={100}
            height={450}
            className="pointer-events-none absolute left-0 top-0 h-full w-auto"
          />

          <div className="relative z-10">
            <h1 className="font-serif text-5xl leading-tight md:text-6xl">
              Find your Doula
            </h1>

            <p className="mt-6 max-w-md text-lg leading-relaxed">
              Connect with trusted birth and postpartum
              doulas who truly understand your journey.
            </p>

            <a
              href="#community"
              className="mt-7 inline-block rounded-full bg-[#506749] px-6 py-3 text-sm font-semibold text-white"
            >
              Explore Our Doula Community →
            </a>
          </div>
        </div>

        <div className="relative min-h-[340px]">
          <Image
            src={`${assets}/hero-photo.png`}
            alt="Expecting parents sharing a quiet moment"
            fill
            priority
            className="object-cover- object-top"
          />
        </div>
      </section>

      <section className="grid grid-cols-2 gap-4 bg-[#f5ede2] px-[5%] py-6 md:grid-cols-4">
        {[
          ["♡", "Experienced Doulas"],
          ["☆", "Real Reviews"],
          ["♧", "Support at Every Stage"],
          ["⌂", "A Community That Cares"],
        ].map(([symbol, label]) => (
          <div
            key={label}
            className="flex items-center justify-center gap-4 text-sm"
          >
            <span className="text-3xl">{symbol}</span>
            <span>{label}</span>
          </div>
        ))}
      </section>

      <section
        id="community"
        className="relative overflow-hidden px-[5%] py-10"
      >
        <Image
          src={`${assets}/community-leaves.png`}
          alt=""
          width={120}
          height={350}
          className="pointer-events-none absolute right-0 top-0 h-full w-auto opacity-80"
        />

        <div className="relative z-10 text-center">
          <h2 className="font-serif text-3xl md:text-4xl">
            Explore Our Doula Community
          </h2>
          <p className="mt-2">
            Find the right support for pregnancy, birth,
            and beyond.
          </p>
        </div>

        <div className="relative z-10 mt-8 grid gap-5 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="overflow-hidden rounded-xl border border-[#d8d0c5] bg-[#faf6f0]"
            >
              <div className="relative aspect-[2.3/1]">
                <Image
                  src={`${assets}/${service.image}`}
                  alt={service.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex items-center justify-between p-5">
                <div>
                  <h3 className="font-serif text-xl">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-sm">
                    {service.description}
                  </p>
                </div>

                <span className="flex h-8 w-8 items-center justify-center rounded-full border">
                  →
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}