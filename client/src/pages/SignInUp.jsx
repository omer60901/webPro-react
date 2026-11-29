import { useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { useNavigate } from 'react-router-dom';
import { api } from '../api.js';
import '../styles/sign-in-up.css';

function SocialIcons({ onGoogle, show, text }) {
  return (
    <div className="social-icons">
      {!show ? null : import.meta.env.VITE_GOOGLE_CLIENT_ID ? (
        <GoogleLogin
          onSuccess={onGoogle}
          onError={() => console.error('Google login failed')}
          text={text}
          width="240"
        />
      ) : (
        <span title="Set VITE_GOOGLE_CLIENT_ID to enable Google login">Google login not configured</span>
      )}
    </div>
  );
}

export default function SignInUp() {
  const [active, setActive] = useState(false);
  const [signUp, setSignUp] = useState({ username: '', email: '', password: '' });
  const [signIn, setSignIn] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  async function handleSignUp(e) {
    e.preventDefault();
    try {
      const res = await api.post('/users', signUp);
      if (res.data !== undefined) {
        console.log('sign up successful');
        setSignUp({ username: '', email: '', password: '' });
        setActive(false);
      }
    } catch (error) {
      console.error('Error signing up, ' + error);
    }
  }

  async function handleGoogle({ credential }) {
    try {
      const res = await api.post('/users/google', { credential });
      navigate(res.data.isAdmin ? '/orders' : '/home');
    } catch (error) {
      console.error('Google sign in failed: ' + error);
    }
  }

  async function handleSignIn(e) {
    e.preventDefault();
    try {
      const res = await api.post('/users/sign-in', signIn);
      if (res.data !== undefined) {
        console.log('Sign in successful');
        navigate(res.data.isAdmin ? '/orders' : '/home');
      }
    } catch (error) {
      console.error('Error signing in: ' + error);
    }
  }

  return (
    <div className="sign-page">
      <div className={`container${active ? ' active' : ''}`} id="container">
        <div className="form-container sign-up">
          <form onSubmit={handleSignUp}>
            <h1>Create Account</h1>
            <SocialIcons onGoogle={handleGoogle} show={active} text="signup_with" />
            <div>
              <span>or use your email for registration</span>
              <input type="text" placeholder="Name" value={signUp.username}
                onChange={(e) => setSignUp({ ...signUp, username: e.target.value })} />
              <input type="email" placeholder="Email" value={signUp.email}
                onChange={(e) => setSignUp({ ...signUp, email: e.target.value })} />
              <input type="password" placeholder="password" value={signUp.password}
                onChange={(e) => setSignUp({ ...signUp, password: e.target.value })} />
              <button type="submit">Sign Up</button>
            </div>
          </form>
        </div>

        <div className="form-container sign-in">
          <form onSubmit={handleSignIn}>
            <h1>Sign In</h1>
            <SocialIcons onGoogle={handleGoogle} show={!active} text="signin_with" />
            <div>
              <span>or use your email password</span>
              <input type="email" placeholder="Email" value={signIn.email}
                onChange={(e) => setSignIn({ ...signIn, email: e.target.value })} />
              <input type="password" placeholder="password" value={signIn.password}
                onChange={(e) => setSignIn({ ...signIn, password: e.target.value })} />
              <a href="#">Forget your Password?</a>
              <button type="submit">Sign In</button>
            </div>
          </form>
        </div>

        <div className="toggle-container">
          <div className="toggle">
            <div className="toggle-panel toggle-left">
              <h1>Welcome Back!</h1>
              <p>Enter your personal details to use all of site features</p>
              <button type="button" className="hidden" onClick={() => setActive(false)}>Sign In</button>
            </div>
            <div className="toggle-panel toggle-right">
              <h1>Hello, Friend!</h1>
              <p>Register with personal details to use all of site features</p>
              <button type="button" className="hidden" onClick={() => setActive(true)}>Sign Up</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
