"use client";
import React, { useState } from 'react';
import './test.css';

function Page() {
  const [isOpen, setOpen] = useState(false)

  const toggleOpen = () => {
    setOpen(prev => !prev);
  };

  return (
    <>
      <button onClick={toggleOpen}>Click Me!</button>

      <div className={'[interpolate-size:allow-keywords] overflow-hidden transition-[height] duration-300 ease-in-out ' + (isOpen ? 'h-fit' : 'h-0')}>
        <p>Hello!</p>
        <p>Hello!</p>
        <p>Hello!</p>
        <p>Hello!</p>
        <p>Hello!</p>
        <p>Hello!</p>
        <p>Hello!</p>
      </div>
    </>
  )
}

export default Page