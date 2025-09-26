import { BrainCircuit, UtensilsCrossed, BedDouble, ShoppingCart, Drama, Zap, Activity, Dumbbell, Paintbrush, Music } from "lucide-react";

export const playbookEntries = [
  {
    id: 'meltdown-grocery',
    title: 'The Grocery Store Meltdown',
    description: 'Strategies for when your little one loses it in aisle 5.',
    category: 'Outings',
    icon: ShoppingCart,
  },
  {
    id: 'meltdown-mealtime',
    title: 'Mealtime Madness',
    description: "Picky eaters, food throwing, and other fun dinner challenges.",
    category: 'At Home',
    icon: UtensilsCrossed,
  },
  {
    id: 'meltdown-bedtime',
    title: 'Bedtime Battles',
    description: "Turn 'I'm not tired!' into sweet dreams.",
    category: 'At Home',
    icon: BedDouble,
  },
  {
    id: 'meltdown-big-emotions',
    title: 'Handling Big Emotions',
    description: "Helping your toddler navigate frustration, anger, and sadness.",
    category: 'Emotional',
    icon: BrainCircuit,
  },
  {
    id: 'meltdown-sharing',
    title: 'The Sharing Struggle',
    description: "Techniques to teach sharing and turn-taking.",
    category: 'Social',
    icon: Drama,
  },
  {
    id: 'meltdown-quick-calm',
    title: 'Quick Calm-Downs',
    description: "Fast-acting techniques for when you're short on time.",
    category: 'Techniques',
    icon: Zap,
  }
];

export const qualityTimeActivities = [
  {
    title: "5-Minute Silly Dance Party",
    description: "Put on a fun song and dance around the living room like nobody's watching!",
    icon: Music,
  },
  {
    title: "Animal Pretend",
    description: "Take turns acting like different animals. What sound does a lion make? How does a penguin walk?",
    icon: Activity,
  },
  {
    title: "Build a Fort",
    description: "Grab some blankets and pillows and build a cozy fort. Read a book inside!",
    icon: BedDouble,
  },
  {
    title: "Finger Painting Fun",
    description: "Use your fingers and some non-toxic paint to create a masterpiece together.",
    icon: Paintbrush,
  },
  {
    title: "Indoor Obstacle Course",
    description: "Use pillows to jump over, chairs to crawl under, and create a fun course!",
    icon: Dumbbell,
  },
  {
    title: "Listen to the Clouds",
    description: "Lie on the grass, look at the clouds, and imagine what shapes they look like.",
    icon: BrainCircuit
  }
];

export const humorItems = [
  {
    id: "humor-1",
    type: "meme",
    title: "Toddler logic is undefeated."
  },
  {
    id: "humor-2",
    type: "comic",
    title: "The nightly bedtime negotiation."
  },
  {
    id: "humor-3",
    type: "quote",
    title: "Silence is golden. Unless you have a toddler. In that case, silence is very, very suspicious."
  },
  {
    id: "humor-4",
    type: "meme",
    title: "My toddler's diet consists of 30% snacks, 60% things they found on the floor, and 10% of the dinner I actually made."
  },
  {
    id: "humor-5",
    type: "meme",
    title: "You're not a real parent until you've tasted baby food and pretended it was delicious."
  },
  {
    id: "humor-6",
    type: "comic",
    title: "Trying to leave the house with a toddler."
  }
];

export const featureUsageData = [
  { name: 'soother', value: 12, fill: "var(--color-soother)" },
  { name: 'playbook', value: 8, fill: "var(--color-playbook)" },
  { name: 'quality', value: 15, fill: "var(--color-quality)" },
  { name: 'humor', value: 25, fill: "var(--color-humor)" },
];

export const featureUsageConfig = {
  soother: { label: 'Emergency Soother', color: 'hsl(var(--chart-1))' },
  playbook: { label: 'Playbook', color: 'hsl(var(--chart-2))' },
  quality: { label: 'Quality Time', color: 'hsl(var(--chart-3))' },
  humor: { label: 'Humor Vault', color: 'hsl(var(--chart-4))' },
};


export const interventionEffectivenessData = [
    { month: 'Jan', 'Belly Breathing': 4.5, 'Funny Song': 3.2, 'Calm Soundscape': 2.1 },
    { month: 'Feb', 'Belly Breathing': 4.8, 'Funny Song': 3.5, 'Calm Soundscape': 2.5 },
    { month: 'Mar', 'Belly Breathing': 4.2, 'Funny Song': 4.1, 'Calm Soundscape': 2.8 },
    { month: 'Apr', 'Belly Breathing': 3.9, 'Funny Song': 4.5, 'Calm Soundscape': 3.0 },
    { month: 'May', 'Belly Breathing': 4.9, 'Funny Song': 4.2, 'Calm Soundscape': 3.5 },
];

export const interventionEffectivenessConfig = {
    "Belly Breathing": { label: "Belly Breathing", color: "hsl(var(--chart-1))" },
    "Funny Song": { label: "Funny Song", color: "hsl(var(--chart-2))" },
    "Calm Soundscape": { label: "Calm Soundscape", color: "hsl(var(--chart-3))" },
};
