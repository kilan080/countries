'use client'
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { FiArrowLeft } from 'react-icons/fi';
import { useParams } from 'next/navigation';
import { useTheme } from '@/store/StateManager';
import Link from 'next/link';

export default function Page() {
    const { name } = useParams();
    const [country, setCountry] = useState(null);
    const { isDarkMode } = useTheme();

    const fetchCountryData = async () => {
        try {
            const res = await fetch('/data.json');
            const data = await res.json();
            const match = data.find(c => c.name?.toLowerCase() === decodeURIComponent(name.toLowerCase()));
            console.log(data);
            // console.log("Trying to match:", name.toLowerCase());
            // console.log("First name in data:", data[0].name);

            const anguilla = data.find(c => c.name?.common?.toLowerCase().includes("anguilla"));
            console.log(anguilla);
            
            if (!match) {
                console.warn('No match found for name:', name);
            }

            setCountry(match || null)
        } catch (error) {
            console.warn('No match found for name:', error);
        }
    };

    useEffect(() => {
        fetchCountryData();
    }, [fetchCountryData]);

    if (country === null) {
         return <p>Country&apos;s borders are &quot;special&quot;</p>
    }

    return (
        <div className={`mt-5 px-6 pt-16 md:px-10 min-h-screen flex flex-col gap-6 ${
            isDarkMode 
                ? 'bg-[#1f2a35] text-white' 
                : 'bg-[#fafafa]  text-[#0d1416]'
        }`}>
            <button
                className={`flex items-center gap-2 px-4 py-2 shadow-md w-fit rounded-md transition-all duration-200 ${
                    isDarkMode
                    ? 'bg-[#1f2a35] hover:bg-[#2b3945] text-white'
                    : 'bg-[#fafafa] hover:bg-[#e2e2e2] text-[#0d1416]'
                }`}
                onClick={() => window.history.back()}
            >
                <FiArrowLeft className="text-lg" />
                Back
            </button>

            <div className='flex flex-col lg:flex-row gap-10 items-start'>
                <div className='w-full lg:w-1/2 flex justify-center'>
                    <Image
                        src={country.flags.png}
                        alt={country.name}
                        width={500}
                        height={350}
                        className="rounded-md shadow-md w-full max-w-md object-cover"
                    />
                </div>

                <div className='flex flex-col gap-6 w-full lg:w-1/2'>
                    <h2 className='text-2xl font-bold mb-2'>
                        {country.name.common}
                    </h2>
                    <div className='flex flex-col md:flex-row gap-10'>
                        <div className='flex flex-col gap-2 text-sm md:text-base'>
                            <p><strong>Native Name:</strong> {Object.values(country.name.nativeName || {})[0]?.common || 'N/A'} </p>
                            <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
                            <p><strong>Region:</strong> {country.region}</p>
                            <p><strong>Sub Region:</strong> {country.subregion}</p>
                            <p><strong>Capital:</strong> {country.capital?.[0] || 'N/A'}</p>
                        </div>
                        <div className='flex flex-col gap-2 text-sm md:text-base'>
                            <p><strong>Top Level Domain:</strong> {country.tld?.[0] || 'N/A'}</p>
                            <p><strong>Currencies:</strong> {Object.values(country.currencies || {}).map(c => c.name).join(', ') || 'N/A'}</p>
                            <p><strong>Languages:</strong> {Object.values(country.languages || {}).join(', ') || 'N/A'}</p>
                        </div>
                    </div>

                    <div className='mt-4'>
                        <h3 className='text-base font-semibold mb-2'>Border Countries:</h3>
                        <div className="flex flex-wrap gap-2">
                            {country.borders?.length > 0 ? (
                                country.borders.slice(0, 4).map((border) => (
                                    <Link href={`/details/${border}`} key={border}>
                                        <button
                                            onClick={onClick => fetchCountryData()}
                                            className={`px-3 py-1 rounded-md text-sm shadow-sm transition ${
                                                isDarkMode
                                                    ? 'bg-[#1f2a35] hover:bg-[#2b3945] text-white'
                                                    : 'bg-[#fafafa] hover:bg-[#e2e2e2] text-[#0d1416]'
                                            }`}
                                        >
                                            {border}
                                        </button>
                                    </Link>

                                ))
                            ) : (
                                <span className="text-sm text-gray-500">No bordering countries</span>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
