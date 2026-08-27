import React, {useEffect, useState} from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import search_icon from '../../assets/search_icon.svg'
import bell_icon from '../../assets/bell_icon.svg'
import profile_img from '../../assets/profile_img.png'
import caret_icon from '../../assets/caret_icon.svg'
import { Link, useNavigate } from 'react-router-dom'
import { auth, getUsername, logout, onAuthStateChanged } from '../../firebase'



const Navbar = () => {
  const [username, setUsername] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUsername(user ? await getUsername(user) : '')
    })

    return unsubscribe
  }, [])

  const handleLogout = async () => {
    try {
      await logout()
      navigate('/login')
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  return (
    <div className='navbar'>
      <div className="navbar-left">
        <img src={logo}></img>
        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>My List</li>
        </ul>
      </div>
      <div className="navbar-right">
        <img src={search_icon} alt="" className='icons'/>
        {username ? (
          <>
            <p>{username}</p>
            <img src={bell_icon} alt="" className='icons'/>
            <div className="navbar-profile">
              <img src={profile_img} alt="" className='profile'/>
              <img src={caret_icon} alt="" />
              <div className="dropdown">
                <button type="button" onClick={handleLogout}>Sign Out of Netflix</button>
              </div>
            </div>
          </>
        ) : (
          <Link className="sign-in-link" to="/login">Sign In to Netflix</Link>
        )}
      </div>
    </div>
  )
}

export default Navbar
