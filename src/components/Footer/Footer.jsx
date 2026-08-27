import React from 'react'
import './Footer.css'
import youtube_icon from '../../assets/youtube_icon.png'
import twitter_icon from '../../assets/twitter_icon.png'
import instagram_icon from '../../assets/instagram_icon.png'
import facebook_icon from '../../assets/facebook_icon.png'


const Footer = () => {
  return (
    <footer className='footer'>
      <div className="footer-icons">
        <a href="#" aria-label="YouTube"><img src={youtube_icon} alt="" /></a>
        <a href="#" aria-label="Twitter"><img src={twitter_icon} alt="" /></a>
        <a href="#" aria-label="Instagram"><img src={instagram_icon} alt="" /></a>
        <a href="#" aria-label="Facebook"><img src={facebook_icon} alt="" /></a>
      </div>
      <div className="footer-links">
        <a href="#">Audio and Subtitles</a>
        <a href="#">Media Center</a>
        <a href="#">Privacy</a>
        <a href="#">Contact Us</a>
        <a href="#">Help Center</a>
        <a href="#">Jobs</a>
        <a href="#">Cookie Preferences</a>
        <a href="#">Terms of Use</a>
      </div>
      <p className="copyright">© 2026 Netflix UI. This is a demo project.</p>
    </footer>
  )
}

export default Footer 
