// Data
const posts = [
    {
        id: 1,
        title: "Exploring Panambur Beach",
        author: "Rajesh Kumar",
        date: "Nov 20, 2024",
        category: "Beaches",
        excerpt: "Discover the pristine beauty of Panambur Beach, one of Mangalore's most popular destinations.",
        content: "Panambur Beach is a clean and beautiful beach located in Mangalore. It's known for its golden sands, clear waters, and stunning sunsets. The beach offers various water sports activities including jet skiing, parasailing, and boating. The beach is well-maintained and has lifeguards on duty, making it safe for families. Don't miss the camel rides and the delicious local street food available at the beach stalls.",
        image: "panambur.jpg",
        comments: [
            { name: "Priya", text: "Great article! I visited last week and loved it." },
            { name: "Anil", text: "The sunset view is absolutely stunning!" }
        ]
    },
    {
        id: 2,
        title: "Temple Trail: Manjunatha Temple",
        author: "Deepa Shetty",
        date: "Nov 18, 2024",
        category: "Temples",
        excerpt: "A spiritual journey through the historic Manjunatha Temple in Dharmasthala.",
        content: "The Manjunatha Temple in Dharmasthala is a revered pilgrimage site attracting devotees from all over India. The temple is dedicated to Lord Manjunatha (Shiva) and is known for its unique tradition of serving free meals to all visitors. The temple architecture is magnificent, with intricate carvings and a peaceful atmosphere. The temple complex also houses a museum showcasing artifacts and the history of the region.",
        image: "manjunatha.jpg",
        comments: []
    },
    {
        id: 3,
        title: "Mangalorean Cuisine Guide",
        author: "Chef Prakash",
        date: "Nov 15, 2024",
        category: "Food",
        excerpt: "A culinary adventure through the authentic flavors of Mangalorean cuisine.",
        content: "Mangalorean cuisine is a delightful blend of coastal flavors, featuring fresh seafood, coconut, and aromatic spices. Must-try dishes include Kori Rotti (chicken curry with crispy rice wafers), Neer Dosa (soft rice crepes), Chicken Ghee Roast, and the famous Fish Curry. The cuisine also offers vegetarian delights like Gujje Sukka and Patrode. Don't forget to end your meal with traditional sweets like Patoleo and Banana Halwa.",
        image: "cuisine.jpg",
        comments: [
            { name: "Suma", text: "My mouth is watering! Need to try Kori Rotti soon." }
        ]
    }
];


const guides = [
    {
        id: 1,
        name: "Ramesh Nayak",
        specialty: "Cultural Heritage Expert",
        bio: "With 15 years of experience, Ramesh specializes in temple tours and cultural experiences.",
        expertise: ["Temples", "History", "Architecture"],
        contact: "ramesh@nammakudla.com"
    },
    {
        id: 2,
        name: "Lakshmi Rao",
        specialty: "Food & Culinary Guide",
        bio: "A passionate food enthusiast who knows every hidden gem in Mangalore's culinary scene.",
        expertise: ["Cuisine", "Restaurants", "Street Food"],
        contact: "lakshmi@nammakudla.com"
    },
    {
        id: 3,
        name: "Kiran Bhat",
        specialty: "Adventure & Beach Guide",
        bio: "An adventure lover who can show you the best beaches and water sports in Mangalore.",
        expertise: ["Beaches", "Water Sports", "Trekking"],
        contact: "kiran@nammakudla.com"
    }
];

const destinations = [
    {
        id: 1,
        name: "Panambur Beach",
        description: "Golden sands and water sports",
        category: "Beaches",
        image: "panambur.jpg"
    },
    {
        id: 2,
        name: "Tannirbhavi Beach",
        description: "Serene and less crowded",
        category: "Beaches",
        image: "tannirbhavi.jpg"
    },
    {
        id: 3,
        name: "Kudroli Gokarnath Temple",
        description: "Architectural marvel",
        category: "Temples",
        image: "kudroli.jpg"
    },
    {
        id: 4,
        name: "St. Aloysius Chapel",
        description: "Historic church with paintings",
        category: "Heritage",
        image: "aloysius.jpg"
    },
    {
        id: 5,
        name: "Pilikula Nisargadhama",
        description: "Nature and wildlife park",
        category: "Nature",
        image: "pilikula.jpg"
    },
    {
        id: 6,
        name: "Sultan Battery",
        description: "Historic watchtower",
        category: "Heritage",
        image: "sultan-battery.jpg"
    }
];

// State
let currentPage = 'home';
let currentFilter = 'all';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    showPage('home');
});

// Navigation
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}

function showPage(page) {
    currentPage = page;
    const mainContent = document.getElementById('mainContent');

    // Close mobile menu
    document.getElementById('navLinks').classList.remove('active');

    switch (page) {
        case 'home':
            mainContent.innerHTML = getHomePage();
            break;
        case 'blog':
            mainContent.innerHTML = getBlogPage();
            break;
        case 'destinations':
            mainContent.innerHTML = getDestinationsPage();
            break;
        case 'guides':
            mainContent.innerHTML = getGuidesPage();
            break;
        case 'dashboard':
            mainContent.innerHTML = getDashboardPage();
            break;
        case 'contact':
            mainContent.innerHTML = getContactPage();
            break;
    }

    window.scrollTo(0, 0);
}

// Page Templates
function getHomePage() {
    return `
        <section class="hero">
            <div class="container">
                <h1>Welcome to Namma Kudla</h1>
                <p>Discover the Heart and Soul of Mangalore</p>
                <a href="#" class="btn" onclick="showPage('blog'); return false;">Explore Stories</a>
                <a href="#" class="btn btn-secondary" onclick="showPage('destinations'); return false;">View Destinations</a>
            </div>
        </section>

        <section class="about-section">
            <div class="container">
                <div class="about-content">
                    <div class="about-text">
                        <h2>About Mangalore</h2>
                        <p>Mangalore, fondly known as "Kudla" in the local Tulu language, is a vibrant coastal city in Karnataka, India. Rich in cultural heritage and natural beauty, this port city offers a perfect blend of pristine beaches, ancient temples, delicious cuisine, and warm hospitality.</p>
                        <p>From the golden sands of Panambur Beach to the spiritual serenity of ancient temples, from the spicy flavors of Mangalorean cuisine to the colorful festivals celebrated throughout the year, Mangalore promises an unforgettable experience for every traveler.</p>
                        <p>Join us as we explore the hidden gems, share local stories, and guide you through the authentic experiences that make Mangalore truly special.</p>
                    </div>
                    <div class="about-image">
                        <div>🏖️ Beautiful Beaches<br>🛕 Historic Temples<br>🍛 Delicious Cuisine</div>
                    </div>
                </div>
            </div>
        </section>

        <section class="featured-section">
            <div class="container">
                <h2 class="section-title">Featured Stories</h2>
                <div class="posts-grid">
                    ${posts.map(post => `
                        <div class="post-card" onclick="openPost(${post.id})">
                            <div class="post-image" style="background-image: url('${post.image}')">
    ${post.category}
</div>

                            <div class="post-content">
                                <div class="post-meta">
                                    <span>👤 ${post.author}</span>
                                    <span>📅 ${post.date}</span>
                                </div>
                                <h3 class="post-title">${post.title}</h3>
                                <p class="post-excerpt">${post.excerpt}</p>
                                <a href="#" class="btn" onclick="event.stopPropagation(); openPost(${post.id}); return false;">Read More</a>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>

        <section class="newsletter-section">
            <div class="container">
                <h2>Stay Updated</h2>
                <p>Subscribe to our newsletter for the latest travel stories and tips</p>
                <form class="newsletter-form" onsubmit="subscribeNewsletter(event)">
                    <input type="email" placeholder="Enter your email" required>
                    <button type="submit" class="btn">Subscribe</button>
                </form>
            </div>
        </section>
    `;
}

function getBlogPage() {
    const filteredPosts = currentFilter === 'all'
        ? posts
        : posts.filter(p => p.category === currentFilter);

    return `
        <section class="search-section">
            <div class="container">
                <h2 class="section-title">Travel Blog</h2>
                <div class="search-bar">
                    <input type="text" placeholder="Search articles..." id="searchInput" oninput="searchPosts()">
                    <button class="btn" onclick="searchPosts()">Search</button>
                </div>
                <div class="filters">
                    <button class="filter-btn ${currentFilter === 'all' ? 'active' : ''}" onclick="filterPosts('all')">All</button>
                    <button class="filter-btn ${currentFilter === 'Beaches' ? 'active' : ''}" onclick="filterPosts('Beaches')">Beaches</button>
                    <button class="filter-btn ${currentFilter === 'Temples' ? 'active' : ''}" onclick="filterPosts('Temples')">Temples</button>
                    <button class="filter-btn ${currentFilter === 'Food' ? 'active' : ''}" onclick="filterPosts('Food')">Food</button>
                </div>
            </div>
        </section>

        <section class="featured-section">
            <div class="container">
                <div class="posts-grid" id="postsGrid">
                    ${filteredPosts.map(post => `
                        <div class="post-card" onclick="openPost(${post.id})">
                            <div class="post-image" style="background-image: url('${post.image}')">
    ${post.category}
</div>

                            <div class="post-content">
                                <div class="post-meta">
                                    <span>👤 ${post.author}</span>
                                    <span>📅 ${post.date}</span>
                                </div>
                                <h3 class="post-title">${post.title}</h3>
                                <p class="post-excerpt">${post.excerpt}</p>
                                <a href="#" class="btn" onclick="event.stopPropagation(); openPost(${post.id}); return false;">Read More</a>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>
    `;
}

function getDestinationsPage() {
    return `
        <section class="destinations-section">
            <div class="container">
                <h2 class="section-title">Top Destinations</h2>
                <div class="destinations-grid">
                    ${destinations.map(d => `
                        <div class="destination-card" onclick="openDestination(${d.id})">
                            <div class="destination-bg" 
                                 style="background-image: url('${d.image}');"></div>
                            <div class="destination-overlay">
                                <div class="destination-name">${d.name}</div>
                                <p>${d.description}</p>
                                <small>Category: ${d.category}</small>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>
    `;
}

function getGuidesPage() {
    return `
        <section class="guides-section">
            <div class="container">
                <h2 class="section-title">Local Guides</h2>
                <div class="guides-grid">
                    ${guides.map(g => `
                        <div class="guide-card" onclick="openGuide(${g.id})">
                            <div class="guide-avatar">${g.name.charAt(0)}</div>
                            <h3 class="guide-name">${g.name}</h3>
                            <p class="guide-specialty">${g.specialty}</p>
                            <p>${g.bio}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>
    `;
}

function getDashboardPage() {
    const totalPosts = posts.length;
    const totalGuides = guides.length;
    const totalDestinations = destinations.length;
    const totalComments = posts.reduce((sum, p) => sum + p.comments.length, 0);

    return `
        <section class="dashboard">
            <div class="container">
                <h2 class="section-title">Dashboard Overview</h2>
                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-number">${totalPosts}</div>
                        <div class="stat-label">Total Blog Posts</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number">${totalGuides}</div>
                        <div class="stat-label">Active Guides</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number">${totalDestinations}</div>
                        <div class="stat-label">Destinations</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number">${totalComments}</div>
                        <div class="stat-label">Comments</div>
                    </div>
                </div>

                <h3>Recent Posts</h3>
                <ul>
                    ${posts.map(p => `<li>${p.title} - <small>${p.date}</small></li>`).join('')}
                </ul>
            </div>
        </section>
    `;
}

function getContactPage() {
    return `
        <section class="contact-section">
            <div class="container">
                <h2 class="section-title">Contact Us</h2>
                <div class="contact-grid">
                    <form class="contact-form" onsubmit="sendMessage(event)">
                        <input type="text" name="name" placeholder="Your Name" required>
                        <input type="email" name="email" placeholder="Your Email" required>
                        <textarea name="message" rows="5" placeholder="Your Message" required></textarea>
                        <button type="submit" class="btn">Send Message</button>
                    </form>
                    <div class="contact-info">
                        <h3>Get in Touch</h3>
                        <p>📍 Mangalore, Karnataka, India</p>
                        <p>📧 hello@nammakudla.com</p>
                        <p>📞 +91 -----------</p>
                        <p>We’d love to hear your stories, feedback, and collaboration ideas.</p>
                    </div>
                </div>
            </div>
        </section>
    `;
}

// Helpers
function renderPostsToGrid(list) {
    const grid = document.getElementById('postsGrid');
    if (!grid) return;

    if (list.length === 0) {
        grid.innerHTML = "<p>No posts found. Try a different search or filter.</p>";
        return;
    }

    grid.innerHTML = list.map(post => `
        <div class="post-card" onclick="openPost(${post.id})">
            <div class="post-image">${post.category}</div>
            <div class="post-content">
                <div class="post-meta">
                    <span>👤 ${post.author}</span>
                    <span>📅 ${post.date}</span>
                </div>
                <h3 class="post-title">${post.title}</h3>
                <p class="post-excerpt">${post.excerpt}</p>
                <a href="#" class="btn" onclick="event.stopPropagation(); openPost(${post.id}); return false;">Read More</a>
            </div>
        </div>
    `).join('');
}

// Filters & Search
function filterPosts(category) {
    currentFilter = category;
    showPage('blog'); // re-render blog page with updated filter
}

function searchPosts() {
    const input = document.getElementById('searchInput');
    if (!input) return;
    const query = input.value.toLowerCase().trim();

    let list = currentFilter === 'all'
        ? posts
        : posts.filter(p => p.category === currentFilter);

    if (query) {
        list = list.filter(p =>
            p.title.toLowerCase().includes(query) ||
            p.excerpt.toLowerCase().includes(query) ||
            p.content.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query)
        );
    }

    renderPostsToGrid(list);
}

// Modal handlers
function openPost(id) {
    const post = posts.find(p => p.id === id);
    if (!post) return;

    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const modal = document.getElementById('modal');

    modalTitle.textContent = post.title;
    modalBody.innerHTML = `
        <p><strong>Author:</strong> ${post.author} &nbsp; | &nbsp; <strong>Date:</strong> ${post.date} &nbsp; | &nbsp; <strong>Category:</strong> ${post.category}</p>
        <br>
        <p>${post.content}</p>

        <div class="comment-section">
            <h3>Comments</h3>
            ${post.comments.length === 0 ? '<p>No comments yet. Be the first to comment!</p>' : ''}
           ${post.comments.map(c => `
    <div class="comment">
        <strong>${c.name}</strong>
        <p>${c.text}</p>
    </div>
`).join('')}


            <form class="comment-form" onsubmit="addComment(event, ${post.id})">
                <input type="text" id="commentName-${post.id}" placeholder="Your Name" required>
                <textarea id="commentText-${post.id}" rows="3" placeholder="Your Comment" required></textarea>
                <button type="submit" class="btn">Add Comment</button>
            </form>
        </div>
    `;

    modal.classList.add('active');
}

function openGuide(id) {
    const guide = guides.find(g => g.id === id);
    if (!guide) return;

    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const modal = document.getElementById('modal');

    modalTitle.textContent = guide.name;
    modalBody.innerHTML = `
        <p><strong>Specialty:</strong> ${guide.specialty}</p>
        <p><strong>Bio:</strong> ${guide.bio}</p>
        <p><strong>Expertise:</strong> ${guide.expertise.join(', ')}</p>
        <p><strong>Contact:</strong> ${guide.contact}</p>
    `;

    modal.classList.add('active');
}

function openDestination(id) {
    const dest = destinations.find(d => d.id === id);
    if (!dest) return;

    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const modal = document.getElementById('modal');

    modalTitle.textContent = dest.name;
    modalBody.innerHTML = `
        <p><strong>Category:</strong> ${dest.category}</p>
        <p>${dest.description}</p>
        <p>More detailed info can be added here later (how to reach, best time to visit, etc.).</p>
    `;

    modal.classList.add('active');
}

function closeModal() {
    document.getElementById('modal').classList.remove('active');
}

// Comments
function addComment(event, postId) {
    event.preventDefault();
    const post = posts.find(p => p.id === postId);
    if (!post) return;

    const nameInput = document.getElementById(`commentName-${postId}`);
    const textInput = document.getElementById(`commentText-${postId}`);

    const name = nameInput.value.trim();
    const text = textInput.value.trim();

    if (!name || !text) return;

    post.comments.push({ name, text });

    // Re-open the post to refresh comments
    openPost(postId);
}

// Forms
function subscribeNewsletter(event) {
    event.preventDefault();
    const emailInput = event.target.querySelector('input[type="email"]');
    const email = emailInput.value.trim();
    if (!email) return;
    alert("Thank you for subscribing to Namma Kudla!");
    emailInput.value = "";
}

function sendMessage(event) {
    event.preventDefault();
    alert("Thank you for reaching out! We will get back to you soon.");
    event.target.reset();
}

// Close modal on background click
document.getElementById('modal').addEventListener('click', (e) => {
    if (e.target.id === 'modal') {
        closeModal();
    }
});

// ESC to close modal
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});
