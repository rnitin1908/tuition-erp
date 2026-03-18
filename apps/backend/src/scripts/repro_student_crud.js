// using global fetch (Node 18+)

const BASE_URL = 'http://localhost:8000/api/v1/students';

const studentData = {
  name: 'Test Student',
  phone: '1234567890',
  parentName: 'Test Parent',
  parentPhone: '0987654321',
  admissionDate: new Date().toISOString(),
  isActive: true,
  // rollNumber is optional and handled by sparse index, let's omit it to be safe or provide a unique one
  rollNumber: `TEST-${Date.now()}`,
};

async function testCrud() {
  try {
    console.log('--- Testing Create ---');
    const createRes = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(studentData),
    });
    const createJson = await createRes.json();
    console.log('Create Response:', createJson);

    if (!createJson.success) {
      console.error('Create failed, stopping.');
      return;
    }

    const studentId = createJson.data._id;
    console.log(`Created Student ID: ${studentId}`);

    console.log('\n--- Testing Read (All) ---');
    const getAllRes = await fetch(BASE_URL);
    const getAllJson = await getAllRes.json();
    console.log('GetAll Success:', getAllJson.success, 'Count:', getAllJson.data.length);

    console.log('\n--- Testing Read (One) ---');
    const getOneRes = await fetch(`${BASE_URL}/${studentId}`);
    const getOneJson = await getOneRes.json();
    console.log('GetOne Response:', getOneJson);

    console.log('\n--- Testing Update ---');
    const updateRes = await fetch(`${BASE_URL}/${studentId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Updated Test Student' }),
    });
    const updateJson = await updateRes.json();
    console.log('Update Response:', updateJson);

    console.log('\n--- Testing Delete ---');
    const deleteRes = await fetch(`${BASE_URL}/${studentId}`, {
      method: 'DELETE',
    });
    const deleteJson = await deleteRes.json();
    console.log('Delete Response:', deleteJson);
  } catch (error) {
    console.error('Error:', error);
  }
}

testCrud();
