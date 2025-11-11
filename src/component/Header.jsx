import React from "react";

function Header() {
  return (
    <>
      <div className="bg-blue-100 text-black shadow-lg">
        <div className="container mx-auto py-4 px-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">ICE NIKE</h1>
              <p className="mt-2 text-sm">Welcome to NIKE SHOP</p>
            </div>
            <nav>
              <ul className="flex space-x-6 text-lg">
                <li><a href="#home" className='hover:text-gray-200 transition'>Home</a></li>
                <li><a href="#about" className='hover:text-gray-200 transition'>About</a></li>
                <li><a href="#contact" className='hover:text-gray-200 transition'>Contact</a></li>
              </ul>
            </nav>  
          </div>
        </div>
      </div>
    </>
  );
}

export default Header;
