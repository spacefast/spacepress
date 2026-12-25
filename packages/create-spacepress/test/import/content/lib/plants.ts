import data from './plants.json';

export interface Plant {
  key: string;
  name: string;
  beds: string[];
  price: number;
}
const plants: Record<string, Plant> = data;
const label = (plant: Plant, unit: string) => `${plant.name} at ${plant.price} ${unit}`;

export const byBed = Object.values(plants).reduce(
  (all, plant) => {
    plant.beds.forEach((bed) => {
      const key = bed.toLowerCase();
      if (all[key]) all[key].push(plant.key);
      else console.warn(`no bed called ${bed}`);
    });
    return all;
  },
  { north: [], south: [] } as Record<string, string[]>,
);
export const labels = Object.keys(plants).map((key) => label(plants[key], 'a packet'));
export const alphabetical = Object.values(plants).sort((a, b) => a.name.localeCompare(b.name));
export const plantKeys = alphabetical.map((plant) => plant.key);
