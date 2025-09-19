'use client'
import React, { useEffect } from 'react'
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { RiArrowDropDownLine } from "react-icons/ri";
// import { CiSearch } from "react-icons/ci";
import { useTheme } from '@/store/StateManager';

export default function Main() {
    const [countries, setCountries] = useState([]);
    const [isOpen, setIsOpen] = useState(false);
    const [filteredCountries, setFilteredCountries] = useState([]);
    const [selectedRegion, setSelectedRegion] = useState('Filter by Region');
    const [query, setQuery] = useState('');
    const { isDarkMode } = useTheme();

    const regions = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

    const handleSelect = (region) => {
        setSelectedRegion(region);
        setIsOpen(false);

        if(region === 'Filter by Region') {
            setFilteredCountries (countries);
        } else {
            const filtered = countries.filter(country => country.region === region);
            setFilteredCountries(filtered);
        }
    }
    const fetchCountryData = async () => {
        try {
            const res = await fetch('/data.json');
            const data = await res.json();
            console.log(data);
            setCountries(data);
        } catch (error) {
            console.error('Error fetching country data:', error);
        }
    };
    useEffect(() => {
        fetchCountryData();
    }, [])

  return (
    <div className={`flex p-4  pt-16 flex-col px-10 ${
                        isDarkMode 
                            ? 'bg-[#1f2a35] text-white' 
                            : 'bg-[#fafafa]  text-[#0d1416]'
                    } `}>
        <div className='flex px-10 flex-col md:flex-row justify-between w-full items-center md:items-start gap-6'>
            <div>
                {/* <CiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /> */}
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value.toLowerCase())}
                    placeholder="Search for a country..."
                    className="pl-10 border rounded-md p-2 w-96"
                />
            </div>
            <div className='flex relative items-start flex-start md:self-auto'>
                <div 
                    onClick={() => setIsOpen(!isOpen)} 
                    className={`flex items-center justify-between cursor-pointer p-3 shadow-md transition-colors duration-200 ${
                        isDarkMode 
                            ? 'bg-[#1f2a35] hover:bg-[#2b3945] text-white' 
                            : 'bg-[#fafafa] hover:bg-[#e2e2e2] text-[#0d1416]'
                    }`}
                >
                    <p className='font-medium'>{selectedRegion}</p>
                    <RiArrowDropDownLine className={`text-2xl transition-transform duration-200 ${isOpen ? 'rotate-180' : 'rotate-0'}`}/>
                </div>
                {/* dropdown menu */}
                {isOpen && (
                    <ul className={`absolute left-0 right-0 mt-14 shadow-md z-10 `}>
                        {regions.map((region) => (
                            <li 
                                onClick={() => handleSelect(region)} 
                                className={`px-4 py-2 cursor-pointer transition-colors duration-200 ${
                                    isDarkMode 
                                    ? 'bg-[#1f2a35] hover:bg-[#2b3945] text-white' 
                                    : 'bg-[#fafafa] hover:bg-[#e2e2e2] text-[#0d1416]'
                                }`}
                                key={region}
                                >                             
                                {region}                         
                            </li>   
                        ))}
                    </ul>
            )}
            </div>

        </div>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-10 px-4 sm:px-6 md:px-8 lg:px-10'>
            {(selectedRegion === 'Filter by Region' ? countries : filteredCountries)
                .filter(country => country.name.toLowerCase().includes(query))
                .map((country) => (
                <div
                    key={country.name}
                    className='w-full h-auto rounded-lg overflow-hidden shadow-md'
                >
                    <Link href={`/details/${country.name}`}>
                        <Image
                            src={country.flags.png}
                            alt={country.name}
                            width={500}    // bigger default width
                            height={300}   // bigger height
                            className='w-full h-48 sm:h-40 md:h-36 object-cover rounded-t-lg'
                        />
                    </Link>
                    <div
                        className={`p-5 transition-colors h-[140px] duration-200 rounded-b-lg ${
                            isDarkMode
                            ? '!bg-[#1f2a35] shadow-[0_2px_10px_rgba(0,0,0,0.5)] !text-white'
                            : '!bg-[#fafafa] shadow-[0_2px_10px_rgba(0,0,0,0.5)] !text-[#0d1416]'
                        }`}
                    >
                        <h2 className='font-bold text-lg sm:text-base'>
                            Country: {country.name}
                        </h2>
                        <p className='font-medium text-sm sm:text-xs'>
                            Population: {country.population.toLocaleString()}
                        </p>
                        <p className='font-medium text-sm sm:text-xs'>
                            Region: {country.region}
                        </p>
                        <p className='font-medium text-sm sm:text-xs'>
                            Capital: {country.capital}
                        </p>
                    </div>
            </div>
            ))}
        </div>

    </div>
  )
}
