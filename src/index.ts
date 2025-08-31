import express from 'express';

const app = express();
const port = process.env.PORT || 3000;

interface User {
  id: number;
  name: string;
  email: string;
}

const users: User[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
];

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ 
    message: 'Hello from Docker + Neovim dev environment!',
    timestamp: new Date().toISOString()
  });
});

app.get('/users', (req, res) => {
  res.json(users);
});

app.get('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  res.json(user);
});

app.listen(port, '0.0.0.0', () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
  console.log(`📝 Edit files with: nvim src/index.ts`);
});

// Exempel på TypeScript features
type ApiResponse<T> = {
  data: T;
  success: boolean;
  message?: string;
};

const createResponse = <T>(data: T): ApiResponse<T> => ({
  data,
  success: true,
});

// Exempel på async/await
const fetchUserData = async (id: number): Promise<User | null> => {
  // Simulera async operation
  await new Promise(resolve => setTimeout(resolve, 100));
  return users.find(u => u.id === id) || null;
};
