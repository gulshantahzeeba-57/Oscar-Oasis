/* ===== Oscar Oasis - Admin Panel Script =====
   Uses the browser's localStorage as a simple demo "database".
   Data added here is only visible on this same browser/device —
   there is no real server, so it will not appear for other visitors.
   To make this permanent and multi-device, a real backend + database
   would be needed (e.g. Node/PHP + MySQL, or a service like Firebase).
*/

/* ---------- Storage helpers ---------- */
function getData(key) {
    return JSON.parse(localStorage.getItem(key) || '[]');
}
function setData(key, arr) {
    localStorage.setItem(key, JSON.stringify(arr));
}

/* ================= BLOG ADMIN ================= */
function initAdminBlogPage() {
    const form = document.getElementById('blogForm');
    const list = document.getElementById('blogList');
    if (!form || !list) return;

    function render() {
        const posts = getData('oscarBlogPosts');
        list.innerHTML = '';
        if (posts.length === 0) {
            list.innerHTML = '<p class="admin-empty">No blog posts added yet. Use the form to add your first post.</p>';
            return;
        }
        posts.forEach(function (post) {
            const item = document.createElement('div');
            item.className = 'admin-list-item';
            item.innerHTML =
                '<img src="' + post.image + '" alt="' + post.title + '">' +
                '<div class="admin-item-info">' +
                    '<span>' + post.category + '</span>' +
                    '<h4>' + post.title + '</h4>' +
                    '<p>' + post.excerpt + '</p>' +
                '</div>' +
                '<button class="admin-delete-btn" data-id="' + post.id + '">Delete</button>';
            list.appendChild(item);
        });

        list.querySelectorAll('.admin-delete-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                const id = Number(btn.getAttribute('data-id'));
                const updated = getData('oscarBlogPosts').filter(function (p) { return p.id !== id; });
                setData('oscarBlogPosts', updated);
                render();
            });
        });
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const posts = getData('oscarBlogPosts');
        posts.unshift({
            id: Date.now(),
            title: document.getElementById('blogTitle').value.trim(),
            category: document.getElementById('blogCategory').value.trim() || 'Uncategorized',
            image: document.getElementById('blogImage').value.trim(),
            excerpt: document.getElementById('blogExcerpt').value.trim(),
            date: new Date().toLocaleDateString()
        });
        setData('oscarBlogPosts', posts);
        form.reset();
        render();
    });

    render();
}

/* ================= GALLERY ADMIN ================= */
function initAdminGalleryPage() {
    const form = document.getElementById('galleryForm');
    const list = document.getElementById('galleryList');
    if (!form || !list) return;

    function render() {
        const images = getData('oscarGalleryImages');
        list.innerHTML = '';
        if (images.length === 0) {
            list.innerHTML = '<p class="admin-empty">No gallery images added yet. Use the form to add your first image.</p>';
            return;
        }
        images.forEach(function (img) {
            const item = document.createElement('div');
            item.className = 'admin-list-item';
            item.innerHTML =
                '<img src="' + img.url + '" alt="' + img.caption + '">' +
                '<div class="admin-item-info">' +
                    '<h4>' + img.caption + '</h4>' +
                '</div>' +
                '<button class="admin-delete-btn" data-id="' + img.id + '">Delete</button>';
            list.appendChild(item);
        });

        list.querySelectorAll('.admin-delete-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                const id = Number(btn.getAttribute('data-id'));
                const updated = getData('oscarGalleryImages').filter(function (g) { return g.id !== id; });
                setData('oscarGalleryImages', updated);
                render();
            });
        });
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const images = getData('oscarGalleryImages');
        images.unshift({
            id: Date.now(),
            url: document.getElementById('galleryUrl').value.trim(),
            caption: document.getElementById('galleryCaption').value.trim() || 'Untitled'
        });
        setData('oscarGalleryImages', images);
        form.reset();
        render();
    });

    render();
}

/* ================= CONTACT ADMIN ================= */
function initAdminContactPage() {
    const list = document.getElementById('contactList');
    if (!list) return;

    function render() {
        const messages = getData('oscarContacts');
        list.innerHTML = '';
        if (messages.length === 0) {
            list.innerHTML = '<p class="admin-empty">No messages yet. Messages submitted through the site\'s Contact form will show up here.</p>';
            return;
        }
        messages.forEach(function (msg) {
            const item = document.createElement('div');
            item.className = 'admin-list-item';
            item.innerHTML =
                '<div class="admin-item-info">' +
                    '<span>' + msg.date + '</span>' +
                    '<h4>' + msg.name + ' &mdash; ' + msg.email + (msg.phone ? ' &mdash; ' + msg.phone : '') + '</h4>' +
                    '<p>' + msg.message + '</p>' +
                '</div>' +
                '<button class="admin-delete-btn" data-id="' + msg.id + '">Delete</button>';
            list.appendChild(item);
        });

        list.querySelectorAll('.admin-delete-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                const id = Number(btn.getAttribute('data-id'));
                const updated = getData('oscarContacts').filter(function (m) { return m.id !== id; });
                setData('oscarContacts', updated);
                render();
            });
        });
    }

    render();
}

/* ================= PUBLIC PAGE SYNC ================= */
/* Called from blog.html to inject admin-added posts into the live blog feed */
function renderAdminPostsOnBlogPage() {
    const feed = document.querySelector('.blog-feed');
    if (!feed) return;
    const posts = getData('oscarBlogPosts');
    if (posts.length === 0) return;

    posts.forEach(function (post) {
        const article = document.createElement('article');
        article.className = 'post-card';
        article.innerHTML =
            '<div class="post-image"><img src="' + post.image + '" alt="' + post.title + '"></div>' +
            '<div class="post-content">' +
                '<span class="category">' + post.category + '</span>' +
                '<h2 class="post-title"><a href="#">' + post.title + '</a></h2>' +
                '<p class="post-excerpt">' + post.excerpt + '</p>' +
                '<div class="post-footer-meta"><span><i class="fa-regular fa-comment"></i>0 COMMENT</span><span>' + post.date + '</span></div>' +
            '</div>';
        feed.insertBefore(article, feed.firstChild);
    });
}

/* Called from gallery.html to inject admin-added images into the live gallery grid */
function renderAdminImagesOnGalleryPage() {
    const grid = document.querySelector('.gallery-grid');
    if (!grid) return;
    const images = getData('oscarGalleryImages');
    if (images.length === 0) return;

    images.forEach(function (img) {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.innerHTML =
            '<img src="' + img.url + '" alt="' + img.caption + '">' +
            '<div class="overlary"><span>' + img.caption + '</span></div>';
        grid.insertBefore(item, grid.firstChild);
    });
}
