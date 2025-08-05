import React from 'react'
import'./Header.css';
import img1 from "../../assets/image.png"

const Header = () => {
  return (
    <div className='header'>
      <article className='header_wrapper'>
        <div className='header_logo'>
          <img src={img1} alt="amazon" />
        </div>
        <div className='search_bar'></div>
        <div className='account_list'></div>
      </article>
    </div>
  )
}

export default Header
