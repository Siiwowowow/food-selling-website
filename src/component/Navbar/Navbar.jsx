'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { FiMenu, FiX, FiShoppingCart, FiUser, FiSearch, FiHome, FiInfo, FiMail, FiShoppingBag } from 'react-icons/fi';
import { MdRestaurantMenu } from 'react-icons/md';

export default function Navbar() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  const navLinks = [
    { name: 'Home', href: '/', icon: <FiHome className="w-5 h-5" /> },
    { name: 'Menu', href: '/menu', icon: <MdRestaurantMenu className="w-5 h-5" /> },
    { name: 'About', href: '/about', icon: <FiInfo className="w-5 h-5" /> },
    { name: 'Contact', href: '/contact', icon: <FiMail className="w-5 h-5" /> },
    { name: 'Orders', href: '/orders', icon: <FiShoppingBag className="w-5 h-5" /> },
  ];

  return (
    <>
      {/* Main Navbar */}
      <nav className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-100">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            
            {/* Logo and Brand Name */}
            <div className="flex items-center space-x-2">
              <button 
                onClick={toggleDrawer}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Toggle menu"
              >
                <FiMenu className="w-6 h-6 text-gray-700" />
              </button>
              
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-linear-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center ">
                  <span className="text-white rounded font-bold text-xl">R</span>
                </div>
                <span className="text-2xl font-bold bg-linear-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                  RafsanDish
                </span>
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-700 hover:text-orange-600 font-medium transition-colors flex items-center space-x-1"
                >
                  {link.icon}
                  <span>{link.name}</span>
                </Link>
              ))}
            </div>

            {/* Right Side Icons */}
            <div className="flex items-center space-x-4">
              {/* Search Bar (Desktop) */}
              <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2">
                <FiSearch className="text-gray-400" />
                <input
                  type="text"
                  placeholder="Search dishes..."
                  className="ml-2 bg-transparent outline-none text-sm w-48"
                />
              </div>

              {/* Search Icon (Mobile) */}
              <button className="md:hidden p-2 rounded-lg hover:bg-gray-100">
                <FiSearch className="w-5 h-5 text-gray-700" />
              </button>

              {/* Cart Icon */}
              <button className="relative p-2 rounded-lg hover:bg-gray-100">
                <FiShoppingCart className="w-5 h-5 text-gray-700" />
                <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  3
                </span>
              </button>

              {/* User Icon */}
              <button className="p-2 rounded-lg hover:bg-gray-100">
                <FiUser className="w-5 h-5 text-gray-700" />
              </button>
            </div>
          </div>

          {/* Mobile Search Bar (Visible on mobile) */}
          <div className="md:hidden mt-3">
            <div className="flex items-center bg-gray-100 rounded-full px-4 py-2">
              <FiSearch className="text-gray-400" />
              <input
                type="text"
                placeholder="Search dishes..."
                className="ml-2 bg-transparent outline-none text-sm w-full"
              />
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`fixed inset-0 z-50 lg:hidden ${isDrawerOpen ? 'block' : 'hidden'}`}>
        {/* Overlay */}
        <div 
          className={`absolute inset-0 bg-black transition-opacity duration-300 ${
            isDrawerOpen ? 'opacity-50' : 'opacity-0'
          }`}
          onClick={toggleDrawer}
        />

        {/* Drawer Panel */}
        <div className={`absolute left-0 top-0 h-full w-64 bg-white shadow-xl transform transition-transform duration-300 ${
          isDrawerOpen ? 'translate-x-0' : '-translate-x-full'
        }`}>
          
          {/* Drawer Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-linear-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">R</span>
              </div>
              <span className="text-xl font-bold text-gray-800">RafsanDish</span>
            </div>
            <button
              onClick={toggleDrawer}
              className="p-2 rounded-lg hover:bg-gray-100"
              aria-label="Close menu"
            >
              <FiX className="w-6 h-6 text-gray-700" />
            </button>
          </div>

          {/* Drawer Navigation Links */}
          <div className="p-4">
            <div className="space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-100 text-gray-700 hover:text-orange-600 transition-colors"
                  onClick={toggleDrawer}
                >
                  {link.icon}
                  <span className="font-medium">{link.name}</span>
                </Link>
              ))}
            </div>

            {/* User Info Section */}
            <div className="mt-8 pt-6 border-t">
              <div className="flex items-center space-x-3 p-3">
                <div className="w-10 h-10 bg-linear-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                  <FiUser className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Welcome Guest!</p>
                  <p className="text-sm text-gray-500">Sign in for better experience</p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-6 space-y-2">
              <button className="w-full flex items-center justify-between p-3 rounded-lg bg-orange-50 text-orange-600 hover:bg-orange-100 transition-colors">
                <span className="font-medium">View Cart</span>
                <FiShoppingCart className="w-5 h-5" />
              </button>
              <button className="w-full flex items-center justify-between p-3 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors">
                <span className="font-medium">Track Order</span>
                <FiShoppingBag className="w-5 h-5" />
              </button>
            </div>

            {/* Contact Info */}
            <div className="mt-8 text-center">
              <p className="text-sm text-gray-500">Need help? Call us</p>
              <p className="font-semibold text-gray-800 mt-1">+880 1234-567890</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}