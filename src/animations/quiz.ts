/**
 * Quiz question generation for algorithm animations.
 *
 * Given an AlgorithmAnimation, produces multiple-choice questions where:
 * - The prompt shows the state at step N and asks "what happens next?"
 * - One correct answer describes step N+1
 * - Distractors come from other steps in the same animation
 */
import type { AlgorithmAnimation, QuizQuestion, Step } from "./types";

/** How many distractors to generate per question. */
const DISTRACTOR_COUNT = 3;

/**
 * Generate a quiz question for a given step index.
 * Returns null if there is no "next step" (i.e. stepIdx is the last step).
 */
export function generateQuizQuestion(
  animation: AlgorithmAnimation,
  stepIdx: number
): QuizQuestion | null {
  if (stepIdx >= animation.steps.length - 1) return null;

  const correctNextIdx = stepIdx + 1;

  // Pick distractors: steps that are different from the correct next step
  const candidates = animation.steps
    .map((_, i) => i)
    .filter((i) => i !== correctNextIdx && i !== stepIdx);

  // Shuffle and take DISTRACTOR_COUNT
  const shuffled = candidates.sort(() => Math.random() - 0.5);
  const distractorIndices = shuffled.slice(0, DISTRACTOR_COUNT);

  return {
    prompt: `After step ${stepIdx} ("${animation.steps[stepIdx].description.slice(0, 80)}…"), what happens next?`,
    correctStepIndex: correctNextIdx,
    distractorStepIndices: distractorIndices,
  };
}

/**
 * Generate a full set of quiz questions for an animation.
 * Skips the last step (no "next" to ask about) and trivial no-op steps.
 */
export function generateAllQuizQuestions(
  animation: AlgorithmAnimation
): QuizQuestion[] {
  const questions: QuizQuestion[] = [];

  for (let i = 0; i < animation.steps.length - 1; i++) {
    const step: Step = animation.steps[i];
    // Skip trivial no-ops that aren't informative for quiz purposes
    if (step.action.kind === "no-op" && i > 0) continue;

    const q = generateQuizQuestion(animation, i);
    if (q) questions.push(q);
  }

  return questions;
}

/**
 * Build the 4-option multiple-choice choices for a question.
 * Returns { text: string, isCorrect: boolean }[] with the options in shuffled order.
 */
export function buildChoices(
  animation: AlgorithmAnimation,
  question: QuizQuestion
): { text: string; isCorrect: boolean }[] {
  const correct = animation.steps[question.correctStepIndex];
  const choices = [
    { text: stepToChoiceText(correct), isCorrect: true },
    ...question.distractorStepIndices.map((i) => ({
      text: stepToChoiceText(animation.steps[i]),
      isCorrect: false,
    })),
  ];

  // Shuffle
  return choices.sort(() => Math.random() - 0.5);
}

function stepToChoiceText(step: Step): string {
  // Use the action label if available, otherwise truncate the description
  if (step.action.label) {
    return `${actionKindLabel(step.action.kind)}: ${step.action.label}`;
  }
  return step.description.length > 100
    ? step.description.slice(0, 97) + "…"
    : step.description;
}

function actionKindLabel(kind: string): string {
  const labels: Record<string, string> = {
    compare: "Compare",
    swap: "Swap",
    insert: "Insert",
    merge: "Merge",
    partition: "Partition",
    enqueue: "Enqueue",
    dequeue: "Dequeue",
    visit: "Visit",
    found: "Found",
    "mark-sorted": "Mark sorted",
    "no-op": "Done",
  };
  return labels[kind] ?? kind;
}
