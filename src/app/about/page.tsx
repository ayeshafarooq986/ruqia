export default function AboutPage() {
  return (
    <section className="min-h-screen grid md:grid-cols-2 gap-12 items-center bg-green-50 px-14 py-12">
      {/* Picture Left */}
      <div className="flex justify-center">
        <img
          src="/img.jpg"
          alt="About"
          width={580}
          height={200}
          className="rounded-2xl border-4 border-green-600 shadow-lg"
        />
      </div>

      {/* Text Right */}
      <div>
        <h2 className="text-4xl font-bold text-green-900 mb-6">
          About Our Work
        </h2>
        <p className="text-lg text-gray-700 leading-8">
          The About page explains the purpose of this small demo website.  
          Each page reuses the same layout with a different style.  
          Pictures styled with frames and borders improve presentation.  
        </p>
      </div>
    </section>
  );
}
