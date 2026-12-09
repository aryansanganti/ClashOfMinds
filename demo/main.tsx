import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { GameScreen } from '../components/GameScreen';
import { useSoundManager } from '../hooks/useSoundManager';
import { GameStatus } from '../types';
import type { GameState, MissedQuestion, TurnContent } from '../types';
import '../src/index.css';

const topic = 'JavaScript collections';
const turns: [TurnContent, TurnContent] = [
  {
    turn_number: 1,
    narrative_setup: 'The Archivist guards the gate. Answer correctly to break its first seal.',
    question: 'Which JavaScript collection stores only unique values?',
    challenge_type: 'MULTIPLE_CHOICE',
    options: ['Array', 'Set', 'String'],
    correct_answer: 'Set',
    answer_explanation: 'A Set keeps one copy of each value. Arrays can contain duplicates.',
    difficulty: 'EASY',
  },
  {
    turn_number: 2,
    narrative_setup: 'The Archivist reveals a second seal. One more answer opens the gate.',
    question: 'Which Array method transforms every element into a new array?',
    challenge_type: 'MULTIPLE_CHOICE',
    options: ['map', 'includes', 'sort'],
    correct_answer: 'map',
    answer_explanation: 'The map method calls a function on each element and stores the returned values in a new array.',
    difficulty: 'EASY',
  },
];

const initial: GameState = {
  game_status: GameStatus.PLAYING,
  topic_title: topic,
  theme: {
    setting: 'The archive',
    boss_name: 'The Archivist',
    boss_visual_prompt: '',
    player_visual_prompt: '',
    background_visual_prompt: '',
  },
  stats: {
    player_hp: 100, player_max_hp: 100, streak: 0, current_turn_index: 0, total_turns: turns.length,
    turns_won: 0, turns_lost: 0, mana: 0, max_mana: 100, active_powerups: [],
  },
  current_turn: turns[0],
};

function SoloPreview() {
  const [playing, setPlaying] = useState(false);
  const [game, setGame] = useState(initial);
  const [missed, setMissed] = useState<MissedQuestion[]>([]);
  const soundManager = useSoundManager();

  function answer(value: string, correct: boolean) {
    if (!correct) {
      const { question, correct_answer } = game.current_turn;
      setMissed((previous) => [...previous, { question, correctAnswer: correct_answer || '', playerAnswer: value, timestamp: Date.now() }]);
    }
    setGame((previous) => ({
      ...previous,
      stats: {
        ...previous.stats,
        player_hp: previous.stats.player_hp - (correct ? 0 : 35),
        streak: correct ? previous.stats.streak + 1 : 0,
        turns_won: previous.stats.turns_won + (correct ? 1 : 0),
        turns_lost: previous.stats.turns_lost + (correct ? 0 : 1),
      },
    }));
  }

  function advance() {
    setGame((previous) => {
      const nextIndex = previous.stats.current_turn_index + 1;
      const next = turns[nextIndex];
      if (!next) return { ...previous, game_status: GameStatus.WON };
      return { ...previous, current_turn: next, stats: { ...previous.stats, current_turn_index: nextIndex } };
    });
  }

  if (playing) {
    return (
      <GameScreen gameState={game} bossImage={null} playerImage={null}
        backgroundImage={`${import.meta.env.BASE_URL}background.png`}
        onAction={answer} onTransitionComplete={advance} onGiveUp={() => setPlaying(false)}
        soundManager={soundManager} missedQuestions={missed} topicName={topic} />
    );
  }

  return (
    <main className="min-h-screen grid place-items-center px-6 text-center text-slate-100 bg-slate-950">
      <div className="max-w-lg space-y-5">
        <h1 className="text-4xl font-bold tracking-tight">Clash of Minds</h1>
        <p className="text-slate-300">Play a short solo quiz battle based on JavaScript notes. The preview uses two fixed questions and needs no account or AI key.</p>
        <button type="button" className="rounded-xl bg-sky-400 px-6 py-3 font-bold text-slate-950" onClick={() => {
          setGame(initial);
          setMissed([]);
          setPlaying(true);
        }}>Start solo preview</button>
      </div>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<SoloPreview />);
