// Smooth scroll for nav links
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Handle form submission for comments
const form = document.querySelector("form");
const commentsList = document.getElementById("comments-list");
const clearBtn = document.getElementById("clear-comments");

// Load saved comments on page load
window.onload = () => {
  commentsList.innerHTML = localStorage.getItem("comments") || "";
};

form.addEventListener("submit", function(event) {
  event.preventDefault(); // prevent page reload

  // Get values
  const name = document.getElementById("name").value;
  const comment = document.getElementById("comment").value;

  // Create timestamp
  const now = new Date();
  const timestamp = now.getTime(); // store as milliseconds

  // Create new list item
  const li = document.createElement("li");
  li.innerHTML = `
    <strong>${name}</strong>
    <p>${comment}</p>
    <small>${timeAgo(timestamp)}</small>
  `;

  // Add to list
  commentsList.appendChild(li);

  // Save updated comments to localStorage
  localStorage.setItem("comments", commentsList.innerHTML);

  // Clear form
  form.reset();
});

// Function to calculate "time ago"
function timeAgo(time) {
  const now = Date.now();
  const diff = Math.floor((now - time) / 1000); // difference in seconds

  if (diff < 60) return `${diff} seconds ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
  return `${Math.floor(diff / 86400)} days ago`;
}



// Clear comments button
if (clearBtn) {
  clearBtn.addEventListener("click", () => {
    commentsList.innerHTML = "";
    localStorage.removeItem("comments");
  });
}



