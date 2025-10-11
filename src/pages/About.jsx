import React from 'react'
// Abdulaziz
export default function About() {
  return (
   
    <div className="font-sans text-gray-800">

      <section className="max-w-6xl mx-auto py-20 px-6 grid md:grid-cols-2 items-center gap-10">
        <div>
            <h3 className="text-4xl font-bold mb-4">About us</h3>
          <h1 className="text-4xl font-bold mb-4">Createx Online School</h1>
          <p className="text-gray-600 mb-6">
           Odio posuere netus quisque faucibus lectus arcu donec. Eget dictum eu viverra faucibus. Viverra scelerisque consequat.
          </p>
          <div className="flex gap-4">
            <button className="bg-red-500 text-white px-6 py-3 rounded-md">
              Start learning
            </button>
            <button className="border border-red-500 text-red-500 px-6 py-3 rounded-md">
              Learn more
            </button>
          </div>
        </div>
<img src={krisa} alt="" />
      </section>

      <section className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 items-center gap-10 py-16">
        <img src={image2} alt="" />
        <div className="flex flex-col gap-4 text-center md:text-left">
          <h2 className="text-3xl font-semibold">1200</h2>
          <p className="text-gray-600">students graduated</p>
          <h2 className="text-3xl font-semibold">84</h2>
          <p className="text-gray-600">completed courses</p>
          <h2 className="text-3xl font-semibold">16</h2>
          <p className="text-gray-600">qualified tutors</p>
          <h2 className="text-3xl font-semibold">5</h2>
          <p className="text-gray-600">years of experience</p>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-10">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-2">Structured Approach</h3>
              <p className="text-gray-600">
                Learn systematically through clear steps.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Qualified Teachers</h3>
              <p className="text-gray-600">
                Learn from experts with years of experience.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Flexible Schedule</h3>
              <p className="text-gray-600">Study anytime, anywhere at your pace.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">What do we teach</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white shadow-md rounded-lg p-6 text-center">
            <img src={image3} alt="wd" className=" h-40 rounded mb-4" />
            <h3 className="text-xl font-semibold">Marketing</h3>
            <p className="text-gray-600 mb-6">
           Odio posuere netus quisque faucibus lectus arcu donec. Eget dictum eu viverra faucibus. Viverra scelerisque consequat.
          </p>
          </div>
          <div className="bg-white shadow-md rounded-lg p-6 text-center">
            <img src={image4}  alt="wd" />
            <h3 className="text-xl font-semibold">Management</h3>
            <p className="text-gray-600 mb-6">
           Odio posuere netus quisque faucibus lectus arcu donec. Eget dictum eu viverra faucibus. Viverra scelerisque consequat.
          </p>
          </div>
          <div className="bg-white shadow-md rounded-lg p-6 text-center">
            <img src={image5}  alt="wd" />
            <h3 className="text-xl font-semibold">Design</h3>
            <p className="text-gray-600 mb-6">
           Odio posuere netus quisque faucibus lectus arcu donec. Eget dictum eu viverra faucibus. Viverra scelerisque consequat.
          </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 items-center gap-12">
          <div>
            <h2 className="text-3xl font-bold mb-6">That's how we do it</h2>
            <ul className="space-y-4 text-gray-600">
              <li><h3>Step1</h3>
              <h2 className="text-black">Watching online video courses</h2>
              <p>Aliquam turpis viverra quam sit interdum blandit posuere pellentesque. Nisl, imperdiet gravida massa neque.</p></li>
             <li><h3>Step1</h3>
              <h2 className="text-black">Watching online video courses</h2>
              <p>Aliquam turpis viverra quam sit interdum blandit posuere pellentesque. Nisl, imperdiet gravida massa neque.</p></li>
               <li><h3>Step1</h3>
              <h2 className="text-black">Watching online video courses</h2>
              <p>Aliquam turpis viverra quam sit interdum blandit posuere pellentesque. Nisl, imperdiet gravida massa neque.</p></li>
               <li><h3>Step1</h3>
              <h2 className="text-black">Watching online video courses</h2>
              <p>Aliquam turpis viverra quam sit interdum blandit posuere pellentesque. Nisl, imperdiet gravida massa neque.</p></li>
            </ul>
          </div>
          <img src={image6} alt="wd" className="rounded-lg" />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold mb-10">About our tutors</h2>
        <div className="grid md:grid-cols-4 gap-6">
          <img src={image7} alt="" />
          <img src={image7} alt="" />
          <img src={image7} alt="" />
          <img src={image7} alt="" />
        </div>
      </section>

      <section className="bg-gray-50 py-20 text-center">
        <h2 className="text-3xl font-bold mb-8">What our students say</h2>
        <div className="max-w-3xl mx-auto bg-white shadow-md rounded-lg p-8">
          <p className="text-gray-600 mb-4">
            “Createx helped me grow my career and achieve more than I expected.”
          </p>
          <h4 className="font-semibold">John Doe</h4>
          <p className="text-gray-500 text-sm">Graduate</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-10">Latest guides</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <img src={image8} alt="" />
          <img src={image8} alt="" />
          <img src={image8} alt="" />
        </div>
      </section>

      <section className="bg-pink-100 py-16 text-center">
        <h2 className="text-2xl font-bold mb-6">
          Subscribe to the Createx School newsletter
        </h2>
        <div className="flex justify-center">
          <input
            type="email"
            placeholder="Your email"
            className="px-4 py-3 w-72 border border-gray-300 rounded-l-md outline-none"
          />
          <button className="bg-red-500 text-white px-6 py-3 rounded-r-md">
            Subscribe
          </button>
          <p>assalomu aleykum bratim</p>
        </div>
      </section>
    </div>

  );
}

  

