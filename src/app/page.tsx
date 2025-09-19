export default function Home() {
  return (
    <main className="min-h-screen grid md:grid-cols-2 gap-12 items-center bg-gray-50 px-14 py-12">
      {/* Text Section */}
      <div>
        <h1 className="text-5xl font-extrabold text-blue-800 mb-6">
          Welcome to Home
        </h1>
        <p className="text-lg text-gray-600 leading-8">
          This is the homepage of our Next.js project.  
          The layout is designed in two parts:  
          one side for written content and the other for images.  
          The picture style is unique for this version.  
        </p>
      </div>

      {/* Styled Picture */}
      <div className="flex justify-center">
        <img
          src="/img.jpg"
          alt="Home"
          width={580}
          height={250}
          className="rounded-xl border-4 border-blue-400 shadow-2xl"
        />
      </div>
    </main>
  );
}
