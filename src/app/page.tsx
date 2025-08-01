import Image from "next/image";
import GestureBlock from "./components/GestureBlock";

export default function Home() {
  return (
<>
<div className="grid grid-cols-1 lg:grid-cols-4 gap-4 p-6 min-h-screen">
    <div className="grid grid-col lg:grid-rows-[1fr_2fr] gap-4">
      <GestureBlock color="bg-blue-200">
        {/* <div className="h-full w-full flex justify-center items-center"> */}
                  <div className="relative h-full w-full">

           <Image
            src="/ardenLogo.svg" // or full URL
            alt="Background"
            fill          
          />
          {/* <div>
            <h2 className="text-7xl font-bold">Arden</h2>
            <h4 className="text-2xl">Custom Software Development</h4>
          </div> */}
        </div>
      </GestureBlock>
      <GestureBlock color="bg-violet-500"/>
      {/* <div className="bg-red-600 text-white rounded-xl p-4">Global News</div>
      <div className="bg-red-600 text-white rounded-xl p-4">Global News</div> */}
    </div>
    <div className="grid grid-col gap-4 grid-rows-[1fr_1fr]">
      <GestureBlock color="bg-violet-500">
        <div className="p-4 h-full w-full flex justify-left items-end">
          <h2 className="text-2xl text-white">Web & Mobile App Development</h2>
        </div>
      </GestureBlock> 
      <GestureBlock color="bg-blue-200">
        <div className="p-4 h-full w-full flex justify-left items-end">
          <h2 className="text-2xl text-white">Product Design (UI/UX)</h2>
        </div>
      </GestureBlock> 
    </div>
    <div className="grid grid-col gap-4">
      <GestureBlock color="bg-blue-200">
        <div className="p-4 h-full w-full flex justify-left items-end">
          <h2 className="text-2xl text-white">MVP Development for Startups</h2>
        </div>
      </GestureBlock> 
      <GestureBlock color="bg-violet-500">
        <div className="p-4 h-full w-full flex justify-left items-end">
          <h2 className="text-2xl text-white">Dedicated Development Teams</h2>
        </div>
      </GestureBlock> 
    </div>
    <div className="grid grid-col grid-rows-[1fr_2fr] gap-4">
      <GestureBlock color="bg-violet-500"/>
      <GestureBlock color="bg-blue-200">
        <div className="relative h-full w-full">
        <Image
          src="/bw_bike.jpg" // or full URL
          alt="Background"
          fill
          className="object-cover rounded-xl"
        />
        </div>
      </GestureBlock>
    </div>
</div>

<div className="min-h-screen">

  <section id="services" className="bg-white py-16">
  <div className="container mx-auto px-6 text-center">
    <h2 className="text-3xl font-bold mb-6">What We Do</h2>
    <p className="text-gray-600 mb-12">From concept to launch, we build reliable, scalable, and modern digital solutions tailored to your needs.</p>
    <div className="grid md:grid-cols-3 gap-8">
      <div className="shadow-lg border rounded-lg flex flex-col justify-center items-center p-12">
        <h3 className="text-xl font-semibold mb-2">Web Development</h3>
        <p className="text-gray-500">Custom, responsive, and accessible websites using modern frameworks and best practices.</p>
      </div>
      <div className="shadow-lg border rounded-lg flex flex-col justify-center items-center p-12">
        <h3 className="text-xl font-semibold mb-2">App Development</h3>
        <p className="text-gray-500">Cross-platform mobile apps with clean code and a smooth UX.</p>
      </div>
      <div className="shadow-lg border rounded-lg flex flex-col justify-center items-center p-12">
        <h3 className="text-xl font-semibold mb-2">Maintenance & Support</h3>
        <p className="text-gray-500">Ongoing improvements, upgrades, and troubleshooting to keep your product running smoothly.</p>
      </div>
    </div>
  </div>
</section>

<section id="custom-dev" className="bg-gray-100 py-10">
  <div className="container mx-auto px-6 text-center max-w-3xl">
    <p className="text-lg text-gray-700">
      We specialize in custom software development — from high-performance websites and cross-platform mobile apps to robust APIs and backend systems. Whether you&apos;re launching an MVP, scaling a new product, or building out full-feature functionality, we provide end-to-end solutions tailored to your vision. Ideal for startups, founders, and fast-moving teams.
    </p>
  </div>
</section>

<div className="text-center mt-8">
  <a href="#contact" className="inline-block bg-black text-white px-6 py-3 rounded-xl text-lg font-medium hover:bg-gray-800 transition">
    Let’s Build Something Together
  </a>
</div>

</div>
</>

    // <div>
    //   <GestureBlock />
    // </div>
  );
}
