const apiUrl = 'http://localhost:5000/api/papers';

let allPapers = []; // store fetched papers for search/filter

// Fetch and display papers
function fetchPapers() {
  fetch(apiUrl)
    .then(res => res.json())
    .then(data => {
      allPapers = data; // store for search
      displayPapers(data);
    })
    .catch(err => console.log(err));
}

// Display papers in card layout
function displayPapers(data) {
  const container = document.getElementById('papers');
  container.innerHTML = ''; // clear previous

  if (data.length === 0) {
    container.innerHTML = '<p>No papers found.</p>';
    return;
  }

  data.forEach(paper => {
    const card = document.createElement('div');
    card.className = 'paper-card';
    card.innerHTML = `
      <h3>${paper.title}</h3>
      <p><strong>Author:</strong> ${paper.author}</p>
      <p>${paper.abstract || ''}</p>
      <button onclick="deletePaper('${paper._id}')">Delete</button>
    `;
    container.appendChild(card);
  });
}

// Add new paper
function addPaper() {
  const title = document.getElementById('title').value.trim();
  const author = document.getElementById('author').value.trim();
  const abstract = document.getElementById('abstract').value.trim();

  if (!title || !author) {
    alert('Title and Author are required.');
    return;
  }

  fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, author, abstract })
  })
  .then(res => res.json())
  .then(data => {
    allPapers.push(data); // add to local array
    displayPapers(allPapers); // refresh list
    // clear form
    document.getElementById('title').value = '';
    document.getElementById('author').value = '';
    document.getElementById('abstract').value = '';
  })
  .catch(err => console.log(err));
}

// Delete a paper
function deletePaper(id) {
  fetch(`${apiUrl}/${id}`, { method: 'DELETE' })
    .then(res => res.json())
    .then(data => {
      console.log(data.message);
      allPapers = allPapers.filter(p => p._id !== id); // remove from local array
      displayPapers(allPapers);
    })
    .catch(err => console.log(err));
}

// Search papers by title or author
function searchPapers() {
  const query = document.getElementById('search').value.toLowerCase();
  const filtered = allPapers.filter(paper =>
    paper.title.toLowerCase().includes(query) ||
    paper.author.toLowerCase().includes(query)
  );
  displayPapers(filtered);
}

// Fetch papers when page loads
window.onload = fetchPapers;
