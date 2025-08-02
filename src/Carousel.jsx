import React, { useState } from 'react';

const movies = [
  {
    title: 'Inception',
    image: 'https://image.tmdb.org/t/p/w780/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg',
  },
  {
    title: 'Interstellar',
    image: 'https://image.tmdb.org/t/p/w780/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg',
  },
  {
    title: 'The Dark Knight',
    image: 'https://image.tmdb.org/t/p/w780/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
  },
  {
    title: 'Joker',
    image: 'https://image.tmdb.org/t/p/w780/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg',
  },
  {
    title: 'Avengers: Endgame',
    image: 'https://image.tmdb.org/t/p/w780/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
  },
];

function Carousel() {
  const [current, setCurrent] = useState(0);
  const prev = () => setCurrent((current - 1 + movies.length) % movies.length);
  const next = () => setCurrent((current + 1) % movies.length);

  return (
    <div className="relative w-full max-w-2xl mx-auto mb-8">
      <div className="overflow-hidden rounded-lg shadow-lg bg-[#222]">
        <img
          src={movies[current].image}
          alt={movies[current].title}
          className="w-full h-64 object-cover object-center transition-all duration-500"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
          <h3 className="text-white text-xl font-bold drop-shadow">{movies[current].title}</h3>
        </div>
      </div>
      <button
        onClick={prev}
        className="absolute top-1/2 left-2 -translate-y-1/2 bg-[#141414] bg-opacity-80 text-white rounded-full p-2 hover:bg-[#e50914] transition"
        aria-label="Previous"
      >
        &#8592;
      </button>
      <button
        onClick={next}
        className="absolute top-1/2 right-2 -translate-y-1/2 bg-[#141414] bg-opacity-80 text-white rounded-full p-2 hover:bg-[#e50914] transition"
        aria-label="Next"
      >
        &#8594;
      </button>
      <div className="flex justify-center mt-2 space-x-2">
        {movies.map((_, idx) => (
          <span
            key={idx}
            className={`inline-block w-2 h-2 rounded-full ${idx === current ? 'bg-[#e50914]' : 'bg-gray-500'}`}
          />
        ))}
      </div>
    </div>
  );
}

export default Carousel;
