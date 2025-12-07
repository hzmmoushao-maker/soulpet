import React from 'react';
import { Box, Scan, HandHeart } from 'lucide-react';
import { Feature, ProcessStep } from './types';

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 1,
    title: "The Banking",
    description: "Upload 10-20 short video clips from your phone. Sleeping, playing, walking—capture their natural spark.",
    image: "/11.jpg" // Hands holding smartphone
  },
  {
    id: 2,
    title: "AI Creation",
    description: "Our neural engine constructs a 3D soul. It learns their movement, their gaze, and their favorite habits in 24 hours.",
    image: "/22.jpg" // Abstract AI/Tech
  },
  {
    id: 3,
    title: "The Reunion",
    description: "Put on your headset. See them run from the hallway and curl up on the rug. They are home again.",
    image: "/33.jpg" // Golden retriever happy
  }
];

export const FEATURES: Feature[] = [
  {
    title: "Spatial Anchoring",
    description: "It knows your room. Your digital pet will sleep under your real table, jump on your real sofa, and hide behind real walls.",
    icon: <Box size={32} />
  },
  {
    title: "Behavioral Cloning",
    description: "We don't just copy their look; we copy their soul. If they used to knock over cups, our AI learns and simulates that personality.",
    icon: <Scan size={32} />
  },
  {
    title: "Haptic Touch",
    description: "With optional wearable wristbands, feel a gentle vibration when you reach out to 'pet' them, bridging the physical gap.",
    icon: <HandHeart size={32} />
  }
];