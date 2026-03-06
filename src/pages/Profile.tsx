import { FormEvent, useEffect, useState } from 'react';
import LoadingBlock from '../components/LoadingBlock';
import {
  authFailed,
  authLoadingFinished,
  authLoadingStarted,
  profileLoadingFinished,
  profileLoadingStarted,
  setAuthenticatedUser,
} from '../store/authSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { manualApi } from '../shared/api/manual';
import { getErrorMessage } from '../store/utils';
import '../styles/lab7.css';

export default function Profile() {
  const dispatch = useAppDispatch();
  const { user, profileLoading, loading, error } = useAppSelector((state) => state.auth);
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  useEffect(() => {
    let cancelled = false;
    const loadProfile = async () => {
      if (user) {
        return;
      }
      dispatch(profileLoadingStarted());
      try {
        const profile = await manualApi.getProfile();
        if (!cancelled) {
          dispatch(setAuthenticatedUser(profile));
        }
      } catch (error) {
        if (!cancelled) {
          dispatch(authFailed(getErrorMessage(error, 'Сессия неактивна или профиль недоступен')));
        }
      } finally {
        if (!cancelled) {
          dispatch(profileLoadingFinished());
        }
      }
    };
    void loadProfile();
    return () => {
      cancelled = true;
    };
  }, [dispatch, user]);

  useEffect(() => {
    if (user) {
      setEmail(user.email ?? '');
      setFirstName(user.first_name ?? '');
      setLastName(user.last_name ?? '');
    }
  }, [user]);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    dispatch(authLoadingStarted());
    try {
      const profile = await manualApi.updateProfile({ email, first_name: firstName, last_name: lastName });
      dispatch(setAuthenticatedUser(profile));
    } catch (error) {
      dispatch(authFailed(getErrorMessage(error, 'Не удалось обновить профиль')));
    } finally {
      dispatch(authLoadingFinished());
    }
  };

  if (profileLoading) {
    return <LoadingBlock text="Загрузка профиля..." />;
  }

  return (
    <main className="profile-page">
      <form className="profile-form" onSubmit={onSubmit}>
        <h1>Личный кабинет</h1>
        <p className="profile-login">Логин: {user?.username ?? 'не определен'}</p>
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label>
          Имя
          <input value={firstName} onChange={(e) => setFirstName(e.target.value)} />
        </label>
        <label>
          Фамилия
          <input value={lastName} onChange={(e) => setLastName(e.target.value)} />
        </label>
        <label>
          Новый пароль
          <input type="password" placeholder="Оставьте пустым, если без смены" />
        </label>
        {error && <p className="message-error">{error}</p>}
        <button type="submit" disabled={loading}>
          {loading ? 'Сохранение...' : 'Сохранить'}
        </button>
      </form>
    </main>
  );
}
