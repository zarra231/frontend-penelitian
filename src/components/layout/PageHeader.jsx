import { useLocation, useNavigate } from "react-router-dom";

export default function PageHeader({
  title,
  subtitle,
  actions,
  tabs = [],
  activeTab,
  onTabChange,
}) {
  const location = useLocation();
  const navigate = useNavigate();

  const currentHash = location.hash;

  const handleSelectTab = (tab) => {
    if (onTabChange) {
      onTabChange(tab);
      return;
    }
    if (tab.hash) {
      navigate(`${location.pathname}${tab.hash}`, { replace: true });
    }
  };

  return (
    <div className="uika-card overflow-hidden">
      <div className="flex flex-col justify-between gap-4 px-5 py-5 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
          )}
        </div>
        {actions && (
          <div className="flex flex-wrap items-center gap-2.5">{actions}</div>
        )}
      </div>

      {tabs.length > 0 && (
        <div className="flex items-center gap-1 overflow-x-auto border-t border-borderSoft bg-softBlue/60 px-4">
          {tabs.map((tab) => {
            const isActive = activeTab
              ? activeTab === tab.id || activeTab === tab.hash
              : currentHash === tab.hash;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectTab(tab)}
                className={`relative shrink-0 whitespace-nowrap border-b-2 px-3.5 py-3 text-xs font-semibold transition-colors sm:text-sm ${
                  isActive
                    ? "border-royal text-royal"
                    : "border-transparent text-slate-600 hover:border-royal/40 hover:text-slate-900"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
