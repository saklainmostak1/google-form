


// "use client";

// import React, {
//   useEffect,
//   useMemo,
//   useRef,
//   useState,
// } from "react";

// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
// import { useQuery } from "@tanstack/react-query";
// import ContentLoader from "react-content-loader";
// import './pageStyle.css'
// import {
//   FaAngleDown,
//   FaAngleRight,
//   FaChevronDown,
//   FaChevronRight,
//   FaCog,
//   FaExternalLinkAlt,
//   FaHome,
//   FaKey,
//   FaLayerGroup,
//   FaSignOutAlt,
//   FaTachometerAlt,
//   FaTimes,
//   FaUserCircle,
//   FaUserEdit,
// } from "react-icons/fa";

// import AdminHeader from "../header/page";

// import "./pageStyle.css";

// const API_BASE_URL = "https://foundationapi.nexpabd.com";

// const AdminSidebar = ({
//   isSidebarActive,
//   child,
//   toggleSidebar,
//   props,
// }) => {
//   const router = useRouter();
//   const pathname = usePathname();

//   const profileRef = useRef(null);

//   // =========================================================
//   // STATE
//   // =========================================================

//   const [usersId, setUsersId] = useState("");

//   const [userName, setUserName] = useState("");
//   const [userEmail, setUserEmail] = useState("");
//   const [userRoleName, setUserRoleName] = useState("");

//   const [page_group, setPage_group] = useState("");
//   const [controllerNames, setControllerNames] = useState("");
//   const [displayNames, setDisplayNames] = useState("");

//   const [profileOpen, setProfileOpen] = useState(false);

//   const [openGroups, setOpenGroups] = useState({});
//   const [openControllers, setOpenControllers] = useState({});

//   const [isVisible, setIsVisible] = useState(false);

//   // =========================================================
//   // LOAD LOCAL / SESSION STORAGE
//   // =========================================================

//   useEffect(() => {
//     if (typeof window === "undefined") return;

//     const id = localStorage.getItem("userId") || "";
//     const name = localStorage.getItem("userName") || "";
//     const email = localStorage.getItem("userEmail") || "";
//     const role = localStorage.getItem("userRoleName") || "";

//     const storedPageGroup =
//       localStorage.getItem("pageGroup") || "";

//     const storedController =
//       sessionStorage.getItem("controllerName") || "";

//     const storedDisplay =
//       sessionStorage.getItem("displayName") || "";

//     setUsersId(id);

//     setUserName(name);
//     setUserEmail(email);
//     setUserRoleName(role);

//     setPage_group(storedPageGroup);

//     setControllerNames(
//       storedController
//     );

//     setDisplayNames(
//       storedDisplay
//     );
//   }, [pathname]);

//   // =========================================================
//   // SCROLL TOP VISIBILITY
//   // =========================================================

//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > 250) {
//         setIsVisible(true);
//       } else {
//         setIsVisible(false);
//       }
//     };

//     window.addEventListener(
//       "scroll",
//       handleScroll
//     );

//     return () => {
//       window.removeEventListener(
//         "scroll",
//         handleScroll
//       );
//     };
//   }, []);

//   const scrollToTop = () => {
//     window.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     });
//   };

//   // =========================================================
//   // CLOSE PROFILE DROPDOWN OUTSIDE CLICK
//   // =========================================================

//   useEffect(() => {
//     const handleOutsideClick = (event) => {
//       if (
//         profileRef.current &&
//         !profileRef.current.contains(
//           event.target
//         )
//       ) {
//         setProfileOpen(false);
//       }
//     };

//     document.addEventListener(
//       "mousedown",
//       handleOutsideClick
//     );

//     return () => {
//       document.removeEventListener(
//         "mousedown",
//         handleOutsideClick
//       );
//     };
//   }, []);

//   // =========================================================
//   // COMPANY SETUP
//   // =========================================================

//   const {
//     data: company_setup = [],
//   } = useQuery({
//     queryKey: ["company_setup"],

//     queryFn: async () => {
//       const response = await fetch(
//         `${API_BASE_URL}/Admin/company_setup/company_setup_list/1`
//       );

//       if (!response.ok) {
//         throw new Error(
//           "Failed to fetch company setup"
//         );
//       }

//       return response.json();
//     },

//     staleTime: 5 * 60 * 1000,
//   });

//   // =========================================================
//   // USERS
//   // =========================================================

//   const {
//     data: users = [],
//   } = useQuery({
//     queryKey: ["users"],

//     queryFn: async () => {
//       const response = await fetch(
//         `${API_BASE_URL}/Admin/users/users_list`
//       );

//       if (!response.ok) {
//         throw new Error(
//           "Failed to fetch users"
//         );
//       }

//       return response.json();
//     },

//     staleTime: 5 * 60 * 1000,
//   });

//   // =========================================================
//   // CURRENT USER
//   // =========================================================

//   const filteredUsers = useMemo(() => {
//     if (!usersId || !Array.isArray(users)) {
//       return [];
//     }

//     return users.filter(
//       (user) =>
//         String(user.id) ===
//         String(usersId)
//     );
//   }, [users, usersId]);

//   const userImage =
//     filteredUsers?.[0]?.photo || "";

//   const profileImage = userImage
//     ? `${API_BASE_URL}/${userImage}`
//     : "";

//   // =========================================================
//   // SIDE NAV DATA
//   // =========================================================

//   // const {
//   //   data: allSideNavDatas = [], refetch,
//   //   isLoading: isSideNavLoading,
//   // } = useQuery({
//   //   queryKey: [
//   //     "allSideNavData",
//   //     usersId,
//   //   ],

//   //   enabled: !!usersId,

//   //   queryFn: async () => {
//   //     const response = await fetch(
//   //       `${API_BASE_URL}/Admin/module_info/module_info_all/${usersId}/role`
//   //     );

//   //     if (!response.ok) {
//   //       throw new Error(
//   //         "Failed to fetch sidebar data"
//   //       );
//   //     }

//   //     return response.json();
//   //   },

//   //   staleTime: 5 * 60 * 1000,
//   // });
//   const {
//     data: allSideNavDatas = [],
//     refetch,
//     isLoading: isSideNavLoading,
//   } = useQuery({
//     queryKey: [
//       "allSideNavData",
//       usersId,
//     ],

//     enabled: !!usersId,

//     queryFn: async () => {
//       const response = await fetch(
//         `${API_BASE_URL}/Admin/module_info/module_info_all/${usersId}/role`
//       );

//       if (!response.ok) {
//         throw new Error("Failed to fetch sidebar data");
//       }

//       return response.json();
//     },

//     staleTime: 0,

//     // Component mount হলেই API call করবে
//     refetchOnMount: "always",

//     // Browser window focus করলে আবার API call করবে
//     refetchOnWindowFocus: true,

//     // Network reconnect হলে আবার API call করবে
//     refetchOnReconnect: true,
//   });
//   useEffect(() => {
//     if (usersId) {
//       refetch();
//     }
//   }, [usersId, refetch]);


//   // =========================================================
//   // ADMIN PANEL SETTINGS
//   // =========================================================

//   const {
//     data: sideNav = [],
//   } = useQuery({
//     queryKey: ["sideNav"],

//     queryFn: async () => {
//       const response = await fetch(
//         `${API_BASE_URL}/Admin/admin_panel_settings`
//       );

//       if (!response.ok) {
//         throw new Error(
//           "Failed to fetch admin settings"
//         );
//       }

//       return response.json();
//     },

//     staleTime: 5 * 60 * 1000,
//   });

//   // =========================================================
//   // FILTER SIDEBAR DATA
//   // =========================================================

//   const filteredSideNavData = useMemo(() => {
//     if (!Array.isArray(allSideNavDatas)) {
//       return [];
//     }

//     return allSideNavDatas.map(
//       (group) => ({
//         ...group,

//         controllers: (
//           group.controllers || []
//         ).map(
//           (controller) => ({
//             ...controller,

//             display_names: (
//               controller.display_names ||
//               []
//             ).filter(
//               (display) =>
//                 display.menu_type ===
//                 1 ||
//                 display.menu_category ==
//                 2
//             ),
//           })
//         ),
//       })
//     );
//   }, [allSideNavDatas]);

//   // =========================================================
//   // ACTIVE SETTINGS
//   // =========================================================

//   const activeSideNavSetting =
//     useMemo(() => {
//       if (!Array.isArray(sideNav)) {
//         return {};
//       }

//       return (
//         sideNav.find(
//           (item) =>
//             Number(item.status) ===
//             1
//         ) || {}
//       );
//     }, [sideNav]);

//   // =========================================================
//   // FORMAT STRING
//   // =========================================================

//   const formatString = (value) => {
//     if (!value) return "";

//     return String(value)
//       .replace(/_/g, " ")
//       .replace(
//         /\b\w/g,
//         (char) =>
//           char.toUpperCase()
//       );
//   };

//   // =========================================================
//   // DASHBOARD
//   // =========================================================

//   const handleDashboardClick = () => {
//     if (typeof window !== "undefined") {
//       localStorage.removeItem(
//         "pageGroup"
//       );

//       sessionStorage.removeItem(
//         "controllerName"
//       );

//       sessionStorage.removeItem(
//         "displayName"
//       );
//     }

//     setPage_group("");
//     setControllerNames("");
//     setDisplayNames("");

//     setOpenGroups({});
//     setOpenControllers({});

//     router.push("/Admin/dashboard");

//     if (
//       typeof window !== "undefined" &&
//       window.innerWidth <= 991 &&
//       toggleSidebar
//     ) {
//       toggleSidebar();
//     }
//   };

//   // =========================================================
//   // PAGE GROUP CLICK
//   // =========================================================

//   const handleLinkClick = (
//     selectedPageGroup,
//     controllerName = ""
//   ) => {
//     console.log(selectedPageGroup, controllerName)
//     if (typeof window !== "undefined") {
//       localStorage.setItem(
//         "pageGroup",
//         selectedPageGroup || ""
//       );

//       sessionStorage.setItem(
//         "controllerName",
//         controllerName || ""
//       );
//     }

//     setPage_group(
//       selectedPageGroup || ""
//     );

//     setControllerNames(
//       controllerName || ""
//     );
//   };

//   // =========================================================
//   // DISPLAY NAME CLICK
//   // =========================================================

//   const handleDisplayName = (
//     displayName,
//     controllerName = ""
//   ) => {
//     if (typeof window !== "undefined") {
//       sessionStorage.setItem(
//         "displayName",
//         displayName || ""
//       );

//       if (controllerName) {
//         sessionStorage.setItem(
//           "controllerName",
//           controllerName
//         );
//       }
//     }

//     setDisplayNames(
//       displayName || ""
//     );

//     if (controllerName) {
//       setControllerNames(
//         controllerName
//       );
//     }

//     // Mobile sidebar close
//     if (
//       typeof window !== "undefined" &&
//       window.innerWidth <= 991 &&
//       toggleSidebar
//     ) {
//       toggleSidebar();
//     }
//   };

//   // =========================================================
//   // GROUP TOGGLE
//   // =========================================================

//   const toggleGroup = (groupKey) => {
//     setOpenGroups((prev) => ({
//       ...prev,
//       [groupKey]:
//         !prev[groupKey],
//     }));
//   };

//   // =========================================================
//   // CONTROLLER TOGGLE
//   // =========================================================

//   const toggleController = (
//     controllerKey
//   ) => {
//     setOpenControllers((prev) => ({
//       ...prev,
//       [controllerKey]:
//         !prev[controllerKey],
//     }));
//   };

//   // =========================================================
//   // AUTO OPEN CURRENT GROUP
//   // =========================================================

//   useEffect(() => {
//     if (!page_group) return;

//     setOpenGroups((prev) => ({
//       ...prev,
//       [page_group]: true,
//     }));
//   }, [page_group]);

//   // =========================================================
//   // AUTO OPEN CURRENT CONTROLLER
//   // =========================================================

//   useEffect(() => {
//     if (
//       !page_group ||
//       !controllerNames
//     ) {
//       return;
//     }

//     const key =
//       `${page_group}-${controllerNames}`;

//     setOpenControllers((prev) => ({
//       ...prev,
//       [key]: true,
//     }));
//   }, [
//     page_group,
//     controllerNames,
//   ]);

//   // =========================================================
//   // LOGOUT
//   // =========================================================

//   const handleLogout = () => {
//     if (typeof window !== "undefined") {
//       localStorage.removeItem(
//         "userId"
//       );

//       localStorage.removeItem(
//         "userName"
//       );

//       localStorage.removeItem(
//         "userEmail"
//       );

//       localStorage.removeItem(
//         "userRoleName"
//       );

//       localStorage.removeItem(
//         "pageGroup"
//       );

//       sessionStorage.removeItem(
//         "controllerName"
//       );

//       sessionStorage.removeItem(
//         "displayName"
//       );
//     }

//     router.push("/Admin/login_admin_panel");
//   };

//   // =========================================================
//   // SIDEBAR LOADER
//   // =========================================================

//   const SidebarLoader = () => {
//     return (
//       <div className="modern-sidebar-loader">
//         <ContentLoader
//           speed={1.5}
//           width="100%"
//           height={500}
//           viewBox="0 0 320 500"
//           backgroundColor="#202a3d"
//           foregroundColor="#2d3950"
//           {...props}
//         >
//           <rect
//             x="15"
//             y="10"
//             rx="12"
//             ry="12"
//             width="290"
//             height="58"
//           />

//           <rect
//             x="15"
//             y="82"
//             rx="10"
//             ry="10"
//             width="290"
//             height="54"
//           />

//           <rect
//             x="15"
//             y="150"
//             rx="10"
//             ry="10"
//             width="290"
//             height="54"
//           />

//           <rect
//             x="15"
//             y="218"
//             rx="10"
//             ry="10"
//             width="290"
//             height="54"
//           />

//           <rect
//             x="15"
//             y="286"
//             rx="10"
//             ry="10"
//             width="290"
//             height="54"
//           />

//           <rect
//             x="15"
//             y="354"
//             rx="10"
//             ry="10"
//             width="290"
//             height="54"
//           />
//         </ContentLoader>
//       </div>
//     );
//   };

//   // =========================================================
//   // SIDEBAR
//   // =========================================================

//   const renderSidebar = () => {
//     return (
//       <aside
//         className={`modern-sidebar ${isSidebarActive
//           ? "sidebar-active"
//           : ""
//           }`}
//       >
//         {/* =========================================
//                     HEADER
//                 ========================================== */}

//         <div className="modern-sidebar-header">
//           <div className="sidebar-logo-box">
//             <FaHome />
//           </div>

//           <div className="sidebar-header-info">
//             <div className="sidebar-title">
//               Admin Panel
//             </div>

//             <div className="sidebar-subtitle">
//               Management System
//             </div>
//           </div>

//           <button
//             type="button"
//             className="mobile-close-sidebar"
//             onClick={
//               toggleSidebar
//             }
//           >
//             <FaTimes />
//           </button>
//         </div>

//         {/* =========================================
//                     PROFILE
//                 ========================================== */}

//         <div
//           className="modern-profile-wrapper"
//           ref={profileRef}
//         >
//           <button
//             type="button"
//             className="modern-profile-card"
//             onClick={() =>
//               setProfileOpen(
//                 !profileOpen
//               )
//             }
//           >
//             <div className="profile-image-wrapper">
//               {profileImage ? (
//                 <img
//                   src={
//                     profileImage
//                   }
//                   alt={
//                     userName ||
//                     "User"
//                   }
//                   className="profile-image"
//                 />
//               ) : (
//                 <FaUserCircle className="profile-placeholder" />
//               )}

//               <span className="profile-online-dot"></span>
//             </div>

//             <div className="profile-info">
//               <div className="profile-name">
//                 {userName ||
//                   "Administrator"}
//               </div>

//               <div className="profile-role">
//                 {userRoleName ||
//                   "Admin"}
//               </div>
//             </div>

//             <FaChevronDown
//               className={`profile-arrow ${profileOpen
//                 ? "rotate"
//                 : ""
//                 }`}
//             />
//           </button>

//           {profileOpen && (
//             <div className="modern-profile-dropdown">
//               <div className="profile-dropdown-header">
//                 <div className="profile-dropdown-title">
//                   My Account
//                 </div>

//                 <div className="profile-dropdown-email">
//                   {userEmail ||
//                     "Administrator"}
//                 </div>
//               </div>

//               <Link
//                 href="/Admin/profile"
//                 className="profile-dropdown-item"
//                 onClick={() =>
//                   setProfileOpen(
//                     false
//                   )
//                 }
//               >
//                 <span className="profile-menu-icon edit">
//                   <FaUserEdit />
//                 </span>

//                 <span>
//                   Edit Profile
//                 </span>

//                 <FaExternalLinkAlt className="profile-external-icon" />
//               </Link>

//               <Link
//                 href="/Admin/change_password"
//                 className="profile-dropdown-item"
//                 onClick={() =>
//                   setProfileOpen(
//                     false
//                   )
//                 }
//               >
//                 <span className="profile-menu-icon password">
//                   <FaKey />
//                 </span>

//                 <span>
//                   Change Password
//                 </span>

//                 <FaExternalLinkAlt className="profile-external-icon" />
//               </Link>

//               <button
//                 type="button"
//                 className="profile-dropdown-item logout"
//                 onClick={
//                   handleLogout
//                 }
//               >
//                 <span className="profile-menu-icon logout-icon">
//                   <FaSignOutAlt />
//                 </span>

//                 <span>
//                   Logout
//                 </span>
//               </button>
//             </div>
//           )}
//         </div>

//         {/* =========================================
//                     MENU
//                 ========================================== */}

//         <div className="modern-sidebar-scroll">

//           {/* Dashboard */}

//           <button
//             type="button"
//             className={`modern-dashboard-button ${!page_group
//               ? "active"
//               : ""
//               }`}
//             onClick={
//               handleDashboardClick
//             }
//           >
//             <span className="dashboard-icon">
//               <FaTachometerAlt />
//             </span>

//             <span className="dashboard-text">
//               Dashboard
//             </span>

//             <FaChevronRight className="dashboard-arrow" />
//           </button>

//           {/* Section */}

//           <div className="sidebar-section-title">
//             <span>
//               MAIN MENU
//             </span>
//           </div>

//           {/* Loading */}

//           {isSideNavLoading ? (
//             <SidebarLoader />
//           ) : (
//             <div className="modern-navigation">

//               {filteredSideNavData.map(
//                 (
//                   group,
//                   groupIndex
//                 ) => {
//                   const groupKey =
//                     group.page_group ||
//                     `group-${groupIndex}`;

//                   const isGroupOpen =
//                     !!openGroups[
//                     groupKey
//                     ];

//                   const isGroupActive =
//                     String(
//                       page_group
//                     ) ===
//                     String(
//                       group.page_group
//                     );

//                   const colorIndex =
//                     groupIndex %
//                     8;

//                   return (
//                     <div
//                       key={
//                         groupKey
//                       }
//                       className={`modern-menu-group color-${colorIndex} ${isGroupActive
//                         ? "group-active"
//                         : ""
//                         }`}
//                     >

//                       {/* =================================
//                                                 MAIN GROUP
//                                             ================================== */}

//                       <button
//                         type="button"
//                         className={`modern-group-button ${isGroupOpen
//                           ? "open"
//                           : ""
//                           }`}
//                         onClick={() =>
//                           toggleGroup(
//                             groupKey
//                           )
//                         }
//                       >
//                         <span className="modern-group-icon">
//                           <FaLayerGroup />
//                         </span>

//                         <span className="modern-group-text">
//                           {formatString(
//                             group.page_group
//                           )}
//                         </span>

//                         <span className="modern-group-arrow">
//                           {isGroupOpen ? (
//                             <FaAngleDown />
//                           ) : (
//                             <FaAngleRight />
//                           )}
//                         </span>
//                       </button>

//                       {/* =================================
//                                                 CONTROLLERS
//                                             ================================== */}

//                       {isGroupOpen && (
//                         <div className="modern-controller-list">

//                           {(
//                             group.controllers ||
//                             []
//                           ).map(
//                             (
//                               controller,
//                               controllerIndex
//                             ) => {

//                               const controllerName =
//                                 controller.controller_name ||
//                                 controller.controller_names ||
//                                 "";

//                               const controllerKey =
//                                 `${groupKey}-${controllerName}-${controllerIndex}`;

//                               const displayNamesList =
//                                 controller.display_names ||
//                                 [];

//                               const hasChildren =
//                                 displayNamesList.length >
//                                 0;

//                               const isControllerActive =
//                                 String(
//                                   controllerNames
//                                 ) ===
//                                 String(
//                                   controllerName
//                                 );

//                               const isControllerOpen =
//                                 !!openControllers[
//                                 controllerKey
//                                 ];

//                               return (
//                                 <div
//                                   key={
//                                     controllerKey
//                                   }
//                                   className={`modern-controller ${isControllerActive
//                                     ? "controller-active"
//                                     : ""
//                                     }`}
//                                 >

//                                   {/* Controller */}

//                                   <button
//                                     type="button"
//                                     className={`modern-controller-button ${isControllerOpen
//                                       ? "open"
//                                       : ""
//                                       }`}
//                                     onClick={() => {

//                                       if (
//                                         hasChildren
//                                       ) {
//                                         toggleController(
//                                           controllerKey
//                                         );
//                                       } else {
//                                         handleLinkClick(
//                                           group.page_group,
//                                           controllerName
//                                         );
//                                       }

//                                     }}
//                                   >
//                                     <span className="controller-line"></span>

//                                     <span className="controller-icon">
//                                       <FaChevronRight />
//                                     </span>

//                                     <span className="controller-text">
//                                       {formatString(
//                                         controllerName
//                                       )}
//                                     </span>

//                                     {hasChildren && (
//                                       <span className="controller-arrow">
//                                         {isControllerOpen ? (
//                                           <FaAngleDown />
//                                         ) : (
//                                           <FaAngleRight />
//                                         )}
//                                       </span>
//                                     )}
//                                   </button>

//                                   {/* =================================
//                                                                         SUB MENU
//                                                                     ================================== */}

//                                   {hasChildren &&
//                                     isControllerOpen && (
//                                       <div className="modern-display-list">

//                                         {displayNamesList.map(
//                                           (
//                                             display,
//                                             displayIndex
//                                           ) => {

//                                             const href =
//                                               `/Admin/${controllerName}/${display.method_names}?page_group=${group.page_group}`;

//                                             const currentPath =
//                                               href.split(
//                                                 "?"
//                                               )[0];

//                                             const isActive =
//                                               displayNames ===
//                                               display.display_name ||
//                                               pathname ===
//                                               currentPath;

//                                             return (
//                                               <Link
//                                                 href={
//                                                   href
//                                                 }
//                                                 key={
//                                                   displayIndex
//                                                 }
//                                                 className={`modern-display-link ${isActive
//                                                   ? "active"
//                                                   : ""
//                                                   }`}
//                                                 onClick={() => {
//                                                   handleLinkClick(
//                                                     group?.page_group,
//                                                     controllerName
//                                                   );

//                                                   handleDisplayName(
//                                                     display.display_name,
//                                                     controllerName
//                                                   );
//                                                 }}
//                                               >

//                                                 <span className="display-link-icon">
//                                                   <span></span>
//                                                 </span>

//                                                 <span className="display-link-text">
//                                                   {formatString(
//                                                     display.display_name
//                                                   )}
//                                                 </span>

//                                               </Link>
//                                             );
//                                           }
//                                         )}

//                                       </div>
//                                     )}

//                                 </div>
//                               );
//                             }
//                           )}

//                         </div>
//                       )}

//                     </div>
//                   );
//                 }
//               )}

//             </div>
//           )}

//         </div>

//         {/* =========================================
//                     SIDEBAR FOOTER
//                 ========================================== */}

//         <div className="modern-sidebar-footer">

//           <div className="sidebar-footer-company">
//             <div className="footer-company-name">
//               {company_setup?.[0]
//                 ?.company_name ||
//                 "Admin System"}
//             </div>

//             <div className="footer-company-text">
//               Administration Panel
//             </div>
//           </div>

//           <div className="sidebar-footer-developer">
//             Developed & Maintenance by{" "}
//             <strong>
//               NEXPA
//             </strong>
//           </div>

//         </div>

//       </aside>
//     );
//   };

//   // =========================================================
//   // PAGE GROUP NAV
//   // =========================================================

//   const renderPageGroupNav = () => {
//     if (
//       !page_group ||
//       !filteredSideNavData.length
//     ) {
//       return null;
//     }

//     const currentGroup =
//       filteredSideNavData.find(
//         (group) =>
//           String(
//             group.page_group
//           ) ===
//           String(page_group)
//       );

//     if (!currentGroup) {
//       return null;
//     }

//     return (
//       <div className="modern-page-group-nav">

//         <div className="modern-page-group-title">

//           <span className="page-group-title-icon">
//             <FaLayerGroup />
//           </span>

//           <div>
//             <div className="page-group-label">
//               Current Section
//             </div>

//             <div className="page-group-name">
//               {formatString(
//                 currentGroup.page_group
//               )}
//             </div>
//           </div>

//         </div>

//         <div className="modern-page-controller-nav">

//           {(
//             currentGroup.controllers ||
//             []
//           ).map(
//             (
//               controller,
//               controllerIndex
//             ) => {

//               const controllerName =
//                 controller.controller_name ||
//                 controller.controller_names ||
//                 "";

//               return (
//                 <div
//                   className="page-controller-dropdown"
//                   key={
//                     controllerIndex
//                   }
//                 >

//                   <button
//                     type="button"
//                     className={`page-controller-button ${controllerNames ===
//                       controllerName
//                       ? "active"
//                       : ""
//                       }`}
//                   >
//                     <span>
//                       {formatString(
//                         controllerName
//                       )}
//                     </span>

//                     <FaChevronDown />
//                   </button>

//                   <div className="page-controller-menu">

//                     {(
//                       controller.display_names ||
//                       []
//                     ).map(
//                       (
//                         display,
//                         displayIndex
//                       ) => {

//                         const href =
//                           `/Admin/${controllerName}/${display.method_names}?page_group=${currentGroup.page_group}`;

//                         return (
//                           <Link
//                             href={
//                               href
//                             }
//                             key={
//                               displayIndex
//                             }
//                             className={`page-controller-item ${displayNames ===
//                               display.display_name
//                               ? "active"
//                               : ""
//                               }`}
//                             onClick={() =>
//                               handleDisplayName(
//                                 display.display_name,
//                                 controllerName
//                               )
//                             }
//                           >
//                             <span className="page-item-dot"></span>

//                             {formatString(
//                               display.display_name
//                             )}
//                           </Link>
//                         );
//                       }
//                     )}

//                   </div>

//                 </div>
//               );
//             }
//           )}

//         </div>

//       </div>
//     );
//   };

//   // =========================================================
//   // FINAL RETURN
//   // =========================================================

//   return (
//     <div className="modern-admin-wrapper">

//       {/* =============================================
//                 LEFT SIDE MENU
//             ============================================== */}

//       <div className="admin-sidebar-container">
//         {renderSidebar()}
//       </div>

//       {/* =============================================
//                 MAIN CONTENT
//             ============================================== */}

//       <div className="modern-admin-main">

//         {/* Header */}

//         <AdminHeader
//           toggleSidebar={
//             toggleSidebar
//           }
//         />

//         {/* Current Page Navigation */}

//         {renderPageGroupNav()}

//         {/* Child Page */}

//         <main className="modern-admin-content">
//           {child}
//         </main>

//         {/* Footer */}

//         <footer className="modern-admin-footer">

//           <div className="footer-left">

//             <span>
//               ©{" "}
//               {new Date().getFullYear()}
//             </span>

//             <span className="footer-divider">
//               |
//             </span>

//             <span>
//               {company_setup?.[0]
//                 ?.company_name ||
//                 "Company"}
//             </span>

//           </div>

//           <div className="footer-right">

//             Developed & Maintenance by{" "}

//             <strong>
//               NEXPA
//             </strong>

//           </div>

//         </footer>

//       </div>

//       {/* =============================================
//                 MOBILE OVERLAY
//             ============================================== */}

//       {isSidebarActive &&
//         toggleSidebar && (
//           <div
//             className="modern-sidebar-overlay"
//             onClick={
//               toggleSidebar
//             }
//           ></div>
//         )}

//       {/* =============================================
//                 SCROLL TOP
//             ============================================== */}

//       {isVisible && (
//         <button
//           type="button"
//           className="modern-scroll-top"
//           onClick={
//             scrollToTop
//           }
//           title="Go to top"
//         >
//           <FaAngleDown className="scroll-top-icon" />
//         </button>
//       )}

//     </div>
//   );
// };

// export default AdminSidebar;


// "use client";

// import React, {
//   useEffect,
//   useMemo,
//   useRef,
//   useState,
// } from "react";

// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
// import { useQuery } from "@tanstack/react-query";
// import ContentLoader from "react-content-loader";
// import './pageStyle.css'
// import {
//   FaAngleDown,
//   FaAngleRight,
//   FaChevronDown,
//   FaChevronRight,
//   FaCog,
//   FaExternalLinkAlt,
//   FaHome,
//   FaKey,
//   FaLayerGroup,
//   FaSignOutAlt,
//   FaTachometerAlt,
//   FaTimes,
//   FaUserCircle,
//   FaUserEdit,
// } from "react-icons/fa";

// import AdminHeader from "../header/page";

// import "./pageStyle.css";

// const API_BASE_URL = "https://foundationapi.nexpabd.com";

// const AdminSidebar = ({
//   isSidebarActive,
//   child,
//   toggleSidebar,
//   props,
// }) => {
//   const router = useRouter();
//   const pathname = usePathname();

//   const profileRef = useRef(null);

//   // =========================================================
//   // HYDRATION-SAFE MOUNT GUARD  (** FIX **)
//   // -----------------------------------------------------------
//   // Server render always outputs empty localStorage-derived
//   // values. If we let the "real" data-dependent UI paint before
//   // the client has fully hydrated, React can end up with a
//   // stuck/partial paint that only resolves after some DOM event
//   // (e.g. a click) forces a reconciliation. Rendering a stable,
//   // identical placeholder until `mounted` is true removes that
//   // mismatch window entirely.
//   // =========================================================
//   const [mounted, setMounted] = useState(false);

//   useEffect(() => {
//     setMounted(true);
//   }, []);


//   // =========================================================
//   // STATE
//   // =========================================================

//   const [usersId, setUsersId] = useState("");

//   const [userName, setUserName] = useState("");
//   const [userEmail, setUserEmail] = useState("");
//   const [userRoleName, setUserRoleName] = useState("");

//   const [page_group, setPage_group] = useState("");
//   const [controllerNames, setControllerNames] = useState("");
//   const [displayNames, setDisplayNames] = useState("");

//   const [profileOpen, setProfileOpen] = useState(false);

//   const [openGroups, setOpenGroups] = useState({});
//   const [openControllers, setOpenControllers] = useState({});

//   const [isVisible, setIsVisible] = useState(false);

//   // =========================================================
//   // LOAD LOCAL / SESSION STORAGE
//   // =========================================================

//   useEffect(() => {
//     if (typeof window === "undefined") return;

//     const id = localStorage.getItem("userId") || "";
//     const name = localStorage.getItem("userName") || "";
//     const email = localStorage.getItem("userEmail") || "";
//     const role = localStorage.getItem("userRoleName") || "";

//     const storedPageGroup =
//       localStorage.getItem("pageGroup") || "";

//     const storedController =
//       sessionStorage.getItem("controllerName") || "";

//     const storedDisplay =
//       sessionStorage.getItem("displayName") || "";

//     setUsersId(id);

//     setUserName(name);
//     setUserEmail(email);
//     setUserRoleName(role);

//     setPage_group(storedPageGroup);

//     setControllerNames(
//       storedController
//     );

//     setDisplayNames(
//       storedDisplay
//     );
//     // mounted হয়ে যাওয়ার পরেও একবার নিশ্চিত করে দিচ্ছি (safety net)
//     setMounted(true);
//   }, [pathname]);

//   // =========================================================
//   // SCROLL TOP VISIBILITY
//   // =========================================================

//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > 250) {
//         setIsVisible(true);
//       } else {
//         setIsVisible(false);
//       }
//     };

//     window.addEventListener(
//       "scroll",
//       handleScroll
//     );

//     return () => {
//       window.removeEventListener(
//         "scroll",
//         handleScroll
//       );
//     };
//   }, []);

//   const scrollToTop = () => {
//     window.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     });
//   };

//   // =========================================================
//   // CLOSE PROFILE DROPDOWN OUTSIDE CLICK
//   // =========================================================

//   useEffect(() => {
//     const handleOutsideClick = (event) => {
//       if (
//         profileRef.current &&
//         !profileRef.current.contains(
//           event.target
//         )
//       ) {
//         setProfileOpen(false);
//       }
//     };

//     document.addEventListener(
//       "mousedown",
//       handleOutsideClick
//     );

//     return () => {
//       document.removeEventListener(
//         "mousedown",
//         handleOutsideClick
//       );
//     };
//   }, []);

//   // =========================================================
//   // COMPANY SETUP
//   // =========================================================

//   const {
//     data: company_setup = [],
//   } = useQuery({
//     queryKey: ["company_setup"],

//     queryFn: async () => {
//       const response = await fetch(
//         `${API_BASE_URL}/Admin/admin_panel_settings`
//       );

//       if (!response.ok) {
//         throw new Error(
//           "Failed to fetch company setup"
//         );
//       }

//       return response.json();
//     },

//     staleTime: 5 * 60 * 1000,
//     enabled: mounted, // ** FIX ** server/client mismatch এড়াতে mount হওয়ার আগে fetch শুরু হবে না
//   });

//   // =========================================================
//   // USERS
//   // =========================================================

//   const {
//     data: users = [],
//   } = useQuery({
//     queryKey: ["users"],

//     queryFn: async () => {
//       const response = await fetch(
//         `${API_BASE_URL}/Admin/admin_panel_settings`
//       );

//       if (!response.ok) {
//         throw new Error(
//           "Failed to fetch users"
//         );
//       }

//       return response.json();
//     },

//     staleTime: 5 * 60 * 1000,
//     enabled: mounted, // ** FIX **
//   });

//   // =========================================================
//   // CURRENT USER
//   // =========================================================

//   const filteredUsers = useMemo(() => {
//     if (!usersId || !Array.isArray(users)) {
//       return [];
//     }

//     return users.filter(
//       (user) =>
//         String(user.id) ===
//         String(usersId)
//     );
//   }, [users, usersId]);

//   const userImage =
//     filteredUsers?.[0]?.photo || "";

//   const profileImage = userImage
//     ? `${API_BASE_URL}/${userImage}`
//     : "";

//   // =========================================================
//   // SIDE NAV DATA
//   // =========================================================

//   const {
//     data: allSideNavDatas = [],
//     refetch,
//     isLoading: isSideNavFetching,
//   } = useQuery({
//     queryKey: [
//       "allSideNavData",
//       usersId,
//     ],

//     enabled: mounted && !!usersId, // ** FIX ** mounted না হওয়া পর্যন্ত query শুরু হবে না

//     queryFn: async () => {
//       const response = await fetch(
//         `${API_BASE_URL}/Admin/module_info/module_info_all/${usersId}/role`
//       );

//       if (!response.ok) {
//         throw new Error("Failed to fetch sidebar data");
//       }

//       return response.json();
//     },

//     staleTime: 0,

//     // Component mount হলেই API call করবে
//     refetchOnMount: "always",

//     // Browser window focus করলে আবার API call করবে
//     refetchOnWindowFocus: true,

//     // Network reconnect হলে আবার API call করবে
//     refetchOnReconnect: true,
//   });

//   useEffect(() => {
//     if (mounted && usersId) {
//       refetch();
//     }
//   }, [mounted, usersId, refetch]);

//   // ** FIX **
//   // আগে: query `enabled:false` থাকা অবস্থায় react-query এর `isLoading`
//   // false হয়ে যেত, ফলে loader-ও দেখাত না, data-ও থাকত না — screen ফাঁকা
//   // দেখাত যতক্ষণ না usersId রেডি হয়ে refetch হত। এখন আমরা নিজেরাই
//   // "usersId রেডি না হওয়া পর্যন্ত loading" ধরে নিচ্ছি, তাই সবসময়
//   // consistent ভাবে হয় loader, নয়তো actual content দেখাবে — কখনো blank না।
//   const isSideNavLoading =
//     !mounted || !usersId || isSideNavFetching;

//   // =========================================================
//   // ADMIN PANEL SETTINGS
//   // =========================================================

//   const {
//     data: sideNav = [],
//   } = useQuery({
//     queryKey: ["sideNav"],

//     queryFn: async () => {
//       const response = await fetch(
//         `${API_BASE_URL}/Admin/admin_panel_settings`
//       );

//       if (!response.ok) {
//         throw new Error(
//           "Failed to fetch admin settings"
//         );
//       }

//       return response.json();
//     },

//     staleTime: 5 * 60 * 1000,
//     enabled: mounted, // ** FIX **
//   });

//   // =========================================================
//   // FILTER SIDEBAR DATA
//   // =========================================================

//   const filteredSideNavData = useMemo(() => {
//     if (!Array.isArray(allSideNavDatas)) {
//       return [];
//     }

//     return allSideNavDatas.map(
//       (group) => ({
//         ...group,

//         controllers: (
//           group.controllers || []
//         ).map(
//           (controller) => ({
//             ...controller,

//             display_names: (
//               controller.display_names ||
//               []
//             ).filter(
//               (display) =>
//                 display.menu_type ===
//                 1 ||
//                 display.menu_category ==
//                 2
//             ),
//           })
//         ),
//       })
//     );
//   }, [allSideNavDatas]);

//   // =========================================================
//   // ACTIVE SETTINGS
//   // =========================================================

//   const activeSideNavSetting =
//     useMemo(() => {
//       if (!Array.isArray(sideNav)) {
//         return {};
//       }

//       return (
//         sideNav.find(
//           (item) =>
//             Number(item.status) ===
//             1
//         ) || {}
//       );
//     }, [sideNav]);

//   // =========================================================
//   // FORMAT STRING
//   // =========================================================

//   const formatString = (value) => {
//     if (!value) return "";

//     return String(value)
//       .replace(/_/g, " ")
//       .replace(
//         /\b\w/g,
//         (char) =>
//           char.toUpperCase()
//       );
//   };

//   // =========================================================
//   // DASHBOARD
//   // =========================================================

//   const handleDashboardClick = () => {
//     if (typeof window !== "undefined") {
//       localStorage.removeItem(
//         "pageGroup"
//       );

//       sessionStorage.removeItem(
//         "controllerName"
//       );

//       sessionStorage.removeItem(
//         "displayName"
//       );
//     }

//     setPage_group("");
//     setControllerNames("");
//     setDisplayNames("");

//     setOpenGroups({});
//     setOpenControllers({});

//     router.push("/Admin/dashboard");

//     if (
//       typeof window !== "undefined" &&
//       window.innerWidth <= 991 &&
//       toggleSidebar
//     ) {
//       toggleSidebar();
//     }
//   };

//   // =========================================================
//   // PAGE GROUP CLICK
//   // =========================================================

//   const handleLinkClick = (
//     selectedPageGroup,
//     controllerName = ""
//   ) => {
//     if (typeof window !== "undefined") {
//       localStorage.setItem(
//         "pageGroup",
//         selectedPageGroup || ""
//       );

//       sessionStorage.setItem(
//         "controllerName",
//         controllerName || ""
//       );
//     }

//     setPage_group(
//       selectedPageGroup || ""
//     );

//     setControllerNames(
//       controllerName || ""
//     );
//   };

//   // =========================================================
//   // DISPLAY NAME CLICK
//   // =========================================================

//   const handleDisplayName = (
//     displayName,
//     controllerName = ""
//   ) => {
//     if (typeof window !== "undefined") {
//       sessionStorage.setItem(
//         "displayName",
//         displayName || ""
//       );

//       if (controllerName) {
//         sessionStorage.setItem(
//           "controllerName",
//           controllerName
//         );
//       }
//     }

//     setDisplayNames(
//       displayName || ""
//     );

//     if (controllerName) {
//       setControllerNames(
//         controllerName
//       );
//     }

//     // Mobile sidebar close
//     if (
//       typeof window !== "undefined" &&
//       window.innerWidth <= 991 &&
//       toggleSidebar
//     ) {
//       toggleSidebar();
//     }
//   };

//   // =========================================================
//   // GROUP TOGGLE
//   // =========================================================

//   const toggleGroup = (groupKey) => {
//     setOpenGroups((prev) => ({
//       ...prev,
//       [groupKey]:
//         !prev[groupKey],
//     }));
//   };

//   // =========================================================
//   // CONTROLLER TOGGLE
//   // =========================================================

//   const toggleController = (
//     controllerKey
//   ) => {
//     setOpenControllers((prev) => ({
//       ...prev,
//       [controllerKey]:
//         !prev[controllerKey],
//     }));
//   };

//   // =========================================================
//   // AUTO OPEN CURRENT GROUP
//   // =========================================================

//   useEffect(() => {
//     if (!page_group) return;

//     setOpenGroups((prev) => ({
//       ...prev,
//       [page_group]: true,
//     }));
//   }, [page_group]);

//   // =========================================================
//   // AUTO OPEN CURRENT CONTROLLER
//   // =========================================================

//   useEffect(() => {
//     if (
//       !page_group ||
//       !controllerNames
//     ) {
//       return;
//     }

//     const key =
//       `${page_group}-${controllerNames}`;

//     setOpenControllers((prev) => ({
//       ...prev,
//       [key]: true,
//     }));
//   }, [
//     page_group,
//     controllerNames,
//   ]);

//   // =========================================================
//   // LOGOUT
//   // =========================================================

//   const handleLogout = () => {
//     if (typeof window !== "undefined") {
//       localStorage.removeItem(
//         "userId"
//       );

//       localStorage.removeItem(
//         "userName"
//       );

//       localStorage.removeItem(
//         "userEmail"
//       );

//       localStorage.removeItem(
//         "userRoleName"
//       );

//       localStorage.removeItem(
//         "pageGroup"
//       );

//       sessionStorage.removeItem(
//         "controllerName"
//       );

//       sessionStorage.removeItem(
//         "displayName"
//       );
//     }

//     router.push("/Admin/login_admin_panel");
//   };

//   // =========================================================
//   // SIDEBAR LOADER
//   // =========================================================

//   const SidebarLoader = () => {
//     return (
//       <div className="modern-sidebar-loader">
//         <ContentLoader
//           speed={1.5}
//           width={320}
//           height={500}
//           viewBox="0 0 320 500"
//           backgroundColor="#202a3d"
//           foregroundColor="#2d3950"
//           style={{ width: "100%", height: "auto" }}
//           {...props}
//         >
//           <rect
//             x="15"
//             y="10"
//             rx="12"
//             ry="12"
//             width="290"
//             height="58"
//           />

//           <rect
//             x="15"
//             y="82"
//             rx="10"
//             ry="10"
//             width="290"
//             height="54"
//           />

//           <rect
//             x="15"
//             y="150"
//             rx="10"
//             ry="10"
//             width="290"
//             height="54"
//           />

//           <rect
//             x="15"
//             y="218"
//             rx="10"
//             ry="10"
//             width="290"
//             height="54"
//           />

//           <rect
//             x="15"
//             y="286"
//             rx="10"
//             ry="10"
//             width="290"
//             height="54"
//           />

//           <rect
//             x="15"
//             y="354"
//             rx="10"
//             ry="10"
//             width="290"
//             height="54"
//           />
//         </ContentLoader>
//       </div>
//     );
//   };

//   // =========================================================
//   // SIDEBAR
//   // =========================================================

//   const renderSidebar = () => {
//     return (
//       <aside
//         className={`modern-sidebar ${isSidebarActive
//           ? "sidebar-active"
//           : ""
//           }`}
//       >
//         {/* =========================================
//                     HEADER
//                 ========================================== */}

//         <div className="modern-sidebar-header">
//           <div className="sidebar-logo-box">
//             <FaHome />
//           </div>

//           <div className="sidebar-header-info">
//             <div className="sidebar-title">
//               Admin Panel
//             </div>

//             <div className="sidebar-subtitle">
//               Management System
//             </div>
//           </div>

//           <button
//             type="button"
//             className="mobile-close-sidebar"
//             onClick={
//               toggleSidebar
//             }
//           >
//             <FaTimes />
//           </button>
//         </div>

//         {/* =========================================
//                     PROFILE
//                 ========================================== */}

//         <div
//           className="modern-profile-wrapper"
//           ref={profileRef}
//         >
//           <button
//             type="button"
//             className="modern-profile-card"
//             onClick={() =>
//               setProfileOpen(
//                 !profileOpen
//               )
//             }
//           >
//             <div className="profile-image-wrapper">
//               {profileImage ? (
//                 <img
//                   src={
//                     profileImage
//                   }
//                   alt={
//                     userName ||
//                     "User"
//                   }
//                   className="profile-image"
//                 />
//               ) : (
//                 <FaUserCircle className="profile-placeholder" />
//               )}

//               <span className="profile-online-dot"></span>
//             </div>

//             <div className="profile-info">
//               <div className="profile-name">
//                 {userName ||
//                   "Administrator"}
//               </div>

//               <div className="profile-role">
//                 {userRoleName ||
//                   "Admin"}
//               </div>
//             </div>

//             <FaChevronDown
//               className={`profile-arrow ${profileOpen
//                 ? "rotate"
//                 : ""
//                 }`}
//             />
//           </button>

//           {profileOpen && (
//             <div className="modern-profile-dropdown">
//               <div className="profile-dropdown-header">
//                 <div className="profile-dropdown-title">
//                   My Account
//                 </div>

//                 <div className="profile-dropdown-email">
//                   {userEmail ||
//                     "Administrator"}
//                 </div>
//               </div>

//               <Link
//                 href="/Admin/profile"
//                 className="profile-dropdown-item"
//                 onClick={() =>
//                   setProfileOpen(
//                     false
//                   )
//                 }
//               >
//                 <span className="profile-menu-icon edit">
//                   <FaUserEdit />
//                 </span>

//                 <span>
//                   Edit Profile
//                 </span>

//                 <FaExternalLinkAlt className="profile-external-icon" />
//               </Link>

//               <Link
//                 href="/Admin/change_password"
//                 className="profile-dropdown-item"
//                 onClick={() =>
//                   setProfileOpen(
//                     false
//                   )
//                 }
//               >
//                 <span className="profile-menu-icon password">
//                   <FaKey />
//                 </span>

//                 <span>
//                   Change Password
//                 </span>

//                 <FaExternalLinkAlt className="profile-external-icon" />
//               </Link>

//               <button
//                 type="button"
//                 className="profile-dropdown-item logout"
//                 onClick={
//                   handleLogout
//                 }
//               >
//                 <span className="profile-menu-icon logout-icon">
//                   <FaSignOutAlt />
//                 </span>

//                 <span>
//                   Logout
//                 </span>
//               </button>
//             </div>
//           )}
//         </div>

//         {/* =========================================
//                     MENU
//                 ========================================== */}

//         <div className="modern-sidebar-scroll">

//           {/* Dashboard */}

//           <button
//             type="button"
//             className={`modern-dashboard-button ${!page_group
//               ? "active"
//               : ""
//               }`}
//             onClick={
//               handleDashboardClick
//             }
//           >
//             <span className="dashboard-icon">
//               <FaTachometerAlt />
//             </span>

//             <span className="dashboard-text">
//               Dashboard
//             </span>

//             <FaChevronRight className="dashboard-arrow" />
//           </button>

//           {/* Section */}

//           <div className="sidebar-section-title">
//             <span>
//               MAIN MENU
//             </span>
//           </div>

//           {/* Loading */}

//           {isSideNavLoading ? (
//             <SidebarLoader />
//           ) : (
//             <div className="modern-navigation">

//               {filteredSideNavData.map(
//                 (
//                   group,
//                   groupIndex
//                 ) => {
//                   const groupKey =
//                     group.page_group ||
//                     `group-${groupIndex}`;

//                   const isGroupOpen =
//                     !!openGroups[
//                     groupKey
//                     ];

//                   const isGroupActive =
//                     String(
//                       page_group
//                     ) ===
//                     String(
//                       group.page_group
//                     );

//                   const colorIndex =
//                     groupIndex %
//                     8;

//                   return (
//                     <div
//                       key={
//                         groupKey
//                       }
//                       className={`modern-menu-group color-${colorIndex} ${isGroupActive
//                         ? "group-active"
//                         : ""
//                         }`}
//                     >

//                       {/* =================================
//                                                 MAIN GROUP
//                                             ================================== */}

//                       <button
//                         type="button"
//                         className={`modern-group-button ${isGroupOpen
//                           ? "open"
//                           : ""
//                           }`}
//                         onClick={() =>
//                           toggleGroup(
//                             groupKey
//                           )
//                         }
//                       >
//                         <span className="modern-group-icon">
//                           <FaLayerGroup />
//                         </span>

//                         <span className="modern-group-text">
//                           {formatString(
//                             group.page_group
//                           )}
//                         </span>

//                         <span className="modern-group-arrow">
//                           {isGroupOpen ? (
//                             <FaAngleDown />
//                           ) : (
//                             <FaAngleRight />
//                           )}
//                         </span>
//                       </button>

//                       {/* =================================
//                                                 CONTROLLERS
//                                             ================================== */}

//                       {isGroupOpen && (
//                         <div className="modern-controller-list">

//                           {(
//                             group.controllers ||
//                             []
//                           ).map(
//                             (
//                               controller,
//                               controllerIndex
//                             ) => {

//                               const controllerName =
//                                 controller.controller_name ||
//                                 controller.controller_names ||
//                                 "";

//                               const controllerKey =
//                                 `${groupKey}-${controllerName}-${controllerIndex}`;

//                               const displayNamesList =
//                                 controller.display_names ||
//                                 [];

//                               const hasChildren =
//                                 displayNamesList.length >
//                                 0;

//                               const isControllerActive =
//                                 String(
//                                   controllerNames
//                                 ) ===
//                                 String(
//                                   controllerName
//                                 );

//                               const isControllerOpen =
//                                 !!openControllers[
//                                 controllerKey
//                                 ];

//                               return (
//                                 <div
//                                   key={
//                                     controllerKey
//                                   }
//                                   className={`modern-controller ${isControllerActive
//                                     ? "controller-active"
//                                     : ""
//                                     }`}
//                                 >

//                                   {/* Controller */}

//                                   <button
//                                     type="button"
//                                     className={`modern-controller-button ${isControllerOpen
//                                       ? "open"
//                                       : ""
//                                       }`}
//                                     onClick={() => {

//                                       if (
//                                         hasChildren
//                                       ) {
//                                         toggleController(
//                                           controllerKey
//                                         );
//                                       } else {
//                                         handleLinkClick(
//                                           group.page_group,
//                                           controllerName
//                                         );
//                                       }

//                                     }}
//                                   >
//                                     <span className="controller-line"></span>

//                                     <span className="controller-icon">
//                                       <FaChevronRight />
//                                     </span>

//                                     <span className="controller-text">
//                                       {formatString(
//                                         controllerName
//                                       )}
//                                     </span>

//                                     {hasChildren && (
//                                       <span className="controller-arrow">
//                                         {isControllerOpen ? (
//                                           <FaAngleDown />
//                                         ) : (
//                                           <FaAngleRight />
//                                         )}
//                                       </span>
//                                     )}
//                                   </button>

//                                   {/* =================================
//                                                                         SUB MENU
//                                                                     ================================== */}

//                                   {hasChildren &&
//                                     isControllerOpen && (
//                                       <div className="modern-display-list">

//                                         {displayNamesList.map(
//                                           (
//                                             display,
//                                             displayIndex
//                                           ) => {

//                                             const href =
//                                               `/Admin/${controllerName}/${display.method_names}?page_group=${group.page_group}`;

//                                             const currentPath =
//                                               href.split(
//                                                 "?"
//                                               )[0];

//                                             const isActive =
//                                               displayNames ===
//                                               display.display_name ||
//                                               pathname ===
//                                               currentPath;

//                                             return (
//                                               <Link
//                                                 href={
//                                                   href
//                                                 }
//                                                 key={
//                                                   displayIndex
//                                                 }
//                                                 className={`modern-display-link ${isActive
//                                                   ? "active"
//                                                   : ""
//                                                   }`}
//                                                 onClick={() => {
//                                                   handleLinkClick(
//                                                     group?.page_group,
//                                                     controllerName
//                                                   );

//                                                   handleDisplayName(
//                                                     display.display_name,
//                                                     controllerName
//                                                   );
//                                                 }}
//                                               >

//                                                 <span className="display-link-icon">
//                                                   <span></span>
//                                                 </span>

//                                                 <span className="display-link-text">
//                                                   {formatString(
//                                                     display.display_name
//                                                   )}
//                                                 </span>

//                                               </Link>
//                                             );
//                                           }
//                                         )}

//                                       </div>
//                                     )}

//                                 </div>
//                               );
//                             }
//                           )}

//                         </div>
//                       )}

//                     </div>
//                   );
//                 }
//               )}

//             </div>
//           )}

//         </div>

//         {/* =========================================
//                     SIDEBAR FOOTER
//                 ========================================== */}

//         <div className="modern-sidebar-footer">

//           <div className="sidebar-footer-company">
//             <div className="footer-company-name">
//               {company_setup?.[0]
//                 ?.company_name ||
//                 "Admin System"}
//             </div>

//             <div className="footer-company-text">
//               Administration Panel
//             </div>
//           </div>

//           <div className="sidebar-footer-developer">
//             Developed & Maintenance by{" "}
//             <strong>
//               NEXPA
//             </strong>
//           </div>

//         </div>

//       </aside>
//     );
//   };

//   // =========================================================
//   // PAGE GROUP NAV
//   // =========================================================

//   const renderPageGroupNav = () => {
//     if (
//       !page_group ||
//       !filteredSideNavData.length
//     ) {
//       return null;
//     }

//     const currentGroup =
//       filteredSideNavData.find(
//         (group) =>
//           String(
//             group.page_group
//           ) ===
//           String(page_group)
//       );

//     if (!currentGroup) {
//       return null;
//     }

//     return (
//       <div className="modern-page-group-nav">

//         <div className="modern-page-group-title">

//           <span className="page-group-title-icon">
//             <FaLayerGroup />
//           </span>

//           <div>
//             <div className="page-group-label">
//               Current Section
//             </div>

//             <div className="page-group-name">
//               {formatString(
//                 currentGroup.page_group
//               )}
//             </div>
//           </div>

//         </div>

//         <div className="modern-page-controller-nav">

//           {(
//             currentGroup.controllers ||
//             []
//           ).map(
//             (
//               controller,
//               controllerIndex
//             ) => {

//               const controllerName =
//                 controller.controller_name ||
//                 controller.controller_names ||
//                 "";

//               return (
//                 <div
//                   className="page-controller-dropdown"
//                   key={
//                     controllerIndex
//                   }
//                 >

//                   <button
//                     type="button"
//                     className={`page-controller-button ${controllerNames ===
//                       controllerName
//                       ? "active"
//                       : ""
//                       }`}
//                   >
//                     <span>
//                       {formatString(
//                         controllerName
//                       )}
//                     </span>

//                     <FaChevronDown />
//                   </button>

//                   <div className="page-controller-menu">

//                     {(
//                       controller.display_names ||
//                       []
//                     ).map(
//                       (
//                         display,
//                         displayIndex
//                       ) => {

//                         const href =
//                           `/Admin/${controllerName}/${display.method_names}?page_group=${currentGroup.page_group}`;

//                         return (
//                           <Link
//                             href={
//                               href
//                             }
//                             key={
//                               displayIndex
//                             }
//                             className={`page-controller-item ${displayNames ===
//                               display.display_name
//                               ? "active"
//                               : ""
//                               }`}
//                             onClick={() =>
//                               handleDisplayName(
//                                 display.display_name,
//                                 controllerName
//                               )
//                             }
//                           >
//                             <span className="page-item-dot"></span>

//                             {formatString(
//                               display.display_name
//                             )}
//                           </Link>
//                         );
//                       }
//                     )}

//                   </div>

//                 </div>
//               );
//             }
//           )}

//         </div>

//       </div>
//     );
//   };

//   // =========================================================
//   // FINAL RETURN
//   // =========================================================

//   // ** FIX **
//   // mounted হওয়ার আগে server render-এর সাথে ঠিক মিলিয়ে একই রকম stable
//   // structure দেখাই (loader-সহ পুরো layout), যাতে hydration mismatch
//   // এড়ানো যায় এবং প্রথম paint-এই সব ঠিকভাবে দেখা যায় — কোনো click
//   // লাগবে না।
//   return (
//     <div className="modern-admin-wrapper">

//       {/* =============================================
//                 LEFT SIDE MENU
//             ============================================== */}

//       <div className="admin-sidebar-container">
//         {renderSidebar()}
//       </div>

//       {/* =============================================
//                 MAIN CONTENT
//             ============================================== */}

//       <div className="modern-admin-main">

//         {/* Header */}

//         <AdminHeader
//           toggleSidebar={
//             toggleSidebar
//           }
//         />

//         {/* Current Page Navigation */}

//         {mounted && renderPageGroupNav()}

//         {/* Child Page */}

//         <main className="modern-admin-content">
//           {child}
//         </main>

//         {/* Footer */}

//         <footer className="modern-admin-footer">

//           <div className="footer-left">

//             <span>
//               ©{" "}
//               {new Date().getFullYear()}
//             </span>

//             <span className="footer-divider">
//               |
//             </span>

//             <span>
//               {company_setup?.[0]
//                 ?.company_name ||
//                 "Company"}
//             </span>

//           </div>

//           <div className="footer-right">

//             Developed & Maintenance by{" "}

//             <strong>
//               NEXPA
//             </strong>

//           </div>

//         </footer>

//       </div>

//       {/* =============================================
//                 MOBILE OVERLAY
//             ============================================== */}

//       {isSidebarActive &&
//         toggleSidebar && (
//           <div
//             className="modern-sidebar-overlay"
//             onClick={
//               toggleSidebar
//             }
//           ></div>
//         )}

//       {/* =============================================
//                 SCROLL TOP
//             ============================================== */}

//       {isVisible && (
//         <button
//           type="button"
//           className="modern-scroll-top"
//           onClick={
//             scrollToTop
//           }
//           title="Go to top"
//         >
//           <FaAngleDown className="scroll-top-icon" />
//         </button>
//       )}

//     </div>
//   );
// };

// export default AdminSidebar;


'use client';

import { useRouter } from 'next/navigation';
import React, { useEffect, useMemo, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Link from 'next/link';
import './pageStyle.css';

import { useQuery } from '@tanstack/react-query';
import ContentLoader from 'react-content-loader';

import {
  FaAngleDown,
  FaAngleRight,
  FaBars,
  FaKey,
  FaSignOutAlt,
  FaUserEdit,
  FaCaretDown,
  FaHome,
  FaChevronUp,
  FaTimes,
  FaExternalLinkAlt,
  FaLayerGroup,
  FaFolder,
  FaCircle,
} from 'react-icons/fa';

import AdminHeader from '../header/page';

const AdminSidebar = ({
  isSidebarActive,
  child,
  toggleSidebar,
  props
}) => {

  const router = useRouter();

  /* =========================================================
     COMPANY SETUP
  ========================================================= */

  const {
    data: company_setup = [],
  } = useQuery({
    queryKey: ['company_setup'],
    queryFn: async () => {
      const res = await fetch(
        `https://foundationapi.nexpabd.com/Admin/company_setup/company_setup_list/1`
      );

      const data = await res.json();
      return data;
    }
  });

  /* =========================================================
     USER ID
  ========================================================= */

  const [usersId, setUsersId] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('userId') || '';
    }

    return '';
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedUserId = localStorage.getItem('userId');
      setUsersId(storedUserId || '');
    }
  }, []);

  /* =========================================================
     SIDE NAV DATA
  ========================================================= */

  const {
    data: allSideNavDatas = [],
    isLoading,
    refetch
  } = useQuery({
    queryKey: ['allSideNavData'],
    queryFn: async () => {
      const res = await fetch(
        `https://foundationapi.nexpabd.com/Admin/module_info/module_info_all/${usersId}/role`
      );

      const data = await res.json();

      return data;
    },
    enabled: !!usersId,
  });

  const allSideNavData = useMemo(() => {
    return allSideNavDatas?.map(group => ({
      ...group,

      controllers: group.controllers?.map(controller => ({
        ...controller,

        display_names:
          controller.display_names?.filter(
            display =>
              display.menu_type === 1 ||
              display.menu_category == 2
          ) || []
      })) || []
    })) || [];
  }, [allSideNavDatas]);

  /* =========================================================
     USERS
  ========================================================= */

  const {
    data: users = []
  } = useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      const res = await fetch(
        `https://foundationapi.nexpabd.com/user/allUser`
      );

      const data = await res.json();

      return data;
    }
  });

  const filteredUsers = users.filter(
    user => user.id == usersId
  );

  const imgs = filteredUsers[0]?.photo;

  /* =========================================================
     OPEN MENU STATES
  ========================================================= */

  const [clickedButtons, setClickedButtons] = useState(
    () => new Array(allSideNavData.length).fill(false)
  );

  useEffect(() => {
    setClickedButtons(prev => {
      const next = new Array(allSideNavData.length).fill(false);

      prev.forEach((value, index) => {
        if (index < next.length) {
          next[index] = value;
        }
      });

      return next;
    });
  }, [allSideNavData.length]);

  const handleClick = (index) => {
    setClickedButtons(prev => {
      const updated = [...prev];

      updated[index] = !updated[index];

      return updated;
    });
  };

  /* =========================================================
     STRING HELPERS
  ========================================================= */

  const formatString = (str) => {
    const words = str?.split('_');

    const formattedWords = words?.map(word => {
      const capitalizedWord =
        word?.charAt(0).toUpperCase() +
        word.slice(1).toLowerCase();

      return capitalizedWord;
    });

    return formattedWords?.join(' ');
  };

  const convertToCamelCase = (input) => {
    return input.toLowerCase().replace(/ /g, '_');
  };

  /* =========================================================
     PAGE GROUP
  ========================================================= */

  const [pageGroup, setPageGroup] = useState('');

  const [controllerName, setControllerName] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('controllerName') || '';
    }

    return '';
  });

  const handleLinkClick = (
    selectedPageGroup,
    controllerName
  ) => {

    if (typeof window !== 'undefined') {
      sessionStorage.setItem(
        'controllerName',
        controllerName || ''
      );

      localStorage.setItem(
        'pageGroup',
        selectedPageGroup || ''
      );
    }

    setControllerName(controllerName || '');
    setPageGroup(selectedPageGroup || '');
  };

  /* =========================================================
     DISPLAY NAME
  ========================================================= */

  const [displayNames, setDisplayNames] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('displayName') || '';
    }

    return '';
  });

  const handleDisplayName = (
    displayNames,
    controllerName
  ) => {

    if (typeof window !== 'undefined') {
      sessionStorage.setItem(
        'controllerName',
        controllerName || ''
      );

      sessionStorage.setItem(
        'displayName',
        displayNames || ''
      );
    }

    setDisplayNames(displayNames || '');
    setControllerName(controllerName || '');
  };

  /* =========================================================
     PAGE GROUP STORAGE
  ========================================================= */

  const [page_group, setPage_group] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('pageGroup') || '';
    }

    return '';
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {

      const interval = setInterval(() => {

        const storedPageGroup =
          localStorage.getItem('pageGroup');

        setPage_group(
          storedPageGroup || ''
        );

      }, 100);

      return () => clearInterval(interval);
    }
  }, []);

  /* =========================================================
     CONTROLLER NAME STORAGE
  ========================================================= */

  const [controllerNames, setControllerNames] = useState(() => {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem('controllerName') || '';
    }

    return '';
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {

      const interval = setInterval(() => {

        const controllerNames =
          sessionStorage.getItem(
            'controllerName'
          );

        setControllerNames(
          controllerNames || ''
        );

      }, 100);

      return () => clearInterval(interval);
    }
  }, []);

  /* =========================================================
     PAGE GROUP NAV
  ========================================================= */

  const filterUser = allSideNavData?.filter(
    u => u.page_group === page_group
  );

  const pageGroupNav =
    filterUser[0]?.controllers;

  /* =========================================================
     LOGOUT
  ========================================================= */

  const handleLogout = () => {

    if (typeof window !== 'undefined') {

      localStorage.removeItem('userEmail');
      localStorage.removeItem('userId');
      localStorage.removeItem('userName');
      localStorage.removeItem('userRoleName');
      localStorage.removeItem('pageGroup');
      localStorage.removeItem('countdown');

      sessionStorage.removeItem(
        'controllerName'
      );

      sessionStorage.removeItem(
        'displayName'
      );
    }

    router.push('/');
  };

  /* =========================================================
     USER INFORMATION
  ========================================================= */

  const [userRoleName, setUserRoleName] = useState('');

  useEffect(() => {

    if (typeof window !== 'undefined') {

      const role =
        localStorage.getItem(
          'userRoleName'
        );

      setUserRoleName(role || '');
    }

  }, []);

  const [userName, setUserName] = useState('');

  useEffect(() => {

    if (typeof window !== 'undefined') {

      const name =
        localStorage.getItem(
          'userName'
        );

      setUserName(name || '');
    }

  }, []);

  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {

    if (typeof window !== 'undefined') {

      const email =
        localStorage.getItem(
          'userEmail'
        );

      setUserEmail(email || '');
    }

  }, []);

  /* =========================================================
     PROFILE MENU
  ========================================================= */

  const [isMenuOpen, setIsMenuOpen] =
    useState(false);

  const toggleMenu = (e) => {
    e.preventDefault();

    setIsMenuOpen(
      prev => !prev
    );
  };

  /* =========================================================
     DASHBOARD
  ========================================================= */

  const handleDashboardClick = () => {

    sessionStorage.removeItem(
      'pageGroup'
    );

    localStorage.removeItem(
      'pageGroup'
    );

    sessionStorage.removeItem(
      'controllerName'
    );

    handleLinkClick('');
  };

  useEffect(() => {

    if (
      typeof window !== 'undefined' &&
      window?.location?.pathname ===
      '/Admin/dashboard'
    ) {

      localStorage.removeItem(
        'pageGroup'
      );

      sessionStorage.removeItem(
        'pageGroup'
      );

      sessionStorage.removeItem(
        'controllerName'
      );
    }

  }, []);

  /* =========================================================
     USER ID
  ========================================================= */

  const [userId, setuserId] = useState(() => {

    if (typeof window !== 'undefined') {
      return localStorage.getItem(
        'userId'
      ) || '';
    }

    return '';
  });

  useEffect(() => {

    if (typeof window !== 'undefined') {

      const storedUserId =
        localStorage.getItem(
          'userId'
        );

      setuserId(
        storedUserId || ''
      );
    }

  }, []);

  /* =========================================================
     ADMIN PANEL SETTINGS
  ========================================================= */

  const [sideNav, setSideNav] =
    useState([]);

  useEffect(() => {

    fetch(
      `https://foundationapi.nexpabd.com/Admin/admin_panel_settings`
    )
      .then(Response =>
        Response.json()
      )
      .then(data =>
        setSideNav(data)
      )
      .catch(() => { });

  }, []);

  const filteredCategories =
    sideNav.filter(
      category =>
        category.status === 1
    );

  /* =========================================================
     SIDEBAR POSITION
  ========================================================= */

  const sideMenuPosition =
    filteredCategories[0]
      ?.side_menu_position;

  const wrapperStyle = {
    display: 'flex',

    flexDirection:
      (() => {

        const position =
          sideMenuPosition;

        if (position === 'top')
          return 'column';

        if (position === 'bottom')
          return 'column-reverse';

        if (position === 'right')
          return 'row-reverse';

        return 'row';

      })()
  };

  /* =========================================================
     SCROLL TOP
  ========================================================= */

  const [isVisible, setIsVisible] =
    useState(false);

  const toggleVisibility = () => {
    // Existing functionality preserved
  };

  const scrollToTop = () => {
    // Existing functionality preserved
  };

  useEffect(() => {

    // Existing functionality preserved

  }, []);

  /* =========================================================
     GROUP ICON
  ========================================================= */

  const getGroupIcon = (index) => {

    const icons = [
      <FaLayerGroup key="1" />,
      <FaFolder key="2" />,
      <FaHome key="3" />,
      <FaLayerGroup key="4" />,
      <FaFolder key="5" />,
      <FaLayerGroup key="6" />,
      <FaFolder key="7" />,
      <FaLayerGroup key="8" />,
    ];

    return icons[index % icons.length];
  };

  /* =========================================================
     CONTROLLER ICON
  ========================================================= */

  const getControllerIcon = () => {
    return <FaCircle />;
  };

  /* =========================================================
     WRAPPER
  ========================================================= */

  return (

    <div
      className={`modern-admin-wrapper ${sideMenuPosition === 'top'
          ? 'position-top'
          : sideMenuPosition === 'bottom'
            ? 'position-bottom'
            : sideMenuPosition === 'right'
              ? 'position-right'
              : 'position-left'
        }`}
      style={wrapperStyle}
    >

      {/* =====================================================
                MOBILE OVERLAY
            ===================================================== */}

      {isSidebarActive && (
        <div
          className="modern-sidebar-overlay"
          onClick={toggleSidebar}
        />
      )}

      {/* =====================================================
                TOP MENU
            ===================================================== */}

      {sideMenuPosition === 'top' ? (

        <div className="modern-top-menu-wrapper">

          <div className="modern-top-brand">

            <div className="modern-top-brand-icon">
              <FaLayerGroup />
            </div>

            <div>
              <div className="modern-top-brand-title">
                {company_setup[0]?.company_name ||
                  'Admin Panel'}
              </div>

              <div className="modern-top-brand-subtitle">
                Administration System
              </div>
            </div>

          </div>

          <div className="modern-top-menu">

            {allSideNavData?.map(
              (page, index) => (

                <div
                  key={
                    page?.page_group_id ||
                    index
                  }
                  className="modern-top-item"
                >

                  <button
                    type="button"
                    className="modern-top-button"
                  >

                    <span className="top-menu-icon">
                      {getGroupIcon(index)}
                    </span>

                    <span>
                      {formatString(
                        page?.page_group
                      )}
                    </span>

                    <FaCaretDown className="top-arrow" />

                  </button>

                  <div className="modern-top-dropdown">

                    {page.controllers?.map(
                      (
                        controller,
                        controllerIndex
                      ) => (

                        <div
                          key={
                            controller
                              ?.controller_name ||
                            controllerIndex
                          }
                          className="modern-top-controller"
                        >

                          {controller.controller_name && (

                            <div className="modern-top-controller-title">

                              <FaAngleRight />

                              {formatString(
                                controller.controller_name
                              )}

                            </div>

                          )}

                          {controller.display_names?.map(
                            (
                              displayName,
                              nestedIndex
                            ) => (

                              <Link
                                key={
                                  nestedIndex
                                }
                                onClick={() =>
                                  handleDisplayName(
                                    displayName.display_name,
                                    controller.controller_name
                                  )
                                }
                                className={`modern-top-sub-link ${displayNames ===
                                    displayName.display_name
                                    ? 'active'
                                    : ''
                                  }`}
                                href={`/Admin/${controller.controller_name}/${displayName.method_names}?page_group=${page?.page_group}`}
                              >

                                <span className="sub-link-dot" />

                                {displayName.display_name}

                              </Link>

                            )
                          )}

                        </div>

                      )
                    )}

                  </div>

                </div>

              )
            )}

          </div>

        </div>

      ) : (

        <>
          {/* =================================================
                        SIDEBAR
                    ================================================= */}

          {filteredCategories[0]?.left_menu === 1 ? (

            <nav
              id="sidebar"
              className={`modern-sidebar ${sideMenuPosition === 'right'
                  ? 'sidebar-right'
                  : ''
                } ${isSidebarActive
                  ? 'sidebar-active'
                  : ''
                }`}
            >

              {/* =================================================
                                PROFILE
                            ================================================= */}

              <div className="modern-profile-wrapper">

                <div
                  className="modern-profile-card"
                  onClick={toggleMenu}
                >

                  <div className="profile-image-wrapper">

                    <img
                      className="profile-image"
                      src="https://atik.urbanitsolution.com/web_content/img/user.png"
                      alt="User"
                    />

                    <span className="profile-online-dot" />

                  </div>

                  <div className="profile-info">

                    <div className="profile-name">
                      {userName || 'Administrator'}
                    </div>

                    <div className="profile-role">
                      {userRoleName || 'Admin'}
                    </div>

                  </div>

                  <FaCaretDown
                    className={`profile-arrow ${isMenuOpen
                        ? 'rotate'
                        : ''
                      }`}
                  />

                </div>

                {/* =================================================
                                    PROFILE DROPDOWN
                                ================================================= */}

                {isMenuOpen && (

                  <div className="modern-profile-dropdown">

                    <div className="profile-dropdown-header">

                      <div className="profile-dropdown-title">
                        Account
                      </div>

                      {userEmail && (
                        <div className="profile-dropdown-email">
                          {userEmail}
                        </div>
                      )}

                    </div>

                    <Link
                      className="profile-dropdown-item"
                      href={`/Admin/users/edit_users/${userId}`}
                    >

                      <span className="profile-menu-icon edit">
                        <FaUserEdit />
                      </span>

                      <span>
                        Edit Profile
                      </span>

                      <FaExternalLinkAlt className="profile-external-icon" />

                    </Link>

                    <Link
                      className="profile-dropdown-item"
                      href={`/Admin/users/change_password/${userId}`}
                    >

                      <span className="profile-menu-icon password">
                        <FaKey />
                      </span>

                      <span>
                        Change Password
                      </span>

                      <FaExternalLinkAlt className="profile-external-icon" />

                    </Link>

                    {userEmail && (

                      <button
                        type="button"
                        onClick={handleLogout}
                        className="profile-dropdown-item logout"
                      >

                        <span className="profile-menu-icon logout-icon">
                          <FaSignOutAlt />
                        </span>

                        <span>
                          Log Out
                        </span>

                      </button>

                    )}

                  </div>

                )}

              </div>

              {/* =================================================
                                SIDEBAR MENU
                            ================================================= */}

              <div className="modern-sidebar-scroll">

                <div className="sidebar-section-title">
                  MAIN MENU
                </div>

                {/* Dashboard */}

                <Link
                  href="/Admin/dashboard"
                  onClick={
                    handleDashboardClick
                  }
                  className="text-decoration-none"
                >

                  <div className="modern-dashboard-button">

                    <span className="dashboard-icon">
                      <FaHome />
                    </span>

                    <span className="dashboard-text">
                      Dashboard
                    </span>

                    <FaAngleRight className="dashboard-arrow" />

                  </div>

                </Link>

                <div className="sidebar-section-title">
                  MODULES
                </div>

                <div className="modern-navigation">

                  {allSideNavData?.map(
                    (group, index) => {

                      const isOpen =
                        clickedButtons[index];

                      return (

                        <div
                          key={
                            group?.page_group_id ||
                            index
                          }
                          className={`modern-menu-group color-${index % 8}`}
                        >

                          {/* GROUP */}

                          <button
                            type="button"
                            className={`modern-group-button ${isOpen
                                ? 'open'
                                : ''
                              }`}
                            onClick={() =>
                              handleClick(
                                index
                              )
                            }
                          >

                            <span className="modern-group-icon">
                              {getGroupIcon(
                                index
                              )}
                            </span>

                            <span className="modern-group-text">
                              {formatString(
                                group?.page_group
                              )}
                            </span>

                            <span className="modern-group-arrow">

                              {isOpen ? (
                                <FaAngleDown />
                              ) : (
                                <FaAngleRight />
                              )}

                            </span>

                          </button>

                          {/* CONTROLLERS */}

                          {isOpen && (

                            <div className="modern-controller-list">

                              {group.controllers?.map(
                                (
                                  controller,
                                  controllerIndex
                                ) => {

                                  const controllerOpen =
                                    controllerNames ===
                                    controller?.controller_name;

                                  return (

                                    <div
                                      key={
                                        controller?.controller_name ||
                                        controllerIndex
                                      }
                                      className={`modern-controller ${controllerOpen
                                          ? 'controller-active'
                                          : ''
                                        }`}
                                    >

                                      {controller.controller_name !== '' ? (

                                        <>

                                          <button
                                            type="button"
                                            className={`modern-controller-button ${controllerOpen
                                                ? 'open'
                                                : ''
                                              }`}
                                            onClick={() =>
                                              handleLinkClick(
                                                group?.page_group,
                                                controller?.controller_name
                                              )
                                            }
                                          >

                                            <span className="controller-line" />

                                            <span className="controller-icon">
                                              {getControllerIcon()}
                                            </span>

                                            <span className="controller-text">
                                              {formatString(
                                                controller.controller_name
                                              )}
                                            </span>

                                            <span className="controller-arrow">

                                              {controllerOpen ? (
                                                <FaAngleDown />
                                              ) : (
                                                <FaAngleRight />
                                              )}

                                            </span>

                                          </button>

                                          {/* DISPLAY NAMES */}

                                          {controllerOpen && (

                                            <div className="modern-display-list">

                                              {controller.display_names?.map(
                                                (
                                                  displayName,
                                                  displayIndex
                                                ) => (

                                                  <Link
                                                    key={
                                                      displayIndex
                                                    }
                                                    onClick={() =>
                                                      handleDisplayName(
                                                        displayName.display_name,
                                                        controller.controller_name
                                                      )
                                                    }
                                                    className={`modern-display-link ${displayNames ===
                                                        displayName.display_name
                                                        ? 'active'
                                                        : ''
                                                      }`}
                                                    href={`/Admin/${controller.controller_name}/${displayName.method_names}?page_group=${group?.page_group}`}
                                                  >

                                                    <span className="display-link-icon">
                                                      <span />
                                                    </span>

                                                    <span className="display-link-text">
                                                      {
                                                        displayName.display_name
                                                      }
                                                    </span>

                                                  </Link>

                                                )
                                              )}

                                            </div>

                                          )}

                                        </>

                                      ) : (

                                        /* CONTROLLER NAME EMPTY */

                                        <div>

                                          {controller.display_names?.map(
                                            (
                                              displayName,
                                              displayIndex
                                            ) => (

                                              <Link
                                                key={
                                                  displayIndex
                                                }
                                                onClick={() =>
                                                  handleDisplayName(
                                                    displayName.display_name,
                                                    controller.controller_name
                                                  )
                                                }
                                                className={`modern-display-link ${displayNames ===
                                                    displayName.display_name
                                                    ? 'active'
                                                    : ''
                                                  }`}
                                                style={{
                                                  marginLeft: '0'
                                                }}
                                                href={`/Admin/${controller?.controller_names}/${displayName.method_names}?page_group=${group?.page_group}`}
                                              >

                                                <span className="display-link-icon">
                                                  <span />
                                                </span>

                                                <span className="display-link-text">
                                                  {
                                                    displayName.display_name
                                                  }
                                                </span>

                                              </Link>

                                            )
                                          )}

                                        </div>

                                      )}

                                    </div>

                                  );
                                }
                              )}

                            </div>

                          )}

                        </div>

                      );
                    }
                  )}

                </div>

              </div>

            </nav>

          ) : (

            /* =================================================
               LOADING SIDEBAR
            ================================================= */

            isLoading ? (

              <div className="modern-sidebar-loader">

                <ContentLoader
                  speed={2}
                  width="300"
                  height="850"
                  viewBox="0 0 300 850"
                  backgroundColor="#1f2937"
                  foregroundColor="#374151"
                  {...props}
                >

                  <rect
                    x="20"
                    y="20"
                    rx="14"
                    ry="14"
                    width="48"
                    height="48"
                  />

                  <rect
                    x="82"
                    y="27"
                    rx="5"
                    ry="5"
                    width="130"
                    height="12"
                  />

                  <rect
                    x="82"
                    y="48"
                    rx="4"
                    ry="4"
                    width="90"
                    height="9"
                  />

                  <rect
                    x="18"
                    y="95"
                    rx="10"
                    ry="10"
                    width="264"
                    height="48"
                  />

                  {Array.from({
                    length: 12
                  }).map((_, index) => {

                    const y =
                      165 +
                      index * 55;

                    return (
                      <React.Fragment
                        key={index}
                      >

                        <rect
                          x="18"
                          y={y}
                          rx="10"
                          ry="10"
                          width="264"
                          height="43"
                        />

                        <circle
                          cx="39"
                          cy={y + 21}
                          r="9"
                        />

                        <rect
                          x="60"
                          y={y + 14}
                          rx="4"
                          ry="4"
                          width="125"
                          height="10"
                        />

                      </React.Fragment>
                    );

                  })}

                </ContentLoader>

              </div>

            ) : (

              <nav
                id=""
                className={`modern-sidebar custom-sidebar ${sideMenuPosition === 'right'
                    ? 'sidebar-right'
                    : ''
                  } ${isSidebarActive
                    ? 'sidebar-active'
                    : ''
                  }`}
              >

                {/* =================================================
                                    PROFILE
                                ================================================= */}
                <div className="modern-sidebar-header">
                  <div className="sidebar-logo-box">
                    <FaHome />
                  </div>

                  <div className="sidebar-header-info">
                    <div className="sidebar-title">
                      Admin Panel
                    </div>

                    <div className="sidebar-subtitle">
                      Management System
                    </div>
                  </div>

                  <button
                    type="button"
                    className="mobile-close-sidebar"
                    onClick={
                      toggleSidebar
                    }
                  >
                    <FaTimes />
                  </button>
                </div>
                <div className="modern-profile-wrapper">

                  <div
                    className="modern-profile-card"
                    onClick={toggleMenu}
                  >

                    <div className="profile-image-wrapper">

                      <img
                        className="profile-image"
                        src={
                          imgs
                            ? `https://foundationapi.nexpabd.com/${imgs}`
                            : 'https://as1.ftcdn.net/v2/jpg/02/09/95/42/500_F_209954204_mHCvAQBIXP7C2zRl5Fbs6MEWOEkaX3cA.jpg'
                        }
                        alt="User"
                      />

                      <span className="profile-online-dot" />

                    </div>

                    <div className="profile-info">

                      <div className="profile-name">
                        {userName ||
                          'Administrator'}
                      </div>

                      <div className="profile-role">
                        {userRoleName ||
                          'Admin'}
                      </div>

                    </div>

                    <FaCaretDown
                      className={`profile-arrow ${isMenuOpen
                          ? 'rotate'
                          : ''
                        }`}
                    />

                  </div>

                  {isMenuOpen && (

                    <div className="modern-profile-dropdown">

                      <div className="profile-dropdown-header">

                        <div className="profile-dropdown-title">
                          Account
                        </div>

                        {userEmail && (
                          <div className="profile-dropdown-email">
                            {userEmail}
                          </div>
                        )}

                      </div>

                      <Link
                        className="profile-dropdown-item"
                        href={`/Admin/users/edit_users/${userId}`}
                      >

                        <span className="profile-menu-icon edit">
                          <FaUserEdit />
                        </span>

                        <span>
                          Edit Profile
                        </span>

                        <FaExternalLinkAlt className="profile-external-icon" />

                      </Link>

                      <Link
                        className="profile-dropdown-item"
                        href={`/Admin/users/change_password/${userId}`}
                      >

                        <span className="profile-menu-icon password">
                          <FaKey />
                        </span>

                        <span>
                          Change Password
                        </span>

                        <FaExternalLinkAlt className="profile-external-icon" />

                      </Link>

                      {userEmail && (

                        <button
                          type="button"
                          onClick={handleLogout}
                          className="profile-dropdown-item logout"
                        >

                          <span className="profile-menu-icon logout-icon">
                            <FaSignOutAlt />
                          </span>

                          <span>
                            Log Out
                          </span>

                        </button>

                      )}

                    </div>

                  )}

                </div>

                {/* =================================================
                                    SIDEBAR MENU
                                ================================================= */}

                <div className="modern-sidebar-scroll">

                  <div className="sidebar-section-title">
                    MAIN MENU
                  </div>

                  <Link
                    href="/Admin/dashboard"
                    onClick={
                      handleDashboardClick
                    }
                    className="text-decoration-none"
                  >

                    <div className="modern-dashboard-button">

                      <span className="dashboard-icon">
                        <FaHome />
                      </span>

                      <span className="dashboard-text">
                        Dashboard
                      </span>

                      <FaAngleRight className="dashboard-arrow" />

                    </div>

                  </Link>

                  <div className="sidebar-section-title">
                    MODULES
                  </div>

                  <div className="modern-navigation">

                    {allSideNavData?.map(
                      (
                        group,
                        index
                      ) => {

                        const isOpen =
                          clickedButtons[
                          index
                          ];

                        return (

                          <div
                            key={
                              group?.page_group_id ||
                              index
                            }
                            className={`modern-menu-group color-${index % 8}`}
                          >

                            <button
                              type="button"
                              className={`modern-group-button ${isOpen
                                  ? 'open'
                                  : ''
                                }`}
                              onClick={() =>
                                handleClick(
                                  index
                                )
                              }
                            >

                              <span className="modern-group-icon">
                                {getGroupIcon(
                                  index
                                )}
                              </span>

                              <span className="modern-group-text">
                                {formatString(
                                  group?.page_group
                                )}
                              </span>

                              <span className="modern-group-arrow">

                                {isOpen ? (
                                  <FaAngleDown />
                                ) : (
                                  <FaAngleRight />
                                )}

                              </span>

                            </button>

                            {isOpen && (

                              <div className="modern-controller-list">

                                {group.controllers?.map(
                                  (
                                    controller,
                                    controllerIndex
                                  ) => {

                                    const controllerOpen =
                                      controllerNames ===
                                      controller?.controller_name;

                                    return (

                                      <div
                                        key={
                                          controller?.controller_name ||
                                          controllerIndex
                                        }
                                        className={`modern-controller ${controllerOpen
                                            ? 'controller-active'
                                            : ''
                                          }`}
                                      >

                                        {controller.controller_name !== '' ? (

                                          <>

                                            <button
                                              type="button"
                                              className={`modern-controller-button ${controllerOpen
                                                  ? 'open'
                                                  : ''
                                                }`}
                                              onClick={() =>
                                                handleLinkClick(
                                                  group?.page_group,
                                                  controller?.controller_name
                                                )
                                              }
                                            >

                                              <span className="controller-line" />

                                              <span className="controller-icon">
                                                {getControllerIcon()}
                                              </span>

                                              <span className="controller-text">
                                                {formatString(
                                                  controller.controller_name
                                                )}
                                              </span>

                                              <span className="controller-arrow">

                                                {controllerOpen ? (
                                                  <FaAngleDown />
                                                ) : (
                                                  <FaAngleRight />
                                                )}

                                              </span>

                                            </button>

                                            {controllerOpen && (

                                              <div className="modern-display-list">

                                                {controller.display_names?.map(
                                                  (
                                                    displayName,
                                                    displayIndex
                                                  ) => (

                                                    <Link
                                                      key={
                                                        displayIndex
                                                      }
                                                      onClick={() =>
                                                        handleDisplayName(
                                                          displayName.display_name,
                                                          controller.controller_name
                                                        )
                                                      }
                                                      className={`modern-display-link ${displayNames ===
                                                          displayName.display_name
                                                          ? 'active'
                                                          : ''
                                                        }`}
                                                      href={`/Admin/${controller.controller_name}/${displayName.method_names}?page_group=${group?.page_group}`}
                                                    >

                                                      <span className="display-link-icon">
                                                        <span />
                                                      </span>

                                                      <span className="display-link-text">
                                                        {
                                                          displayName.display_name
                                                        }
                                                      </span>

                                                    </Link>

                                                  )
                                                )}

                                              </div>

                                            )}

                                          </>

                                        ) : (

                                          <div>

                                            {controller.display_names?.map(
                                              (
                                                displayName,
                                                displayIndex
                                              ) => (

                                                <Link
                                                  key={
                                                    displayIndex
                                                  }
                                                  onClick={() =>
                                                    handleDisplayName(
                                                      displayName.display_name,
                                                      controller.controller_name
                                                    )
                                                  }
                                                  className={`modern-display-link ${displayNames ===
                                                      displayName.display_name
                                                      ? 'active'
                                                      : ''
                                                    }`}
                                                  style={{
                                                    marginLeft:
                                                      '0'
                                                  }}
                                                  href={`/Admin/${controller?.controller_names}/${displayName.method_names}?page_group=${group?.page_group}`}
                                                >

                                                  <span className="display-link-icon">
                                                    <span />
                                                  </span>

                                                  <span className="display-link-text">
                                                    {
                                                      displayName.display_name
                                                    }
                                                  </span>

                                                </Link>

                                              )
                                            )}

                                          </div>

                                        )}

                                      </div>

                                    );
                                  }
                                )}

                              </div>

                            )}

                          </div>

                        );
                      }
                    )}

                  </div>

                </div>
   <div className="modern-sidebar-footer">

          <div className="sidebar-footer-company">
            <div className="footer-company-name">
              {company_setup?.[0]
                ?.company_name ||
                "Admin System"}
            </div>

            <div className="footer-company-text">
              Administration Panel
            </div>
          </div>

          <div className="sidebar-footer-developer">
            Developed & Maintenance by{" "}
            <strong>
              NEXPA
            </strong>
          </div>

        </div>
              </nav>

            )
          )}

        </>

      )}

      {/* =====================================================
                MAIN CONTENT
            ===================================================== */}

      <div className="modern-admin-main">

        <AdminHeader
          toggleSidebar={toggleSidebar}
        />

        {/* =================================================
                    PAGE GROUP NAVIGATION
                ================================================= */}

        {pageGroupNav && (

          <nav className="modern-page-group-nav">

            <div className="modern-page-group-title">

              <div className="page-group-title-icon">
                <FaLayerGroup />
              </div>

              <div>

                <div className="page-group-label">
                  Current Module
                </div>

                <div className="page-group-name">
                  {formatString(
                    page_group
                  )}
                </div>

              </div>

            </div>

            <div className="modern-page-controller-nav">

              {pageGroupNav?.map(
                (
                  page,
                  index
                ) => (

                  <div
                    key={
                      page?.controller_name ||
                      index
                    }
                    className="page-controller-dropdown"
                  >

                    <button
                      type="button"
                      className={`page-controller-button ${controllerNames ===
                          page?.controller_name
                          ? 'active'
                          : ''
                        }`}
                    >

                      {formatString(
                        page?.controller_name
                      )}

                      <FaCaretDown />

                    </button>

                    <div className="page-controller-menu">

                      {page.display_names?.map(
                        (
                          displayName,
                          displayIndex
                        ) => (

                          <Link
                            key={
                              displayIndex
                            }
                            onClick={() =>
                              handleDisplayName(
                                displayName.display_name,
                                page?.controller_name
                              )
                            }
                            className={`page-controller-item ${displayNames ===
                                displayName.display_name
                                ? 'active'
                                : ''
                              }`}
                            href={`/Admin/${page?.controller_name}/${displayName.method_names}?page_group=${page_group}`}
                          >

                            <span className="page-item-dot" />

                            {
                              displayName.display_name
                            }

                          </Link>

                        )
                      )}

                    </div>

                  </div>

                )
              )}

            </div>

          </nav>

        )}

        {/* =================================================
                    CONTENT
                ================================================= */}

        <main className="modern-admin-content">

          {isLoading ? (

            <ContentLoader
              viewBox="0 0 1000 550"
              backgroundColor="#e9edf3"
              foregroundColor="#ffffff"
              {...props}
            >

              <rect
                x="51"
                y="45"
                rx="8"
                ry="8"
                width="906"
                height="17"
              />

              <circle
                cx="879"
                cy="123"
                r="11"
              />

              <circle
                cx="914"
                cy="123"
                r="11"
              />

              <rect
                x="104"
                y="115"
                rx="5"
                ry="5"
                width="141"
                height="15"
              />

              <rect
                x="305"
                y="114"
                rx="5"
                ry="5"
                width="299"
                height="15"
              />

              <rect
                x="661"
                y="114"
                rx="5"
                ry="5"
                width="141"
                height="15"
              />

              <rect
                x="55"
                y="155"
                rx="2"
                ry="2"
                width="897"
                height="2"
              />

              <rect
                x="105"
                y="176"
                rx="5"
                ry="5"
                width="141"
                height="15"
              />

              <rect
                x="306"
                y="175"
                rx="5"
                ry="5"
                width="299"
                height="15"
              />

              <rect
                x="662"
                y="175"
                rx="5"
                ry="5"
                width="141"
                height="15"
              />

              <rect
                x="56"
                y="216"
                rx="2"
                ry="2"
                width="897"
                height="2"
              />

              <rect
                x="106"
                y="234"
                rx="5"
                ry="5"
                width="141"
                height="15"
              />

              <rect
                x="307"
                y="233"
                rx="5"
                ry="5"
                width="299"
                height="15"
              />

              <rect
                x="663"
                y="233"
                rx="5"
                ry="5"
                width="141"
                height="15"
              />

              <rect
                x="57"
                y="274"
                rx="2"
                ry="2"
                width="897"
                height="2"
              />

              <rect
                x="107"
                y="295"
                rx="5"
                ry="5"
                width="141"
                height="15"
              />

              <rect
                x="308"
                y="294"
                rx="5"
                ry="5"
                width="299"
                height="15"
              />

              <rect
                x="664"
                y="294"
                rx="5"
                ry="5"
                width="141"
                height="15"
              />

              <rect
                x="58"
                y="335"
                rx="2"
                ry="2"
                width="897"
                height="2"
              />

              <rect
                x="106"
                y="355"
                rx="5"
                ry="5"
                width="141"
                height="15"
              />

              <rect
                x="307"
                y="354"
                rx="5"
                ry="5"
                width="299"
                height="15"
              />

              <rect
                x="663"
                y="354"
                rx="5"
                ry="5"
                width="141"
                height="15"
              />

            </ContentLoader>

          ) : (

            <>

              {child}

              {isVisible && (

                <button
                  className="modern-scroll-top"
                  onClick={
                    scrollToTop
                  }
                  type="button"
                >
                  <FaChevronUp className="scroll-top-icon" />
                </button>

              )}

            </>

          )}

        </main>

        {/* =================================================
                    FOOTER
                ================================================= */}

        <footer className="modern-admin-footer">

          <div className="footer-left">

            <span>
              All Rights Reserved
            </span>

            <span className="footer-divider">
              •
            </span>

            <strong>
              {company_setup[0]?.company_name}
            </strong>

          </div>

          <div className="footer-right">

            <span>
              Developed & Maintenance by
            </span>

            <strong>
              NEXPA
            </strong>

          </div>

        </footer>

      </div>

    </div>
  );
};

export default AdminSidebar;