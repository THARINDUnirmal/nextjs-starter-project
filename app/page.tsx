import Image from "next/image";
import { FaCloudMoon } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import personImage from "../public/p2.png";

export default function Home() {
  return (
    <div className="">
      <head><title></title></head>
      <main className="bg-yellow-50 min-h-screen px-10 text-black">
        <section>
          <nav className="py-10 flex justify-between">
            <h1 className="">Tharindu Dev</h1>
            <ul className="flex items-center">
              <li className="mx-5"><FaCloudMoon /></li>
              <li className=" bg-yellow-500 px-5 py-1 border-none rounded-md">Resume</li></ul>
          </nav>

          <div className="items-center text-center">
            <h1 className="text-5xl font-bold text-yellow-400 mb-2">Apex Arts</h1>
            <h3 className="text-2xl font-bold mb-4">Mobile Apps and websites developer</h3>
            <p className="text-gray-700 leading-7">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a,
              mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut
              interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class
              aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Praesent
              auctor purus luctus enim egestas, ac scelerisque ante pulvinar. Donec ut rhoncus ex.
              Suspendisse</p>

            <div>
              <ul className="flex gap-10 text-4xl justify-center mt-5 text-gray-700">
                <li><FaGithub /></li>
                <li><FaLinkedin /></li>
                <li><FaXTwitter /></li>
              </ul>
            </div>

            <div className="m-auto relative w-80 h-80 bg-linear-to-b from-yellow-600 rounded-full p-5 mt-10">
              <Image src={personImage} alt="person Image" /></div>
          </div>
        </section>
      </main>
    </div>
  );
}
