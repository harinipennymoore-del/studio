
import { BrainCircuit, UtensilsCrossed, BedDouble, ShoppingCart, Drama, Zap, Activity, Dumbbell, Paintbrush, Music } from "lucide-react";

export const playbookEntries = [
  {
    id: 'meltdown-grocery',
    title: 'The Grocery Store Meltdown',
    description: 'Strategies for when your little one loses it in aisle 5.',
    category: 'Outings',
    icon: ShoppingCart,
    strategies: [
        { title: 'Validate Feelings', details: "Say, 'I know you're upset we can't get the candy. It's okay to feel disappointed.' This shows you understand." },
        { title: 'Offer a Helper Role', details: "Engage them by saying, 'Can you help me find the red apples?' or 'Let's count the yogurts.' A small job can be a great distraction." },
        { title: 'Set Expectations Early', details: "Before you even enter the store, explain the mission: 'We're just getting milk and bread today. We're not buying toys.'" }
    ]
  },
  {
    id: 'meltdown-mealtime',
    title: 'Mealtime Madness',
    description: "Picky eaters, food throwing, and other fun dinner challenges.",
    category: 'At Home',
    icon: UtensilsCrossed,
    strategies: [
        { title: 'Involve Them in Prep', details: "Let them wash vegetables or stir ingredients. Being part of the process makes them more likely to eat the result." },
        { title: 'No Pressure, Just Exposure', details: "Serve one 'safe' food you know they'll eat alongside new foods. Don't force them; just having it on the plate is a win." },
        { title: 'Make it Fun', details: "Use cookie cutters to make fun shapes or arrange food to look like a smiley face. A little creativity goes a long way." }
    ]
  },
  {
    id: 'meltdown-bedtime',
    title: 'Bedtime Battles',
    description: "Turn 'I'm not tired!' into sweet dreams.",
    category: 'At Home',
    icon: BedDouble,
    strategies: [
        { title: 'Create a Calm Routine', details: "A predictable sequence like bath, pajamas, story, and cuddles signals to their brain that it's time to wind down." },
        { title: 'Offer Limited Choices', details: "Empower them by asking, 'Do you want to read the dinosaur book or the space book?' This gives them a sense of control." },
        { title: 'Beat the \'Monster\'', details: "For fears of the dark, use a 'monster spray' (a water bottle with a custom label) to magically get rid of any scary creatures." }
    ]
  },
  {
    id: 'meltdown-big-emotions',
    title: 'Handling Big Emotions',
    description: "Helping your toddler navigate frustration, anger, and sadness.",
    category: 'Emotional',
    icon: BrainCircuit,
    strategies: [
      { title: 'Name the Feeling', details: "Say 'You seem very angry right now because the blocks fell over.' This helps them build an emotional vocabulary." },
      { title: 'Create a \'Calm Corner\'', details: "Designate a cozy spot with pillows and soft toys where they can go to feel safe and regulate their emotions." },
      { title: 'Model Healthy Coping', details: "Show them what you do when you're frustrated. 'I'm feeling a little overwhelmed, so I'm going to take a few deep breaths.'" }
    ]
  },
  {
    id: 'meltdown-sharing',
    title: 'The Sharing Struggle',
    description: "Techniques to teach sharing and turn-taking.",
    category: 'Social',
    icon: Drama,
    strategies: [
        { title: 'Use a Timer', details: "A visual timer can make turn-taking concrete. 'When the sand is all at the bottom, it will be your friend's turn with the truck.'" },
        { title: 'Practice \'Toy Trade\'', details: "Instead of just taking a toy, teach them to offer another toy in its place. 'Can I trade you this car for the ball?'" },
        { title: "Don't Force It", details: "It's okay for a child to have special toys they don't want to share. Respecting this can make them more willing to share other items." }
    ]
  },
  {
    id: 'meltdown-quick-calm',
    title: 'Quick Calm-Downs',
    description: "Fast-acting techniques for when you're short on time.",
    category: 'Techniques',
    icon: Zap,
    strategies: [
        { title: 'Bear Hugs', details: "A deep, firm hug can be very calming and provides comforting sensory input." },
        { title: 'Blow Out the \'Candles\'', details: "Have them hold up their fingers and pretend they're birthday candles, then take a deep breath and blow them all out." },
        { title: 'Sing a Silly Song', details: "Abruptly starting a favorite silly song can be so unexpected that it short-circuits the meltdown." }
    ]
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
    title: "Toddler logic is undefeated.",
    content: "My toddler has 5 moods. Which one will I get in the next 5 seconds? Nobody knows."
  },
  {
    id: "humor-2",
    type: "comic",
    title: "The nightly bedtime negotiation.",
    content: "Can I have one more story? One more hug? One more glass of... everything?"
  },
  {
    id: "humor-3",
    type: "quote",
    title: "That suspicious silence...",
    content: "Silence is golden. Unless you have a toddler. In that case, silence is very, very suspicious."
  },
  {
    id: "humor-4",
    type: "meme",
    title: "What's for dinner?",
    content: "My toddler's diet: 30% snacks, 60% floor findings, and 10% of the dinner I actually made."
  },
  {
    id: "humor-5",
    type: "meme",
    title: "Parenting taste test.",
    content: "You're not a real parent until you've tasted baby food and pretended it was delicious."
  },
  {
    id: "humor-6",
    type: "comic",
    title: "Just trying to leave the house.",
    content: "The 5-minute trip that takes 45 minutes to prepare for."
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
