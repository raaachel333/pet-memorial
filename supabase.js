const SUPABASE_URL = 'https://elirmfbgqgullvkdaxma.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVsaXJtZmJncWd1bGx2a2RheG1hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIxODg0MDAsImV4cCI6MjA5Nzc2NDQwMH0.m_SaYxvmGs9K_vhFu4PGVgjJWh4-PZOQIJxa8h5VGXk';

const headers = {
  'Content-Type': 'application/json',
  'apikey': SUPABASE_ANON_KEY,
  'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
};

async function uploadPhoto(file) {
  const fileName = `${Date.now()}_${file.name}`;
  const res = await fetch(`${SUPABASE_URL}/storage/v1/object/pet-photos/${fileName}`, {
    method: 'POST',
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': file.type
    },
    body: file
  });
  if (!res.ok) throw new Error('图片上传失败');
  return `${SUPABASE_URL}/storage/v1/object/public/pet-photos/${fileName}`;
}

async function createPet(data) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/pets`, {
    method: 'POST',
    headers: { ...headers, 'Prefer': 'return=representation' },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('建档失败');
  const result = await res.json();
  return result[0];
}

async function getPet(id) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/pets?id=eq.${id}&select=*`, {
    headers
  });
  if (!res.ok) throw new Error('获取宠物信息失败');
  const result = await res.json();
  return result[0];
}

async function getMessages(petId) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/messages?pet_id=eq.${petId}&order=created_at.asc`, {
    headers
  });
  if (!res.ok) throw new Error('获取留言失败');
  return res.json();
}

async function addMessage(petId, author, content) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/messages`, {
    method: 'POST',
    headers: { ...headers, 'Prefer': 'return=representation' },
    body: JSON.stringify({ pet_id: petId, author, content })
  });
  if (!res.ok) throw new Error('留言失败');
  const result = await res.json();
  return result[0];
}

async function addMissYou(petId) {
  const today = new Date().toISOString().split('T')[0];
  const res = await fetch(`${SUPABASE_URL}/rest/v1/messages`, {
    method: 'POST',
    headers: { ...headers, 'Prefer': 'return=representation' },
    body: JSON.stringify({
      pet_id: petId,
      author: '主人',
      content: '____miss_you____',
      created_at: new Date().toISOString()
    })
  });
  if (!res.ok) throw new Error('操作失败');
  return res.json();
}
