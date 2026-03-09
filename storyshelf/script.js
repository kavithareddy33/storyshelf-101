const books = [
    /* 
       TIP: To open your own downloaded books:
       1. Create a folder named 'books' in your project.
       2. Put your PDF files inside it (e.g., 'hobbit.pdf').
       3. Change the 'url' below to 'books/hobbit.pdf'.
    */
    {
        title: "The Midnight Library",
        author: "Matt Haig",
        category: "Fiction",
        cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=400",
        url: "https://archive.org/details/midnightlibrary0000haig_o2x6",
        desc: "Between life and death there is a library, and within that library, the shelves go on forever."
    },
    {
        title: "Sapiens",
        author: "Yuval Noah Harari",
        category: "Non-Fiction",
        cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=400",
        url: "https://archive.org/details/sapiens-yuval-noah-harari",
        desc: "A Brief History of Humankind. Explores the Cognitive, Agricultural, and Scientific Revolutions."
    },
    {
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        category: "Fantasy",
        cover: "https://images.unsplash.com/photo-1621351123081-794d7f594a21?q=80&w=400",
        url: "https://archive.org/details/TheHobbitJ.R.R.Tolkien",
        desc: "The classic fantasy adventure of Bilbo Baggins and his journey to the Lonely Mountain."
    },
    {
        title: "Gone Girl",
        author: "Gillian Flynn",
        category: "Mystery",
        cover: "https://images.unsplash.com/photo-1531012278480-3a77bd2f5466?q=80&w=400",
        url: "https://archive.org/details/gonegirl0000flyn_z8q0",
        desc: "A psychological thriller about the mysterious disappearance of Amy Dunne."
    },
    {
        title: "Pride and Prejudice",
        author: "Jane Austen",
        category: "Romance",
        cover: "https://images.unsplash.com/photo-1543004218-ee141104975a?q=80&w=400",
        url: "https://www.gutenberg.org/files/1342/1342-h/1342-h.htm",
        desc: "The classic tale of love and social standing in Regency England."
    },
    {
        title: "Cosmos",
        author: "Carl Sagan",
        category: "Science & Technology",
        cover: "https://images.unsplash.com/photo-1614728263952-84ea206f0c4c?q=80&w=400",
        url: "https://archive.org/details/Cosmos-CarlSagan",
        desc: "A journey through the universe, exploring science, philosophy, and history."
    },
    {
        title: "Circe",
        author: "Madeline Miller",
        category: "Fantasy",
        cover: "https://images.unsplash.com/photo-1474932430478-3a7fb0500eed?q=80&w=400",
        url: "https://archive.org/details/circe0000mill_h8v8",
        desc: "The story of the Greek goddess Circe, daughter of Helios."
    },
    {
        title: "The Silent Patient",
        author: "Alex Michaelides",
        category: "Mystery",
        cover: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=400",
        url: "https://archive.org/details/silentpatient0000mich",
        desc: "A psychological thriller about a woman who shoots her husband and never speaks again."
    }
];

function renderBooks(filter = 'all') {
    const grid = document.getElementById('books');
    if (!grid) return;

    grid.innerHTML = '';
    const filtered = filter === 'all' ? books : books.filter(b => b.category === filter);

    filtered.forEach((book) => {
        grid.innerHTML += `
            <div class="book-card fade-in" onclick="window.open('${book.url}', '_blank')">
                <div class="book-cover">
                    <img src="${book.cover}" alt="${book.title}" onerror="this.src='https://via.placeholder.com/400x600?text=Book+Cover'">
                </div>
                <div class="book-info">
                    <div class="book-category">${book.category}</div>
                    <h3 class="book-title">${book.title}</h3>
                    <p class="book-author">${book.author}</p>
                </div>
            </div>`;
    });
}

function openBook(index) {
    const book = books[index];
    const modal = document.getElementById('bookModal');
    if (!modal) return;

    document.getElementById('modalTitle').innerText = book.title;
    document.getElementById('modalAuthor').innerText = "By " + book.author;
    document.getElementById('modalCategory').innerText = book.category;
    document.getElementById('modalDesc').innerText = book.desc;
    document.getElementById('modalCover').src = book.cover;

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Stop scrolling
}

function closeModal() {
    const modal = document.getElementById('bookModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Allow scrolling again
    }
}

function filterBooks(category, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderBooks(category);
}

// Close modal if overlay is clicked
window.onclick = function (event) {
    const modal = document.getElementById('bookModal');
    if (event.target == modal) {
        closeModal();
    }
};

const themeBtn = document.getElementById('themeToggle');
if (themeBtn) {
    themeBtn.onclick = () => {
        const isDark = document.body.getAttribute('data-theme') === 'dark';
        document.body.setAttribute('data-theme', isDark ? 'light' : 'dark');
        document.getElementById('themeIcon').innerText = isDark ? '☀️' : '🌙';
        localStorage.setItem('theme', isDark ? 'light' : 'dark');
    };
}

window.onload = () => {
    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);
    const themeIcon = document.getElementById('themeIcon');
    if (themeIcon) {
        themeIcon.innerText = savedTheme === 'dark' ? '🌙' : '☀️';
    }

    renderBooks();
};
