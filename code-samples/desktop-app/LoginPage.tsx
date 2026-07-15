import { useState } from 'react';
import { useNavigate } from 'react-router';
import { KeyRound, Zap, Phone, Mail } from 'lucide-react';
import loginImg from '../../../ref_img/LoginImg.png';
import ariaLogo from '../../imports/aria_logo.png';

export default function LoginPage() {
  const navigate = useNavigate();
  const [pin, setPin] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showSignupHint, setShowSignupHint] = useState(false);

  const goToSignup = () => {
    window.open('https://ariainterview.com/signup', '_blank');
  };

  const handleActivate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pin.trim()) {
      setShowSignupHint(true);
      return;
    }
    setShowSignupHint(false);
    navigate('/profile');
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: '#e5e7eb' }}>
    <div className="rounded-2xl shadow-2xl flex overflow-hidden" style={{ width: '960px', height: '660px', minWidth: '700px', minHeight: '500px', resize: 'both' }}>
      {/* Left Side - Login Form */}
      <div className="relative flex items-center justify-center p-6 overflow-hidden" style={{ width: '35%', background: '#2B3244' }}>
        {/* Contact info — bottom */}
        <div className="absolute bottom-4 left-0 right-0 flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-1.5" style={{ color: 'rgba(255,255,255,0.35)' }}>
            <Phone className="w-3 h-3" />
            <span className="text-xs">+1 315 281 9469</span>
          </div>
          <a href="mailto:contact@ariainterview.com" className="flex items-center gap-1.5 transition-opacity hover:opacity-70" style={{ color: 'rgba(255,255,255,0.35)', textDecoration: 'none' }}>
            <Mail className="w-3 h-3" />
            <span className="text-xs">contact@ariainterview.com</span>
          </a>
        </div>
        {/* Mark — top-left */}
        <div className="absolute top-4 pointer-events-none select-none" style={{ left: '-60px' }}>
          <img src={ariaLogo} alt="Aria" style={{ height: '90px' }} />
        </div>

        <div className="w-full max-w-xs relative z-10">
          <h1 className="text-xl font-semibold mb-6 text-center text-white">Your AI Interview Partner</h1>

          <form onSubmit={handleActivate} className="space-y-4">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}>
              <KeyRound className="w-4 h-4 flex-shrink-0" style={{ color: '#9D94F5' }} />
              <input
                type="text"
                placeholder="Enter your license key"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="flex-1 bg-transparent outline-none text-white placeholder-gray-500"
              />
            </div>

            {showSignupHint && (
              <p className="text-xs px-1" style={{ color: '#f87171' }}>
                No account detected. Please click{' '}
                <span className="text-indigo-400 font-medium">Sign up at ariainterview.com</span>
                {' '}below to register and receive your license key.
              </p>
            )}

            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setRememberMe(!rememberMe)}>
              <div
                className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0 transition-all duration-200"
                style={{
                  background: rememberMe ? 'linear-gradient(135deg, #7C6FF0, #5B4EEE)' : 'transparent',
                  border: rememberMe ? '1.5px solid #7C6FF0' : '1.5px solid rgba(255,255,255,0.25)',
                }}
              >
                {rememberMe && (
                  <svg width="11" height="8" viewBox="0 0 11 8" fill="none">
                    <path d="M1 4L4 7L10 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>
              <span className="text-sm text-gray-400 select-none">Remember me</span>
            </div>

            <button
              type="submit"
              className="w-full py-2 text-white rounded-lg transition-all hover:opacity-90"
              style={{ background: 'linear-gradient(135deg, #7C6FF0, #5B4EEE)' }}
            >
              Activate
            </button>

            <p className="text-center text-sm text-gray-500 mt-6">
              Don't have a key?{' '}
              <button
                type="button"
                onClick={goToSignup}
                className="text-indigo-400 hover:underline"
              >
                Sign up at ariainterview.com
              </button>
            </p>
          </form>
        </div>
      </div>

      {/* Right Side */}
      <div className="relative overflow-hidden" style={{ width: '65%' }}>
        {/* Woman fills entire right side */}
        <img src={loginImg} alt="Professional" className="absolute inset-0 w-full h-full object-cover object-center" />
        {/* Lightning bolt */}
        <div className="absolute bottom-10 left-8 w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg z-10">
          <Zap className="w-7 h-7 fill-yellow-400 text-yellow-400" />
        </div>
      </div>
    </div>
    </div>
  );
}
