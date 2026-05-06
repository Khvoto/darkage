import React from 'react';
import Image from 'next/image';

const LandingPage = () => {
	// 1. Definiera länkarna i en array
	const links = [
		{ name: 'Discord', url: 'https://discord.gg/nRc9Zu9pxD' },
		{ name: 'Facebook Grupp', url: 'https://www.facebook.com/groups/900309103054881/' },
		{ name: 'Instagram', url: 'https://instagram.com/darkage_nkpg' },
		{ name: 'Sverok eBas', url: 'https://ebas.sverok.se/blimedlem/27812' },
	];
	
	// 2. Sortera länkarna i bokstavsordning (A-Ö)
	const sortedLinks = [...links].sort((a, b) => a.name.localeCompare(b.name));
	
	return (
		
		<main className=" bg-gray-50 flex flex-col items-center justify-center relative">
			<div className="absolute top-0">
				<Image src="/background.webp" width={505} height={1124} alt="Image of a tram from Norrköping, flying throught the flames of a rising phoenix." ></Image>
			</div>
			<div className="w-full h-[700px] max-w-md min-w-80 flex flex-col justify-between items-center py-6">
				<div className="z-10 flex flex-col items-center text-slate-300 bg-slate-900/40">
					<h1 className="text-2xl font-bold">Dark Age</h1>
					<p>Spelförening i Norrköping</p>
				</div>
				{/* Länk-sektion */}
				<nav className="w-[60%] flex flex-col  gap-8 z-10 ">
					{sortedLinks.map((link) => (
						<a
							key={link.name}
							href={link.url}
							target="_blank"
							rel="noopener noreferrer"
							className="w-full py-4 px-6  border border-grey-700 bg-slate-900/40 rounded-lg shadow-sm text-center font-medium text-slate-200 hover:bg-orange-700/40 hover:border-blue-400 transition-colors duration-200"
						>
							{link.name}
						</a>
					))}
				</nav>
			</div>
		</main>
	);
};

export default LandingPage;