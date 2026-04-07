import { useEffect, useRef, useState } from 'react';
import { DayTabs } from './components/DayTabs';
import { ProfileBanner } from './components/ProfileBanner';
import { TrainingDay } from './components/TrainingDay';
import trainingDatabase from './data/trainingDatabase.json';
import exerciseDatabase from './data/exerciseDatabase.json';

const STORAGE_KEY = 'treino-pwa-day';
const DEFAULT_INSTALL_MESSAGE = '📲 Adicionar à tela inicial?';
const exerciseMap = Object.fromEntries(
  exerciseDatabase.exercises.map(exercise => [exercise.id, exercise])
);

function hydrateTrainingPlan(plan) {
  return {
    ...plan,
    days: plan.days.map(day => ({
      ...day,
      exercises: (day.exercises ?? [])
        .map(exerciseId => {
          const exercise = exerciseMap[exerciseId];

          if (!exercise) {
            console.warn(`Exercicio nao encontrado no catalogo: ${exerciseId}`);
            return null;
          }

          return exercise;
        })
        .filter(Boolean)
    }))
  };
}

const trainingPlan = hydrateTrainingPlan(trainingDatabase.trainingPlan);

function getInitialState() {
  const fallback = { activeDay: 0 };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;

    const parsed = JSON.parse(raw);
    return {
      activeDay: Number.isInteger(parsed?.activeDay) ? parsed.activeDay : 0
    };
  } catch {
    return fallback;
  }
}

export default function App() {
  const initialState = getInitialState();
  const [activeDay, setActiveDay] = useState(
    Math.min(initialState.activeDay, trainingPlan.days.length - 1)
  );
  const [installEvent, setInstallEvent] = useState(null);
  const [showInstallToast, setShowInstallToast] = useState(false);
  const [installMessage, setInstallMessage] = useState(DEFAULT_INSTALL_MESSAGE);
  const scrollRef = useRef(null);

  const currentDay = trainingPlan.days[activeDay];

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ activeDay }));
  }, [activeDay]);

  useEffect(() => {
    let iosTimerId;
    let hideTimerId;

    const handleBeforeInstallPrompt = event => {
      event.preventDefault();
      setInstallEvent(event);
      setInstallMessage(DEFAULT_INSTALL_MESSAGE);
      window.setTimeout(() => setShowInstallToast(true), 1500);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    const isIos = /iphone|ipad|ipod/.test(window.navigator.userAgent.toLowerCase());
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;

    if (isIos && !isStandalone) {
      iosTimerId = window.setTimeout(() => {
        setInstallMessage('📲 No Safari: toque em ⬆️ e "Tela de Início"');
        setShowInstallToast(true);
        hideTimerId = window.setTimeout(() => setShowInstallToast(false), 5000);
      }, 2000);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.clearTimeout(iosTimerId);
      window.clearTimeout(hideTimerId);
    };
  }, []);

  function handleSelectDay(nextDay) {
    setActiveDay(nextDay);

    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  async function handleInstall() {
    setShowInstallToast(false);
    if (!installEvent) return;

    installEvent.prompt();
    await installEvent.userChoice;
    setInstallEvent(null);
  }

  return (
    <div className="app shared">
      <header className="topbar">
        <h1>💪 TREINO</h1>
      </header>

      <main className="plan shared">
        <DayTabs
          days={trainingPlan.days}
          activeDay={activeDay}
          onSelectDay={handleSelectDay}
        />

        <div ref={scrollRef} className="scroll-area">
          <ProfileBanner plan={trainingPlan} />
          <TrainingDay day={currentDay} />
        </div>
      </main>

      <div id="install-toast" className={showInstallToast ? 'show' : ''}>
        <span>{installMessage}</span>
        <button id="install-btn" type="button" onClick={handleInstall}>Instalar</button>
        <button id="toast-close" type="button" onClick={() => setShowInstallToast(false)}>✕</button>
      </div>
    </div>
  );
}
