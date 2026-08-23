import { test, expect } from '@playwright/test';

const baseURL = 'https://jsonplaceholder.typicode.com';
const existingId = 1;

test('full CRUD lifecycle on /posts', async ({ request }) => {
  const newPost = {
    title: 'Automated test title',
    body: 'Automated test body',
    userId: 1,
  };

  // Create
  const createResponse = await request.post(`${baseURL}/posts`, { data: newPost });
  expect(createResponse.status()).toBe(201);
  const created = await createResponse.json();
  expect(created.title).toBe(newPost.title);
  expect(created.body).toBe(newPost.body);
  expect(created.userId).toBe(newPost.userId);
  expect(created.id).toBeDefined();

  // Verify Mock Create (Wont take actual effect)
  const readResponse = await request.get(`${baseURL}/posts/${created.id}`);
  expect(readResponse.status()).toBe(404);

  // Update
  const updatedTitle = 'Updated automated test title';
  const updateResponse = await request.patch(`${baseURL}/posts/${existingId}`, {
    data: { title: updatedTitle },
  });
  expect(updateResponse.status()).toBe(200);
  const updated = await updateResponse.json();
  expect(updated.title).toBe(updatedTitle);
  expect(updated.id).toBe(existingId);
  expect(updated.userId).toBeDefined();
  expect(updated.body).toBeDefined();

  // Verify Mock Update (Wont take actual effect)
  const verifyUpdateResponse = await request.get(`${baseURL}/posts/${existingId}`);
  expect(verifyUpdateResponse.status()).toBe(200);
  const verifyUpdate = await verifyUpdateResponse.json();
  expect(verifyUpdate.title).not.toBe(updatedTitle);
  expect(verifyUpdate.id).toBe(existingId);

  // Delete
  const deleteResponse = await request.delete(`${baseURL}/posts/${existingId}`);
  expect(deleteResponse.status()).toBe(200);

  // Verify Mock Delete (Wont take actual effect)
  const verifyDeleteResponse = await request.get(`${baseURL}/posts/${existingId}`);
  expect(verifyDeleteResponse.status()).toBe(200);
  const verifyDelete = await verifyDeleteResponse.json();
  expect(verifyDelete.id).toBe(existingId);
});