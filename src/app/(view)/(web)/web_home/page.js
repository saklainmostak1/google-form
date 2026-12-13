// import React from 'react';
// import "./web_home.css"
// const WebHome = () => {






//     return (
//         <div >

//   <div class="cover-wrap">
//     <img class="cover" src="https://storage.tally.so/c702924a-85d1-4230-aed2-a2e79e20d426/Top-Performer-Award-2026-2-.png" alt="Form cover"/>
//     <img class="logo" src="https://storage.tally.so/00b0dac6-aa7f-441a-b3a5-eb6a8af28ee8/Top-Performer-Award-2026-2-.png" alt="Form logo"/>
//   </div>

//   <div class="wrap">

//       <h1>রেজিস্ট্রেশন ফর্ম 🏆 টপ পারফর্মার অ্যাওয়ার্ড-২০২৬ (সিজন ২)</h1>

//       <section>
//         <p>🏆 টপ পারফর্মার অ্যাওয়ার্ড-২০২৬ (সিজন ২) | কাজের সেরা স্বীকৃতির মহতী মঞ্চ! 🏆</p>
//         <p>সমাজসেবা, উদ্যোক্তা উন্নয়ন, সাংবাদিকতা ও নিজ নিজ কর্মক্ষেত্রে অসামান্য অবদানের মাধ্যমে যারা সমাজকে আলোকিত করছেন—তাদের সম্মানিত করতেই <strong>নব উজ্জীবিত বাংলাদেশ সমাজ</strong> আয়োজন করতে যাচ্ছে "Top Performer Award-2026 (Season 2)"।</p>
//         <p>সংগঠনের ২য় বার্ষিকী উদযাপন উপলক্ষ্যে অনুষ্ঠিত এই বর্ণাঢ্য আয়োজনে দেশের সফল ব্যক্তিত্বদের হাতে তুলে দেওয়া হবে বিশেষ সম্মাননা।</p>
//       </section>

//       <section class="details">
//         <h2>📅 অনুষ্ঠানের বিবরণ:</h2>
//         <p><strong>তারিখ:</strong> বৃহস্পতিবার, ১৭ সেপ্টেম্বর ২০২৬, ঢাকায় অনুষ্ঠিত হবে।</p>
//         <p><strong>সময়:</strong> বিকেল ৫:০০ টা থেকে রাত ৮:০০ টা</p>
//         <p>👥 <strong>আয়োজনে:</strong> নব উজ্জীবিত বাংলাদেশ সমাজ (একটি সামাজিক সংগঠন।)</p>
//       </section>

//       <section>
//         <h2>🏆 পুরস্কারের বিভাগ সমূহ:</h2>
//         <ul class="categories">
//           <li>ব্যবসা বাণিজ্য</li>
//           <li>ই-কমার্স</li>
//           <li>সাহিত্য কর্মে</li>
//           <li>অভিনয়</li>
//           <li>কণ্ঠশিল্পী</li>
//           <li>নৃত্যশিল্পী</li>
//           <li>শিক্ষা</li>
//           <li>সমাজ সেবা</li>
//           <li>চিকিৎসা সেবা</li>
//           <li>আইন পেশা</li>
//           <li>মিডিয়া ব্যক্তিত্ব</li>
//           <li>নারী উদ্যোক্তা/ উদ্যোক্তা</li>
//           <li>মেকাপ আর্টিস্ট</li>
//           <li>আইটি সেক্টর</li>
//           <li>ব্র্যান্ড প্রোমোটার</li>
//           <li>ডিজিটাল মার্কেটিং</li>
//         </ul>
//       </section>

//       <section class="notice">
//         <p>🚨 আসন সংখ্যা সীমিত! আজই আপনার অংশগ্রহণ নিশ্চিত করুন। (মনোনীত হলে রেজিস্ট্রেশন ফি এর বিষয়ে ফোনে আলোচনা হবে।)</p>
//         <p>📞 হটলাইন (রেজিস্ট্রেশন সংক্রান্ত): <strong>01646963213</strong></p>
//       </section>

//       <hr/>

//       <form id="regForm" novalidate>

//         <div class="field" data-field="name">
//           <label for="name">নাম :</label>
//           <input type="text" id="name" name="name" required/>
//           <p class="error-msg">অনুগ্রহ করে আপনার নাম লিখুন।</p>
//         </div>

//         <div class="field" data-field="whatsapp">
//           <label for="whatsapp">হোয়াটসঅ্যাপ নাম্বার :</label>
//           <input type="tel" id="whatsapp" name="whatsapp" required/>
//           <p class="error-msg">অনুগ্রহ করে সঠিক নাম্বার লিখুন।</p>
//         </div>

//         <div class="field" data-field="facebook">
//           <label for="facebook">ফেসবুক আইডি/পেইজ লিংক:</label>
//           <input type="text" id="facebook" name="facebook"/>
//         </div>

//         <div class="field" data-field="photo">
//           <label for="photo">এক কপি ছবি:</label>
//           <div class="file-drop" id="fileDrop">
//             <div class="label-main">Click to choose a file or drag here</div>
//             <div class="label-sub">Size limit: 10 MB</div>
//             <div class="filename" id="fileName"></div>
//             <input type="file" id="photo" name="photo" accept="image/*"/>
//           </div>
//         </div>

//         <div class="field" data-field="bio">
//           <label for="bio">কর্ম জীবন বৃত্তান্ত বিস্তারিত লিখতে হবে : <span class="req">*</span></label>
//           <textarea id="bio" name="bio" required></textarea>
//           <p class="error-msg">Required</p>
//         </div>

//         <div class="field" data-field="category">
//           <label for="category">কোন ক্যাটাগরিতে আবেদন করতে চাচ্ছেন: <span class="req">*</span></label>
//           <select id="category" name="category" required>
//             <option value="" disabled selected></option>
//             <option>ব্যবসা বাণিজ্য</option>
//             <option>ই-কমার্স</option>
//             <option>সাহিত্য কর্মে</option>
//             <option>অভিনয়</option>
//             <option>কণ্ঠশিল্পী</option>
//             <option>নৃত্যশিল্পী</option>
//             <option>শিক্ষা</option>
//             <option>সমাজ সেবা</option>
//             <option>চিকিৎসা সেবা</option>
//             <option>আইন পেশা</option>
//             <option>মিডিয়া ব্যক্তিত্ব</option>
//             <option>নারী উদ্যোক্তা/ উদ্যোক্তা</option>
//             <option>মেকাপ আর্টিস্ট</option>
//             <option>আইটি সেক্টর</option>
//             <option>ব্র্যান্ড প্রোমোটার</option>
//             <option>ডিজিটাল মার্কেটিং</option>
//           </select>
//           <p class="error-msg">Required</p>
//         </div>

//         <button type="submit" id="submitBtn">Submit →</button>

//         <p class="form-footer">Made with <a href="https://tally.so" target="_blank" rel="noopener">Tally</a>-এর মতো ফর্ম ⚡</p>
//       </form>

//       <div class="success" id="successPanel">
//         <h2>রেজিস্ট্রেশন সম্পন্ন হয়েছে ✅</h2>
//         <p>আপনার তথ্য আমরা পেয়েছি। মনোনীত হলে আমাদের টিম হোয়াটসঅ্যাপ অথবা ফোনে যোগাযোগ করবে।</p>
//       </div>
//   </div>


// </div>
//     );
// };

// export default WebHome;
// 'use client'
// import React from "react";
// import { useQuery } from "@tanstack/react-query";
// import axios from "axios";
// import "./web_home.css";

// // ================= API Functions =================

// const fetchBlogs = async () => {
//     const response = await axios.get(
//         "https://foundationapi.nexpabd.com/Admin/blog/blog_list"
//     );

//     // শুধু status = 1 এর blog
//     return (response.data || []).filter(
//         (item) => Number(item.status) === 1
//     );
// };

// const fetchServices = async () => {
//     const response = await axios.get(
//         "https://foundationapi.nexpabd.com/Admin/services/services_list"
//     );

//     return response.data || [];
// };

// // ================= Component =================

// const WebHome = () => {

//     // Blog Query
//     const {
//         data: blogs = [],
//         isLoading: blogsLoading,
//         isError: blogsError,
//     } = useQuery({
//         queryKey: ["blogs"],
//         queryFn: fetchBlogs,
//     });

//     // Services Query
//     const {
//         data: services = [],
//         isLoading: servicesLoading,
//         isError: servicesError,
//     } = useQuery({
//         queryKey: ["services"],
//         queryFn: fetchServices,
//     });

//     // Active Blog
//     const blog = blogs.length > 0 ? blogs[0] : null;

//     // ================= Loading =================

//     if (blogsLoading || servicesLoading) {
//         return (
//             <div className="web-home-loading">
//                 <h3>Loading...</h3>
//             </div>
//         );
//     }

//     // ================= Error =================

//     if (blogsError || servicesError) {
//         return (
//             <div className="web-home-error">
//                 <h3>Something went wrong while loading data.</h3>
//                 <p>Please try again later.</p>
//             </div>
//         );
//     }

//     // ================= No Blog =================

//     if (!blog) {
//         return (
//             <div className="web-home-error">
//                 <h3>No active blog found.</h3>
//             </div>
//         );
//     }

//     // Image URL
//     const imageUrl = blog.img
//         ? `https://foundationapi.nexpabd.com/${blog.img}`
//         : "https://storage.tally.so/c702924a-85d1-4230-aed2-a2e79e20d426/Top-Performer-Award-2026-2-.png";

//     return (
//         <div style={{ background: "#FFE148" }}>

//             {/* ================= Cover ================= */}

//             <div className="cover-wrap">

//                 <img
//                     className="cover"
//                     src={imageUrl}
//                     alt={blog.blog_name || "Blog cover"}
//                 />

//                 <img
//                     className="logo"
//                     src={imageUrl}
//                     alt={blog.blog_name || "Blog logo"}
//                 />

//             </div>


//             <div className="wrap" style={{ background: "#F5F5F5" }}>

//                 {/* ================= Blog Title ================= */}

//                 <h1>
//                     {blog.blog_name}
//                 </h1>


//                 {/* ================= Blog Description ================= */}

//                 <section>

//                     <div
//                         dangerouslySetInnerHTML={{
//                             __html: blog.description || "",
//                         }}
//                     />

//                 </section>







//                 {/* ================= Services / Categories ================= */}

//                 <section>

//                     <h2>🏆 পুরস্কারের বিভাগ সমূহ:</h2>

//                     <ul className="categories">

//                         {services.length > 0 ? (

//                             services.map((service) => (
//                                 <li key={service.id}>
//                                     {service.title}
//                                 </li>
//                             ))

//                         ) : (

//                             <li>
//                                 No category available
//                             </li>

//                         )}

//                     </ul>

//                 </section>


//                 {/* ================= Notice ================= */}

//                 <section className="notice">
//                     <strong>
//                         {blog.meta_description
//                             ?.split(/([।.])/)
//                             .map((text, index) => (
//                                 <React.Fragment key={index}>
//                                     {text}
//                                     {(text === "।" || text === ".") && <br />}
//                                 </React.Fragment>
//                             ))}
//                     </strong>
//                 </section>


//                 <hr />


//                 {/* ================= Registration Form ================= */}

//                 <form id="regForm" noValidate>

//                     {/* Name */}

//                     <div className="field" data-field="name">

//                         <label htmlFor="name">
//                             নাম :
//                         </label>

//                         <input
//                             type="text"
//                             id="name"
//                             name="name"
//                             required
//                         />

//                         <p className="error-msg">
//                             অনুগ্রহ করে আপনার নাম লিখুন।
//                         </p>

//                     </div>
//                     <div className="field" data-field="name">

//                         <label htmlFor="name">
//                             দোকানের নাম / প্রোপ্রাইটরের নাম
//                         </label>

//                         <input
//                             type="text"
//                             id="name"
//                             name="name"
//                             required
//                         />

//                         <p className="error-msg">
//                             অনুগ্রহ করে আপনার নাম লিখুন।
//                         </p>

//                     </div>


//                     {/* WhatsApp */}

//                     <div className="field" data-field="whatsapp">

//                         <label htmlFor="whatsapp">
//                             হোয়াটসঅ্যাপ নাম্বার :
//                         </label>

//                         <input
//                             type="tel"
//                             id="whatsapp"
//                             name="whatsapp"
//                             required
//                         />

//                         <p className="error-msg">
//                             অনুগ্রহ করে সঠিক নাম্বার লিখুন।
//                         </p>

//                     </div>


//                     {/* Facebook */}

//                     <div className="field" data-field="facebook">

//                         <label htmlFor="facebook">
//                             ফেসবুক আইডি/পেইজ লিংক:
//                         </label>

//                         <input
//                             type="text"
//                             id="facebook"
//                             name="facebook"
//                         />

//                     </div>


//                     {/* Photo */}

//                     <div className="field" data-field="photo">

//                         <label htmlFor="photo">
//                             এক কপি ছবি:
//                         </label>

//                         <div className="file-drop" id="fileDrop">

//                             <div className="label-main">
//                                 Click to choose a file or drag here
//                             </div>

//                             <div className="label-sub">
//                                 Size limit: 10 MB
//                             </div>

//                             <div
//                                 className="filename"
//                                 id="fileName"
//                             ></div>

//                             <input
//                                 type="file"
//                                 id="photo"
//                                 name="photo"
//                                 accept="image/*"
//                             />

//                         </div>

//                     </div>


//                     {/* Bio */}

//                     <div className="field" data-field="bio">

//                         <label htmlFor="bio">

//                             কর্ম জীবন বৃত্তান্ত বিস্তারিত লিখতে হবে :

//                             <span className="req">
//                                 *
//                             </span>

//                         </label>

//                         <textarea
//                             id="bio"
//                             name="bio"
//                             required
//                         ></textarea>

//                         <p className="error-msg">
//                             Required
//                         </p>

//                     </div>



//                     {/* amount */}
//                     {
//                         blogs[0]?.amount_status == 1 ?

//                             <>

//                                 <div className="field" data-field="name">

//                                     <label htmlFor="name">
//                                         Bkash Mobile NO.
//                                     </label>

//                                     <input
//                                         type="text"
//                                         id="name"
//                                         name="name"
//                                         required
//                                     />

//                                     <p className="error-msg">
//                                         অনুগ্রহ করে আপনার নাম লিখুন।
//                                     </p>

//                                 </div>
//                                 <div className="field" data-field="name">

//                                     <label htmlFor="name">
//                                         Bkash Trns Id.
//                                     </label>

//                                     <input
//                                         type="text"
//                                         id="name"
//                                         name="name"
//                                         required
//                                     />

//                                     <p className="error-msg">
//                                         অনুগ্রহ করে আপনার নাম লিখুন।
//                                     </p>

//                                 </div>
//                                 <div className="field" data-field="name">

//                                     <label htmlFor="name">
//                                         Amount
//                                     </label>

//                                     <input
//                                         type="text"
//                                         id="name"
//                                         name="name"
//                                         required
//                                     />

//                                     <p className="error-msg">
//                                         অনুগ্রহ করে আপনার নাম লিখুন।
//                                     </p>

//                                 </div>
//                             </>

//                             :
//                             ""
//                     }



//                     {/* Category */}

//                     <div
//                         className="field"
//                         data-field="category"
//                     >

//                         <label htmlFor="category">

//                             কোন ক্যাটাগরিতে আবেদন করতে চাচ্ছেন:

//                             <span className="req">
//                                 *
//                             </span>

//                         </label>


//                         <select
//                             id="category"
//                             name="category"
//                             required
//                         >

//                             <option
//                                 value=""
//                                 disabled
//                                 selected
//                             >
//                                 ক্যাটাগরি নির্বাচন করুন
//                             </option>


//                             {services.map((service) => (

//                                 <option
//                                     key={service.id}
//                                     value={service.title}
//                                 >
//                                     {service.title}
//                                 </option>

//                             ))}

//                         </select>


//                         <p className="error-msg">
//                             Required
//                         </p>

//                     </div>


//                     {/* Submit */}

//                     <button
//                         type="submit"
//                         id="submitBtn"
//                     >
//                         Submit →
//                     </button>


//                     {/* <p className="form-footer">

//                         Made with{" "}

//                         <a
//                             href="https://tally.so"
//                             target="_blank"
//                             rel="noopener noreferrer"
//                         >
//                             Tally
//                         </a>

//                         -এর মতো ফর্ম ⚡

//                     </p> */}

//                 </form>


//                 {/* ================= Success ================= */}

//                 <div
//                     className="success"
//                     id="successPanel"
//                 >

//                     <h2>
//                         রেজিস্ট্রেশন সম্পন্ন হয়েছে ✅
//                     </h2>

//                     <p>
//                         আপনার তথ্য আমরা পেয়েছি। মনোনীত হলে
//                         আমাদের টিম হোয়াটসঅ্যাপ অথবা ফোনে যোগাযোগ করবে।
//                     </p>

//                 </div>

//             </div>

//         </div>
//     );
// };

// export default WebHome;



'use client'

import React, { useCallback, useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import "./web_home.css";
import { FaTimes, FaUpload } from "react-icons/fa";




// ================= Component =================

const WebHome = () => {


    // const [ciSessionId, setCiSessionId] = useState("");

    // useEffect(() => {
    //     const params = new URLSearchParams(window.location.search);

    //     setCiSessionId(params.get("ci_session_id") || "");
    // }, []);

    // ================= API Functions =================

    // const fetchBlogs = async () => {
    //     const response = await axios.get(
    //         `https://foundationapi.nexpabd.com/admin/blog/blog_all/${ciSessionId}`
    //     );

    //     return (response.data || []).filter(
    //         (item) => Number(item.status) == 1
    //     );
    // };


    const [ciSessionId, setCiSessionId] = useState(() => {
        if (typeof window !== "undefined") {
            const params = new URLSearchParams(window.location.search);
            return params.get("ci_session_id") || "5";
        }

        return "5";
    });

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);

        setCiSessionId(params.get("ci_session_id") || "5");
    }, []);

    const fetchServices = async () => {
        const response = await axios.get(
            "https://foundationapi.nexpabd.com/Admin/services/services_list"
        );

        // return response.data || [];
        return (response.data || []).filter(
            (item) => Number(item.status) == 1
        );
    };

    // ================= Form State =================

    const [formData, setFormData] = useState({
        name: "",
        img: "",
        shop_name: "",
        whatsapp: "",
        facebook: "",
        bio: "",
        bkash_mobile: "",
        bkash_transaction_id: "",
        amount: "",
        category: "",
        blog_id: ""
    });

    useEffect(() => {
        if (ciSessionId) {
            setFormData((prev) => ({
                ...prev,
                blog_id: ciSessionId
            }));
        }
    }, [ciSessionId]);
    // ================= Error State =================

    const [errors, setErrors] = useState({});

    // ================= Submit State =================

    const [submitting, setSubmitting] = useState(false);

    // ================= Success State =================

    const [submitted, setSubmitted] = useState(false);
    const [blogs, setBlogs] = useState([]);

    // ================= Blog Query =================
    const [blogsLoading, setBlogsLoading] = useState(true);
    const [blogsError, setBlogsError] = useState(true);

    const fetchBlogs = useCallback(async () => {

        // ID না থাকলে API call করবে না
        if (!ciSessionId) {
            setLoading(false);
            return;
        }

        try {
            setBlogsLoading(true);
            setBlogsError("");

            const response = await axios.get(
                `https://foundationapi.nexpabd.com/admin/blog/blog_all/${ciSessionId || 5}`
            );

            const data = Array.isArray(response.data)
                ? response.data
                : [];

            const activeBlogs = data.filter(
                (item) => Number(item.status) == 1
            );

            setBlogs(activeBlogs);

        } catch (error) {
            console.error("Blog API Error:", error);
            setBlogsError("Failed to load blogs.");
            setBlogs([]);

        } finally {
            setBlogsLoading(false);
        }
    }, [ciSessionId]);

    // ================= Fetch Blogs =================

    useEffect(() => {
        fetchBlogs();
    }, [fetchBlogs]);

    // ================= Services Query =================

    const {
        data: services = [],
        isLoading: servicesLoading,
        isError: servicesError,
    } = useQuery({
        queryKey: ["services"],
        queryFn: fetchServices,
    });


    // ================= Active Blog =================

    const blog = blogs.length > 0 ? blogs[0] : null;


    // ================= Input Change =================

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        // যে field-এ লিখবে সেই field-এর error remove হবে
        setErrors((prev) => ({
            ...prev,
            [name]: "",
        }));

        // Input পরিবর্তন করলে success message hide করতে চাইলে
        // নিচেরটা ব্যবহার করা যাবে
        if (submitted) {
            setSubmitted(false);
        }
    };


    // ================= Validation =================

    const validateForm = () => {

        const newErrors = {};

        // ================= Name =================

        if (!formData.name.trim()) {

            newErrors.name =
                "অনুগ্রহ করে আপনার নাম লিখুন।";

        }


        // ================= Shop Name =================

        if (!formData.shop_name.trim()) {

            newErrors.shop_name =
                "অনুগ্রহ করে দোকানের নাম / প্রোপ্রাইটরের নাম লিখুন।";

        }


        // ================= WhatsApp =================

        if (!formData.whatsapp.trim()) {

            newErrors.whatsapp =
                "অনুগ্রহ করে হোয়াটসঅ্যাপ নাম্বার লিখুন।";

        }


        // ================= Bio =================

        if (!formData.bio.trim()) {

            newErrors.bio =
                "অনুগ্রহ করে কর্ম জীবন বৃত্তান্ত বিস্তারিত লিখুন।";

        }


        // ================= Category =================

        if (!formData.category) {

            newErrors.category =
                "অনুগ্রহ করে একটি ক্যাটাগরি নির্বাচন করুন।";

        }


        // ================= Bkash =================

        if (blogs[0]?.amount_status == 1) {

            // Bkash Mobile

            if (!formData.bkash_mobile.trim()) {

                newErrors.bkash_mobile =
                    "অনুগ্রহ করে Bkash Mobile NO. লিখুন।";

            }


            // Bkash Transaction ID

            if (!formData.bkash_transaction_id.trim()) {

                newErrors.bkash_transaction_id =
                    "অনুগ্রহ করে Bkash Transaction ID লিখুন।";

            }


            // Amount

            if (!formData.amount.trim()) {

                newErrors.amount =
                    "অনুগ্রহ করে Amount লিখুন।";

            }

        }


        // ================= Set Errors =================

        setErrors(newErrors);

        // true = no error
        // false = has error

        return Object.keys(newErrors).length === 0;
    };


    // ================= Submit =================


    const [response, setResponse] = useState(null)

    const handleSubmit = async (e) => {

        e.preventDefault();

        // আগে success message hide
        setSubmitted(false);

        // ================= Validation =================

        const isValid = validateForm();

        // কোনো field empty হলে API call হবে না
        if (!isValid) {
            return;
        }


        try {

            setSubmitting(true);


            // ================= API =================

            const response = await axios.post(
                "https://foundationapi.nexpabd.com/Admin/google_form/google_form_create",
                formData
            );


            console.log(
                "Submit Response:",
                response.data
            );
            setResponse(response.data)

            // ================= Success =================

            setSubmitted(true);


            // ================= Reset Form =================

            setFormData({
                name: "",
                shop_name: "",
                whatsapp: "",
                img: "",
                facebook: "",
                bio: "",
                bkash_mobile: "",
                bkash_transaction_id: "",
                amount: "",
                category: "",
            });


            // Clear errors

            setErrors({});


        } catch (error) {

            console.error(
                "Submit Error:",
                error
            );


            // ================= API Error =================

            const message =
                error?.response?.data?.message ||
                "ফর্ম সাবমিট করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।";


            alert(message);


        } finally {

            setSubmitting(false);

        }

    };


    const [selectedFile, setSelectedFile] = useState(Array(formData.length).fill(null));




    // const brand_file_change = (e) => {
    //     const files = e.target.files[0];
    //     setSelectedFile(files);
    // };


    const [fileNames, setFileNames] = useState([]);


    let [file_size_error, set_file_size_error] = useState(null);
    const brand_file_change = (e) => {
        // e?.preventDefault();
        let files = e.target.files[0];
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');

        const fileName = files?.name?.split('.')[0]
        const extension = files?.name?.split('.').pop();
        const newName = `${fileName}.${extension}`;
        const time = `${year}/${month}/${day}/${hours}/${minutes}`;
        const _path = 'blog/' + time + '/' + newName;

        const newSelectedFiles = [...selectedFile];
        newSelectedFiles[0] = files; // Assuming you are updating the first element
        newSelectedFiles[0].path = _path;


        if (Number(files.size) <= 2097152) {
            // console.log ('checking the file size is okay');
            set_file_size_error("");
            setFileNames(newName);
            setSelectedFile(newSelectedFiles);
            setFormData((prevAssetInfo) => ({
                ...prevAssetInfo,
                img: newSelectedFiles[0]?.path
            }));
            upload(files);
        } else {
            // console.log ('checking the file size is High');
            set_file_size_error("Max file size 2 MB");
            // newSelectedFiles[index] = null;
            // setSelectedFile(newSelectedFiles);
            // setFileNames(null);
        }


        // setFileNames(newName);
        // setSelectedFile(newSelectedFiles);
        // upload(files);
    };

    // console.log (fileNames);

    const upload = (file) => {
        const formData = new FormData();
        const extension = file.name.split('.').pop();
        const fileName = file.name.split('.')[0];
        const newName = `${fileName}.${extension}`;
        formData.append('files', file, newName);
        // console.log (file);
        setFileNames(newName);

        axios.post(`https://foundationapi.nexpabd.com/blog/blog_image`, formData)
            .then(res => {
                // console.log (res);
            })
            .catch(er => console.log(er));
    };


    const brand_image_remove = (index) => {
        const confirmDelete = window.confirm('Are you sure you want to delete this?');
        if (confirmDelete) {
            const newSelectedFiles = [...selectedFile];
            newSelectedFiles[0] = null;
            setSelectedFile(newSelectedFiles);
            const filePathToDelete = assetInfo.img;
            if (filePathToDelete) {
                axios.delete(`https://foundationapi.nexpabd.com/${filePathToDelete}`)
                    .then(res => {
                        // console.log (`File ${filePathToDelete} deleted successfully`);
                        // Update assetInfo to remove the file path
                        setFormData(prevData => ({
                            ...prevData,
                            img: '',
                        }));
                    })
                    .catch(err => {
                        console.error(`Error deleting file ${filePathToDelete}:`, err);
                    });
            }
        }
    };



    // ================= Loading =================

    if (blogsLoading || servicesLoading) {

        return (

            <div className="web-home-loading">

                <h3>
                    Loading...
                </h3>

            </div>

        );

    }


    // ================= API Error =================

    if (blogsError || servicesError) {

        return (

            <div className="web-home-error">

                <h3>
                    Something went wrong while loading data.
                </h3>

                <p>
                    Please try again later.
                </p>
                <p>
                    Or Contact to the admin
                </p>

            </div>

        );

    }


    // ================= No Blog =================

    if (!blog) {

        return (

            <div className="web-home-error">

                <h3>
                    No active blog found.
                </h3>

            </div>

        );

    }

    console.log(formData)
    console.log(errors)
    // ================= Image URL =================

    const imageUrl = blog.img
        ? `https://foundationapi.nexpabd.com/${blog.img}`
        : "https://storage.tally.so/c702924a-85d1-4230-aed2-a2e79e20d426/Top-Performer-Award-2026-2-.png";


    // ================= Imag Upload =================

    console.log(response)

    // ================= UI =================

    return (

        <div style={{ background: "#FFE148" }}>


            {/* ================= Cover ================= */}

            <div className="cover-wrap">

                <img
                    className="cover"
                    src={imageUrl}
                    alt={
                        blog.blog_name ||
                        "Blog cover"
                    }
                />

                <img
                    className="logo"
                    src={imageUrl}
                    alt={
                        blog.blog_name ||
                        "Blog logo"
                    }
                />

            </div>

            {response?.success == true && response?.insertId ? (
                <div style={{
                    color: "green",
                    display: "block",
                    marginTop: "5px",
                    fontSize: "14px",
                    textAlign: "center",
                }} className="success" id="successPanel" > <h2> <span style={{ marginRight: "8px" }}>✓</span> রেজিস্ট্রেশন সফলভাবে সম্পন্ন হয়েছে </h2> <p> আপনার তথ্য আমরা সফলভাবে পেয়েছি। মনোনীত হলে আমাদের টিম হোয়াটসঅ্যাপ অথবা ফোনে যোগাযোগ করবে। </p>
                </div>
            )
                :


                <div
                    className="wrap"
                    style={{
                        background: "#F5F5F5"
                    }}
                >


                    {/* ================= Blog Title ================= */}

                    <h1>
                        {blog.blog_name}
                    </h1>


                    {/* ================= Blog Description ================= */}

                    <section>

                        <div
                            dangerouslySetInnerHTML={{
                                __html:
                                    blog.description || "",
                            }}
                        />

                    </section>




                    {/* ================= Amount ================= */}

                    {blogs[0]?.amount_status == 1 && (
                        <p><strong>Payment Amount:</strong> {blog?.meta_keyword} TK</p>

                    )}

                    {/* ================= Categories ================= */}

                    <section>

                        <h2>
                            🏆 পুরস্কারের বিভাগ সমূহ:
                        </h2>

                        <ul className="categories">

                            {services.length > 0 ? (

                                services.map((service) => (

                                    <li
                                        key={service.id}
                                    >
                                        {service.title}
                                    </li>

                                ))

                            ) : (

                                <li>
                                    No category available
                                </li>

                            )}

                        </ul>

                    </section>


                    {/* ================= Notice ================= */}

                    <section className="notice">

                        <strong>

                            {blog.meta_description
                                ?.split(/([।.])/)
                                .map(
                                    (text, index) => (

                                        <React.Fragment
                                            key={index}
                                        >

                                            {text}

                                            {(text === "।" ||
                                                text === ".") && (
                                                    <br />
                                                )}

                                        </React.Fragment>

                                    )
                                )}

                        </strong>

                    </section>


                    <hr />


                    {/* ================================================= */}
                    {/* ================= Registration Form ============== */}
                    {/* ================================================= */}

                    <form
                        id="regForm"
                        noValidate
                        onSubmit={handleSubmit}
                    >


                        {/* ================= Name ================= */}

                        <div
                            className="field"
                            data-field="name"
                        >

                            <label htmlFor="name">

                                নাম :

                                <span className="req">
                                    *
                                </span>

                            </label>


                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                            />


                            {/* Error */}

                            {errors.name && (
                                <p
                                    className="error-msg"
                                    style={{
                                        color: "red",
                                        display: "block",
                                        marginTop: "5px",
                                        fontSize: "14px",
                                    }}
                                >
                                    {errors.name}
                                </p>
                            )}

                        </div>


                        {/* ================= Shop Name ================= */}

                        <div
                            className="field"
                            data-field="shop_name"
                        >

                            <label htmlFor="shop_name">

                                দোকানের নাম / প্রোপ্রাইটরের নাম :

                                <span className="req">
                                    *
                                </span>

                            </label>


                            <input
                                type="text"
                                id="shop_name"
                                name="shop_name"
                                value={formData.shop_name}
                                onChange={handleChange}
                            />


                            {/* Error */}

                            {errors.shop_name && (

                                <p className="error-msg"
                                    style={{
                                        color: "red",
                                        display: "block",
                                        marginTop: "5px",
                                        fontSize: "14px",
                                    }}>
                                    {errors.shop_name}
                                </p>

                            )}

                        </div>


                        {/* ================= WhatsApp ================= */}

                        <div
                            className="field"
                            data-field="whatsapp"
                        >

                            <label htmlFor="whatsapp">

                                হোয়াটসঅ্যাপ নাম্বার :

                                <span className="req">
                                    *
                                </span>

                            </label>


                            <input
                                type="tel"
                                id="whatsapp"
                                name="whatsapp"
                                value={formData.whatsapp}
                                onChange={handleChange}
                            />


                            {/* Error */}

                            {errors.whatsapp && (

                                <p style={{
                                    color: "red",
                                    display: "block",
                                    marginTop: "5px",
                                    fontSize: "14px",
                                }} className="error-msg">
                                    {errors.whatsapp}
                                </p>

                            )}

                        </div>


                        {/* ================= Facebook ================= */}

                        <div
                            className="field"
                            data-field="facebook"
                        >

                            <label htmlFor="facebook">

                                ফেসবুক আইডি/পেইজ লিংক:

                            </label>


                            <input
                                type="text"
                                id="facebook"
                                name="facebook"
                                value={formData.facebook}
                                onChange={handleChange}
                            />

                        </div>


                        {/* ================= Photo ================= */}

                        {/* <div
                        className="field"
                        data-field="photo"
                    >

                        <label htmlFor="photo">

                            এক কপি ছবি:

                        </label>


                        <div
                            onChange={brand_file_change}
                            className="file-drop"
                            id="fileDrop"
                        >

                            <div className="label-main">
                                Click to choose a file or drag here
                            </div>


                            <div className="label-sub">
                                Size limit: 10 MB
                            </div>


                            <div
                                className="filename"
                                id="fileName"
                            >
                            </div>


                   

                            <input

                                type="file"
                                id="photo"
                                name="photo"
                                accept="image/*"
                            />
                            {selectedFile[0] && (
                                <>
                                    <div className="mt-2 position-relative">
                                        <img
                                            className="w-75 mb-2 img-thumbnail"
                                            src={URL.createObjectURL(selectedFile[0])}
                                            alt="Selected"
                                        />

                                        <button
                                            onClick={brand_image_remove}
                                            type="button"
                                            className="btn btn-danger btn-sm position-absolute float-right ml-n4"
                                        >
                                            <FaTimes />
                                        </button>
                                    </div>
                                </>
                            )}

                            {file_size_error && (
                                <p className="text-danger">
                                    {file_size_error}
                                </p>
                            )}
                        </div>

                    </div> */}


                        <div
                            className="field"
                            data-field="photo"
                        >
                            <label htmlFor="photo">
                                এক কপি ছবি:
                            </label>

                            <div
                                className="file-drop"
                                id="fileDrop"
                                onDragOver={(e) => e.preventDefault()}
                                onDrop={(e) => {
                                    e.preventDefault();

                                    const file = e.dataTransfer.files?.[0];

                                    if (file) {
                                        brand_file_change({
                                            target: {
                                                files: [file],
                                            },
                                        });
                                    }
                                }}
                                onClick={() =>
                                    document.getElementById("fileInput")?.click()
                                }
                            >

                                {/* Main Label */}
                                <div className="label-main">
                                    Click to choose a file or drag here
                                </div>

                                {/* Sub Label */}
                                <div className="label-sub">
                                    Size limit: 2 MB
                                </div>

                                {/* File Name */}
                                {fileNames && (
                                    <div className="filename">
                                        {fileNames}
                                    </div>
                                )}

                                {/* Hidden Input */}
                                <input
                                    onChange={brand_file_change}
                                    type="file"
                                    id="fileInput"
                                    name="image"
                                    accept="image/*"
                                    style={{ display: "none" }}
                                />

                                {/* Preview */}
                                {selectedFile[0] && (
                                    <div
                                        className="mt-3 position-relative"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <img
                                            className="w-75 mb-2 img-thumbnail" style={{ height: "250px" }}
                                            src={URL.createObjectURL(selectedFile[0])}
                                            alt="Selected"
                                        />

                                        <button
                                            onClick={brand_image_remove}
                                            type="button"
                                            className="btn btn-danger btn-sm position-absolute"
                                            style={{
                                                top: "5px",
                                                right: "5px",
                                            }}
                                        >
                                            <FaTimes />
                                        </button>
                                    </div>
                                )}

                                {/* Error */}
                                {file_size_error && (
                                    <p
                                        className="text-danger mt-2 mb-0"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        {file_size_error}
                                    </p>
                                )}

                            </div>
                        </div>




                        {/* ================= Bio ================= */}

                        <div
                            className="field"
                            data-field="bio"
                        >

                            <label htmlFor="bio">

                                কর্ম জীবন বৃত্তান্ত বিস্তারিত লিখতে হবে :

                                <span className="req">
                                    *
                                </span>

                            </label>


                            <textarea
                                id="bio"
                                name="bio"
                                value={formData.bio}
                                onChange={handleChange}
                            >
                            </textarea>


                            {/* Error */}

                            {errors.bio && (

                                <p style={{
                                    color: "red",
                                    display: "block",
                                    marginTop: "5px",
                                    fontSize: "14px",
                                }} className="error-msg">
                                    {errors.bio}
                                </p>

                            )}

                        </div>


                        {/* ================================================= */}
                        {/* ================= Bkash Section ================= */}
                        {/* ================================================= */}

                        {blogs[0]?.amount_status == 1 && (

                            <>


                                {/* ================= Bkash Mobile ================= */}

                                <div
                                    className="field"
                                    data-field="bkash_mobile"
                                >

                                    <label htmlFor="bkash_mobile">

                                        বিকাশ মোবাইল নম্বর :

                                        <span className="req">
                                            *
                                        </span>

                                    </label>


                                    <input
                                        type="text"
                                        id="bkash_mobile"
                                        name="bkash_mobile"
                                        value={
                                            formData.bkash_mobile
                                        }
                                        onChange={handleChange}
                                    />


                                    {/* Error */}

                                    {errors.bkash_mobile && (

                                        <p style={{
                                            color: "red",
                                            display: "block",
                                            marginTop: "5px",
                                            fontSize: "14px",
                                        }} className="error-msg">
                                            {
                                                errors.bkash_mobile
                                            }
                                        </p>

                                    )}

                                </div>


                                {/* ================= Transaction ID ================= */}

                                <div
                                    className="field"
                                    data-field="bkash_transaction_id"
                                >

                                    <label htmlFor="bkash_transaction_id">

                                        বিকাশ ট্রানজেকশন আইডি :

                                        <span className="req">
                                            *
                                        </span>

                                    </label>


                                    <input
                                        type="text"
                                        id="bkash_transaction_id"
                                        name="bkash_transaction_id"
                                        value={
                                            formData.bkash_transaction_id
                                        }
                                        onChange={handleChange}
                                    />


                                    {/* Error */}

                                    {errors.bkash_transaction_id && (

                                        <p style={{
                                            color: "red",
                                            display: "block",
                                            marginTop: "5px",
                                            fontSize: "14px",
                                        }} className="error-msg">
                                            {
                                                errors.bkash_transaction_id
                                            }
                                        </p>

                                    )}

                                </div>


                                {/* ================= Amount ================= */}

                                <div
                                    className="field"
                                    data-field="amount"
                                >

                                    <label htmlFor="amount">

                                        পেমেন্টের পরিমাণ :

                                        <span className="req">
                                            *
                                        </span>

                                    </label>


                                    <input
                                        type="text"
                                        id="amount"
                                        name="amount"
                                        value={
                                            formData.amount
                                        }
                                        onChange={handleChange}
                                    />


                                    {/* Error */}

                                    {errors.amount && (

                                        <p style={{
                                            color: "red",
                                            display: "block",
                                            marginTop: "5px",
                                            fontSize: "14px",
                                        }} className="error-msg">
                                            {errors.amount}
                                        </p>

                                    )}

                                </div>


                            </>

                        )}


                        {/* ================= Category ================= */}

                        <div
                            className="field"
                            data-field="category"
                        >

                            <label htmlFor="category">

                                কোন ক্যাটাগরিতে আবেদন করতে চাচ্ছেন:

                                <span className="req">
                                    *
                                </span>

                            </label>


                            <select
                                id="category"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                            >

                                <option value="">
                                    ক্যাটাগরি নির্বাচন করুন
                                </option>


                                {services.map(
                                    (service) => (

                                        <option
                                            key={service.id}
                                            value={
                                                service.id
                                            }
                                        >
                                            {service.title}
                                        </option>

                                    )
                                )}

                            </select>


                            {/* Error */}

                            {errors.category && (

                                <p style={{
                                    color: "red",
                                    display: "block",
                                    marginTop: "5px",
                                    fontSize: "14px",
                                }} className="error-msg">
                                    {errors.category}
                                </p>

                            )}

                        </div>


                        {/* ================= Submit ================= */}

                        <button
                            type="submit"
                            id="submitBtn"
                            disabled={submitting}
                        >

                            {submitting
                                ? "Submitting..."
                                : "Submit →"
                            }

                        </button>


                    </form>


                    {/* ================================================= */}
                    {/* ================= Success ======================== */}
                    {/* ================================================= */}

                    {submitted && (

                        <div
                            className="success"
                            id="successPanel"
                        >

                            <h2>
                                রেজিস্ট্রেশন সম্পন্ন হয়েছে ✅
                            </h2>


                            <p>
                                আপনার তথ্য আমরা পেয়েছি।
                                মনোনীত হলে আমাদের টিম
                                হোয়াটসঅ্যাপ অথবা ফোনে
                                যোগাযোগ করবে।
                            </p>

                        </div>

                    )}


                </div>
            }




        </div>

    );
};


export default WebHome;


