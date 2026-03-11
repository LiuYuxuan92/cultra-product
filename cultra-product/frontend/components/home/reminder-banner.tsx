import type { HomeData } from '@/mock/home';

type ReminderBannerProps = {
  reminder: HomeData['reminder'];
};

export function ReminderBanner({ reminder }: ReminderBannerProps) {
  return (
    <section className="sectionBlock">
      <div className="reminderBanner">
        <div className="dot" />
        <div>
          <strong>{reminder.title}</strong>
          <p>{reminder.desc}</p>
        </div>
      </div>
    </section>
  );
}
