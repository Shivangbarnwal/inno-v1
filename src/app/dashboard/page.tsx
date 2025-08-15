'use client';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const [me, setMe] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    api('/api/auth/me')
      .then(data => {
        setMe(data.user);
        setLoading(false);
      })
      .catch(() => {
        setMe(null);
        setLoading(false);
      });
  }, []);

  const handleLogout = async () => {
    await api('/api/auth/logout', { method: 'POST' });
    router.push('/login'); // redirect to login after logout
  };

  if (loading) return <div style={{ padding: 24 }}>Loading...</div>;

  if (!me) {
    return (
      <div style={{ padding: 24 }}>
        Not signed in. <a href="/login">Login</a>
      </div>
    );
  }

  return (
    <div style={{ padding: 24 }}>
      <h2>Welcome, {me.name} ({me.role})</h2>

      {me.role === 'teacher' ? (
        <nav>
          <ul style={{ listStyle: 'none', padding: 0, marginTop: 16 }}>
            <li style={{ marginBottom: 8 }}>
              <Link href="/teacher/courses">📚 Manage Courses</Link>
            </li>
            <li style={{ marginBottom: 8 }}>
              <Link href="/teacher/assignments">📝 Manage Assignments</Link>
            </li>
            <li style={{ marginBottom: 8 }}>
              <Link href="/teacher/submissions">📂 View Submissions</Link>
            </li>
          </ul>
        </nav>
      ) : (
        <nav>
          <ul style={{ listStyle: 'none', padding: 0, marginTop: 16 }}>
            <li style={{ marginBottom: 8 }}>
              <Link href="/student/courses">📚 Browse Courses</Link>
            </li>
            <li style={{ marginBottom: 8 }}>
              <Link href="/student/assignments">📝 Assignments</Link>
            </li>
            <li style={{ marginBottom: 8 }}>
              <Link href="/student/submissions">📂 My Submissions</Link>
            </li>
          </ul>
        </nav>
      )}

      <button
        onClick={handleLogout}
        style={{
          marginTop: 24,
          backgroundColor: '#e74c3c',
          color: 'white',
          border: 'none',
          padding: '8px 16px',
          borderRadius: 4,
          cursor: 'pointer'
        }}
      >
        Logout
      </button>
    </div>
  );
}
