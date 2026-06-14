import Image from "next/image";
import { FaCloudMoon } from "react-icons/fa";

export default function Home() {
  return (
    <div className="">
      <head></head>
      <main className="bg-yellow-50 min-h-screen px-10 text-black">
        <section>
          <nav className="py-10 flex justify-between">
            <h1 className="">Tharindu Dev</h1>
            <ul className="flex items-center">
              <li className="mx-5"><FaCloudMoon /></li>
              <li className=" bg-yellow-500 px-5 py-1 border-none rounded-md">Resume</li></ul>
          </nav>
        </section>
      </main>
    </div>
  );
}
