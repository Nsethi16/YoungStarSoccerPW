import { Drill } from './types';

export const allDrills: Drill[] = [
  // SPEED
  {
    id: 'speed-1', name: '20-Yard Dash', category: 'Speed', difficulty: 'Beginner',
    duration_seconds: 60, reps: 5,
    instructions: ['Set up two cones 20 yards apart', 'Start in a ready stance at the first cone', 'Sprint as fast as you can to the second cone', 'Walk back to start and repeat'],
    coaching_tips: ['Stay on the balls of your feet', 'Pump your arms forward and back', 'Lean slightly forward as you start'],
    time_target: 'Under 4.5 seconds', equipment: ['2 cones'],
    is_indoor: false, is_custom: false, measurable_type: 'Sprint Time',
  },
  {
    id: 'speed-2', name: 'Shuttle Run', category: 'Speed', difficulty: 'Intermediate',
    duration_seconds: 120, reps: 4,
    instructions: ['Place 3 cones in a line, 5 yards apart', 'Start at the first cone', 'Sprint to the middle cone and back', 'Then sprint to the far cone and back'],
    coaching_tips: ['Plant your outside foot hard when turning', 'Stay low through the turns', 'Keep your eyes up'],
    time_target: 'Under 12 seconds per rep', equipment: ['3 cones'],
    is_indoor: false, is_custom: false, measurable_type: 'Sprint Time',
  },
  {
    id: 'speed-3', name: 'Ladder Quick Feet', category: 'Speed', difficulty: 'Beginner',
    duration_seconds: 90, reps: 6,
    instructions: ['Lay the agility ladder flat on the ground', 'Run through stepping both feet in each box', 'Go as fast as you can while staying accurate', 'Walk back and repeat'],
    coaching_tips: ['Light feet — barely touch the ground', 'Arms help you move faster', "Don't look down after the first few tries"],
    time_target: null, equipment: ['Agility ladder (or chalk lines)'],
    is_indoor: false, is_custom: false, measurable_type: null,
  },
  // SHOOTING
  {
    id: 'shoot-1', name: 'Target Shooting', category: 'Shooting', difficulty: 'Beginner',
    duration_seconds: 180, reps: 10,
    instructions: ['Place the ball 10 yards from the goal or wall target', 'Pick a corner — top left, top right, bottom left, or bottom right', 'Shoot with your laces aiming for that corner', 'Track how many you hit out of 10'],
    coaching_tips: ['Plant foot next to the ball, pointing at target', 'Strike through the center of the ball for power', 'Follow through toward your target'],
    time_target: null, equipment: ['Ball', 'Goal or wall with targets'],
    is_indoor: false, is_custom: false, measurable_type: 'Shot Accuracy',
  },
  {
    id: 'shoot-2', name: 'Rapid Fire Finishing', category: 'Shooting', difficulty: 'Intermediate',
    duration_seconds: 120, reps: 8,
    instructions: ['Line up 4 balls in a row, each 1 yard apart', 'Start at the first ball', 'Shoot, then immediately move to the next ball', 'Shoot all 4 as quickly as possible'],
    coaching_tips: ["Don't take a big backswing — quick compact strike", 'Accuracy over power for this drill', 'Reset your body between each shot'],
    time_target: 'All 4 shots in under 8 seconds', equipment: ['4 balls', 'Goal or wall'],
    is_indoor: false, is_custom: false, measurable_type: 'Shot Accuracy',
  },
  {
    id: 'shoot-3', name: 'Weak Foot Practice', category: 'Shooting', difficulty: 'Beginner',
    duration_seconds: 120, reps: 10,
    instructions: ['Stand 8 yards from the target', 'Shoot using only your weaker foot', 'Focus on making solid contact first, then aim', 'Track hits out of 10'],
    coaching_tips: ['Plant foot a bit wider than usual for balance', 'Start gentle — accuracy before power', "It's okay if it feels weird, that means you're growing!"],
    time_target: null, equipment: ['Ball', 'Goal or wall'],
    is_indoor: false, is_custom: false, measurable_type: 'Shot Accuracy',
  },
  // DRIBBLING
  {
    id: 'drib-1', name: 'Cone Weave', category: 'Dribbling', difficulty: 'Beginner',
    duration_seconds: 120, reps: 5,
    instructions: ['Set up 5 cones in a line, 2 yards apart', 'Dribble the ball weaving in and out of each cone', 'Use the inside and outside of your foot', 'Turn around at the end and come back'],
    coaching_tips: ['Small touches — keep the ball close', 'Use both feet to change direction', 'Head up! Try not to stare at the ball'],
    time_target: 'Under 15 seconds', equipment: ['5 cones', 'Ball'],
    is_indoor: false, is_custom: false, measurable_type: 'Dribbling Reps',
  },
  {
    id: 'drib-2', name: 'Figure 8 Dribble', category: 'Dribbling', difficulty: 'Intermediate',
    duration_seconds: 90, reps: 6,
    instructions: ['Place two cones 3 yards apart', 'Dribble in a figure-8 pattern around both cones', 'Use inside of right foot going right', 'Use inside of left foot going left'],
    coaching_tips: ['Stay low and balanced', "Soft touches — don't kick it ahead", 'Speed up as you get comfortable'],
    time_target: 'Under 10 seconds per figure 8', equipment: ['2 cones', 'Ball'],
    is_indoor: false, is_custom: false, measurable_type: 'Dribbling Reps',
  },
  {
    id: 'drib-3', name: '1v1 Cone Beat', category: 'Dribbling', difficulty: 'Advanced',
    duration_seconds: 90, reps: 5,
    instructions: ["Set up a cone as your 'defender' with space behind it", 'Start 5 yards away with the ball', 'Dribble toward the cone', 'Do a skill move to get past', 'Accelerate past the cone'],
    coaching_tips: ['Slow down before the move, explode after', 'Sell the fake with your body, not just your feet', 'Practice the same move 5 times, then try a new one'],
    time_target: null, equipment: ['1 cone', 'Ball'],
    is_indoor: false, is_custom: false, measurable_type: null,
  },
  // BALL MASTERY (Indoor)
  {
    id: 'ball-1', name: 'Toe Taps', category: 'Ball Mastery', difficulty: 'Beginner',
    duration_seconds: 60, reps: 50,
    instructions: ['Stand with the ball in front of you', 'Alternate tapping the top of the ball with each foot', 'Left-right-left-right as fast as you can', 'Count your taps in 60 seconds'],
    coaching_tips: ['Stay on the balls of your feet', 'Light touches — barely tap the ball', 'Keep your knees slightly bent'],
    time_target: '50 taps in 60 seconds', equipment: ['Ball (or rolled-up socks)'],
    is_indoor: true, is_custom: false, measurable_type: 'Dribbling Reps',
  },
  {
    id: 'ball-2', name: 'Ball Rolls', category: 'Ball Mastery', difficulty: 'Beginner',
    duration_seconds: 60, reps: 20,
    instructions: ['Place your foot on top of the ball', 'Roll it side to side using the sole of your foot', 'Switch feet every 10 rolls', 'Keep the ball under control'],
    coaching_tips: ['Use the middle of your sole, not your toe', 'Stay balanced — arms out for support', 'Speed up as it gets easier'],
    time_target: null, equipment: ['Ball'],
    is_indoor: true, is_custom: false, measurable_type: null,
  },
  {
    id: 'ball-3', name: 'Sock Ball Juggling', category: 'Ball Mastery', difficulty: 'Intermediate',
    duration_seconds: 120, reps: null,
    instructions: ['Roll up a pair of socks into a ball', 'Drop it and try to keep it in the air with your feet', 'Count how many touches before it drops', 'Try to beat your record each round'],
    coaching_tips: ['Lock your ankle — firm foot', 'Gentle taps up, not kicks', 'Use your thighs if the ball goes too high'],
    time_target: null, equipment: ['Rolled-up socks'],
    is_indoor: true, is_custom: false, measurable_type: 'Dribbling Reps',
  },
  // PASSING
  {
    id: 'pass-1', name: 'Wall Passing', category: 'Passing', difficulty: 'Beginner',
    duration_seconds: 120, reps: 20,
    instructions: ['Stand 5 yards from a wall', 'Pass the ball against the wall with your inside foot', 'Control the return with your other foot', 'Alternate left and right foot passes'],
    coaching_tips: ['Lock your ankle on the pass', 'Cushion the ball when it comes back', 'Aim for the same spot on the wall every time'],
    time_target: null, equipment: ['Ball', 'Wall'],
    is_indoor: true, is_custom: false, measurable_type: 'Passing Accuracy',
  },
  {
    id: 'pass-2', name: 'Target Pass', category: 'Passing', difficulty: 'Intermediate',
    duration_seconds: 120, reps: 10,
    instructions: ['Place a cone or target 10 yards away', 'Pass the ball trying to hit the target', 'Track how many you hit out of 10', 'Move the target further away as you improve'],
    coaching_tips: ['Look at your target before you pass', 'Follow through toward the target', 'Plant foot points where you want the ball to go'],
    time_target: null, equipment: ['Ball', '1 cone or target'],
    is_indoor: false, is_custom: false, measurable_type: 'Passing Accuracy',
  },
  // FOOTWORK (Indoor)
  {
    id: 'foot-1', name: 'Hallway Footwork', category: 'Footwork', difficulty: 'Beginner',
    duration_seconds: 90, reps: 4,
    instructions: ['Find a clear hallway or long room', 'Dribble the ball slowly down the hallway', 'Use only the sole of your foot to guide it', 'Turn at the end and come back with the other foot'],
    coaching_tips: ['Tiny touches to stay in control', 'Keep the ball glued to your foot', 'Walls are your friend — use them as bumpers'],
    time_target: null, equipment: ['Ball or rolled-up socks'],
    is_indoor: true, is_custom: false, measurable_type: null,
  },
  {
    id: 'foot-2', name: 'Laundry Basket Shooting', category: 'Footwork', difficulty: 'Beginner',
    duration_seconds: 120, reps: 10,
    instructions: ['Put a laundry basket on its side as a goal', 'Use a sock ball', 'Stand 5 feet away and try to shoot into the basket', 'Track how many you score out of 10'],
    coaching_tips: ['Same technique as real shooting — plant and strike', 'Aim low to get it in the basket', 'This is great weak foot practice too!'],
    time_target: null, equipment: ['Laundry basket', 'Sock ball'],
    is_indoor: true, is_custom: false, measurable_type: 'Shot Accuracy',
  },
];

export const outdoorDrills = allDrills.filter((d) => !d.is_indoor);
export const indoorDrills = allDrills.filter((d) => d.is_indoor);

export function getDrillById(id: string): Drill | undefined {
  return allDrills.find((d) => d.id === id);
}

export function getDrillsByCategory(category: string): Drill[] {
  return allDrills.filter((d) => d.category === category);
}

export const drillCategories = ['Speed', 'Shooting', 'Dribbling', 'Ball Mastery', 'Passing', 'Footwork'] as const;
