import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MOCK_USERS = Array.from({ length: 150 }).map((_, i) => ({
  id: `u-${i + 1}`,
  fullName: [
    'Somchai Ruangdet', 'Somsak Jaien', 'Alice Johnson', 'Bob Smith', 
    'Charlie Brown', 'David Wilson', 'Eve Adams', 'Frank Miller',
    'Grace Hopper', 'Henry Ford', 'Ivy League', 'Jack Sparrow',
    'Kelly Clarkson', 'Liam Neeson', 'Mia Khalifa', 'Noah Centineo',
    'Olivia Rodrigo', 'Peter Parker', 'Quinn Fabray', 'Ryan Reynolds'
  ][i % 20] + ` ${Math.floor(i / 20) + 1}`,
  phoneNumber: `+668${Math.floor(10000000 + Math.random() * 89999999)}`,
  avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=user-${i}`,
}));

const MOCK_GROUPS = Array.from({ length: 100 }).map((_, i) => {
  const admin = MOCK_USERS[i % MOCK_USERS.length];
  return {
    id: `g-${i + 1}`,
    name: [
      'Durian Farming', 'Mango Export', 'Pest Control', 'Smart Irrigation',
      'Community Garden', 'Organic Fertilizer', 'Rice Quality', 'Soil Health',
      'Greenhouse Tech', 'Livestock Feed'
    ][i % 10] + ` - ${['Chumphon', 'Rayong', 'Trat', 'Chanthaburi', 'Surat Thani'][i % 5]} #${Math.floor(i / 10) + 1}`,
    privacy: i % 3 === 0 ? 'private' : 'public',
    status: i % 15 === 0 ? 'deleted' : 'active',
    admin: admin,
    memberCount: Math.floor(Math.random() * 50) + 10,
    memberIds: Array.from({ length: Math.floor(Math.random() * 10) + 5 }).map(() => MOCK_USERS[Math.floor(Math.random() * MOCK_USERS.length)].id),
    totalPosts: Math.floor(Math.random() * 10000),
    postsPerDay: Math.floor(Math.random() * 50),
    description: `This is a community group for enthusiasts in Thailand. We discuss best practices and news for this specific field.`,
    createdAt: new Date(Date.now() - Math.random() * 31536000000).toISOString(),
    updatedAt: new Date().toISOString(),
  };
});

fs.writeFileSync(path.join(__dirname, 'users.json'), JSON.stringify(MOCK_USERS, null, 2));
fs.writeFileSync(path.join(__dirname, 'groups.json'), JSON.stringify(MOCK_GROUPS, null, 2));

console.log('users.json and groups.json generated successfully.');
