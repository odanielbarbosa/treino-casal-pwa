export function DayTabs({ days, activeDay, onSelectDay }) {
  return (
    <div className="day-tabs" aria-label="Dias de treino">
      {days.map((day, index) => {
        const isActive = index === activeDay;
        return (
          <button
            key={`${day.name}-${index}`}
            type="button"
            className={`day-tab ${isActive ? 'active' : ''}`}
            onClick={() => onSelectDay(index)}
          >
            <div className="dname">{day.name}</div>
            <div className="dfocus">{day.focus}</div>
          </button>
        );
      })}
    </div>
  );
}