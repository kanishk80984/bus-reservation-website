import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { KeyRound, LogIn, Mail, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Auth({ mode }) {
  const { login, register, notify } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: 'user@roadwise.com', password: 'User@123', phone: '' });
  const isRegister = mode === 'register';
  const isForgot = mode === 'forgot';

  const submit = async (event) => {
    event.preventDefault();
    if (isForgot) {
      notify('Password reset instructions sent if the account exists.');
      navigate('/login');
      return;
    }
    const user = isRegister ? await register(form) : await login({ email: form.email, password: form.password });
    navigate(user.role === 'ADMIN' ? '/admin' : '/dashboard');
  };

  return (
    <section className="page grid min-h-[70vh] place-items-center">
      <form onSubmit={submit} className="panel w-full max-w-md p-6">
        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-coral text-white">{isRegister ? <UserPlus /> : isForgot ? <Mail /> : <LogIn />}</div>
        <h1 className="text-2xl font-extrabold">{isRegister ? 'Create account' : isForgot ? 'Forgot password' : 'Welcome back'}</h1>
        <p className="mt-2 text-sm text-slate-500">Use demo credentials or connect the Spring Boot API for live JWT authentication.</p>
        <div className="mt-6 grid gap-4">
          {isRegister && <input placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />}
          <input placeholder="Email address" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          {!isForgot && <input placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />}
          {isRegister && <input placeholder="Mobile number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />}
          <button className="btn-primary h-11"><KeyRound size={17} />{isRegister ? 'Register' : isForgot ? 'Send Reset Link' : 'Login'}</button>
        </div>
        <div className="mt-5 flex justify-between text-sm font-semibold">
          <Link className="text-coral" to={isRegister ? '/login' : '/register'}>{isRegister ? 'Login instead' : 'Create account'}</Link>
          {!isForgot && <Link className="text-slate-500" to="/forgot-password">Forgot password?</Link>}
        </div>
      </form>
    </section>
  );
}
