'use client';

import { useState } from 'react';
import { useAuth } from '@/components/auth/auth-provider';

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [nickname, setNickname] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsLoading(true);
    await login(email);
    setIsLoading(false);
    // Redirect will happen automatically via auth state
    window.location.href = '/';
  };

  return (
    <main style={{ 
      maxWidth: '400px', 
      margin: '60px auto', 
      padding: '24px',
      fontFamily: 'Inter, system-ui, sans-serif'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <div style={{ 
          width: '64px', 
          height: '64px', 
          borderRadius: '16px', 
          background: 'linear-gradient(135deg, #bb4d22, #ff9648)',
          display: 'grid',
          placeItems: 'center',
          color: 'white',
          fontSize: '28px',
          fontWeight: 800,
          margin: '0 auto 16px'
        }}>
          C
        </div>
        <h1 style={{ fontSize: '24px', marginBottom: '8px' }}>欢迎使用 C-Ultra</h1>
        <p style={{ color: '#74695f', fontSize: '14px' }}>智能饮食计划助手</p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', fontWeight: 500 }}>
            邮箱
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
            style={{
              width: '100%',
              padding: '12px 14px',
              borderRadius: '12px',
              border: '1px solid rgba(108,73,36,0.1)',
              fontSize: '15px',
              outline: 'none',
              boxSizing: 'border-box'
            }}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', fontWeight: 500 }}>
            昵称（可选）
          </label>
          <input
            type="text"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="你的名字"
            style={{
              width: '100%',
              padding: '12px 14px',
              borderRadius: '12px',
              border: '1px solid rgba(108,73,36,0.1)',
              fontSize: '15px',
              outline: 'none',
              boxSizing: 'border-box'
            }}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          style={{
            width: '100%',
            padding: '14px',
            borderRadius: '14px',
            border: 'none',
            background: 'linear-gradient(135deg, #bb4d22, #ff9648)',
            color: 'white',
            fontSize: '16px',
            fontWeight: 600,
            cursor: isLoading ? 'not-allowed' : 'pointer',
            opacity: isLoading ? 0.7 : 1,
            marginTop: '8px'
          }}
        >
          {isLoading ? '登录中...' : '开始使用'}
        </button>
      </form>

      <p style={{ 
        textAlign: 'center', 
        fontSize: '12px', 
        color: '#9f9387', 
        marginTop: '24px' 
      }}>
        登录即表示同意我们的服务条款
      </p>
    </main>
  );
}
