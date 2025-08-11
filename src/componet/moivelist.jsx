import React from 'react';

const MovieList = [
   {
    id: 1,
    title: "Assassin's Creed",
    Year: "2006",
    Runtime: "30 Mins",
    Genres: ["Crime", "Action"],
    imdbRating: "6.7",
    imdbVotes: "N/A",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYou-ESZv7yN9TgEuLr5ctk_srS0VD4QkJIQ&s"
   },

   {
    id: 2,
    title: "Luke Cage",
    Year: "2016",
    Runtime: "55 Mins",
    Genres: ["Crime", "Action"],
    imdbRating: "N/A",
    imdbVotes: "N/A",
    image: "https://images-na.ssl-images-amazon.com/images/M/MV5BMjMxNjc1NjI0NV5BMl5BanBnXkFtZTgwNzA0NzY0ODE@._V1_SY1000_CR0,0,1497,1000_AL_.jpg"
   },

   {
    id: 3,
    title: "Doctor Strange",
    Year: "2016",
    Runtime: "N/A",
    Genres: ["Fantasy", "Action"],
    imdbRating: "N/A",
    imdbVotes: "N/A",
    image: "https://images-na.ssl-images-amazon.com/images/M/MV5BMjM3ODc1ODI5Ml5BMl5BanBnXkFtZTgwODMzMDY3OTE@._V1_.jpg"
   }
]

function ShowMovieList() {
   return (
      <div className="min-h-screen bg-gray-100 py-10">
         <div className="max-w-4xl mx-auto px-6">
            {/* Heading */}
            <h1 className="text-3xl font-bold text-center text-gray-900 mb-10">
               Movie List Section
            </h1>
            
            {/* Movie Cards */}
            <div className="space-y-6">
               
               {MovieList.map((movie) => (
                  <div key={movie.id} className="bg-white rounded-lg shadow-md p-6 flex gap-6">
                     {/* Movie Image */}
                     <div className="flex-shrink-0">
                        <img 
                           src={movie.image} 
                           alt={movie.title}
                           className="w-32 h-32 object-cover rounded-lg"
                        />
                     </div>
                     
                     {/* Movie Details */}
                     <div className="flex-1 space-y-2">
                        <p className="text-lg text-gray-800">
                           <span className="font-medium">Title:</span> {movie.title}
                        </p>
                        
                        <p className="text-lg text-gray-800">
                           <span className="font-medium">Year:</span> {movie.Year}
                        </p>
                        
                        <p className="text-lg text-gray-800">
                           <span className="font-medium">Runtime:</span> {movie.Runtime}
                        </p>
                        
                        <div className="flex items-center gap-2">
                           <span className="text-lg text-gray-800 font-medium">Genres:</span>
                           {movie.Genres.map((genre, idx) => {
                              // กำหนดสีตาม genre
                              let bgColor = "bg-gray-200 text-gray-800";
                              if (genre === "Crime") {
                                 bgColor = "bg-red-200 text-red-800";
                              } else if (genre === "Action") {
                                 bgColor = "bg-orange-200 text-orange-800";
                              } else if (genre === "Fantasy") {
                                 bgColor = "bg-purple-200 text-purple-800";
                              }
                              
                              return (
                                 <span 
                                    key={idx} 
                                    className={`px-3 py-1 ${bgColor} rounded-full text-sm font-medium`}
                                 >
                                    {genre}
                                 </span>
                              );
                           })}
                        </div>
                        
                        <p className="text-lg text-gray-800">
                           <span className="font-medium">IMDB Ratings:</span> {movie.imdbRating}
                        </p>
                        
                        <p className="text-lg text-gray-800">
                           <span className="font-medium">IMDB Votes:</span> {movie.imdbVotes}
                        </p>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </div>
   );
}

export default ShowMovieList;
