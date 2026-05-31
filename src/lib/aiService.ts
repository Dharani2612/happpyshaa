import { supabase } from '@/integrations/supabase/client';

/**
 * Mock emotion analysis – in a real app this would call an ML model or external API.
 * Returns a simple object with detected emotion and a confidence score.
 */
export const analyzeEmotion = async (text: string) => {
  // Very naive keyword based detection for demo purposes
  const lowered = text.toLowerCase();
  if (lowered.includes('sad') || lowered.includes('down')) return { emotion: 'sad', confidence: 0.9 };
  if (lowered.includes('happy') || lowered.includes('joy')) return { emotion: 'happy', confidence: 0.9 };
  if (lowered.includes('angry') || lowered.includes('mad')) return { emotion: 'angry', confidence: 0.8 };
  return { emotion: 'neutral', confidence: 0.7 };
};

/**
 * Generate a supportive reply based on the detected emotion.
 */
export const generateSupportResponse = (emotionInfo: { emotion: string; confidence: number }) => {
  const { emotion } = emotionInfo;
  switch (emotion) {
    case 'sad':
      return "I’m here for you. Let’s take a deep breath together. 🌿";
    case 'happy':
      return "That’s wonderful! Keep shining and enjoy the moment. ✨";
    case 'angry':
      return "I understand it’s tough. Would you like a calming exercise?";
    default:
      return "How are you feeling right now? I’m listening.";
  }
};
