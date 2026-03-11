'use client';

import { useState } from 'react';

import { useProductState } from '@/components/product-state/product-state-provider';
import { ProductPageShell } from '@/components/product-page-shell';
import { SectionHeader } from '@/components/section-header';

type Reminder = {
  id: string;
  label: string;
  time: string;
  enabled: boolean;
};

export default function SettingsPage() {
  const { feedback, setFeedback } = useProductState();
  const [reminders, setReminders] = useState<Reminder[]>([
    { id: '1', label: '早餐提醒', time: '07:30', enabled: true },
    { id: '2', label: '午餐提醒', time: '12:00', enabled: true },
    { id: '3', label: '晚餐提醒', time: '18:30', enabled: true },
    { id: '4', label: '加餐提醒', time: '15:30', enabled: false },
    { id: '5', label: '饮水提醒', time: '每2小时', enabled: true }
  ]);

  const toggleReminder = (id: string) => {
    setReminders(prev => prev.map(r => 
      r.id === id ? { ...r, enabled: !r.enabled } : r
    ));
    setFeedback('提醒设置已更新');
  };

  return (
    <ProductPageShell
      activeNav="profile"
      dateLabel="星期三 · 3月11日"
      pillLabel="设置"
      eyebrow="个人中心"
      title={['提醒与偏好']}
      description="管理你的饮食提醒时间和偏好设置。"
      note=""
      actions={[]}
      aside={<></>}
    >
      <section className="sectionBlock">
        <SectionHeader title="提醒时间" subtitle="设置每日的关键提醒" right="管理" />
        <div className="simpleCard">
          {reminders.map(reminder => (
            <div key={reminder.id} className="listItem" style={{ padding: '12px 0' }}>
              <div>
                <div style={{ fontWeight: 500 }}>{reminder.label}</div>
                <div style={{ fontSize: '.8rem', color: 'var(--muted)' }}>{reminder.time}</div>
              </div>
              <button
                onClick={() => toggleReminder(reminder.id)}
                style={{
                  width: '48px',
                  height: '28px',
                  borderRadius: '14px',
                  border: 'none',
                  background: reminder.enabled ? 'var(--primary)' : 'var(--line)',
                  position: 'relative',
                  cursor: 'pointer',
                  transition: 'background .2s'
                }}
              >
                <div style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  background: '#fff',
                  position: 'absolute',
                  top: '3px',
                  left: reminder.enabled ? '23px' : '3px',
                  transition: 'left .2s'
                }} />
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="sectionBlock">
        <SectionHeader title="饮食偏好" subtitle="个性化推荐" />
        <div className="simpleCard">
          {[
            { label: '口味偏好', value: '川味 / 家常' },
            { label: '忌口', value: '无' },
            { label: '控糖程度', value: '中等' },
            { label: '蛋白质目标', value: '100g/天' }
          ].map((item, idx) => (
            <div key={idx} className="listItem" style={{ padding: '12px 0' }}>
              <span>{item.label}</span>
              <span style={{ color: 'var(--primary)', fontWeight: 500 }}>{item.value}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="sectionBlock">
        <SectionHeader title="目标设置" subtitle="你的饮食目标" />
        <div className="simpleCard">
          <div style={{ padding: '12px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span>每日热量</span>
              <span style={{ color: 'var(--primary)', fontWeight: 600 }}>1800 kcal</span>
            </div>
            <div style={{ height: '6px', background: 'var(--line)', borderRadius: '3px' }}>
              <div style={{ width: '75%', height: '100%', background: 'var(--primary)', borderRadius: '3px' }} />
            </div>
          </div>
          <div style={{ padding: '12px 0', borderTop: '1px dashed var(--line)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span>蛋白质</span>
              <span style={{ color: 'var(--primary)', fontWeight: 600 }}>100g</span>
            </div>
            <div style={{ height: '6px', background: 'var(--line)', borderRadius: '3px' }}>
              <div style={{ width: '60%', height: '100%', background: 'var(--ok)', borderRadius: '3px' }} />
            </div>
          </div>
        </div>
      </section>

      <section className="sectionBlock">
        <button className="btnPrimary" style={{ width: '100%', padding: '14px' }}>
          保存设置
        </button>
      </section>
    </ProductPageShell>
  );
}
