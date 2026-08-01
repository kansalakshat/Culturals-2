import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { auth } from '../services/auth';

export const DashboardPage = () => {
  const [user, setUser] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = auth.getUser();
    if (!currentUser) {
      navigate('/auth');
      return;
    }
    setUser(currentUser);
    if (currentUser.role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/student');
    }
  }, [navigate]);

  return null;
};
