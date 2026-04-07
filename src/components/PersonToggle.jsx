export function PersonToggle({ people, currentPerson, onSelect }) {
  return (
    <div className="person-toggle" role="tablist" aria-label="Selecionar pessoa">
      {people.map(person => {
        const isActive = person.id === currentPerson;
        return (
          <button
            key={person.id}
            type="button"
            className={`person-btn ${person.id} ${isActive ? 'active' : ''}`}
            aria-pressed={isActive}
            onClick={() => onSelect(person.id)}
          >
            {person.label}
          </button>
        );
      })}
    </div>
  );
}