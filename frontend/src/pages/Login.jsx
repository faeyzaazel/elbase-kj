import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function Login() {
  const [searchParams] = useSearchParams();
  const nextUrl = searchParams.get('next') || '/dashboard';

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await fetch(`${API_URL}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, next: nextUrl }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.message);
        return;
      }

      localStorage.setItem('elbase_token', data.token);
      localStorage.setItem('elbase_user', data.username);

      // [VULNERABILITY: OPEN REDIRECT]
      // Mitigation
      const targetUrl = typeof data.redirectUrl === 'string' ? data.redirectUrl.trim() : '/dashboard';
      if (targetUrl.startsWith('/') && !targetUrl.startsWith('//')) {
        window.location.href = targetUrl;
      } else {
        window.location.href = '/dashboard';
      }
    } catch {
      setError('Failed to connect to server!');
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f3f3] flex flex-col justify-center items-center p-[20px]">
      {error && (
        <div className="bg-[#f4a4a4] text-[#a31616] border-[1.5px] border-[#a31616] rounded-full py-[10px] px-[24px] w-full max-w-[380px] text-center font-bold text-[14px] mb-[18px]">
          {error}
        </div>
      )}

      <div className="bg-[#2438d8] text-white w-full max-w-[380px] pt-[40px] px-[36px] pb-[36px] rounded-[26px] shadow-[0_10px_25px_rgba(0,0,0,0.16)]">
        <h1 className="text-[52px] font-black text-center m-0 leading-none tracking-[-1px]">
          ELBASE
        </h1>
        <p className="text-center text-[13px] font-normal mt-[8px] mb-[32px] text-[#eef1ff]">
          Explore the DTE Class of 2024 Student
        </p>

        <form onSubmit={handleLogin}>
          <label htmlFor="username" className="block text-[13.5px] font-semibold mb-[6px] ml-[2px]">
            Username
          </label>
          <input
            type="text"
            id="username"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full py-[11px] px-[18px] mb-[18px] bg-transparent border-[1.5px] border-[#f5e25b] rounded-full text-white text-[13.5px] outline-none placeholder:text-white/72 focus:bg-white/[0.08] transition-colors"
          />

          <label htmlFor="password" className="block text-[13.5px] font-semibold mb-[6px] ml-[2px]">
            Password
          </label>
          <input
            type="password"
            id="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full py-[11px] px-[18px] mb-[18px] bg-transparent border-[1.5px] border-[#f5e25b] rounded-full text-white text-[13.5px] outline-none placeholder:text-white/72 focus:bg-white/[0.08] transition-colors"
          />

          <div className="text-center mt-[14px]">
            <button
              type="submit"
              className="bg-[#f5e25b] text-[#2438d8] border-none rounded-full py-[10px] px-[44px] text-[14px] font-bold cursor-pointer hover:bg-[#ffe94d] hover:-translate-y-[1px] transition-all"
            >
              Login
            </button>
          </div>
        </form>

        <div className="text-center mt-[16px] text-[13px] text-white">
          Create Account?{' '}
          <Link to="/signup" className="text-[#f5e25b] underline font-medium">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}