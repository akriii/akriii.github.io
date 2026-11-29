/* Blog renderer — generates cards (blog.html) and post content (blog-post.html) */
(function () {
    "use strict";

    var posts = (window.BLOG_POSTS || []).filter(function (post) {
    return post.published !== false;
});

    /* ===== LISTING PAGE (blog.html) ===== */
    var grid = document.getElementById("blog-grid");
    if (grid) {
        var empty = document.getElementById("blog-empty");

        if (posts.length === 0) {
            if (empty) empty.style.display = "block";
        } else {
            posts.forEach(function (post, i) {
                var card = document.createElement("article");
                var delay = i < 3 ? " d" + (i % 3) : "";
                card.className = "card project-card blog-card reveal" + delay;

                /* Thumbnail or date header */
                var thumbHTML;
                if (post.cover) {
                    thumbHTML = '<div class="project-thumb"><img src="' + post.cover + '" alt="' + post.title + '"></div>';
                } else {
                    thumbHTML = '<div class="blog-card-header"><span class="blog-date">' + post.date + '</span></div>';
                }

                /* Tags */
                var tagsHTML = post.tags.map(function (t, j) {
                    return '<span class="tag ' + (j === 0 ? "a" : "b") + '">' + t + "</span>";
                }).join("");

                /* Date line when cover is present (cover replaces the header) */
                var dateLine = post.cover
                    ? '<p class="blog-card-date muted" style="font-size:13px;margin:0;">' + post.date + "</p>"
                    : "";

                card.innerHTML =
                    thumbHTML +
                    '<div class="project-body">' +
                        '<div class="tags">' + tagsHTML + "</div>" +
                        "<h3>" + post.title + "</h3>" +
                        '<p class="desc">' + post.excerpt + "</p>" +
                        dateLine +
                        '<div class="project-links">' +
                            '<a href="blog-post.html?slug=' + post.slug + '" class="btn btn-primary">Read Post <span class="arrow"><i data-lucide="arrow-right"></i></span></a>' +
                        "</div>" +
                    "</div>";

                grid.appendChild(card);
            });
        }

        /* Re-initialize Lucide icons for the dynamically created elements */
        if (window.lucide && typeof window.lucide.createIcons === "function") {
            window.lucide.createIcons();
        }

        /* Re-observe dynamically added .reveal elements for scroll animation */
        if ("IntersectionObserver" in window) {
            var io = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        io.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
            grid.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
        }
    }

    /* ===== POST PAGE (blog-post.html) ===== */
    var article = document.getElementById("blog-article");
    if (article) {
        var params = new URLSearchParams(window.location.search);
        var slug = params.get("slug");
        var post = null;
        for (var k = 0; k < posts.length; k++) {
            if (posts[k].slug === slug) { post = posts[k]; break; }
        }

        var headerEl = document.getElementById("blog-post-header");
        var bodyEl = document.getElementById("blog-post-body");

        if (!post) {
            headerEl.innerHTML = '<h1>Post not found</h1><p class="muted">The requested post does not exist.</p>';
        } else {
            /* Update page title */
            document.title = post.title + " \u2014 Akmal Zaki";

            /* Header: meta + title + optional cover */
            var tagsHTML = post.tags.map(function (t, j) {
                return '<span class="tag ' + (j === 0 ? "a" : "b") + '">' + t + "</span>";
            }).join("");

            var headerHTML =
                '<div class="blog-meta">' +
                    '<span class="blog-date">' + post.date + "</span>" +
                    '<div class="tags">' + tagsHTML + "</div>" +
                "</div>" +
                '<h1 class="blog-post-title">' + post.title + "</h1>";

            if (post.cover) {
                headerHTML += '<img src="' + post.cover + '" alt="' + post.title + '" class="blog-cover">';
            }

            headerEl.innerHTML = headerHTML;
            bodyEl.innerHTML = post.body;
        }

        /* Re-initialize Lucide icons */
        if (window.lucide && typeof window.lucide.createIcons === "function") {
            window.lucide.createIcons();
        }
    }
})();
