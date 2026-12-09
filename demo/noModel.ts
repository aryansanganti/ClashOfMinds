import type { StudyGuide } from '../types';

export async function generateMnemonic(): Promise<string> {
  return 'Try recalling the rule without looking at the answer, then check it against the explanation.';
}

export async function getWisdom(): Promise<string> {
  return 'Think about what each choice does and rule out the ones that do a different job.';
}

export async function speakLikeBoss(text: string): Promise<void> {
  if ('speechSynthesis' in window) window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
}

export async function generateStudyGuide(options: { missedQuestions: { question: string; correctAnswer: string }[] }): Promise<StudyGuide> {
  return {
    overallPerformance: 'Here are the questions to revisit from the sample battle.',
    weakAreas: options.missedQuestions.map(({ question }) => question),
    sections: options.missedQuestions.map(({ question, correctAnswer }) => ({
      subTopic: question,
      explanation: `Correct answer: ${correctAnswer}.`,
      keyPoints: [correctAnswer],
      recommendedFocus: 'Answer the question from memory before checking again.',
    })),
    motivationalMessage: 'Play again to see whether the answers stick.',
  };
}
