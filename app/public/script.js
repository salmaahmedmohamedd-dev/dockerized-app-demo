document.getElementById('loadBtn').addEventListener('click', async () => {
  const res = await fetch('/api/message');
  const data = await res.json();
  document.getElementById('output').textContent = data.message;
});

// Save profile
document.getElementById('profileForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const userObj = {
    userid: Number(document.getElementById('userid').value),
    name: document.getElementById('name').value,
    email: document.getElementById('email').value
  };

  const res = await fetch('/update-profile', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userObj)
  });

  const data = await res.json();
  document.getElementById('saveStatus').textContent = 'Saved: ' + JSON.stringify(data);
});

// Get profile
document.getElementById('getProfileBtn').addEventListener('click', async () => {
  const res = await fetch('/get-profile');
  const data = await res.json();
  document.getElementById('profileOutput').textContent = JSON.stringify(data, null, 2);
});