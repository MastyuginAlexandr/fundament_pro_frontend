import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authFailed, authLoadingFinished, authLoadingStarted, clearAuthError } from '../store/authSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { manualApi } from '../shared/api/manual';
import { getErrorMessage } from '../store/utils';
import '../styles/lab7.css';

export default function Register() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error } = useAppSelector((state) => state.auth);

  const [form, setForm] = useState({
    username: '',
    password: '',
    password_confirm: '',
    email: '',
    first_name: '',
    last_name: '',
  });

  const onChange = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    dispatch(authLoadingStarted());
    try {
      await manualApi.register(form);
      dispatch(clearAuthError());
      navigate('/login');
    } catch (error) {
      dispatch(authFailed(getErrorMessage(error, 'Не удалось зарегистрировать пользователя')));
    } finally {
      dispatch(authLoadingFinished());
    }
  };

  return (
    <main className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h1>Регистрация</h1>
        <label>
          Логин
          <input value={form.username} onChange={(e) => onChange('username', e.target.value)} required />
        </label>
        <label>
          Email
          <input type="email" value={form.email} onChange={(e) => onChange('email', e.target.value)} />
        </label>
        <label>
          Имя
          <input value={form.first_name} onChange={(e) => onChange('first_name', e.target.value)} />
        </label>
        <label>
          Фамилия
          <input value={form.last_name} onChange={(e) => onChange('last_name', e.target.value)} />
        </label>
        <label>
          Пароль
          <input type="password" value={form.password} onChange={(e) => onChange('password', e.target.value)} required />
        </label>
        <label>
          Подтверждение пароля
          <input
            type="password"
            value={form.password_confirm}
            onChange={(e) => onChange('password_confirm', e.target.value)}
            required
          />
        </label>
        {error && <p className="message-error">{error}</p>}
        <button type="submit" disabled={loading}>
          {loading ? 'Регистрация...' : 'Зарегистрироваться'}
        </button>
        <p className="auth-footer-text">
          Уже есть аккаунт? <Link to="/login">Вход</Link>
        </p>
      </form>
    </main>
  );
}
