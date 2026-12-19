// Mock API used only in the browser during `npm run dev` (tests use tests/setup.js).
import { http, HttpResponse, delay } from 'msw';

let nextId = 4;
const items = [
  { id: 1, name: 'Notebook', price: 3.5 },
  { id: 2, name: 'Pen', price: 1.25 },
  { id: 3, name: 'Ruler', price: 0.75 }
];

export const handlers = [
  http.get('/api/items', async () => {
    await delay(500); // so you can see the loading state
    return HttpResponse.json(items);
  }),
  http.post('/api/items', async ({ request }) => {
    const body = await request.json();
    const item = { id: nextId++, ...body };
    items.push(item);
    return HttpResponse.json(item, { status: 201 });
  })
];
