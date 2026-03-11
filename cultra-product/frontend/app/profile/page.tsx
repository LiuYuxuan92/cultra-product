'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/components/auth/auth-provider';
import Link from 'next/link';

export default function ProfilePage() {
  const { userId, login } = useAuth();
  const [email, setEmail] = useState('');
  const [nickname, setNickname] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('cultra_user');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setEmail(parsed.email || '');
        setNickname(parsed.nickname || '');
      } catch {}
    }
  }, [userId]);

  if (!userId) {
    return (
      <main style={{ 
        maxWidth: '400px', 
        margin: '60px auto', 
        padding: '24px',
        fontFamily: 'Inter, system-ui, sans-serif',
        textAlign: 'center'
      }}>
        <div style={{ 
          width: '80px', 
          height: '80px', 
          borderRadius: '50%', 
          background: '#f7f3ee',
          display: 'grid',
          placeItems: 'center',
          margin: '0 auto 20px',
          fontSize: '32px'
        }}>
          👤
        </div>
        <h2 style={{ marginBottom: '12px' }}>未登录</h2>
        <p style={{ color: '#74695f', marginBottom: '24px' }}>登录后即可同步你的数据</p>
        <Link href="/login">
          <button style={{
            padding: '12px 24px',
            borderRadius: '12px',
            border: 'none',
            background: 'linear-gradient(135deg, #bb4d22, #ff9648)',
            color: 'white',
            fontSize: '15px',
            fontWeight: 600,
            cursor: 'pointer'
          }}>
            立即登录
          </button>
        </Link>
      </main>
    );
  }

  return (
    <main style={{ 
      maxWidth: '400px', 
      margin: '0 auto', 
      padding: '24px 16px 100px',
      fontFamily: 'Inter, system-ui, sans-serif'
    }}>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '16px', 
        marginBottom: '32px',
        padding: '20px',
        background: 'linear-gradient(135deg, #fff8f0, #f7f3ee)',
        borderRadius: '16px'
      }}>
        <div style={{ 
          width: '64px', 
          height: '64px', 
          borderRadius: '50%', 
          background: 'linear-gradient(135deg, #bb4d22, #ff9648)',
          display: 'grid',
          placeItems: 'center',
          color: 'white',
          fontSize: '24px',
          fontWeight: 800
        }}>
          {nickname?.[0] || email[0]?.toUpperCase() || 'U'}
        </div>
        <div>
          <div style={{ fontWeight: 600, fontSize: '18px' }}>
            {nickname || '用户'}
          </div>
          <div style={{ color: '#74695f', fontSize: '14px' }}>
            {email}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ 
          padding: '16px', 
          background: 'white', 
          borderRadius: '12px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer'
        }}>
          <span>个人资料</span>
          <span style={{ color: '#74695f' }}>›</span>
        </div>
        
        <div style={{ 
          padding: '16px', 
          background: 'white', 
          borderRadius: '12px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer'
        }}>
          <span>饮食偏好</span>
          <span style={{ color: '#74695f' }}>›</span>
        </div>
        
        <div style={{ 
          padding: '16px', 
          background: 'white', 
          borderRadius: '12px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer'
        }}>
          <span>通知设置</span>
          <span style={{ color: '#74695f' }}>›</span>
        </div>

        <div style={{ 
          padding: '16px', 
          background: 'white', 
          borderRadius: '12px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer'
        }}>
          <span>关于我们</span>
          <span style={{ color: '#74695f' }}>›</span>
        </div>
      </div>

      <button 
        onClick={() => {
          localStorage.removeItem('cultra_user');
          window.location.href = '/login';
        }}
        style={{
          width: '100%',
          marginTop: '32px',
          padding: '14px',
          borderRadius: '12px',
          border: '1px solid #ff4d4d',
          background: 'white',
          color: '#ff4d4d',
          fontSize: '15px',
          fontWeight: 600,
          cursor: 'pointer'
        }}
      >
        退出登录
      </button>
    </main>
  );
}
