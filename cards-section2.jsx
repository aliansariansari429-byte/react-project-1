import React from 'react';
import { MapPin } from 'lucide-react';

const Cards = () => {
  const products = [
    {
      id: 1,
      title: "iPhone 13 Pro Max",
      location: "Abuja, Asokoro",
      image: "https://images.unsplash.com/photo-1650522196021-72f4e0c62846?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8aXBob25lJTIwMTMlMjBwcm8lMjBtYXh8ZW58MHx8MHx8fDA%3D",
      price: "Brand New",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      author: {
        name: "William Bills",
        avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200&auto=format&fit=crop",
        date: "23 May, 2023"
      }
    },
    {
      id: 2,
      title: "iPhone 13 Pro Max",
      location: "Abuja, Asokoro",
      image: "https://images.unsplash.com/photo-1635669317784-fc0e891c7882?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGlwaG9uZSUyMDEzJTIwcHJvJTIwbWF4fGVufDB8fDB8fHww",
      price: "Brand New",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      author: {
        name: "William Bills",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop",
        date: "23 May, 2023"
      }
    },
    {
      id: 3,
      title: "iPhone 13 Pro Max",
      location: "Abuja, Asokoro",
      image: "https://images.unsplash.com/photo-1657194967479-4c378e8590b7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGlwaG9uZSUyMDEzJTIwcHJvJTIwbWF4fGVufDB8fDB8fHww",
      price: "Brand New",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      author: {
        name: "William Bills",
        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200&auto=format&fit=crop",
        date: "23 May, 2023"
      }
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 md:p-8">
      <div className="max-w-7xl w-full">
        {/* Section Header - Optional based on context */}
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center">
          Latest Listings
        </h2>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div 
              key={product.id} 
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 flex flex-col"
            >
              {/* Card Image */}
              <div className="relative h-64 w-full overflow-hidden group">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Card Content */}
              <div className="p-5 flex flex-col flex-grow">
                
                {/* Title and Badge Row */}
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-gray-900 leading-tight">
                    {product.title}
                  </h3>
                  <span className="bg-emerald-500 text-white text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap ml-2">
                    {product.price}
                  </span>
                </div>

                {/* Location */}
                <div className="flex items-center text-gray-500 text-sm mb-4">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span>{product.location}</span>
                </div>

                {/* Description */}
                <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3">
                  {product.description}
                </p>

                {/* Divider to push footer to bottom */}
                <div className="mt-auto">
                  {/* User Info */}
                  <div className="flex items-center mb-5">
                    <img 
                      src={product.author.avatar} 
                      alt={product.author.name} 
                      className="w-8 h-8 rounded-full object-cover mr-3 border border-gray-200"
                    />
                    <div className="text-xs text-gray-500 flex items-center w-full">
                      <span className="font-medium text-gray-700 mr-1">
                        {product.author.name}
                      </span>
                      <span className="mx-1">•</span>
                      <span>{product.author.date}</span>
                    </div>
                  </div>

                  {/* Action Button */}
                  <button className="w-full bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white font-semibold py-3 rounded-lg transition-colors duration-200">
                    Make A Offer
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Cards;