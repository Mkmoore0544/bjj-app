const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const positions = [
  {
    id: 1,
    name: 'Mount',
    description: 'Top dominant position with strong pressure and submission opportunities.',
    techniques: [
      {
        id: 101,
        name: 'Armbar',
        category: 'Submission',
        difficulty: 'Intermediate',
        details: 'Isolate the arm, control posture, and extend the hips to finish.',
      },
      {
        id: 102,
        name: 'Americana',
        category: 'Submission',
        difficulty: 'Beginner',
        details: 'Pin the wrist, connect a figure-four grip, and lift the elbow for the finish.',
      },
      {
        id: 103,
        name: 'Cross Choke',
        category: 'Submission',
        difficulty: 'Intermediate',
        details: 'Use deep collar grips and apply pressure across the neck.',
      },
      {
        id: 104,
        name: 'Bridge and Roll',
        category: 'Escape',
        difficulty: 'Beginner',
        details: 'Trap an arm and leg, bridge powerfully, and reverse the position.',
      },
      {
        id: 105,
        name: 'Elbow Escape',
        category: 'Escape',
        difficulty: 'Beginner',
        details: 'Frame, shrimp out, and recover half guard or full guard.',
      },
    ],
  },
  {
    id: 2,
    name: 'Guard',
    description: 'Bottom position used for attacks, sweeps, and control.',
    techniques: [
      {
        id: 201,
        name: 'Triangle Choke',
        category: 'Submission',
        difficulty: 'Intermediate',
        details: 'Control posture, isolate one arm, and lock the legs to finish.',
      },
      {
        id: 202,
        name: 'Armbar from Guard',
        category: 'Submission',
        difficulty: 'Intermediate',
        details: 'Break posture, isolate the arm, pivot the hips, and extend.',
      },
      {
        id: 203,
        name: 'Omoplata',
        category: 'Submission',
        difficulty: 'Advanced',
        details: 'Use the legs to isolate the shoulder and rotate to apply pressure.',
      },
      {
        id: 204,
        name: 'Hip Bump Sweep',
        category: 'Sweep',
        difficulty: 'Beginner',
        details: 'Sit up quickly and drive through the opponent to reverse them.',
      },
      {
        id: 205,
        name: 'Scissor Sweep',
        category: 'Sweep',
        difficulty: 'Beginner',
        details: 'Break posture and use a chopping motion to sweep.',
      },
      {
        id: 206,
        name: 'Flower Sweep',
        category: 'Sweep',
        difficulty: 'Intermediate',
        details: 'Off-balance the opponent and rotate them over using leg control.',
      },
    ],
  },
  {
    id: 3,
    name: 'Side Control',
    description: 'Strong top pin with pressure, transitions, and submission options.',
    techniques: [
      {
        id: 301,
        name: 'Kimura',
        category: 'Submission',
        difficulty: 'Intermediate',
        details: 'Control the wrist, lock a figure-four, and rotate the shoulder.',
      },
      {
        id: 302,
        name: 'Americana from Side Control',
        category: 'Submission',
        difficulty: 'Beginner',
        details: 'Pin the hand, connect grips, and lift the elbow.',
      },
      {
        id: 303,
        name: 'Paper Cutter Choke',
        category: 'Submission',
        difficulty: 'Advanced',
        details: 'Set collar grips and use shoulder pressure to finish the choke.',
      },
      {
        id: 304,
        name: 'Shrimp Escape',
        category: 'Escape',
        difficulty: 'Beginner',
        details: 'Frame and shrimp to recover guard.',
      },
      {
        id: 305,
        name: 'Underhook to Knees',
        category: 'Escape',
        difficulty: 'Intermediate',
        details: 'Win the underhook and build back to a safer base.',
      },
    ],
  },
  {
    id: 4,
    name: 'Back Control',
    description: 'Highly dominant position with strong finishing chances.',
    techniques: [
      {
        id: 401,
        name: 'Rear Naked Choke',
        category: 'Submission',
        difficulty: 'Beginner',
        details: 'Control the shoulders, get under the chin, and lock the finish.',
      },
      {
        id: 402,
        name: 'Bow and Arrow Choke',
        category: 'Submission',
        difficulty: 'Advanced',
        details: 'Use collar control and body rotation to create strong choking pressure.',
      },
      {
        id: 403,
        name: 'Hand Fight and Turn In',
        category: 'Escape',
        difficulty: 'Intermediate',
        details: 'Peel the choking hand, control the top arm, and rotate toward safety.',
      },
      {
        id: 404,
        name: 'Slide to Safe Side',
        category: 'Escape',
        difficulty: 'Intermediate',
        details: 'Move toward the non-choking-arm side to reduce the finish threat.',
      },
    ],
  },
  {
    id: 5,
    name: 'Half Guard',
    description: 'Hybrid position with strong sweep, control, and transition options.',
    techniques: [
      {
        id: 501,
        name: 'Old School Sweep',
        category: 'Sweep',
        difficulty: 'Intermediate',
        details: 'Control the far leg and use angle plus pressure to reverse.',
      },
      {
        id: 502,
        name: 'Knee Lever Sweep',
        category: 'Sweep',
        difficulty: 'Beginner',
        details: 'Use a knee shield style frame and off-balance into the sweep.',
      },
      {
        id: 503,
        name: 'Underhook Come Up',
        category: 'Escape',
        difficulty: 'Intermediate',
        details: 'Win the underhook and build to dogfight or standing position.',
      },
      {
        id: 504,
        name: 'Kimura Trap',
        category: 'Submission',
        difficulty: 'Advanced',
        details: 'Use the kimura grip to expose sweeps, back takes, or submissions.',
      },
    ],
  },
];

app.get('/api', (req, res) => {
  res.json({ message: 'BJJ API is running' });
});

app.get('/api/positions', (req, res) => {
  res.json(positions);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});