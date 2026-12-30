"use client";

import Image from "next/image";
import Link from "next/link";
import { getDatabase } from "@/db/db";

import { useState, useMemo } from "react";

export default function Home() {
  const { facility, pets, reservations } = getDatabase();
  const kennels = facility.kennels;
  const areas = facility.areas;

  const [selectedFilter, setSelectedFilter] = useState<string>(areas[0]);

  const filteredRows = useMemo(() => {
    return kennels.filter((kennel) => kennel.area === selectedFilter);
    // eslint-disable-next-line react-hooks/preserve-manual-memoization
  }, [selectedFilter, kennels]);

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
                <select
                  id="area-filter"
                  value={selectedFilter}
                  onChange={(e) => setSelectedFilter(e.target.value)}
                  className="text-[14px] h-7.5 my-0.5 mx-1 py-0.75 pl-1.5 pr-6 rounded-[5px] align-middle select-none border-2 border-[#CCC] appearance-none bg-white bg-[url('data:image/svg+xml;base64,PHN2ZyBpZD0iTGF5ZXJfMSIgZGF0YS1uYW1lPSJMYXllciAxIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0Ljk1IDEwIj48ZGVmcz48c3R5bGU+LmNscy0ye2ZpbGw6IzQ0NDt9PC9zdHlsZT48L2RlZnM+PHRpdGxlPmFycm93czwvdGl0bGU+PHBvbHlnb24gY2xhc3M9ImNscy0yIiBwb2ludHM9IjEuNDEgNC42NyAyLjQ4IDMuMTggMy41NCA0LjY3IDEuNDEgNC42NyIvPjxwb2x5Z29uIGNsYXNzPSJjbHMtMiIgcG9pbnRzPSIzLjU0IDUuMzMgMi40OCA2LjgyIDEuNDEgNS4zMyAzLjU0IDUuMzMiLz48L3N2Zz4=')] bg-size-[10px_20px] bg-position-[right_10px_center] bg-no-repeat focus:outline-none"
                >
                  {areas.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          {/* Kennel Display */}
          <div className="grid grid-cols-2 overflow-auto">
            {/* Left Table*/}
            <table className="table-fixed mt-1.5 w-full border rounded-t-[5px] border-spacing-px border-separate border-gray-400 overflow-hidden">
              <thead className="border-b-2 border-gray-300">
                <tr className="divide-x divide-gray-300">
                  <th className="text-center p-2.25 font-semibold whitespace-nowrap capitalize text-[13px] border-b-2 border-gray-300">
                    Kennel
                  </th>
                  <th className="text-center p-2.25 font-bold whitespace-nowrap capitalize text-[13px] border-b-2 border-gray-300">
                    Pets
                  </th>
                  <th className="text-center p-2.25 font-bold whitespace-nowrap capitalize text-[13px] border-b-2 border-gray-300">
                    Tags
                  </th>
                  <th className="text-center p-2.25 font-bold whitespace-nowrap capitalize text-[13px] border-b-2 border-gray-300">
                    Feedings
                  </th>
                  <th className="text-center p-2.25 font-bold whitespace-nowrap capitalize text-[13px] border-b-2 border-gray-300">
                    Meds
                  </th>
                  <th className="text-center p-2.25 font-bold whitespace-nowrap capitalize text-[13px] border-b-2 border-gray-300">
                    Checkout
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-300 align-middle">
                {filteredRows.length > 0 ? (
                  filteredRows
                    .slice(0, Math.ceil(filteredRows.length / 2))
                    .map((row) => (
                      <tr
                        key={row.kennelId}
                        className="odd:bg-[#F9F9F9] divide-x  divide-gray-300"
                      >
                        <td className="text-[13px] text-center p-2.25 font-semibold border-b border-r border-gray-300">
                          {row.name}
                        </td>
                        <td className="text-center p-2.25 border-b border-gray-300">
                          -
                        </td>
                        <td className="text-center p-2.25 border-b border-gray-300">
                          -
                        </td>
                        <td className="text-center p-2.25 border-b border-gray-300">
                          -
                        </td>
                        <td className="text-center p-2.25 border-b border-gray-300">
                          -
                        </td>
                        <td className="text-center p-2.25 border-b border-gray-300">
                          -
                        </td>
                      </tr>
                    ))
                ) : (
                  <tr>
                    <td
                      colSpan={6}
                      className="text-center p-4 text-sm text-gray-500"
                    >
                      No kennels found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            {/*Right Table*/}
            <table className="table-fixed mt-1.5 w-full border rounded-t-[5px] border-spacing-px border-separate border-gray-400 overflow-hidden">
              <thead className="border-b-2 border-gray-300">
                <tr className="divide-x divide-gray-300">
                  <th className="text-center p-2.25 font-semibold whitespace-nowrap capitalize text-[13px] border-b-2 border-gray-300">
                    Kennel
                  </th>
                  <th className="text-center p-2.25 font-bold whitespace-nowrap capitalize text-[13px] border-b-2 border-gray-300">
                    Pets
                  </th>
                  <th className="text-center p-2.25 font-bold whitespace-nowrap capitalize text-[13px] border-b-2 border-gray-300">
                    Tags
                  </th>
                  <th className="text-center p-2.25 font-bold whitespace-nowrap capitalize text-[13px] border-b-2 border-gray-300">
                    Feedings
                  </th>
                  <th className="text-center p-2.25 font-bold whitespace-nowrap capitalize text-[13px] border-b-2 border-gray-300">
                    Meds
                  </th>
                  <th className="text-center p-2.25 font-bold whitespace-nowrap capitalize text-[13px] border-b-2 border-gray-300">
                    Checkout
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-300 align-middle">
                {filteredRows.length > 0 ? (
                  filteredRows
                    .slice(Math.ceil(filteredRows.length / 2))
                    .map((row) => (
                      <tr
                        key={row.kennelId}
                        className="odd:bg-[#F9F9F9] divide-x  divide-gray-300"
                      >
                        <td className="text-[13px] text-center p-2.25 font-semibold border-b border-r border-gray-300">
                          {row.name}
                        </td>
                        <td className="text-center p-2.25 border-b border-gray-300">
                          -
                        </td>
                        <td className="text-center p-2.25 border-b border-gray-300">
                          -
                        </td>
                        <td className="text-center p-2.25 border-b border-gray-300">
                          -
                        </td>
                        <td className="text-center p-2.25 border-b border-gray-300">
                          -
                        </td>
                        <td className="text-center p-2.25 border-b border-gray-300">
                          -
                        </td>
                      </tr>
                    ))
                ) : (
                  <tr>
                    <td
                      colSpan={6}
                      className="text-center p-4 text-sm text-gray-500"
                    >
                      No kennels found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
