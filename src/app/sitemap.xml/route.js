// import axios from "axios";

// export async function GET() {
//   try {
//     const baseUrl = "https://cordialint.com";

//     // Static URLs
//     const staticUrls = [
//       "/",
//       "/blog",
//       "/contact_us",
//       "/management",
//       "/services",
//       "/about_us",
//     ];

//     // API call for dynamic blogs
//     const response = await axios.get(
//       "https://foundationapi.nexpabd.com/Admin/blog/blog_list"
//     );

//     const blogs = response.data || [];

//     // Start XML
//     let xml = `<?xml version="1.0" encoding="UTF-8"?>`;
//     xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

//     // Static URLs
//     staticUrls.forEach((url) => {
//       xml += `
//         <url>
//           <loc>${baseUrl}${url}</loc>
//           <changefreq>weekly</changefreq>
//           <priority>0.8</priority>
//         </url>
//       `;
//     });

//     // Dynamic blog URLs
//     blogs.forEach((blog) => {
//       if (blog.slag) {
//         xml += `
//           <url>
//             <loc>${baseUrl}/blog_details/${blog.slag}</loc>
//             <lastmod>${new Date(blog.created_date).toISOString()}</lastmod>
//             <changefreq>weekly</changefreq>
//             <priority>0.9</priority>
//           </url>
//         `;
//       }
//     });

//     xml += `</urlset>`;

//     return new Response(xml, {
//       headers: {
//         "Content-Type": "application/xml",
//       },
//     });
//   } catch (error) {
//     return new Response("Error generating sitemap", {
//       status: 500,
//     });
//   }
// }

import axios from "axios";

export async function GET() {
  try {
    const baseUrl = "https://cordialint.com";

    // Static URLs with custom priority
    const staticUrls = [
      { url: "/", priority: "1.0" },
      { url: "/blog", priority: "0.9" },
      { url: "/contact-us", priority: "0.8" },
      { url: "/management", priority: "0.7" },
      { url: "/services", priority: "0.8" },
      { url: "/about-us", priority: "0.7" },
    ];

    // Fetch blogs
    const response = await axios.get(
      "https://foundationapi.nexpabd.com/Admin/blog/blog_list"
    );

    const blogs = response.data || [];

    // Start XML
    let xml = `<?xml version="1.0" encoding="UTF-8"?>`;
    xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

    // Static URLs
    staticUrls.forEach((item) => {
      xml += `
        <url>
          <loc>${baseUrl}${item.url}</loc>
          <changefreq>weekly</changefreq>
          <priority>${item.priority}</priority>
        </url>
      `;
    });

    // Dynamic blog URLs (High priority)
    blogs.forEach((blog) => {
      if (blog.slag) {
        const dateOnly = new Date(blog.created_date)
          .toISOString()
          .split("T")[0]; // শুধু YYYY-MM-DD

        xml += `
          <url>
            <loc>${baseUrl}/blog-details/${blog.id}/${blog.slag}</loc>
            <lastmod>${dateOnly}</lastmod>
            <changefreq>weekly</changefreq>
            <priority>0.9</priority>
          </url>
        `;
      }
    });

    xml += `</urlset>`;

    return new Response(xml, {
      headers: {
        "Content-Type": "application/xml",
      },
    });
  } catch (error) {
    console.error(error);
    return new Response("Error generating sitemap", {
      status: 500,
    });
  }
}