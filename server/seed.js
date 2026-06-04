const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('./models/user');
const Task = require('./models/task');

dotenv.config();

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('[SEED] Connected to MongoDB.');

    // Clear existing data
    await User.deleteMany({});
    await Task.deleteMany({});
    console.log('[SEED] Cleared existing data.');

    // Create demo user
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    const user = await User.create({
      username: 'demo',
      email: 'demo@local.dev',
      password: hashedPassword
    });
    console.log(`[SEED] Created user: ${user.email}`);

    // Create sample tasks
    const tasks = await Task.insertMany([
      {
        user: user._id,
        title: 'Set up project repository',
        description: 'Initialize Git repo, configure ESLint and Prettier, and set up the folder structure.',
        status: 'Completed',
        dueDate: new Date('2025-01-15')
      },
      {
        user: user._id,
        title: 'Design database schema',
        description: 'Define Mongoose models for User and Task collections with proper validation.',
        status: 'Completed',
        dueDate: new Date('2025-01-20')
      },
      {
        user: user._id,
        title: 'Build authentication API',
        description: 'Implement register and login endpoints with JWT tokens and bcrypt password hashing.',
        status: 'In Progress',
        dueDate: new Date('2025-02-01')
      },
      {
        user: user._id,
        title: 'Create task CRUD endpoints',
        description: 'Build REST API for creating, reading, updating, and deleting tasks with ownership checks.',
        status: 'In Progress',
        dueDate: new Date('2025-02-10')
      },
      {
        user: user._id,
        title: 'Build React frontend',
        description: 'Create login, register, and dashboard pages with Tailwind CSS styling.',
        status: 'Todo',
        dueDate: new Date('2025-03-01')
      }
    ]);
    console.log(`[SEED] Created ${tasks.length} sample tasks.`);

    console.log('[SEED] Done! You can now log in with:');
    console.log('  Email: demo@local.dev');
    console.log('  Password: password123');

    process.exit(0);
  } catch (err) {
    console.error('[SEED] Error:', err.message);
    process.exit(1);
  }
};

seed();
