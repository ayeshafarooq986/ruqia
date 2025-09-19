export default function Contact() {
  return (
    <div className="min-h-screen grid md:grid-cols-2 gap-12 items-center bg-yellow-50 px-14 py-12">
      {/* Text Left */}
      <div>
        <h1 className="text-4xl font-bold text-yellow-800 mb-6">
          Contact Page
        </h1>
        <p className="text-lg text-gray-700 leading-8">
          This is where visitors can get in touch.  
          The layout remains consistent with text and image sections.  
          The image on this page has a box-like style for clarity.  
        </p>
      </div>

      {/* Picture Right */}
      <div className="flex justify-center">
        <img
          src="/img.jpg"
          alt="Contact"
          width={580}
          height={200}
          className="rounded-md border-4 border-yellow-500 shadow-xl"
        />
      </div>
    </div>
  );
}
