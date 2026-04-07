function formatReps(exercise) {
  if (exercise.repsByParticipant) {
    const entries = Object.entries(exercise.repsByParticipant);
    return entries
      .map(([person, reps]) => `${person === 'daniel' ? 'Daniel' : 'Liv'}: ${reps}`)
      .join(' · ');
  }

  return exercise.reps;
}

function ExerciseCard({ exercise, index }) {
  return (
    <article className="ex-card">
      <div className="ex-num">{index + 1}</div>
      <div className="ex-info">
        <div className="ex-name">{exercise.name}</div>
        <div className="ex-tip">{exercise.tip}</div>
        {exercise.videoUrl ? (
          <a
            className="ex-video-link"
            href={exercise.videoUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Abrir video no YouTube para ${exercise.name}`}
          >
            <svg
              className="ex-video-icon"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.7 31.7 0 0 0 0 12a31.7 31.7 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.7 31.7 0 0 0 24 12a31.7 31.7 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
            </svg>
            <span>Ver video explicativo</span>
          </a>
        ) : null}
      </div>
      <div className="ex-meta">
        <div className="ex-sets">{exercise.sets}</div>
        <div className="ex-reps">{formatReps(exercise)}</div>
        <div className="ex-rest">{exercise.rest}</div>
      </div>
    </article>
  );
}

function SectionDivider({ who }) {
  const labels = {
    shared: { text: 'Juntos', className: 'divider-shared' },
    daniel: { text: 'Só Daniel', className: 'divider-daniel' },
    liv:    { text: 'Só Liv',    className: 'divider-liv'    },
  };
  const { text, className } = labels[who];
  return (
    <div className={`ex-section-divider ${className}`}>
      <span>{text}</span>
    </div>
  );
}

function CardioCard({ cardio }) {
  return (
    <aside className="cardio-card">
      <div className="cardio-icon" aria-hidden="true">{cardio.icon}</div>
      <div className="cardio-text">
        <strong>{cardio.title}</strong>
        {cardio.body}
      </div>
    </aside>
  );
}

function TipsGrid({ tips }) {
  return (
    <div className="tips-grid">
      {tips.map(tip => (
        <article key={tip.title} className="tip-card">
          <div className="tip-icon" aria-hidden="true">{tip.icon}</div>
          <div className="tip-title">{tip.title}</div>
          <div className="tip-body">{tip.body}</div>
        </article>
      ))}
    </div>
  );
}

export function TrainingDay({ day }) {
  const title = day.title ?? `${day.name} - ${day.focus}`;
  const exercises = day.exercises ?? [];

  const shared = exercises.filter(e => e.who === 'shared');
  const daniel = exercises.filter(e => e.who === 'daniel');
  const liv    = exercises.filter(e => e.who === 'liv');

  let counter = 0;

  return (
    <section className="day-panel">
      <div className="section-title">{title}</div>

      {shared.length > 0 && (
        <>
          <SectionDivider who="shared" />
          {shared.map(exercise => {
            counter += 1;
            return <ExerciseCard key={exercise.name} exercise={exercise} index={counter - 1} />;
          })}
        </>
      )}

      {daniel.length > 0 && (
        <>
          <SectionDivider who="daniel" />
          {daniel.map(exercise => {
            counter += 1;
            return <ExerciseCard key={exercise.name} exercise={exercise} index={counter - 1} />;
          })}
        </>
      )}

      {liv.length > 0 && (
        <>
          <SectionDivider who="liv" />
          {liv.map(exercise => {
            counter += 1;
            return <ExerciseCard key={exercise.name} exercise={exercise} index={counter - 1} />;
          })}
        </>
      )}

      {day.cardio ? <CardioCard cardio={day.cardio} /> : null}
      {day.tips ? <TipsGrid tips={day.tips} /> : null}
    </section>
  );
}
