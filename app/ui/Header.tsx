import Image from "next/image";
import Link from "next/link";
import FullscreenButton from "./FullscreenButton";

export default function Header() {
  return (
    <header className="bg-ppheader text-white fixed top-0 w-full min-w-200 z-90 h-12">
      <div className="max-w-7xl ml-auto mr-auto h-full flow-root">
        <nav className="p-0 mx-0 my-auto max-h-20 w-full">
          <ul className="mt-0.5 list-none relative float-left block w-full">
            <li className="float-left">
              <Link href="https://pawpartner.com/" className="block p-1.25">
                <Image
                  src="/header-logo-512.png"
                  alt="Paw Partner Logo"
                  width={197}
                  height={30}
                />
              </Link>
            </li>
            <li className="float-right">
              <FullscreenButton />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
