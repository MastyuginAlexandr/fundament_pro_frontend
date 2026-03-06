import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authFailed, authLoadingFinished, authLoadingStarted, setAuthenticatedUser } from '../store/authSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { manualApi } from '../shared/api/manual';
import { getErrorMessage } from '../store/utils';
import '../styles/lab7.css';

export default function Login() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error } = useAppSelector((state) => state.auth);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    dispatch(authLoadingStarted());
    try {
      await manualApi.login({ username, password });
      const profile = await manualApi.getProfile();
      dispatch(setAuthenticatedUser(profile));
      navigate('/soils');
    } catch (error) {
      dispatch(authFailed(getErrorMessage(error, 'Не удалось выполнить вход')));
    } finally {
      dispatch(authLoadingFinished());
    }
  };

  return (
    <main className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h1>Вход</h1>
        <label>
          Логин
          <input value={username} onChange={(e) => setUsername(e.target.value)} required />
        </label>
        <label>
          Пароль
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>
        {error && <p className="message-error">{error}</p>}
        <button type="submit" disabled={loading}>
          {loading ? 'Выполняется вход...' : 'Войти'}
        </button>
        <p className="auth-footer-text">
          Нет аккаунта? <Link to="/register">Регистрация</Link>
        </p>
      </form>
    </main>
  );
}
