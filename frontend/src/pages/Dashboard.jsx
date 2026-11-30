import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function Dashboard() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    setSubmittedQuery(trimmed);
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/students?q=${encodeURIComponent(trimmed)}`);
      const data = await res.json();
      setResults(Array.isArray(data) ? data : []);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('elbase_token');
    localStorage.removeItem('elbase_user');
    navigate('/login?next=/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#f5e25b] m-0 flex flex-col items-center relative py-[40px] px-[20px]">
      <button
        onClick={handleLogout}
        className="absolute top-[32px] right-[40px] text-[#dc2626] font-bold text-[16px] underline bg-transparent border-none cursor-pointer hover:text-[#b91c1c]"
      >
        Log Out
      </button>

      <div
        className={`w-full max-w-[820px] flex flex-col items-center ${
          submittedQuery ? 'mt-[90px] mb-auto' : 'my-auto'
        }`}
      >
        <h1 className="text-[76px] font-black text-[#2438d8] m-0 mb-[24px] leading-none tracking-[-1.5px] text-center">
          ELBASE
        </h1>

        <form
          onSubmit={handleSearch}
          className="w-full max-w-[580px] relative flex items-center"
        >
          <input
            type="text"
            placeholder="Name or NPM"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            required
            className="w-full py-[13px] pl-[24px] pr-[52px] bg-[#f7f7f7] border-none rounded-full text-[15.5px] font-medium text-[#2438d8] placeholder:text-[#2438d8] placeholder:opacity-85 shadow-[0_4px_10px_rgba(0,0,0,0.14)] outline-none"
          />
          <button
            type="submit"
            aria-label="Search"
            className="absolute right-[16px] bg-transparent border-none cursor-pointer p-[6px] flex items-center justify-center text-black hover:opacity-70"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
        </form>

        {submittedQuery && (
          <div className="w-full mt-[38px] bg-[#f7f7f7] rounded-[22px] overflow-hidden shadow-[0_6px_16px_rgba(0,0,0,0.15)]">
            <table className="w-full border-collapse">
              <thead className="bg-[#2438d8] text-white">
                <tr>
                  <th className="py-[15px] px-[28px] text-left font-bold text-[15px] w-[24%]">NPM</th>
                  <th className="py-[15px] px-[28px] text-left font-bold text-[15px] w-[48%]">Nama</th>
                  <th className="py-[15px] px-[28px] text-left font-bold text-[15px] w-[28%]">Program Studi</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="3" className="text-center text-[#6b7280] font-medium py-[18px] px-[28px]">
                      Searching...
                    </td>
                  </tr>
                ) : results.length > 0 ? (
                  results.map((student) => (
                    <tr key={student.npm} className="border-b border-[#e5e7eb] last:border-none hover:bg-blue-50/70 transition-colors">
                      <td className="py-[16px] px-[28px] text-[15px] font-medium text-[#111111]">
                        {student.npm}
                      </td>
                      <td className="py-[16px] px-[28px] text-[15px] font-medium text-[#111111]">
                        <Link
                          to={`/student/${student.npm}`}
                          className="text-[#2438d8] hover:underline font-semibold"
                        >
                          {student.name}
                        </Link>
                      </td>
                      <td className="py-[16px] px-[28px] text-[15px] font-medium text-[#111111]">
                        {student.major}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="text-center text-[#6b7280] font-medium py-[18px] px-[28px]">
                      Data not found!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}