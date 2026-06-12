export default function Hero() {
  return (
    <section className="py-20 text-center">
      <img
        src="/img/download.jpg"
        alt="profile"
        className="w-40 h-40 rounded-full mx-auto"
      />

      <h1 className="text-5xl font-bold mt-5">
        Banyar
      </h1>

      <p className="text-gray-500 mt-2">
        React & Next.js Developer
      </p>

      <button className="bg-black text-white px-5 py-2 mt-5 rounded">
        Download CV
      </button>
    </section>
  );
}