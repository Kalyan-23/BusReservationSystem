import Bus from './models/Bus.js';
import defaultBuses from '../data/defaultBuses.js';

export async function seedBuses() {
  const count = await Bus.countDocuments();
  if (count > 0) return;
  await Bus.insertMany(defaultBuses);
}
