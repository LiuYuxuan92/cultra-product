import type { HomeData } from '@/mock/home';

type BottomNavProps = {
  items: HomeData['bottomNav'];
};

export function BottomNav({ items }: BottomNavProps) {
  return (
    <div className="bottomWrap">
      <nav className="bottomNav">
        {items.map((item, index) => (
          <button key={item} className={index === 0 ? 'navItem navItemActive' : 'navItem'} type="button">
            {item}
          </button>
        ))}
      </nav>
    </div>
  );
}
