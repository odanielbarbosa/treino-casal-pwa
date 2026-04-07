export function ProfileBanner({ plan }) {
  return (
    <section className="profile-banner">
      <div className="avatar-big" aria-hidden="true">💪🤝🌸</div>
      <div className="profile-right">
        <h2>{plan.label}</h2>
        {plan.participants?.length ? (
          <div className="p-stats participants-list">
            {plan.participants.map(name => (
              <div key={name} className="p-stat">
                Pessoa <strong>{name}</strong>
              </div>
            ))}
          </div>
        ) : null}
        {plan.tags?.length ? (
          <div className="p-tags">
            {plan.tags.map(tag => (
              <span key={tag} className="p-tag">{tag}</span>
            ))}
          </div>
        ) : null}
        {plan.stats?.length ? (
          <div className="p-stats">
            {plan.stats.map(stat => (
              <div key={stat.label} className="p-stat">
                {stat.label} <strong>{stat.value}</strong>
              </div>
            ))}
          </div>
        ) : null}
        <div className="joint-note">
          Itens repetidos aparecem uma vez. Itens exclusivos aparecem como Daniel (exercicio) ou Liv (exercicio).
        </div>
      </div>
    </section>
  );
}