import React, {useState} from 'react'
import './Login.css'
import logo from '../../assets/logo.png'
import spinner from '../../assets/netflix_spinner.gif'
import { Link, useNavigate } from 'react-router-dom'
import { login, signup } from '../../firebase'

const Login = () => {
  const [isSignUp, setIsSignUp] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    const formData = new FormData(event.currentTarget)
    const username = formData.get('username')
    const email = formData.get('email')
    const password = formData.get('password')

    try {
      if (isSignUp) {
        await signup(username, email, password)
      } else {
        await login(email, password)
      }
      navigate('/')
    } catch (firebaseError) {
      setError(firebaseError.message)
      setLoading(false)
    }
  }

  return (
    <div className='login'>
      <Link to="/" aria-label="Netflix home">
        <img src={logo} className='login-logo' alt="Netflix" />
      </Link>
      <div className="login-form">
        <h1>{isSignUp ? 'Sign Up' : 'Sign In'}</h1>
        <form onSubmit={handleSubmit}>
          {isSignUp && (
            <>
              <label htmlFor="username">Username</label>
              <input id="username" name="username" type="text" autoComplete="username" placeholder="Username" required />
            </>
          )}
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="Email address" required />
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" placeholder="Password" required />
          <button type="submit" disabled={loading}>{isSignUp ? 'Sign Up' : 'Sign In'}</button>
          <div className="form-help">
            <div className="remember">
              <input id="remember" type="checkbox" />
              <label htmlFor="remember">Remember me</label>
            </div>
            <a href="#help">Need help?</a>
          </div>
        </form>
        {error && <p className="login-error">{error}</p>}
        <p className="signup">
          {isSignUp ? 'Already have an account?' : 'New to Netflix?'}{' '}
          <button type="button" disabled={loading} onClick={() => setIsSignUp(!isSignUp)}>
            {isSignUp ? 'Sign in now.' : 'Sign up now.'}
          </button>
        </p>
        <p className="recaptcha">This page is protected by Google reCAPTCHA to ensure you're not a bot.</p>
      </div>
      {loading && (
        <div className="login-loading" role="status" aria-live="polite">
          <img src={spinner} alt="Signing you in" />
        </div>
      )}
    </div>
  )
}

export default Login
