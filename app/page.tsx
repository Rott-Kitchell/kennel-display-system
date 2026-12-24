import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative pt-12 h-full my-0 bg-white">
      <div className="bg-[#F0F0F0] max-w-none w-full overflow-hidden h-full">
        <div className="m-1.5 bg-white rounded-md border-2 border-[#E6E6E6] p-1.5">
          {/* Customer Logo, Area Selector, Date/Time */}
          <div className="h-12.5 relative pl-14 pr-1.5 text-[16px] text-black mb-1.5 select-none">
            <div className="max-w-none grid grid-cols-3">
              <div className="col-span-1">
                <Link href="https://pawpartner.com/polar-pet-lodge">
                  <Image
                    src="/PPLLogo.png"
                    alt="Profile Image"
                    width={46}
                    height={46}
                    className="rounded-full absolute top-1.25 left-1 border-[3px] border-[#CCC] cursor-pointer"
                  />
                  <div className="h-12.5 pt-1 align-middle table-cell">
                    Polar Pet Lodge
                  </div>
                </Link>
              </div>
              <div className="col-span-1 flex justify-center text-center items-center">
                <select className="text-[14px] h-7.5 my-0.5 mx-1 py-0.75 pl-1.5 pr-6 rounded-[5px] align-middle select-none border-2 border-[#CCC] appearance-none bg-white bg-[url('data:image/svg+xml;base64,PHN2ZyBpZD0iTGF5ZXJfMSIgZGF0YS1uYW1lPSJMYXllciAxIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0Ljk1IDEwIj48ZGVmcz48c3R5bGU+LmNscy0ye2ZpbGw6IzQ0NDt9PC9zdHlsZT48L2RlZnM+PHRpdGxlPmFycm93czwvdGl0bGU+PHBvbHlnb24gY2xhc3M9ImNscy0yIiBwb2ludHM9IjEuNDEgNC42NyAyLjQ4IDMuMTggMy41NCA0LjY3IDEuNDEgNC42NyIvPjxwb2x5Z29uIGNsYXNzPSJjbHMtMiIgcG9pbnRzPSIzLjU0IDUuMzMgMi40OCA2LjgyIDEuNDEgNS4zMyAzLjU0IDUuMzMiLz48L3N2Zz4=')] bg-size-[10px_20px] bg-position-[right_10px_center] bg-no-repeat focus:outline-none">
                  <option value="Cat House">Cat House</option>
                  <option value="Cottage">Cottage</option>
                  <option value="Lodge">Lodge</option>
                </select>
              </div>
            </div>
          </div>
          {/* Kennel Display */}
          <table className="table-fixed mt-1.5 w-full border-0 border-spacing-0"></table>
        </div>
      </div>
    </div>
  );
}
