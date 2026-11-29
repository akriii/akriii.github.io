/**
 * Blog Posts Data
 * ===============
 * Add new posts at the TOP of the array (newest first).
 *
 * Post object schema:
 *   slug     (string)  — URL-friendly ID, used in ?slug= param (e.g., "my-first-post")
 *   title    (string)  — Post title
 *   date     (string)  — Display date (e.g., "November 24, 2026")
 *   tags     (array)   — Tag strings (e.g., ["Python", "FastAPI", "Tutorial"])
 *   excerpt  (string)  — Short summary shown on the listing page card
 *   cover    (string)  — Optional. Path to cover image (e.g., "images/blog/cover.jpg"). Leave "" for no cover.
 *   body     (string)  — Full post content as an HTML string
 */
window.BLOG_POSTS = [
    {
        published: false,
        slug: "Aritificial-Intelligence",
        title: "Are AI going to replace Software Engineer?",
        date: "November 25, 2026",
        tags: ["Artificial Intelligence", "Software Engineer"],
        excerpt: "A deep dive into integration of AI and Software Engineering",
        cover: "",
        body: `
            <h2>The Introductory</h2>
            <p>We are currently in the era of AI starting and already replacing many automation jobs not just Software Engineer but many other industry and sectors are affected by it. AI is getting more and more intelligence as it transitions
            from Generative AI to Agentic AI where AI can starts to plan and execute work rather than just generate solution. Imagine, 2 to 3 years ago, many sees as a companion
            but right now the table have been flipped around where the "companion" starting to take over. It's just a matter of time where these "tools" are going to replace human. Even if we try stop and pause the development of AI and LLM,
            it is still inevitable that AI are soon going to be superior than normal human, which in this context, Software Engineer.</p>

            <h2>Why?</h2>
            <p>Since the First Industrial Revolution, we can see a trend where every single time theres a new revolution of technology, the time and speed to the invention of the new technology becoming faster than we ever see throughout in history.
            This trend has already started from the Second Industrial Revolution until current technology. And it is expected that the technology especially AI to continue having an accelerating growth in the multiple years or even months.
            With this kind of trend, AI will surely becoming faster in just matter of months, not even years as new technology are being feeds to the model.</p>

            <h2>Countermeasure</h2>
            <p></p>

            
        `
    },
];
