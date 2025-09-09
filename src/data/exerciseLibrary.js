/**
 * PhysioFit - Exercise Library Data
 * Comprehensive collection of physiotherapy exercises
 */

export const exerciseCategories = [
  { id: 'neck', name: 'Neck & Cervical', icon: 'accessibility' },
  { id: 'shoulder', name: 'Shoulder & Arm', icon: 'fitness-center' },
  { id: 'back', name: 'Back & Spine', icon: 'straighten' },
  { id: 'core', name: 'Core & Abdomen', icon: 'center-focus-strong' },
  { id: 'hip', name: 'Hip & Pelvis', icon: 'accessibility-new' },
  { id: 'knee', name: 'Knee & Leg', icon: 'directions-walk' },
  { id: 'ankle', name: 'Ankle & Foot', icon: 'directions-run' },
  { id: 'posture', name: 'Posture Correction', icon: 'straighten' },
];

export const difficultyLevels = [
  { id: 'beginner', name: 'Beginner', color: '#4CAF50' },
  { id: 'intermediate', name: 'Intermediate', color: '#FF9800' },
  { id: 'advanced', name: 'Advanced', color: '#F44336' },
];

export const exerciseLibrary = [
  // Neck & Cervical Exercises
  {
    id: 'neck_stretch_1',
    name: 'Neck Side Stretch',
    category: 'neck',
    difficulty: 'beginner',
    duration: 30,
    repetitions: 5,
    sets: 2,
    description: 'Gentle neck stretch to relieve tension and improve flexibility',
    instructions: [
      'Sit or stand with your spine straight',
      'Slowly tilt your head to the right, bringing your ear toward your shoulder',
      'Hold for 15-30 seconds, feeling the stretch on the left side',
      'Return to center and repeat on the left side',
      'Keep shoulders relaxed and down throughout the movement'
    ],
    benefits: [
      'Relieves neck tension and stiffness',
      'Improves cervical spine flexibility',
      'Reduces headache frequency',
      'Enhances range of motion'
    ],
    precautions: [
      'Avoid forcing the stretch',
      'Stop if you feel sharp pain',
      'Move slowly and controlled',
      'Consult doctor if you have neck injuries'
    ],
    targetMuscles: ['Upper trapezius', 'Levator scapulae', 'Scalenes'],
    equipment: 'None',
    videoUrl: 'https://example.com/neck-stretch.mp4',
    imageUrl: 'https://example.com/neck-stretch.jpg',
    rating: 4.5,
    tags: ['flexibility', 'tension-relief', 'office-friendly'],
  },
  {
    id: 'neck_rotation_1',
    name: 'Neck Rotation',
    category: 'neck',
    difficulty: 'beginner',
    duration: 45,
    repetitions: 8,
    sets: 2,
    description: 'Gentle neck rotation to improve mobility and reduce stiffness',
    instructions: [
      'Sit comfortably with your back straight',
      'Slowly turn your head to the right as far as comfortable',
      'Hold for 2-3 seconds',
      'Return to center and turn to the left',
      'Complete the movement in a slow, controlled manner'
    ],
    benefits: [
      'Improves neck rotation range',
      'Reduces cervical stiffness',
      'Enhances blood circulation',
      'Prevents neck pain'
    ],
    precautions: [
      'Avoid rapid movements',
      'Stop if dizzy or nauseous',
      'Keep movements within pain-free range',
      'Avoid if you have vertigo'
    ],
    targetMuscles: ['Sternocleidomastoid', 'Suboccipital muscles'],
    equipment: 'None',
    videoUrl: 'https://example.com/neck-rotation.mp4',
    imageUrl: 'https://example.com/neck-rotation.jpg',
    rating: 4.3,
    tags: ['mobility', 'stiffness-relief', 'daily-routine'],
  },

  // Shoulder & Arm Exercises
  {
    id: 'shoulder_rolls_1',
    name: 'Shoulder Rolls',
    category: 'shoulder',
    difficulty: 'beginner',
    duration: 60,
    repetitions: 10,
    sets: 2,
    description: 'Simple shoulder rolls to release tension and improve mobility',
    instructions: [
      'Stand or sit with your arms at your sides',
      'Lift your shoulders up toward your ears',
      'Roll them back, squeezing shoulder blades together',
      'Lower shoulders down and forward to complete the circle',
      'Repeat in reverse direction'
    ],
    benefits: [
      'Releases shoulder tension',
      'Improves posture',
      'Increases shoulder mobility',
      'Reduces upper back stiffness'
    ],
    precautions: [
      'Move slowly and smoothly',
      'Avoid forcing the movement',
      'Stop if you feel pain',
      'Keep movements controlled'
    ],
    targetMuscles: ['Trapezius', 'Rhomboids', 'Deltoids'],
    equipment: 'None',
    videoUrl: 'https://example.com/shoulder-rolls.mp4',
    imageUrl: 'https://example.com/shoulder-rolls.jpg',
    rating: 4.6,
    tags: ['tension-relief', 'posture', 'office-friendly'],
  },
  {
    id: 'arm_circles_1',
    name: 'Arm Circles',
    category: 'shoulder',
    difficulty: 'beginner',
    duration: 45,
    repetitions: 15,
    sets: 2,
    description: 'Dynamic arm circles to warm up shoulders and improve range of motion',
    instructions: [
      'Stand with feet shoulder-width apart',
      'Extend arms out to the sides at shoulder height',
      'Make small circles forward for 15 repetitions',
      'Gradually increase circle size',
      'Reverse direction and repeat'
    ],
    benefits: [
      'Warms up shoulder joints',
      'Improves circulation',
      'Increases range of motion',
      'Prepares muscles for activity'
    ],
    precautions: [
      'Start with small circles',
      'Avoid if shoulder is injured',
      'Stop if you feel pain',
      'Keep core engaged'
    ],
    targetMuscles: ['Deltoids', 'Rotator cuff', 'Serratus anterior'],
    equipment: 'None',
    videoUrl: 'https://example.com/arm-circles.mp4',
    imageUrl: 'https://example.com/arm-circles.jpg',
    rating: 4.4,
    tags: ['warm-up', 'mobility', 'dynamic'],
  },

  // Back & Spine Exercises
  {
    id: 'cat_cow_1',
    name: 'Cat-Cow Stretch',
    category: 'back',
    difficulty: 'beginner',
    duration: 60,
    repetitions: 8,
    sets: 2,
    description: 'Gentle spinal mobility exercise to improve flexibility and reduce back pain',
    instructions: [
      'Start on hands and knees in tabletop position',
      'Arch your back, lifting chest and tailbone (Cow pose)',
      'Hold for 2-3 seconds',
      'Round your spine, tucking chin to chest (Cat pose)',
      'Alternate between positions smoothly'
    ],
    benefits: [
      'Improves spinal flexibility',
      'Relieves back tension',
      'Strengthens core muscles',
      'Reduces lower back pain'
    ],
    precautions: [
      'Move slowly and controlled',
      'Avoid if you have wrist pain',
      'Don\'t force the movement',
      'Stop if you feel sharp pain'
    ],
    targetMuscles: ['Erector spinae', 'Abdominals', 'Multifidus'],
    equipment: 'Yoga mat',
    videoUrl: 'https://example.com/cat-cow.mp4',
    imageUrl: 'https://example.com/cat-cow.jpg',
    rating: 4.7,
    tags: ['flexibility', 'back-pain', 'core-strength'],
  },
  {
    id: 'child_pose_1',
    name: 'Child\'s Pose',
    category: 'back',
    difficulty: 'beginner',
    duration: 60,
    repetitions: 1,
    sets: 3,
    description: 'Restorative pose to stretch the back and relax the spine',
    instructions: [
      'Kneel on the floor with big toes touching',
      'Sit back on your heels',
      'Separate knees about hip-width apart',
      'Fold forward, extending arms in front',
      'Rest forehead on the ground and breathe deeply'
    ],
    benefits: [
      'Stretches lower back',
      'Relaxes nervous system',
      'Relieves stress and tension',
      'Improves hip flexibility'
    ],
    precautions: [
      'Avoid if pregnant',
      'Modify if knee problems',
      'Use pillow under head if needed',
      'Don\'t force the position'
    ],
    targetMuscles: ['Latissimus dorsi', 'Erector spinae', 'Hip flexors'],
    equipment: 'Yoga mat',
    videoUrl: 'https://example.com/child-pose.mp4',
    imageUrl: 'https://example.com/child-pose.jpg',
    rating: 4.8,
    tags: ['relaxation', 'stretching', 'stress-relief'],
  },

  // Core & Abdomen Exercises
  {
    id: 'dead_bug_1',
    name: 'Dead Bug',
    category: 'core',
    difficulty: 'intermediate',
    duration: 90,
    repetitions: 10,
    sets: 3,
    description: 'Core stabilization exercise to strengthen deep abdominal muscles',
    instructions: [
      'Lie on your back with arms extended toward ceiling',
      'Bend knees to 90 degrees, shins parallel to floor',
      'Slowly lower right arm and left leg toward floor',
      'Return to starting position with control',
      'Repeat with opposite arm and leg'
    ],
    benefits: [
      'Strengthens core stability',
      'Improves coordination',
      'Reduces lower back pain',
      'Enhances posture'
    ],
    precautions: [
      'Keep lower back pressed to floor',
      'Move slowly and controlled',
      'Don\'t hold breath',
      'Stop if back arches'
    ],
    targetMuscles: ['Transverse abdominis', 'Multifidus', 'Diaphragm'],
    equipment: 'Yoga mat',
    videoUrl: 'https://example.com/dead-bug.mp4',
    imageUrl: 'https://example.com/dead-bug.jpg',
    rating: 4.5,
    tags: ['core-strength', 'stability', 'coordination'],
  },
  {
    id: 'bird_dog_1',
    name: 'Bird Dog',
    category: 'core',
    difficulty: 'intermediate',
    duration: 120,
    repetitions: 8,
    sets: 2,
    description: 'Core and back strengthening exercise that improves stability and balance',
    instructions: [
      'Start in tabletop position on hands and knees',
      'Extend right arm forward and left leg back',
      'Hold for 5-10 seconds, maintaining balance',
      'Return to starting position',
      'Repeat with opposite arm and leg'
    ],
    benefits: [
      'Strengthens core and back',
      'Improves balance and coordination',
      'Enhances spinal stability',
      'Reduces back pain risk'
    ],
    precautions: [
      'Keep hips level',
      'Don\'t let back sag',
      'Move slowly and controlled',
      'Avoid if wrist pain'
    ],
    targetMuscles: ['Erector spinae', 'Glutes', 'Core muscles'],
    equipment: 'Yoga mat',
    videoUrl: 'https://example.com/bird-dog.mp4',
    imageUrl: 'https://example.com/bird-dog.jpg',
    rating: 4.6,
    tags: ['balance', 'core-strength', 'back-strength'],
  },

  // Hip & Pelvis Exercises
  {
    id: 'hip_circles_1',
    name: 'Hip Circles',
    category: 'hip',
    difficulty: 'beginner',
    duration: 45,
    repetitions: 10,
    sets: 2,
    description: 'Dynamic hip mobility exercise to improve range of motion',
    instructions: [
      'Stand with feet hip-width apart',
      'Place hands on hips',
      'Make large circles with your hips',
      'Complete 10 circles in one direction',
      'Reverse direction and repeat'
    ],
    benefits: [
      'Improves hip mobility',
      'Reduces hip stiffness',
      'Enhances pelvic stability',
      'Warms up hip joints'
    ],
    precautions: [
      'Start with small circles',
      'Keep feet planted',
      'Move smoothly',
      'Avoid if hip pain'
    ],
    targetMuscles: ['Hip flexors', 'Glutes', 'Hip abductors'],
    equipment: 'None',
    videoUrl: 'https://example.com/hip-circles.mp4',
    imageUrl: 'https://example.com/hip-circles.jpg',
    rating: 4.3,
    tags: ['mobility', 'warm-up', 'hip-health'],
  },

  // Knee & Leg Exercises
  {
    id: 'wall_sit_1',
    name: 'Wall Sit',
    category: 'knee',
    difficulty: 'intermediate',
    duration: 30,
    repetitions: 1,
    sets: 3,
    description: 'Isometric exercise to strengthen quadriceps and improve knee stability',
    instructions: [
      'Stand with back against wall',
      'Slide down until thighs are parallel to floor',
      'Keep knees at 90-degree angle',
      'Hold position for 30 seconds',
      'Slowly slide back up the wall'
    ],
    benefits: [
      'Strengthens quadriceps',
      'Improves knee stability',
      'Builds muscular endurance',
      'Low-impact exercise'
    ],
    precautions: [
      'Don\'t let knees cave inward',
      'Keep back flat against wall',
      'Start with shorter holds',
      'Avoid if knee pain'
    ],
    targetMuscles: ['Quadriceps', 'Glutes', 'Calves'],
    equipment: 'Wall',
    videoUrl: 'https://example.com/wall-sit.mp4',
    imageUrl: 'https://example.com/wall-sit.jpg',
    rating: 4.4,
    tags: ['strength', 'endurance', 'knee-stability'],
  },

  // Ankle & Foot Exercises
  {
    id: 'ankle_circles_1',
    name: 'Ankle Circles',
    category: 'ankle',
    difficulty: 'beginner',
    duration: 30,
    repetitions: 10,
    sets: 2,
    description: 'Simple ankle mobility exercise to improve range of motion',
    instructions: [
      'Sit comfortably with one leg extended',
      'Lift foot slightly off ground',
      'Make slow circles with your ankle',
      'Complete 10 circles clockwise',
      'Repeat counterclockwise, then switch feet'
    ],
    benefits: [
      'Improves ankle mobility',
      'Reduces stiffness',
      'Enhances circulation',
      'Prevents ankle injuries'
    ],
    precautions: [
      'Move slowly and controlled',
      'Don\'t force the movement',
      'Stop if pain occurs',
      'Support leg if needed'
    ],
    targetMuscles: ['Ankle dorsiflexors', 'Plantarflexors', 'Peroneals'],
    equipment: 'Chair',
    videoUrl: 'https://example.com/ankle-circles.mp4',
    imageUrl: 'https://example.com/ankle-circles.jpg',
    rating: 4.2,
    tags: ['mobility', 'circulation', 'injury-prevention'],
  },

  // Posture Correction Exercises
  {
    id: 'wall_angels_1',
    name: 'Wall Angels',
    category: 'posture',
    difficulty: 'beginner',
    duration: 60,
    repetitions: 15,
    sets: 2,
    description: 'Posture correction exercise to strengthen upper back and improve alignment',
    instructions: [
      'Stand with back against wall',
      'Place arms against wall in "goal post" position',
      'Slowly slide arms up the wall',
      'Lower arms back to starting position',
      'Keep contact with wall throughout movement'
    ],
    benefits: [
      'Improves posture',
      'Strengthens upper back',
      'Reduces forward head posture',
      'Enhances shoulder mobility'
    ],
    precautions: [
      'Keep back flat against wall',
      'Don\'t force arm movement',
      'Move slowly and controlled',
      'Stop if shoulder pain'
    ],
    targetMuscles: ['Rhomboids', 'Middle trapezius', 'Posterior deltoids'],
    equipment: 'Wall',
    videoUrl: 'https://example.com/wall-angels.mp4',
    imageUrl: 'https://example.com/wall-angels.jpg',
    rating: 4.7,
    tags: ['posture', 'upper-back', 'shoulder-health'],
  },
];

export const exercisePlans = [
  {
    id: 'beginner_full_body',
    name: 'Beginner Full Body Routine',
    description: 'A gentle introduction to physiotherapy exercises covering all major areas',
    duration: 20,
    difficulty: 'beginner',
    exercises: [
      'neck_stretch_1',
      'shoulder_rolls_1',
      'cat_cow_1',
      'hip_circles_1',
      'ankle_circles_1'
    ],
    frequency: 'Daily',
    category: 'full-body',
  },
  {
    id: 'office_worker_relief',
    name: 'Office Worker Relief',
    description: 'Targeted exercises for desk workers to combat common issues',
    duration: 15,
    difficulty: 'beginner',
    exercises: [
      'neck_stretch_1',
      'neck_rotation_1',
      'shoulder_rolls_1',
      'wall_angels_1'
    ],
    frequency: '2-3 times daily',
    category: 'workplace',
  },
  {
    id: 'core_strengthening',
    name: 'Core Strengthening Program',
    description: 'Intermediate program focused on building core stability and strength',
    duration: 25,
    difficulty: 'intermediate',
    exercises: [
      'dead_bug_1',
      'bird_dog_1',
      'cat_cow_1',
      'wall_sit_1'
    ],
    frequency: '4-5 times per week',
    category: 'strength',
  },
];

export default {
  exerciseCategories,
  difficultyLevels,
  exerciseLibrary,
  exercisePlans,
};
