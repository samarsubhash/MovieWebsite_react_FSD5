
const movies = [
  {
    title: 'Inception',
    image: 'https://image.tmdb.org/t/p/w780/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg',
    year: 2010,
    desc: 'A thief who steals corporate secrets through dream-sharing technology.'
  },
  {
    title: 'Interstellar',
    image: 'https://image.tmdb.org/t/p/w780/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg',
    year: 2014,
    desc: 'A team of explorers travel through a wormhole in space.'
  },
  {
    title: 'The Dark Knight',
    image: 'https://image.tmdb.org/t/p/w780/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    year: 2008,
    desc: 'Batman faces the Joker, a criminal mastermind.'
  },
  {
    title: 'Joker',
    image: 'https://image.tmdb.org/t/p/w780/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg',
    year: 2019,
    desc: 'A mentally troubled comedian embarks on a downward spiral.'
  },
  {
    title: 'Avengers: Endgame',
    image: 'https://image.tmdb.org/t/p/w780/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
    year: 2019,
    desc: 'The Avengers assemble for a final showdown with Thanos.'
  },
  {
    title: 'Parasite',
    image: 'https://image.tmdb.org/t/p/w780/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
    year: 2019,
    desc: 'A poor family schemes to become employed by a wealthy family.'
  },
  {
    title: 'Spider-Man: Into the Spider-Verse',
    image: 'https://image.tmdb.org/t/p/w780/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg',
    year: 2018,
    desc: 'Teen Miles Morales becomes Spider-Man of his reality.'
  },
  {
    title: 'Black Panther',
    image: 'https://image.tmdb.org/t/p/w780/uxzzxijgPIY7slzFvMotPv8wjKA.jpg',
    year: 2018,
    desc: 'T’Challa returns home to Wakanda to take his rightful place as king.'
  },
  {
    title: 'La La Land',
    image: 'https://image.tmdb.org/t/p/w780/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg',
    year: 2016,
    desc: 'A jazz pianist falls for an aspiring actress in Los Angeles.'
  },
  {
    title: 'Frozen II',
    image: 'https://image.tmdb.org/t/p/w780/pjeMs3yqRmFL3giJy4PMXWZTTPa.jpg',
    year: 2019,
    desc: 'Elsa, Anna, Kristoff and Olaf go far in the forest to learn the truth.'
  },
];

import React, { useState, useEffect } from 'react';

function Home({ title, description }) {
  const [bgIndex, setBgIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % movies.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="fixed inset-0 w-full h-full z-0 transition-all duration-1000">
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage: `url('${movies[bgIndex].image.replace('/w780/', '/original/')}' )`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        />
        <div className="absolute inset-0 w-full h-full bg-black/70" />
      </div>
      <div className="relative z-10 flex flex-col items-start justify-center min-h-screen w-full p-8 pt-32">
        <div className="max-w-2xl ml-8 mt-8">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg mb-4 transition-all duration-1000">{movies[bgIndex].title}</h1>
          <div className="flex items-center mb-2">
            <span className="text-white text-lg font-semibold mr-4">{movies[bgIndex].year}</span>
            <span className="text-white text-xs bg-red-600 px-2 py-1 rounded mr-2">Top Pick</span>
          </div>
          <p className="text-lg text-gray-200 mb-6 max-w-xl drop-shadow">{movies[bgIndex].desc}</p>
          <div className="flex space-x-4 mb-10">
            <button className="flex items-center bg-white text-white font-bold px-6 py-2 rounded hover:bg-gray-200 transition text-lg shadow">
              <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
              Play
            </button>
            <button className="flex items-center bg-white text-white font-bold px-6 py-2 rounded hover:bg-gray-200 transition text-lg shadow">
              <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
              My List
            </button>
          </div>
        </div>
        <div className="h-24" />
        {/* Removed grid of movie images as requested */}

        {/* Horizontal scrollable row of movie images */}
        <div className="w-full py-8">
          <h3 className="w-full max-w-7xl text-2xl font-bold text-white mb-4 px-2">More Movies</h3>
          <div className="w-full max-w-7xl mx-auto overflow-x-auto scrollbar scrollbar-thumb-purple-700 scrollbar-track-black scrollbar-h-4">
            <div className="flex space-x-8 min-w-full pb-2">
              {movies.map((movie, idx) => (
                <div key={idx} className="flex-shrink-0 w-60 h-80 rounded-xl overflow-hidden shadow-lg bg-black/60 border-2 border-purple-700">
                  <img src={movie.image} alt={movie.title} className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
