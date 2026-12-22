import {
  HOME_CATEGORY_TABS,
  type HomeCategoryId,
} from '../../data/homeContent';

interface HomeCategoryTabsProps {
  activeCategory: HomeCategoryId;
  onSelectCategory: (id: HomeCategoryId) => void;
}

export function HomeCategoryTabs({
  activeCategory,
  onSelectCategory,
}: HomeCategoryTabsProps) {
  return (
    <div className="home-tabs-wrap">
      <div
        className="home-tabs"
        role="tablist"
        aria-label="Filter items by category"
      >
        {HOME_CATEGORY_TABS.map((tab) => {
          const isActive = tab.id === activeCategory;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`home-tab ${isActive ? 'home-tab--active' : ''}`}
              onClick={() => onSelectCategory(tab.id)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
