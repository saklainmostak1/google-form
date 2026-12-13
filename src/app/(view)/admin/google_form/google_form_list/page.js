
// 'use client';

// import { useSearchParams } from 'next/navigation';
// export const dynamic = 'force-dynamic';

// import { faSpinner } from '@fortawesome/free-solid-svg-icons';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { useQuery } from '@tanstack/react-query';
// import axios from 'axios';
// import Link from 'next/link';
// import React, { useEffect, useState } from 'react';
// import { DatePicker } from 'rsuite';

// const API_URL = 'https://foundationapi.nexpabd.com';

// const GoogleFormList = () => {

//     // =========================================================
//     // Search States
//     // =========================================================

//     const [name, setName] = useState('');
//     const [whatsapp, setWhatsapp] = useState('');
//     const [category, setCategory] = useState('');
//     const [fromDate, setFromDate] = useState('');
//     const [toDate, setToDate] = useState('');

//     const [searchResults, setSearchResults] = useState([]);
//     const [isSearch, setIsSearch] = useState(false);

//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState(null);
//     const [errorr, setErrorr] = useState(null);

//     const [message, setMessage] = useState('');

//     // =========================================================
//     // Search Params
//     // =========================================================

//     const searchParams = useSearchParams();

//     const activePage =
//         parseInt(searchParams.get('page')) || 1;

//     const dataPerPage = 20;

//     // =========================================================
//     // Local Storage
//     // =========================================================

//     const [page_group, setPage_group] = useState('');

//     const [userId, setUserId] = useState('');

//     useEffect(() => {

//         if (typeof window !== 'undefined') {

//             const storedPageGroup =
//                 localStorage.getItem('pageGroup') || '';

//             const storedUserId =
//                 localStorage.getItem('userId') || '';

//             setPage_group(storedPageGroup);
//             setUserId(storedUserId);
//         }

//     }, []);

//     // =========================================================
//     // Services List
//     // Category Dropdown
//     // =========================================================

//     const {
//         data: serviceList = [],
//         isLoading: serviceLoading
//     } = useQuery({

//         queryKey: ['googleFormServiceList'],

//         queryFn: async () => {

//             const response = await fetch(
//                 `${API_URL}/Admin/services/services_list`
//             );

//             if (!response.ok) {
//                 throw new Error('Failed to load services');
//             }

//             return await response.json();
//         }

//     });

//     // =========================================================
//     // Module Information
//     // =========================================================

//     const {
//         data: moduleInfo = []
//     } = useQuery({

//         queryKey: ['googleFormModuleInfo', userId],

//         enabled: !!userId,

//         queryFn: async () => {

//             const response = await fetch(
//                 `${API_URL}/admin/module_info/module_info_all/${userId}`
//             );

//             if (!response.ok) {
//                 throw new Error('Failed to load module information');
//             }

//             return await response.json();
//         }

//     });

//     // =========================================================
//     // Permission Buttons
//     // =========================================================

//     const googleFormModuleInfo =
//         moduleInfo.filter(
//             moduleI =>
//                 moduleI.controller_name === 'google_form'
//         );

//     const filteredBtnIconEdit =
//         googleFormModuleInfo.filter(
//             btn => btn.method_sort === 3
//         );

//     const filteredBtnIconDelete =
//         googleFormModuleInfo.filter(
//             btn => btn.method_sort === 5
//         );

//     const filteredBtnIconCreate =
//         googleFormModuleInfo.filter(
//             btn => btn.method_sort === 1
//         );

//     // =========================================================
//     // Pagination Data
//     // =========================================================

//     const {
//         data: allGoogleFormData = [],
//         isLoading: allDataLoading,
//         refetch
//     } = useQuery({

//         queryKey: ['googleFormAllData'],

//         queryFn: async () => {

//             const response = await fetch(
//                 `${API_URL}/Admin/google_form/google_form_list`
//             );

//             if (!response.ok) {
//                 throw new Error(
//                     'Failed to load Google Form data'
//                 );
//             }

//             return await response.json();
//         }

//     });

//     // =========================================================
//     // Total Data
//     // =========================================================

//     const totalData =
//         Array.isArray(allGoogleFormData)
//             ? allGoogleFormData.length
//             : 0;

//     const totalPages =
//         Math.ceil(totalData / dataPerPage);

//     // =========================================================
//     // Page Numbers
//     // =========================================================

//     const currentPage = activePage;

//     const pageNumber = [];

//     for (
//         let index = currentPage - 2;
//         index <= currentPage + 2;
//         index++
//     ) {

//         if (index < 1) {
//             continue;
//         }

//         if (index > totalPages) {
//             break;
//         }

//         pageNumber.push(index);
//     }

//     // =========================================================
//     // Pagination Data
//     // =========================================================

//     const [pageUsers, setPageUsers] = useState([]);

//     const category_list = async () => {

//         try {

//             const url =
//                 `${API_URL}/Admin/google_form/google_form_list_paigination/${currentPage}/${dataPerPage}`;

//             const response = await fetch(url);

//             if (!response.ok) {
//                 throw new Error(
//                     'Failed to load pagination data'
//                 );
//             }

//             const data = await response.json();

//             setPageUsers(
//                 Array.isArray(data) ? data : []
//             );

//         } catch (error) {

//             console.error(
//                 'Pagination Error:',
//                 error
//             );

//             setPageUsers([]);

//         }

//     };

//     useEffect(() => {

//         if (!isSearch) {
//             category_list();
//         }

//     }, [currentPage, isSearch]);

//     // =========================================================
//     // Message From Session Storage
//     // =========================================================

//     useEffect(() => {

//         if (
//             typeof window !== 'undefined'
//         ) {

//             const storedMessage =
//                 sessionStorage.getItem('message');

//             if (storedMessage) {

//                 setMessage(storedMessage);

//                 sessionStorage.removeItem(
//                     'message'
//                 );

//             }

//         }

//     }, []);

//     // =========================================================
//     // Date Format
//     // =========================================================

//     const formatToMySQL = (date) => {

//         if (!date) {
//             return '';
//         }

//         const year =
//             date.getFullYear();

//         const month =
//             String(
//                 date.getMonth() + 1
//             ).padStart(2, '0');

//         const day =
//             String(
//                 date.getDate()
//             ).padStart(2, '0');

//         return `${year}-${month}-${day}`;
//     };

//     // =========================================================
//     // From Date
//     // =========================================================

//     const handleFromDateChange = (value) => {

//         if (value) {

//             setFromDate(
//                 formatToMySQL(value)
//             );

//         } else {

//             setFromDate('');

//         }

//     };

//     // =========================================================
//     // To Date
//     // =========================================================

//     const handleToDateChange = (value) => {

//         if (value) {

//             setToDate(
//                 formatToMySQL(value)
//             );

//         } else {

//             setToDate('');

//         }

//     };

//     // =========================================================
//     // Search
//     // =========================================================

//     const google_form_search = async () => {

//         try {

//             setLoading(true);
//             setError(null);
//             setIsSearch(true);

//             const response =
//                 await axios.post(
//                     `${API_URL}/Admin/google_form/google_form_search`,
//                     {
//                         name,
//                         whatsapp,
//                         category,
//                         fromDate,
//                         toDate
//                     }
//                 );

//             const results =
//                 response?.data?.results || [];

//             setSearchResults(results);

//             if (results.length === 0) {

//                 alert(
//                     'Nothing found!'
//                 );

//             }

//         } catch (error) {

//             console.error(
//                 'Search Error:',
//                 error
//             );

//             setError(
//                 'An error occurred during search.'
//             );

//             setSearchResults([]);

//         } finally {

//             setLoading(false);

//         }

//     };

//     // =========================================================
//     // Clear Search
//     // =========================================================

//     const clearSearch = () => {

//         setName('');
//         setWhatsapp('');
//         setCategory('');
//         setFromDate('');
//         setToDate('');

//         setSearchResults([]);
//         setIsSearch(false);
//         setError(null);

//     };

//     // =========================================================
//     // Delete
//     // =========================================================

//     const google_form_delete = async (id) => {

//         const proceed =
//             window.confirm(
//                 'Are you sure you want to delete this data?'
//             );

//         if (!proceed) {
//             return;
//         }

//         try {

//             setLoading(true);

//             const response =
//                 await fetch(
//                     `${API_URL}/Admin/google_form/google_form_delete/${id}`,
//                     {
//                         method: 'DELETE'
//                     }
//                 );

//             const data =
//                 await response.json();

//             if (response.ok) {

//                 alert(
//                     data?.message ||
//                     'Data deleted successfully'
//                 );

//                 if (isSearch) {

//                     google_form_search();

//                 } else {

//                     await refetch();

//                     await category_list();

//                 }

//             } else {

//                 alert(
//                     data?.message ||
//                     'Data already running. You cannot delete this item.'
//                 );

//             }

//         } catch (error) {

//             console.error(
//                 'Delete Error:',
//                 error
//             );

//             alert(
//                 'An error occurred while deleting the data.'
//             );

//         } finally {

//             setLoading(false);

//         }

//     };

//     // =========================================================
//     // PDF Download
//     // =========================================================

//     const google_form_pdf_download = async () => {

//         try {

//             setLoading(true);

//             let results = [];

//             if (isSearch) {

//                 results =
//                     searchResults || [];

//             } else {

//                 const response =
//                     await axios.post(
//                         `${API_URL}/Admin/google_form/google_form_search`,
//                         {
//                             name: '',
//                             whatsapp: '',
//                             category: '',
//                             fromDate: '',
//                             toDate: ''
//                         }
//                     );

//                 results =
//                     response?.data?.results || [];

//             }

//             if (results.length === 0) {

//                 alert(
//                     'Nothing found to print!'
//                 );

//                 return;

//             }

//             const response =
//                 await fetch(
//                     `${API_URL}/Admin/google_form/google_form_pdf`,
//                     {
//                         method: 'POST',

//                         headers: {
//                             'Content-Type':
//                                 'application/json'
//                         },

//                         body: JSON.stringify({
//                             searchResults: results,
//                             selectedPrintSize: 'A4',
//                             orientation: 'landscape',
//                             fontSize: '9px',
//                             CompanySetup: []
//                         })

//                     }
//                 );

//             if (!response.ok) {

//                 throw new Error(
//                     'Error generating PDF'
//                 );

//             }

//             const blob =
//                 await response.blob();

//             const url =
//                 window.URL.createObjectURL(
//                     blob
//                 );

//             const a =
//                 document.createElement('a');

//             a.href = url;

//             a.download =
//                 'google_form_list.pdf';

//             document.body.appendChild(a);

//             a.click();

//             a.remove();

//             window.URL.revokeObjectURL(url);

//         } catch (error) {

//             console.error(
//                 'PDF Error:',
//                 error
//             );

//             setErrorr(
//                 error.message
//             );

//         } finally {

//             setLoading(false);

//         }

//     };

//     // =========================================================
//     // Print
//     // =========================================================

//     const google_form_print = async () => {

//         try {

//             setLoading(true);

//             let results = [];

//             if (isSearch) {

//                 results =
//                     searchResults || [];

//             } else {

//                 const response =
//                     await axios.post(
//                         `${API_URL}/Admin/google_form/google_form_search`,
//                         {
//                             name: '',
//                             whatsapp: '',
//                             category: '',
//                             fromDate: '',
//                             toDate: ''
//                         }
//                     );

//                 results =
//                     response?.data?.results || [];

//             }

//             if (results.length === 0) {

//                 alert(
//                     'Nothing found to print!'
//                 );

//                 return;

//             }

//             const printWindow =
//                 window.open(
//                     '',
//                     '_blank'
//                 );

//             if (!printWindow) {

//                 alert(
//                     'Please allow popup window for printing.'
//                 );

//                 return;

//             }

//             const response =
//                 await fetch(
//                     `${API_URL}/Admin/google_form/google_form_print`,
//                     {
//                         method: 'POST',

//                         headers: {
//                             'Content-Type':
//                                 'application/json'
//                         },

//                         body: JSON.stringify({
//                             searchResults: results,
//                             orientation: 'landscape',
//                             fontSize: '9px',
//                             selectedPrintSize: 'A4',
//                             extraColumnValue: 0,
//                             CompanySetup: []
//                         })

//                     }
//                 );

//             const html =
//                 await response.text();

//             printWindow.document.open();

//             printWindow.document.write(
//                 html
//             );

//             printWindow.document.close();

//             printWindow.focus();

//         } catch (error) {

//             console.error(
//                 'Print Error:',
//                 error
//             );

//         } finally {

//             setLoading(false);

//         }

//     };

//     // =========================================================
//     // Payment Status
//     // =========================================================

//     const getPaymentStatus = (status) => {

//         if (Number(status) === 0) {

//             return (
//                 <span className="badge badge-warning">
//                     Pending
//                 </span>
//             );

//         }

//         if (Number(status) === 1) {

//             return (
//                 <span className="badge badge-success">
//                     Paid
//                 </span>
//             );

//         }

//         if (Number(status) === 2) {

//             return (
//                 <span className="badge badge-danger">
//                     Cancelled
//                 </span>
//             );

//         }

//         return status || '';

//     };

//     // =========================================================
//     // Table Data
//     // =========================================================

//     const tableData =
//         isSearch
//             ? searchResults
//             : pageUsers;

//     return (

//         <div className="container-fluid">

//             <div className="row">

//                 <div className="col-12 p-4">

//                     {/* =================================================
//                         Success Message
//                     ================================================= */}

//                     {message && (

//                         <div className="alert alert-success font-weight-bold">

//                             {message}

//                         </div>

//                     )}

//                     {/* =================================================
//                         Search Card
//                     ================================================= */}

//                     <div className="card mb-4">

//                         <div className="body-content bg-light">

//                             <div className="border-primary shadow-sm border-0">

//                                 <div className="card-header py-1 custom-card-header clearfix bg-gradient-primary text-white card_header_bg">

//                                     <h5 className="card-title font-weight-bold mb-0 card-header-color float-left mt-1">

//                                         Google Form Search

//                                     </h5>

//                                 </div>

//                                 <div className="card-body">

//                                     <form
//                                         onSubmit={(e) => {
//                                             e.preventDefault();
//                                             google_form_search();
//                                         }}
//                                     >

//                                         <div className="col-md-10 offset-md-1">

//                                             {/* From / To Date */}

//                                             <div className="form-group row">

//                                                 <label className="col-form-label col-md-2">

//                                                     <strong>
//                                                         From Date:
//                                                     </strong>

//                                                 </label>

//                                                 <div className="col-md-4">

//                                                     <DatePicker
//                                                         style={{
//                                                             width: '100%'
//                                                         }}
//                                                         format="dd-MM-yyyy"
//                                                         onChange={
//                                                             handleFromDateChange
//                                                         }
//                                                         cleanable
//                                                     />

//                                                 </div>

//                                                 <label className="col-form-label col-md-2">

//                                                     <strong>
//                                                         To Date:
//                                                     </strong>

//                                                 </label>

//                                                 <div className="col-md-4">

//                                                     <DatePicker
//                                                         style={{
//                                                             width: '100%'
//                                                         }}
//                                                         format="dd-MM-yyyy"
//                                                         onChange={
//                                                             handleToDateChange
//                                                         }
//                                                         cleanable
//                                                     />

//                                                 </div>

//                                             </div>

//                                             {/* Name */}

//                                             <div className="form-group row">

//                                                 <label className="col-form-label col-md-2">

//                                                     <strong>
//                                                         Name:
//                                                     </strong>

//                                                 </label>

//                                                 <div className="col-md-4">

//                                                     <input
//                                                         type="text"
//                                                         value={name}
//                                                         onChange={
//                                                             (e) =>
//                                                                 setName(
//                                                                     e.target.value
//                                                                 )
//                                                         }
//                                                         className="form-control form-control-sm"
//                                                         placeholder="Name"
//                                                     />

//                                                 </div>

//                                                 <label className="col-form-label col-md-2">

//                                                     <strong>
//                                                         WhatsApp:
//                                                     </strong>

//                                                 </label>

//                                                 <div className="col-md-4">

//                                                     <input
//                                                         type="text"
//                                                         value={whatsapp}
//                                                         onChange={
//                                                             (e) =>
//                                                                 setWhatsapp(
//                                                                     e.target.value
//                                                                 )
//                                                         }
//                                                         className="form-control form-control-sm"
//                                                         placeholder="WhatsApp"
//                                                     />

//                                                 </div>

//                                             </div>

//                                             {/* Category */}

//                                             <div className="form-group row">

//                                                 <label className="col-form-label col-md-2">

//                                                     <strong>
//                                                         Category:
//                                                     </strong>

//                                                 </label>

//                                                 <div className="col-md-4">

//                                                     <select
//                                                         value={category}
//                                                         onChange={
//                                                             (e) =>
//                                                                 setCategory(
//                                                                     e.target.value
//                                                                 )
//                                                         }
//                                                         className="form-control form-control-sm"
//                                                     >

//                                                         <option value="">
//                                                             All Category
//                                                         </option>

//                                                         {serviceLoading ? (

//                                                             <option>
//                                                                 Loading...
//                                                             </option>

//                                                         ) : (

//                                                             serviceList.map(
//                                                                 (service) => (

//                                                                     <option
//                                                                         key={
//                                                                             service.id
//                                                                         }
//                                                                         value={
//                                                                             service.id
//                                                                         }
//                                                                     >
//                                                                         {
//                                                                             service.title
//                                                                         }
//                                                                     </option>

//                                                                 )
//                                                             )

//                                                         )}

//                                                     </select>

//                                                 </div>

//                                             </div>

//                                         </div>

//                                         {/* Search Buttons */}

//                                         <div className="form-group row">

//                                             <div className="offset-md-2 col-md-10">

//                                                 <button
//                                                     type="submit"
//                                                     className="btn btn-sm btn-info"
//                                                     disabled={loading}
//                                                 >

//                                                     {loading ? (

//                                                         <>
//                                                             <FontAwesomeIcon
//                                                                 icon={
//                                                                     faSpinner
//                                                                 }
//                                                                 spin
//                                                                 className="mr-1"
//                                                             />

//                                                             Searching...

//                                                         </>

//                                                     ) : (

//                                                         'Search'

//                                                     )}

//                                                 </button>

//                                                 <button
//                                                     type="button"
//                                                     className="btn btn-sm btn-secondary ml-2"
//                                                     onClick={
//                                                         clearSearch
//                                                     }
//                                                 >
//                                                     Clear
//                                                 </button>

//                                                 <button
//                                                     type="button"
//                                                     className="btn btn-sm btn-danger ml-2"
//                                                     onClick={
//                                                         google_form_pdf_download
//                                                     }
//                                                     disabled={loading}
//                                                 >
//                                                     Download PDF
//                                                 </button>

//                                                 <button
//                                                     type="button"
//                                                     className="btn btn-sm btn-success ml-2"
//                                                     onClick={
//                                                         google_form_print
//                                                     }
//                                                     disabled={loading}
//                                                 >
//                                                     Print
//                                                 </button>

//                                             </div>

//                                         </div>

//                                     </form>

//                                 </div>

//                             </div>

//                         </div>

//                     </div>

//                     {/* =================================================
//                         List Card
//                     ================================================= */}

//                     <div className="card">

//                         <div className="body-content bg-light">

//                             <div className="border-primary shadow-sm border-0">

//                                 <div className="card-header py-1 custom-card-header clearfix bg-gradient-primary text-white card_header_bg">

//                                     <h5 className="card-title font-weight-bold mb-0 card-header-color float-left mt-1">

//                                         Google Form List

//                                     </h5>

//                                     <div className="card-title font-weight-bold mb-0 card-header-color float-right">

//                                         <Link
//                                             href={`/Admin/google_form/google_form_create?page_group=${page_group}`}
//                                             className="btn btn-sm btn-info"
//                                         >
//                                             Google Form Create
//                                         </Link>

//                                     </div>

//                                 </div>

//                                 {/* =================================================
//                                     Loading
//                                 ================================================= */}

//                                 {loading || allDataLoading ? (

//                                     <div className="text-center p-4">

//                                         <FontAwesomeIcon
//                                             style={{
//                                                 height: '33px',
//                                                 width: '33px'
//                                             }}
//                                             icon={faSpinner}
//                                             spin
//                                         />

//                                     </div>

//                                 ) : (

//                                     <div className="card-body">

//                                         {/* Total */}

//                                         <div className="d-flex justify-content-between mb-2">

//                                             <div>

//                                                 <strong>
//                                                     Total Data:
//                                                 </strong>{' '}

//                                                 {
//                                                     isSearch
//                                                         ? searchResults.length
//                                                         : totalData
//                                                 }

//                                             </div>

//                                             {!isSearch && (

//                                                 <div className="pagination float-right pagination-sm border">

//                                                     {currentPage - 3 >= 1 && (

//                                                         <Link
//                                                             className="text-primary px-2 border-left py-1"
//                                                             href={`/Admin/google_form/google_form_all?page=1`}
//                                                         >
//                                                             ‹ First
//                                                         </Link>

//                                                     )}

//                                                     {currentPage > 1 && (

//                                                         <Link
//                                                             className="text-primary px-2 border-left py-1"
//                                                             href={`/Admin/google_form/google_form_all?page=${currentPage - 1}`}
//                                                         >
//                                                             &lt;
//                                                         </Link>

//                                                     )}

//                                                     {pageNumber.map(
//                                                         (page) => (

//                                                             <Link
//                                                                 key={page}
//                                                                 href={`/Admin/google_form/google_form_all?page=${page}`}
//                                                                 className={
//                                                                     page ===
//                                                                     activePage
//                                                                         ? "font-bold bg-primary px-2 border-left py-1 text-white"
//                                                                         : "text-primary px-2 border-left py-1"
//                                                                 }
//                                                             >

//                                                                 {page}

//                                                             </Link>

//                                                         )
//                                                     )}

//                                                     {currentPage <
//                                                         totalPages && (

//                                                         <Link
//                                                             className="text-primary px-2 border-left py-1"
//                                                             href={`/Admin/google_form/google_form_all?page=${currentPage + 1}`}
//                                                         >
//                                                             &gt;
//                                                         </Link>

//                                                     )}

//                                                     {currentPage + 3 <=
//                                                         totalPages && (

//                                                         <Link
//                                                             className="text-primary px-2 border-left py-1"
//                                                             href={`/Admin/google_form/google_form_all?page=${totalPages}`}
//                                                         >
//                                                             Last ›
//                                                         </Link>

//                                                     )}

//                                                 </div>

//                                             )}

//                                         </div>

//                                         {/* =================================================
//                                             Table
//                                         ================================================= */}

//                                         <div className="table-responsive">

//                                             <table className="table table-bordered table-hover table-striped table-sm">

//                                                 <thead>

//                                                     <tr>

//                                                         <th>
//                                                             SL No.
//                                                         </th>

//                                                         <th>
//                                                             Name
//                                                         </th>

//                                                         <th>
//                                                             Shop Name
//                                                         </th>

//                                                         <th>
//                                                             WhatsApp
//                                                         </th>

//                                                         <th>
//                                                             Facebook
//                                                         </th>

//                                                         <th>
//                                                             Bio
//                                                         </th>

//                                                         <th>
//                                                             Bkash Mobile
//                                                         </th>

//                                                         <th>
//                                                             Bkash Transaction ID
//                                                         </th>

//                                                         <th>
//                                                             Amount
//                                                         </th>

//                                                         <th>
//                                                             Category
//                                                         </th>

//                                                         <th>
//                                                             Payment Status
//                                                         </th>

//                                                         <th>
//                                                             Remarks
//                                                         </th>

//                                                         <th>
//                                                             Created By
//                                                         </th>

//                                                         <th>
//                                                             Created Date
//                                                         </th>

//                                                         <th>
//                                                             Modified By
//                                                         </th>

//                                                         <th>
//                                                             Modified Date
//                                                         </th>

//                                                         <th>
//                                                             Action
//                                                         </th>

//                                                     </tr>

//                                                 </thead>

//                                                 <tbody>

//                                                     {tableData.length > 0 ? (

//                                                         tableData.map(
//                                                             (item, index) => (

//                                                                 <tr
//                                                                     key={
//                                                                         item.id
//                                                                     }
//                                                                 >

//                                                                     <td>
//                                                                         {
//                                                                             isSearch
//                                                                                 ? index + 1
//                                                                                 : (
//                                                                                     (currentPage - 1) *
//                                                                                     dataPerPage
//                                                                                 ) +
//                                                                                   index +
//                                                                                   1
//                                                                         }
//                                                                     </td>

//                                                                     <td>
//                                                                         {
//                                                                             item?.name
//                                                                         }
//                                                                     </td>

//                                                                     <td>
//                                                                         {
//                                                                             item?.shop_name
//                                                                         }
//                                                                     </td>

//                                                                     <td>
//                                                                         {
//                                                                             item?.whatsapp
//                                                                         }
//                                                                     </td>

//                                                                     <td>
//                                                                         {
//                                                                             item?.facebook
//                                                                         }
//                                                                     </td>

//                                                                     <td
//                                                                         style={{
//                                                                             minWidth:
//                                                                                 '200px'
//                                                                         }}
//                                                                     >
//                                                                         {
//                                                                             item?.bio
//                                                                         }
//                                                                     </td>

//                                                                     <td>
//                                                                         {
//                                                                             item?.bkash_mobile
//                                                                         }
//                                                                     </td>

//                                                                     <td>
//                                                                         {
//                                                                             item?.bkash_transaction_id
//                                                                         }
//                                                                     </td>

//                                                                     <td>
//                                                                         {
//                                                                             item?.amount
//                                                                         }
//                                                                     </td>

//                                                                     <td>
//                                                                         {
//                                                                             item?.category_title
//                                                                         }
//                                                                     </td>

//                                                                     <td>
//                                                                         {
//                                                                             getPaymentStatus(
//                                                                                 item?.payment_status
//                                                                             )
//                                                                         }
//                                                                     </td>

//                                                                     <td>
//                                                                         {
//                                                                             item?.remarks
//                                                                         }
//                                                                     </td>

//                                                                     <td>
//                                                                         {
//                                                                             item?.created_by_name
//                                                                         }
//                                                                     </td>

//                                                                     <td>
//                                                                         {
//                                                                             item?.created_date
//                                                                         }
//                                                                     </td>

//                                                                     <td>
//                                                                         {
//                                                                             item?.modified_by_name
//                                                                         }
//                                                                     </td>

//                                                                     <td>
//                                                                         {
//                                                                             item?.modified_date
//                                                                         }
//                                                                     </td>

//                                                                     <td>

//                                                                         <div className="d-flex align-items-center">

//                                                                             {/* Edit */}

//                                                                             {filteredBtnIconEdit.length >
//                                                                                 0 && (

//                                                                                 <Link
//                                                                                     href={`/Admin/google_form/google_form_edit/${item.id}?page_group=${page_group}`}
//                                                                                 >

//                                                                                     {filteredBtnIconEdit.map(
//                                                                                         (
//                                                                                             btn
//                                                                                         ) => (

//                                                                                             <button
//                                                                                                 key={
//                                                                                                     btn.id
//                                                                                                 }
//                                                                                                 type="button"
//                                                                                                 title="Edit"
//                                                                                                 style={{
//                                                                                                     width: '35px',
//                                                                                                     height: '30px',
//                                                                                                     marginLeft:
//                                                                                                         '5px',
//                                                                                                     marginTop:
//                                                                                                         '5px'
//                                                                                                 }}
//                                                                                                 className={
//                                                                                                     btn?.btn
//                                                                                                 }
//                                                                                             >

//                                                                                                 <span
//                                                                                                     dangerouslySetInnerHTML={{
//                                                                                                         __html:
//                                                                                                             btn?.icon
//                                                                                                     }}
//                                                                                                 />

//                                                                                             </button>

//                                                                                         )
//                                                                                     )}

//                                                                                 </Link>

//                                                                             )}

//                                                                             {/* Delete */}

//                                                                             {filteredBtnIconDelete.length >
//                                                                                 0 && (

//                                                                                 filteredBtnIconDelete.map(
//                                                                                     (
//                                                                                         btn
//                                                                                     ) => (

//                                                                                         <button
//                                                                                             key={
//                                                                                                 btn.id
//                                                                                             }
//                                                                                             type="button"
//                                                                                             title="Delete"
//                                                                                             onClick={() =>
//                                                                                                 google_form_delete(
//                                                                                                     item.id
//                                                                                                 )
//                                                                                             }
//                                                                                             style={{
//                                                                                                 width: '35px',
//                                                                                                 height: '30px',
//                                                                                                 marginLeft:
//                                                                                                     '5px',
//                                                                                                 marginTop:
//                                                                                                     '5px'
//                                                                                             }}
//                                                                                             className={
//                                                                                                 btn?.btn
//                                                                                             }
//                                                                                         >

//                                                                                             <span
//                                                                                                 dangerouslySetInnerHTML={{
//                                                                                                     __html:
//                                                                                                         btn?.icon
//                                                                                                 }}
//                                                                                             />

//                                                                                         </button>

//                                                                                     )
//                                                                                 )

//                                                                             )}

//                                                                         </div>

//                                                                     </td>

//                                                                 </tr>

//                                                             )
//                                                         )

//                                                     ) : (

//                                                         <tr>

//                                                             <td
//                                                                 colSpan="17"
//                                                                 className="text-center"
//                                                             >

//                                                                 No Data Found

//                                                             </td>

//                                                         </tr>

//                                                     )}

//                                                 </tbody>

//                                             </table>

//                                         </div>

//                                         {/* =================================================
//                                             Bottom Pagination
//                                         ================================================= */}

//                                         {!isSearch && (

//                                             <div className="d-flex justify-content-between mt-2">

//                                                 <div>

//                                                     <strong>
//                                                         Total Data:
//                                                     </strong>{' '}

//                                                     {totalData}

//                                                 </div>

//                                                 <div className="pagination float-right pagination-sm border">

//                                                     {currentPage - 3 >= 1 && (

//                                                         <Link
//                                                             className="text-primary px-2 border-left py-1"
//                                                             href={`/Admin/google_form/google_form_all?page=1`}
//                                                         >
//                                                             ‹ First
//                                                         </Link>

//                                                     )}

//                                                     {currentPage > 1 && (

//                                                         <Link
//                                                             className="text-primary px-2 border-left py-1"
//                                                             href={`/Admin/google_form/google_form_all?page=${currentPage - 1}`}
//                                                         >
//                                                             &lt;
//                                                         </Link>

//                                                     )}

//                                                     {pageNumber.map(
//                                                         (page) => (

//                                                             <Link
//                                                                 key={page}
//                                                                 href={`/Admin/google_form/google_form_all?page=${page}`}
//                                                                 className={
//                                                                     page ===
//                                                                     activePage
//                                                                         ? "font-bold bg-primary px-2 border-left py-1 text-white"
//                                                                         : "text-primary px-2 border-left py-1"
//                                                                 }
//                                                             >

//                                                                 {page}

//                                                             </Link>

//                                                         )
//                                                     )}

//                                                     {currentPage <
//                                                         totalPages && (

//                                                         <Link
//                                                             className="text-primary px-2 border-left py-1"
//                                                             href={`/Admin/google_form/google_form_all?page=${currentPage + 1}`}
//                                                         >
//                                                             &gt;
//                                                         </Link>

//                                                     )}

//                                                     {currentPage + 3 <=
//                                                         totalPages && (

//                                                         <Link
//                                                             className="text-primary px-2 border-left py-1"
//                                                             href={`/Admin/google_form/google_form_all?page=${totalPages}`}
//                                                         >
//                                                             Last ›
//                                                         </Link>

//                                                     )}

//                                                 </div>

//                                             </div>

//                                         )}

//                                     </div>

//                                 )}

//                             </div>

//                         </div>

//                     </div>

//                 </div>

//             </div>

//         </div>

//     );

// };

// export default GoogleFormList;

'use client';

import { useSearchParams } from 'next/navigation';
export const dynamic = 'force-dynamic';

import {
    faSpinner,
    faMessage,
    faCommentDots
} from '@fortawesome/free-solid-svg-icons';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { DatePicker } from 'rsuite';
// import img from './id-1.jpg'

import 'rsuite/dist/rsuite.min.css';

const API_URL = 'https://foundationapi.nexpabd.com';

const GoogleFormList = () => {

    // =========================================================
    // Search States
    // =========================================================

    const [name, setName] = useState('');
    const [whatsapp, setWhatsapp] = useState('');
    const [category, setCategory] = useState('');
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');

    const [searchResults, setSearchResults] = useState([]);
    const [isSearch, setIsSearch] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [errorr, setErrorr] = useState(null);

    const [message, setMessage] = useState('');

    // =========================================================
    // Remarks Modal
    // =========================================================

    const [showRemarksModal, setShowRemarksModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [remarks, setRemarks] = useState('');
    const [remarksLoading, setRemarksLoading] = useState(false);

    // =========================================================
    // Search Params
    // =========================================================

    const searchParams = useSearchParams();

    const activePage =
        parseInt(searchParams.get('page')) || 1;

    const dataPerPage = 20;

    // =========================================================
    // Local Storage
    // =========================================================

    const [page_group, setPage_group] = useState('');
    const [userId, setUserId] = useState('');

    useEffect(() => {

        if (typeof window !== 'undefined') {

            const storedPageGroup =
                localStorage.getItem('pageGroup') || '';

            const storedUserId =
                localStorage.getItem('userId') || '';

            setPage_group(storedPageGroup);
            setUserId(storedUserId);

        }

    }, []);

    // =========================================================
    // Services List
    // =========================================================

    const {
        data: serviceList = [],
        isLoading: serviceLoading
    } = useQuery({

        queryKey: ['googleFormServiceList'],

        queryFn: async () => {

            const response = await fetch(
                `${API_URL}/Admin/services/services_list`
            );

            if (!response.ok) {
                throw new Error(
                    'Failed to load services'
                );
            }

            return await response.json();

        }

    });

    // =========================================================
    // Module Information
    // =========================================================

    const {
        data: moduleInfo = []
    } = useQuery({

        queryKey: [
            'googleFormModuleInfo',
            userId
        ],

        enabled: !!userId,

        queryFn: async () => {

            const response = await fetch(
                `${API_URL}/admin/module_info/module_info_all/${userId}`
            );

            if (!response.ok) {
                throw new Error(
                    'Failed to load module information'
                );
            }

            return await response.json();

        }

    });

    // =========================================================
    // Permission Buttons
    // =========================================================

    const googleFormModuleInfo =
        moduleInfo.filter(
            moduleI =>
                moduleI.controller_name === 'google_form'
        );

    const filteredBtnIconEdit =
        googleFormModuleInfo.filter(
            btn => btn.method_sort === 3
        );

    const filteredBtnIconDelete =
        googleFormModuleInfo.filter(
            btn => btn.method_sort === 5
        );

    const filteredBtnIconCreate =
        googleFormModuleInfo.filter(
            btn => btn.method_sort === 1
        );

    // =========================================================
    // All Google Form Data
    // =========================================================

    const {
        data: allGoogleFormData = [],
        isLoading: allDataLoading,
        refetch
    } = useQuery({

        queryKey: ['googleFormAllData'],

        queryFn: async () => {

            const response = await fetch(
                `${API_URL}/Admin/google_form/google_form_list`
            );

            if (!response.ok) {
                throw new Error(
                    'Failed to load Google Form data'
                );
            }

            return await response.json();

        }

    });

    // =========================================================
    // Total Data
    // =========================================================

    const totalData =
        Array.isArray(allGoogleFormData)
            ? allGoogleFormData.length
            : 0;

    const totalPages =
        Math.ceil(
            totalData / dataPerPage
        );

    // =========================================================
    // Page Numbers
    // =========================================================

    const currentPage = activePage;

    const pageNumber = [];

    for (
        let index = currentPage - 2;
        index <= currentPage + 2;
        index++
    ) {

        if (index < 1) {
            continue;
        }

        if (index > totalPages) {
            break;
        }

        pageNumber.push(index);

    }

    // =========================================================
    // Pagination Data
    // =========================================================

    const [pageUsers, setPageUsers] = useState([]);

    const category_list = async () => {

        try {

            const url =
                `${API_URL}/Admin/google_form/google_form_list_paigination/${currentPage}/${dataPerPage}`;

            const response =
                await fetch(url);

            if (!response.ok) {
                throw new Error(
                    'Failed to load pagination data'
                );
            }

            const data =
                await response.json();

            setPageUsers(
                Array.isArray(data)
                    ? data
                    : []
            );

        } catch (error) {

            console.error(
                'Pagination Error:',
                error
            );

            setPageUsers([]);

        }

    };

    useEffect(() => {

        if (!isSearch) {
            category_list();
        }

    }, [
        currentPage,
        isSearch
    ]);

    // =========================================================
    // Session Message
    // =========================================================

    useEffect(() => {

        if (
            typeof window !== 'undefined'
        ) {

            const storedMessage =
                sessionStorage.getItem(
                    'message'
                );

            if (storedMessage) {

                setMessage(
                    storedMessage
                );

                sessionStorage.removeItem(
                    'message'
                );

            }

        }

    }, []);

    // =========================================================
    // Date Format
    // =========================================================

    const formatToMySQL = (date) => {

        if (!date) {
            return '';
        }

        const year =
            date.getFullYear();

        const month =
            String(
                date.getMonth() + 1
            ).padStart(2, '0');

        const day =
            String(
                date.getDate()
            ).padStart(2, '0');

        return `${year}-${month}-${day}`;

    };

    // =========================================================
    // From Date
    // =========================================================

    const handleFromDateChange = (value) => {

        if (value) {

            setFromDate(
                formatToMySQL(value)
            );

        } else {

            setFromDate('');

        }

    };

    // =========================================================
    // To Date
    // =========================================================

    const handleToDateChange = (value) => {

        if (value) {

            setToDate(
                formatToMySQL(value)
            );

        } else {

            setToDate('');

        }

    };

    // =========================================================
    // Search
    // =========================================================

    const google_form_search = async () => {

        try {

            setLoading(true);
            setError(null);
            setIsSearch(true);

            const response =
                await axios.post(
                    `${API_URL}/Admin/google_form/google_form_search`,
                    {
                        name,
                        whatsapp,
                        category,
                        fromDate,
                        toDate
                    }
                );

            const results =
                response?.data?.results || [];

            setSearchResults(results);

            if (results.length === 0) {

                alert(
                    'Nothing found!'
                );

            }

        } catch (error) {

            console.error(
                'Search Error:',
                error
            );

            setError(
                'An error occurred during search.'
            );

            setSearchResults([]);

        } finally {

            setLoading(false);

        }

    };

    // =========================================================
    // Clear Search
    // =========================================================

    const clearSearch = () => {

        setName('');
        setWhatsapp('');
        setCategory('');
        setFromDate('');
        setToDate('');

        setSearchResults([]);
        setIsSearch(false);
        setError(null);

    };

    // =========================================================
    // Delete
    // =========================================================

    const google_form_delete = async (id) => {

        const proceed =
            window.confirm(
                'Are you sure you want to delete this data?'
            );

        if (!proceed) {
            return;
        }

        try {

            setLoading(true);

            const response =
                await fetch(
                    `${API_URL}/Admin/google_form/google_form_delete/${id}`,
                    {
                        method: 'POST'
                    }
                );

            const data =
                await response.json();

            if (response.ok) {

                alert(
                    data?.message ||
                    'Data deleted successfully'
                );

                if (isSearch) {

                    await google_form_search();

                } else {

                    await refetch();
                    await category_list();

                }

            } else {

                alert(
                    data?.message ||
                    'Data already running. You cannot delete this item.'
                );

            }

        } catch (error) {

            console.error(
                'Delete Error:',
                error
            );

            alert(
                'An error occurred while deleting the data.'
            );

        } finally {

            setLoading(false);

        }

    };

    // =========================================================
    // PAYMENT STATUS TOGGLE
    // =========================================================

    const google_form_payment_status_toggle =
        async (item) => {

            try {

                setLoading(true);

                const currentStatus =
                    Number(
                        item?.payment_status
                    );

                /*
                    0 = Pending
                    1 = Paid
                    2 = Cancelled
                */

                const newStatus =
                    currentStatus === 1
                        ? 0
                        : 1;

                const response =
                    await fetch(
                        `${API_URL}/Admin/google_form/google_form_payment_status_update/${item.id}`,
                        {
                            method: 'POST',

                            headers: {
                                'Content-Type':
                                    'application/json'
                            },

                            body: JSON.stringify({
                                payment_status:
                                    newStatus, modified_by: userId
                            })
                        }
                    );

                const data =
                    await response.json();

                if (!response.ok) {

                    throw new Error(
                        data?.message ||
                        'Failed to update payment status'
                    );

                }

                if (isSearch) {

                    await google_form_search();

                } else {

                    await refetch();
                    await category_list();

                }

            } catch (error) {

                console.error(
                    'Payment Status Error:',
                    error
                );

                alert(
                    error?.message ||
                    'An error occurred while updating payment status.'
                );

            } finally {

                setLoading(false);

            }

        };

    // =========================================================
    // OPEN REMARKS MODAL
    // =========================================================

    const openRemarksModal = (item) => {

        setSelectedItem(item);

        setRemarks(
            item?.remarks || ''
        );

        setShowRemarksModal(true);

    };

    // =========================================================
    // CLOSE REMARKS MODAL
    // =========================================================

    const closeRemarksModal = () => {

        if (remarksLoading) {
            return;
        }

        setShowRemarksModal(false);

        setSelectedItem(null);

        setRemarks('');

    };

    // =========================================================
    // SUBMIT REMARKS
    // =========================================================

    const submitRemarks = async () => {

        if (!selectedItem?.id) {
            return;
        }

        if (!remarks.trim()) {

            alert(
                'Please enter remarks.'
            );

            return;

        }

        try {

            setRemarksLoading(true);

            const response =
                await fetch(
                    `${API_URL}/Admin/google_form/google_form_remarks_update/${selectedItem.id}`,
                    {
                        method: 'POST',

                        headers: {
                            'Content-Type':
                                'application/json'
                        },

                        body: JSON.stringify({
                            remarks:
                                remarks.trim(), modified_by: userId
                        })
                    }
                );

            const data =
                await response.json();

            if (!response.ok) {

                throw new Error(
                    data?.message ||
                    'Failed to submit remarks'
                );

            }

            closeRemarksModal();

            if (isSearch) {

                await google_form_search();

            } else {

                await refetch();
                await category_list();

            }

        } catch (error) {

            console.error(
                'Remarks Submit Error:',
                error
            );

            alert(
                error?.message ||
                'An error occurred while submitting remarks.'
            );

        } finally {

            setRemarksLoading(false);

        }

    };

    // =========================================================
    // PDF Download
    // =========================================================

    const google_form_pdf_download = async () => {

        try {

            setLoading(true);

            let results = [];

            if (isSearch) {

                results =
                    searchResults || [];

            } else {

                const response =
                    await axios.post(
                        `${API_URL}/Admin/google_form/google_form_search`,
                        {
                            name: '',
                            whatsapp: '',
                            category: '',
                            fromDate: '',
                            toDate: ''
                        }
                    );

                results =
                    response?.data?.results || [];

            }

            if (results.length === 0) {

                alert(
                    'Nothing found to print!'
                );

                return;

            }

            const response =
                await fetch(
                    `${API_URL}/Admin/google_form/google_form_pdf`,
                    {
                        method: 'POST',

                        headers: {
                            'Content-Type':
                                'application/json'
                        },

                        body: JSON.stringify({
                            searchResults:
                                results,

                            selectedPrintSize:
                                'A4',

                            orientation:
                                'landscape',

                            fontSize:
                                '9px',

                            CompanySetup:
                                []
                        })

                    }
                );

            if (!response.ok) {

                throw new Error(
                    'Error generating PDF'
                );

            }

            const blob =
                await response.blob();

            const url =
                window.URL.createObjectURL(
                    blob
                );

            const a =
                document.createElement('a');

            a.href = url;

            a.download =
                'google_form_list.pdf';

            document.body.appendChild(a);

            a.click();

            a.remove();

            window.URL.revokeObjectURL(
                url
            );

        } catch (error) {

            console.error(
                'PDF Error:',
                error
            );

            setErrorr(
                error.message
            );

        } finally {

            setLoading(false);

        }

    };

    // =========================================================
    // Print
    // =========================================================

    const google_form_print = async () => {

        try {

            setLoading(true);

            let results = [];

            if (isSearch) {

                results =
                    searchResults || [];

            } else {

                const response =
                    await axios.post(
                        `${API_URL}/Admin/google_form/google_form_search`,
                        {
                            name: '',
                            whatsapp: '',
                            category: '',
                            fromDate: '',
                            toDate: ''
                        }
                    );

                results =
                    response?.data?.results || [];

            }

            if (results.length === 0) {

                alert(
                    'Nothing found to print!'
                );

                return;

            }

            const printWindow =
                window.open(
                    '',
                    '_blank'
                );

            if (!printWindow) {

                alert(
                    'Please allow popup window for printing.'
                );

                return;

            }

            const response =
                await fetch(
                    `${API_URL}/Admin/google_form/google_form_print`,
                    {
                        method: 'POST',

                        headers: {
                            'Content-Type':
                                'application/json'
                        },

                        body: JSON.stringify({
                            searchResults:
                                results,

                            orientation:
                                'landscape',

                            fontSize:
                                '9px',

                            selectedPrintSize:
                                'A4',

                            extraColumnValue:
                                0,

                            CompanySetup:
                                []
                        })

                    }
                );

            const html =
                await response.text();

            printWindow.document.open();

            printWindow.document.write(
                html
            );

            printWindow.document.close();

            printWindow.focus();

        } catch (error) {

            console.error(
                'Print Error:',
                error
            );

        } finally {

            setLoading(false);

        }

    };

    // =========================================================
    // Payment Status Badge
    // =========================================================

    const getPaymentStatus = (status) => {

        if (Number(status) === 0) {

            return (
                <span className="badge badge-warning">
                    Pending
                </span>
            );

        }

        if (Number(status) === 1) {

            return (
                <span className="badge badge-success">
                    Paid
                </span>
            );

        }

        if (Number(status) === 2) {

            return (
                <span className="badge badge-danger">
                    Cancelled
                </span>
            );

        }

        return status || '';

    };



    const google_form_print_single = async (id) => {
        try {

            console.log(id)
            const res = await fetch(`${API_URL}/Admin/google_form/google_form_list`);
            const results = await res.json();


            const result = results?.find(item => Number(item.id) == id);


            const data = result.data || result; // API response structure onujayi adjust korben

            const name = data.name || '';
            const territory = data.shop_name || '';   // shop_name -> Territory
            const idNo = data.whatsapp || '';    // whatsapp -> ID No
            const photoUrl = data.img || data.image || '';

            printIdCard({ name, territory, idNo, photoUrl });
        } catch (err) {
            console.error('Data load failed:', err);
            alert('ডাটা লোড করতে সমস্যা হয়েছে');
        }
    };

    //     const printIdCard = ({ name, territory, idNo, photoUrl }) => {
    //         const cardBg = `${img.src}`; // apnar server-e upload kora card design-er path

    //         const w = window.open('', '_blank', 'width=800,height=1250');

    //         w.document.write(`
    //     <!DOCTYPE html>
    //     <html>
    //     <head>
    //       <title>ID Card Print</title>
    //       <style>
    //         @page { margin: 0; }
    //         * { box-sizing: border-box; }
    //         body { margin: 0; padding: 0; }
    //         .card {
    //           position: relative;
    //           width: 1547px;
    //           height: 2408px;
    //           background: url('${cardBg}') no-repeat top left;
    //           background-size: cover;
    //           font-family: 'Hind Siliguri', 'Segoe UI', sans-serif;
    //         }
    //         .photo {
    //           position: absolute;
    //           top: 890px;
    //           left: 750px;
    //           width: 300px;
    //           height: 300px;
    //           object-fit: cover;
    //         }
    //         .field {
    //           position: absolute;
    //           font-size: 42px;
    //           font-weight: 600;
    //           color: #111;
    //           white-space: nowrap;
    //         }
    //         .name      { top: 1233px; left: 700px; }
    //         .idno      { top: 1383px; left: 700px; }
    //         .territory { top: 1533px; left: 700px; }

    //         @media print {
    //           body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    //         }
    //       </style>
    //     </head>
    //     <body>
    //       <div class="card">
    //         ${photoUrl ? `<img class="photo" src="${photoUrl}" />` : ''}
    //         <div class="field name">${name}</div>
    //         <div class="field idno">${idNo}</div>
    //         <div class="field territory">${territory}</div>
    //       </div>
    //       <script>
    //         window.onload = function () {
    //           setTimeout(function () { window.print(); }, 300);
    //         };
    //       <\/script>
    //     </body>
    //     </html>
    //   `);

    //         w.document.close();
    //     };
    const printIdCard = ({ name, territory, idNo, photoUrl }) => {
        const cardBg = "data:image/jpeg;base64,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"; // 350x500 ID card design embedded as base64 data URI

        const w = window.open('', '_blank', 'width=450,height=650');

        w.document.write(`
<!DOCTYPE html>
<html>
<head>
  <title>ID Card Print</title>
  <style>
    @page { margin: 0; size: 350px 500px; }
    * { box-sizing: border-box; }
    body { margin: 0; padding: 0; }
    .card {
      position: relative;
      width: 350px;
      height: 500px;
      background: url('${cardBg}') no-repeat top left;
      background-size: cover;
      font-family: 'Hind Siliguri', 'Segoe UI', sans-serif;
    }
    .photo {
      position: absolute;
      top: 190.8px;
      left: 164.7px;
      width: 65.9px;
      height: 64.3px;
      object-fit: cover;
    }
    .field {
      position: absolute;
      font-size: 9.1px;
      font-weight: 600;
      color: #111;
      white-space: nowrap;
    }
    .name      { top: 262.0px; left: 158.4px; }
    .idno      { top: 295.2px; left: 158.4px; }
    .territory { top: 327.3px; left: 158.4px; }

    @media print {
      body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    }
  </style>
</head>
<body>
  <div class="card">
    ${photoUrl ? `<img class="photo" src="https://foundationapi.nexpabd.com/${photoUrl}" />` : ''}
    <div class="field name">${name}</div>
    <div class="field idno">${idNo}</div>
    <div class="field territory">${territory}</div>
  </div>
  <script>
    window.onload = function () {
      setTimeout(function () { window.print(); }, 300);
    };
  <\/script>
</body>
</html>
`);

        w.document.close();
    };
    // =========================================================
    // Table Data
    // =========================================================

    const tableData =
        isSearch
            ? searchResults
            : pageUsers;

    // =========================================================
    // RETURN
    // =========================================================

    return (

        <div className="container-fluid">

            <div className="row">

                <div className="col-12 p-4">

                    {/* =================================================
                        Success Message
                    ================================================= */}

                    {message && (

                        <div className="alert alert-success font-weight-bold">

                            {message}

                        </div>

                    )}

                    {/* =================================================
                        Search Card
                    ================================================= */}

                    <div className="card mb-4">

                        <div className="body-content bg-light">

                            <div className="border-primary shadow-sm border-0">

                                <div className="card-header py-1 custom-card-header clearfix bg-gradient-primary text-white card_header_bg">

                                    <h5 className="card-title font-weight-bold mb-0 card-header-color float-left mt-1">

                                        Google Form Search

                                    </h5>

                                </div>

                                <div className="card-body">

                                    <form
                                        onSubmit={(e) => {

                                            e.preventDefault();

                                            google_form_search();

                                        }}
                                    >

                                        <div className="col-md-10 offset-md-1">

                                            {/* From / To Date */}

                                            <div className="form-group row">

                                                <label className="col-form-label col-md-2">

                                                    <strong>
                                                        From Date:
                                                    </strong>

                                                </label>

                                                <div className="col-md-4">

                                                    <DatePicker
                                                        style={{
                                                            width: '100%'
                                                        }}
                                                        format="dd-MM-yyyy"
                                                        onChange={
                                                            handleFromDateChange
                                                        }
                                                        cleanable
                                                    />

                                                </div>

                                                <label className="col-form-label col-md-2">

                                                    <strong>
                                                        To Date:
                                                    </strong>

                                                </label>

                                                <div className="col-md-4">

                                                    <DatePicker
                                                        style={{
                                                            width: '100%'
                                                        }}
                                                        format="dd-MM-yyyy"
                                                        onChange={
                                                            handleToDateChange
                                                        }
                                                        cleanable
                                                    />

                                                </div>

                                            </div>

                                            {/* Name */}

                                            <div className="form-group row">

                                                <label className="col-form-label col-md-2">

                                                    <strong>
                                                        Name:
                                                    </strong>

                                                </label>

                                                <div className="col-md-4">

                                                    <input
                                                        type="text"
                                                        value={name}
                                                        onChange={
                                                            (e) =>
                                                                setName(
                                                                    e.target.value
                                                                )
                                                        }
                                                        className="form-control form-control-sm"
                                                        placeholder="Name"
                                                    />

                                                </div>

                                                <label className="col-form-label col-md-2">

                                                    <strong>
                                                        WhatsApp:
                                                    </strong>

                                                </label>

                                                <div className="col-md-4">

                                                    <input
                                                        type="text"
                                                        value={whatsapp}
                                                        onChange={
                                                            (e) =>
                                                                setWhatsapp(
                                                                    e.target.value
                                                                )
                                                        }
                                                        className="form-control form-control-sm"
                                                        placeholder="WhatsApp"
                                                    />

                                                </div>

                                            </div>

                                            {/* Category */}

                                            <div className="form-group row">

                                                <label className="col-form-label col-md-2">

                                                    <strong>
                                                        Category:
                                                    </strong>

                                                </label>

                                                <div className="col-md-4">

                                                    <select
                                                        value={category}
                                                        onChange={
                                                            (e) =>
                                                                setCategory(
                                                                    e.target.value
                                                                )
                                                        }
                                                        className="form-control form-control-sm"
                                                    >

                                                        <option value="">
                                                            All Category
                                                        </option>

                                                        {serviceLoading ? (

                                                            <option>
                                                                Loading...
                                                            </option>

                                                        ) : (

                                                            serviceList.map(
                                                                (service) => (

                                                                    <option
                                                                        key={
                                                                            service.id
                                                                        }
                                                                        value={
                                                                            service.id
                                                                        }
                                                                    >

                                                                        {
                                                                            service.title
                                                                        }

                                                                    </option>

                                                                )
                                                            )

                                                        )}

                                                    </select>

                                                </div>

                                            </div>

                                        </div>

                                        {/* Search Buttons */}

                                        <div className="form-group row">

                                            <div className="offset-md-2 col-md-10">

                                                <button
                                                    type="submit"
                                                    className="btn btn-sm btn-info"
                                                    disabled={
                                                        loading
                                                    }
                                                >

                                                    {loading ? (

                                                        <>

                                                            <FontAwesomeIcon
                                                                icon={
                                                                    faSpinner
                                                                }
                                                                spin
                                                                className="mr-1"
                                                            />

                                                            Searching...

                                                        </>

                                                    ) : (

                                                        'Search'

                                                    )}

                                                </button>

                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-secondary ml-2"
                                                    onClick={
                                                        clearSearch
                                                    }
                                                >
                                                    Clear
                                                </button>

                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-danger ml-2"
                                                    onClick={
                                                        google_form_pdf_download
                                                    }
                                                    disabled={
                                                        loading
                                                    }
                                                >
                                                    Download PDF
                                                </button>

                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-success ml-2"
                                                    onClick={
                                                        google_form_print
                                                    }
                                                    disabled={
                                                        loading
                                                    }
                                                >
                                                    Print
                                                </button>

                                            </div>

                                        </div>

                                    </form>

                                </div>

                            </div>

                        </div>

                    </div>

                    {/* =================================================
                        List Card
                    ================================================= */}

                    <div className="card">

                        <div className="body-content bg-light">

                            <div className="border-primary shadow-sm border-0">

                                <div className="card-header py-1 custom-card-header clearfix bg-gradient-primary text-white card_header_bg">

                                    <h5 className="card-title font-weight-bold mb-0 card-header-color float-left mt-1">

                                        Google Form List

                                    </h5>

                                    {/* <div className="card-title font-weight-bold mb-0 card-header-color float-right">

                                        <Link
                                            href={`/Admin/google_form/google_form_create?page_group=${page_group}`}
                                            className="btn btn-sm btn-info"
                                        >
                                            Google Form Create
                                        </Link>

                                    </div> */}

                                </div>

                                {/* Loading */}

                                {loading || allDataLoading ? (

                                    <div className="text-center p-4">

                                        <FontAwesomeIcon
                                            style={{
                                                height: '33px',
                                                width: '33px'
                                            }}
                                            icon={
                                                faSpinner
                                            }
                                            spin
                                        />

                                    </div>

                                ) : (

                                    <div className="card-body">

                                        {/* Total + Top Pagination */}

                                        <div className="d-flex justify-content-between mb-2">

                                            <div>

                                                <strong>
                                                    Total Data:
                                                </strong>{' '}

                                                {
                                                    isSearch
                                                        ? searchResults.length
                                                        : totalData
                                                }

                                            </div>

                                            {!isSearch && (

                                                <div className="pagination float-right pagination-sm border">

                                                    {currentPage - 3 >= 1 && (

                                                        <Link
                                                            className="text-primary px-2 border-left py-1"
                                                            href={`/Admin/google_form/google_form_all?page=1`}
                                                        >
                                                            ‹ First
                                                        </Link>

                                                    )}

                                                    {currentPage > 1 && (

                                                        <Link
                                                            className="text-primary px-2 border-left py-1"
                                                            href={`/Admin/google_form/google_form_all?page=${currentPage - 1}`}
                                                        >
                                                            &lt;
                                                        </Link>

                                                    )}

                                                    {pageNumber.map(
                                                        (page) => (

                                                            <Link
                                                                key={
                                                                    page
                                                                }
                                                                href={`/Admin/google_form/google_form_all?page=${page}`}
                                                                className={
                                                                    page ===
                                                                        activePage
                                                                        ? "font-bold bg-primary px-2 border-left py-1 text-white"
                                                                        : "text-primary px-2 border-left py-1"
                                                                }
                                                            >

                                                                {
                                                                    page
                                                                }

                                                            </Link>

                                                        )
                                                    )}

                                                    {currentPage <
                                                        totalPages && (

                                                            <Link
                                                                className="text-primary px-2 border-left py-1"
                                                                href={`/Admin/google_form/google_form_all?page=${currentPage + 1}`}
                                                            >
                                                                &gt;
                                                            </Link>

                                                        )}

                                                    {currentPage + 3 <=
                                                        totalPages && (

                                                            <Link
                                                                className="text-primary px-2 border-left py-1"
                                                                href={`/Admin/google_form/google_form_all?page=${totalPages}`}
                                                            >
                                                                Last ›
                                                            </Link>

                                                        )}

                                                </div>

                                            )}

                                        </div>

                                        {/* =================================================
                                            Table
                                        ================================================= */}

                                        <div className="table-responsive">

                                            <table className="table table-bordered table-hover table-striped table-sm">

                                                <thead>

                                                    <tr>

                                                        <th>
                                                            SL No.
                                                        </th>

                                                        <th>
                                                            Name
                                                        </th>
                                                        <th>
                                                            Image
                                                        </th>

                                                        <th>
                                                            Shop Name
                                                        </th>

                                                        <th>
                                                            WhatsApp
                                                        </th>

                                                        <th>
                                                            Facebook
                                                        </th>

                                                        <th>
                                                            Bio
                                                        </th>

                                                        <th>
                                                            Bkash Mobile
                                                        </th>

                                                        <th>
                                                            Bkash Transaction ID
                                                        </th>

                                                        <th>
                                                            Amount
                                                        </th>

                                                        <th>
                                                            Category
                                                        </th>

                                                        <th>
                                                            Payment Status
                                                        </th>

                                                        <th>
                                                            Remarks
                                                        </th>


                                                        <th>
                                                            Created Date
                                                        </th>

                                                        <th>
                                                            Modified By
                                                        </th>

                                                        <th>
                                                            Modified Date
                                                        </th>

                                                        <th>
                                                            Action
                                                        </th>

                                                    </tr>

                                                </thead>

                                                <tbody>

                                                    {tableData.length > 0 ? (

                                                        tableData.map(
                                                            (
                                                                item,
                                                                index
                                                            ) => (

                                                                <tr
                                                                    key={
                                                                        item.id
                                                                    }
                                                                >

                                                                    <td>
                                                                        {
                                                                            isSearch
                                                                                ? index + 1
                                                                                : (
                                                                                    (
                                                                                        currentPage -
                                                                                        1
                                                                                    ) *
                                                                                    dataPerPage
                                                                                ) +
                                                                                index +
                                                                                1
                                                                        }
                                                                    </td>

                                                                    <td>
                                                                        {
                                                                            item?.name
                                                                        }
                                                                    </td>
                                                                    <td>
                                                                        {
                                                                            item.img ?
                                                                                <img
                                                                                    src={`https://foundationapi.nexpabd.com/${item.img}`}
                                                                                    alt={
                                                                                        item?.name
                                                                                    }
                                                                                    style={{
                                                                                        width: "55px",
                                                                                        height: "55px",
                                                                                        objectFit:
                                                                                            "cover",
                                                                                        borderRadius:
                                                                                            "5px",
                                                                                        border:
                                                                                            "1px solid #ddd",
                                                                                    }}
                                                                                />
                                                                                : "No Img Found"
                                                                        }
                                                                    </td>

                                                                    <td>
                                                                        {
                                                                            item?.shop_name
                                                                        }
                                                                    </td>

                                                                    <td>
                                                                        {
                                                                            item?.whatsapp
                                                                        }
                                                                    </td>

                                                                    <td>
                                                                        {
                                                                            item?.facebook
                                                                        }
                                                                    </td>

                                                                    <td
                                                                        style={{
                                                                            minWidth:
                                                                                '200px'
                                                                        }}
                                                                    >
                                                                        {
                                                                            item?.bio
                                                                        }
                                                                    </td>

                                                                    <td>
                                                                        {
                                                                            item?.bkash_mobile
                                                                        }
                                                                    </td>

                                                                    <td>
                                                                        {
                                                                            item?.bkash_transaction_id
                                                                        }
                                                                    </td>

                                                                    <td>
                                                                        {
                                                                            item?.amount
                                                                        }
                                                                    </td>

                                                                    <td>
                                                                        {
                                                                            item?.category_title
                                                                        }
                                                                    </td>

                                                                    {/* =================================================
                                                                        PAYMENT STATUS TOGGLE
                                                                    ================================================= */}

                                                                    <td>

                                                                        <div
                                                                            className="d-flex align-items-center"
                                                                            style={{
                                                                                gap: '8px'
                                                                            }}
                                                                        >

                                                                            {
                                                                                getPaymentStatus(
                                                                                    item?.payment_status
                                                                                )
                                                                            }



                                                                        </div>

                                                                    </td>

                                                                    {/* =================================================
                                                                        REMARKS
                                                                    ================================================= */}

                                                                    <td
                                                                        style={{
                                                                            minWidth:
                                                                                '180px'
                                                                        }}
                                                                    >

                                                                        <div>

                                                                            <div
                                                                                style={{
                                                                                    marginBottom:
                                                                                        '5px'
                                                                                }}
                                                                            >

                                                                                {
                                                                                    item?.remarks ||
                                                                                    ''
                                                                                }

                                                                            </div>



                                                                        </div>

                                                                    </td>



                                                                    <td>
                                                                        {
                                                                            item?.created_date?.slice(0, 10)
                                                                        }
                                                                    </td>

                                                                    <td>
                                                                        {
                                                                            item?.modified_by_name
                                                                        }
                                                                    </td>

                                                                    <td>
                                                                        {
                                                                            item?.modified_date?.slice(0, 10)
                                                                        }
                                                                    </td>

                                                                    {/* =================================================
                                                                        ACTION
                                                                    ================================================= */}

                                                                    <td>

                                                                        <div className="d-flex align-items-center">
                                                                            <button type="button"
                                                                                onClick={() => google_form_print_single(item.id)}
                                                                                className="btn btn-sm btn-info mr-2">Print Card</button>
                                                                            <button
                                                                                type="button"
                                                                                className="btn btn-sm btn-info"
                                                                                onClick={() =>
                                                                                    openRemarksModal(
                                                                                        item
                                                                                    )
                                                                                }
                                                                                title="Submit Remarks"
                                                                            >

                                                                                <FontAwesomeIcon
                                                                                    icon={
                                                                                        faCommentDots
                                                                                    }
                                                                                    className="mr-1"
                                                                                />



                                                                            </button>


                                                                            {
                                                                                Number(
                                                                                    item?.payment_status
                                                                                ) !==
                                                                                2 && (

                                                                                    <label
                                                                                        style={{
                                                                                            position:
                                                                                                'relative',
                                                                                            display:
                                                                                                'inline-block',
                                                                                            width:
                                                                                                '42px',
                                                                                            height:
                                                                                                '22px',
                                                                                            marginBottom:
                                                                                                '0',
                                                                                            cursor:
                                                                                                loading
                                                                                                    ? 'not-allowed'
                                                                                                    : 'pointer'
                                                                                        }}
                                                                                    >

                                                                                        <input
                                                                                            type="checkbox"
                                                                                            checked={
                                                                                                Number(
                                                                                                    item?.payment_status
                                                                                                ) ===
                                                                                                1
                                                                                            }
                                                                                            onChange={() =>
                                                                                                google_form_payment_status_toggle(
                                                                                                    item
                                                                                                )
                                                                                            }
                                                                                            disabled={
                                                                                                loading
                                                                                            }
                                                                                            style={{
                                                                                                opacity:
                                                                                                    0,
                                                                                                width:
                                                                                                    0,
                                                                                                height:
                                                                                                    0
                                                                                            }}
                                                                                        />

                                                                                        <span
                                                                                            style={{
                                                                                                position:
                                                                                                    'absolute',
                                                                                                top:
                                                                                                    0,
                                                                                                left:
                                                                                                    0,
                                                                                                right:
                                                                                                    0,
                                                                                                bottom:
                                                                                                    0,
                                                                                                backgroundColor:
                                                                                                    Number(
                                                                                                        item?.payment_status
                                                                                                    ) ===
                                                                                                        1
                                                                                                        ? '#28a745'
                                                                                                        : '#ccc',
                                                                                                borderRadius:
                                                                                                    '20px',
                                                                                                transition:
                                                                                                    '0.3s'
                                                                                            }}
                                                                                        >

                                                                                            <span
                                                                                                style={{
                                                                                                    position:
                                                                                                        'absolute',
                                                                                                    height:
                                                                                                        '18px',
                                                                                                    width:
                                                                                                        '18px',
                                                                                                    left:
                                                                                                        Number(
                                                                                                            item?.payment_status
                                                                                                        ) ===
                                                                                                            1
                                                                                                            ? '21px'
                                                                                                            : '2px',
                                                                                                    top:
                                                                                                        '2px',
                                                                                                    backgroundColor:
                                                                                                        '#fff',
                                                                                                    borderRadius:
                                                                                                        '50%',
                                                                                                    transition:
                                                                                                        '0.3s',
                                                                                                    boxShadow:
                                                                                                        '0 1px 3px rgba(0,0,0,0.3)'
                                                                                                }}
                                                                                            />

                                                                                        </span>

                                                                                    </label>

                                                                                )
                                                                            }





                                                                            {
                                                                                filteredBtnIconDelete.length >
                                                                                0 && (

                                                                                    filteredBtnIconDelete.map(
                                                                                        (
                                                                                            btn
                                                                                        ) => (

                                                                                            <button
                                                                                                key={
                                                                                                    btn.id
                                                                                                }
                                                                                                type="button"
                                                                                                title="Delete"
                                                                                                onClick={() =>
                                                                                                    google_form_delete(
                                                                                                        item.id
                                                                                                    )
                                                                                                }
                                                                                                style={{
                                                                                                    width:
                                                                                                        '35px',
                                                                                                    height:
                                                                                                        '30px',
                                                                                                    marginLeft:
                                                                                                        '5px',
                                                                                                    marginTop:
                                                                                                        '5px'
                                                                                                }}
                                                                                                className={
                                                                                                    btn?.btn
                                                                                                }
                                                                                            >

                                                                                                <span
                                                                                                    dangerouslySetInnerHTML={{
                                                                                                        __html:
                                                                                                            btn?.icon
                                                                                                    }}
                                                                                                />

                                                                                            </button>

                                                                                        )
                                                                                    )

                                                                                )
                                                                            }

                                                                        </div>

                                                                    </td>

                                                                </tr>

                                                            )
                                                        )

                                                    ) : (

                                                        <tr>

                                                            <td
                                                                colSpan="17"
                                                                className="text-center"
                                                            >

                                                                No Data Found

                                                            </td>

                                                        </tr>

                                                    )}

                                                </tbody>

                                            </table>

                                        </div>

                                        {/* =================================================
                                            Bottom Pagination
                                        ================================================= */}

                                        {
                                            !isSearch && (

                                                <div className="d-flex justify-content-between mt-2">

                                                    <div>

                                                        <strong>
                                                            Total Data:
                                                        </strong>{' '}

                                                        {
                                                            totalData
                                                        }

                                                    </div>

                                                    <div className="pagination float-right pagination-sm border">

                                                        {
                                                            currentPage -
                                                            3 >=
                                                            1 && (

                                                                <Link
                                                                    className="text-primary px-2 border-left py-1"
                                                                    href={`/Admin/google_form/google_form_all?page=1`}
                                                                >
                                                                    ‹ First
                                                                </Link>

                                                            )
                                                        }

                                                        {
                                                            currentPage >
                                                            1 && (

                                                                <Link
                                                                    className="text-primary px-2 border-left py-1"
                                                                    href={`/Admin/google_form/google_form_all?page=${currentPage - 1}`}
                                                                >
                                                                    &lt;
                                                                </Link>

                                                            )
                                                        }

                                                        {
                                                            pageNumber.map(
                                                                (
                                                                    page
                                                                ) => (

                                                                    <Link
                                                                        key={
                                                                            page
                                                                        }
                                                                        href={`/Admin/google_form/google_form_all?page=${page}`}
                                                                        className={
                                                                            page ===
                                                                                activePage
                                                                                ? "font-bold bg-primary px-2 border-left py-1 text-white"
                                                                                : "text-primary px-2 border-left py-1"
                                                                        }
                                                                    >

                                                                        {
                                                                            page
                                                                        }

                                                                    </Link>

                                                                )
                                                            )
                                                        }

                                                        {
                                                            currentPage <
                                                            totalPages && (

                                                                <Link
                                                                    className="text-primary px-2 border-left py-1"
                                                                    href={`/Admin/google_form/google_form_all?page=${currentPage + 1}`}
                                                                >
                                                                    &gt;
                                                                </Link>

                                                            )
                                                        }

                                                        {
                                                            currentPage +
                                                            3 <=
                                                            totalPages && (

                                                                <Link
                                                                    className="text-primary px-2 border-left py-1"
                                                                    href={`/Admin/google_form/google_form_all?page=${totalPages}`}
                                                                >
                                                                    Last ›
                                                                </Link>

                                                            )
                                                        }

                                                    </div>

                                                </div>

                                            )
                                        }

                                    </div>

                                )}

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            {/* =========================================================
                REMARKS MODAL
            ========================================================= */}

            {
                showRemarksModal &&
                selectedItem && (

                    <div
                        className="modal fade show"
                        style={{
                            display:
                                'block',
                            backgroundColor:
                                'rgba(0,0,0,0.5)'
                        }}
                        tabIndex="-1"
                        role="dialog"
                    >

                        <div
                            className="modal-dialog modal-md modal-dialog-centered"
                            role="document"
                        >

                            <div className="modal-content">

                                {/* Modal Header */}

                                <div className="modal-header">

                                    <h5 className="modal-title font-weight-bold">

                                        <FontAwesomeIcon
                                            icon={
                                                faMessage
                                            }
                                            className="mr-2"
                                        />

                                        Submit Remarks

                                    </h5>

                                    <button
                                        type="button"
                                        className="close"
                                        onClick={
                                            closeRemarksModal
                                        }
                                        disabled={
                                            remarksLoading
                                        }
                                    >

                                        <span>
                                            &times;
                                        </span>

                                    </button>

                                </div>

                                {/* Modal Body */}

                                <div className="modal-body">

                                    {/* Name */}

                                    <div className="form-group">

                                        <label>

                                            <strong>
                                                Name:
                                            </strong>

                                        </label>

                                        <input
                                            type="text"
                                            className="form-control form-control-sm"
                                            value={
                                                selectedItem?.name ||
                                                ''
                                            }
                                            readOnly
                                        />

                                    </div>

                                    {/* WhatsApp */}

                                    <div className="form-group">

                                        <label>

                                            <strong>
                                                WhatsApp:
                                            </strong>

                                        </label>

                                        <input
                                            type="text"
                                            className="form-control form-control-sm"
                                            value={
                                                selectedItem?.whatsapp ||
                                                ''
                                            }
                                            readOnly
                                        />

                                    </div>

                                    {/* Amount */}

                                    <div className="form-group">

                                        <label>

                                            <strong>
                                                Amount:
                                            </strong>

                                        </label>

                                        <input
                                            type="text"
                                            className="form-control form-control-sm"
                                            value={
                                                selectedItem?.amount ||
                                                ''
                                            }
                                            readOnly
                                        />

                                    </div>

                                    {/* Remarks */}

                                    <div className="form-group">

                                        <label>

                                            <strong>
                                                Remarks:
                                            </strong>

                                        </label>

                                        <textarea
                                            className="form-control"
                                            rows="5"
                                            placeholder="Enter remarks..."
                                            value={
                                                remarks
                                            }
                                            onChange={(e) =>
                                                setRemarks(
                                                    e.target.value
                                                )
                                            }
                                            disabled={
                                                remarksLoading
                                            }
                                        />

                                    </div>

                                </div>

                                {/* Modal Footer */}

                                <div className="modal-footer">

                                    <button
                                        type="button"
                                        className="btn btn-sm btn-secondary"
                                        onClick={
                                            closeRemarksModal
                                        }
                                        disabled={
                                            remarksLoading
                                        }
                                    >

                                        Close

                                    </button>

                                    <button
                                        type="button"
                                        className="btn btn-sm btn-success"
                                        onClick={
                                            submitRemarks
                                        }
                                        disabled={
                                            remarksLoading
                                        }
                                    >

                                        {
                                            remarksLoading ? (

                                                <>

                                                    <FontAwesomeIcon
                                                        icon={
                                                            faSpinner
                                                        }
                                                        spin
                                                        className="mr-1"
                                                    />

                                                    Submitting...

                                                </>

                                            ) : (

                                                <>

                                                    <FontAwesomeIcon
                                                        icon={
                                                            faMessage
                                                        }
                                                        className="mr-1"
                                                    />

                                                    Submit Remarks

                                                </>

                                            )
                                        }

                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                )
            }

        </div>

    );

};

export default GoogleFormList;



// "use client";

// import React, { useEffect, useMemo, useState } from "react";
// import Link from "next/link";
// import { usePathname, useSearchParams } from "next/navigation";
// import { useQuery } from "@tanstack/react-query";
// import axios from "axios";
// import { DatePicker } from "rsuite";
// import "rsuite/dist/rsuite.min.css";

// import {
//     FaEdit,
//     FaTrash,
//     FaSearch,
//     FaFilePdf,
//     FaPrint,
//     FaFileExcel,
//     FaFileWord,
//     FaCommentDots,
//     FaTimes,
//     FaPlus,
// } from "react-icons/fa";

// import * as XLSX from "xlsx";

// import {
//     Document,
//     Packer,
//     Paragraph,
//     Table,
//     TableCell,
//     TableRow,
//     TextRun,
//     WidthType,
//     AlignmentType,
// } from "docx";


// // =========================================================
// // API URL
// // =========================================================

// const baseUrl =
//     'https://foundationapi.nexpabd.com' || "";


// // =========================================================
// // Helper
// // =========================================================

// const formatDate = (date) => {
//     if (!date) return "";

//     const d = new Date(date);

//     if (Number.isNaN(d.getTime())) {
//         return date;
//     }

//     const year = d.getFullYear();
//     const month = String(d.getMonth() + 1).padStart(2, "0");
//     const day = String(d.getDate()).padStart(2, "0");

//     return `${year}-${month}-${day}`;
// };


// const formatDateTime = (date) => {
//     if (!date) return "-";

//     const d = new Date(date);

//     if (Number.isNaN(d.getTime())) {
//         return date;
//     }

//     const year = d.getFullYear();
//     const month = String(d.getMonth() + 1).padStart(2, "0");
//     const day = String(d.getDate()).padStart(2, "0");

//     let hours = d.getHours();
//     const minutes = String(d.getMinutes()).padStart(2, "0");

//     const ampm = hours >= 12 ? "PM" : "AM";

//     hours = hours % 12;
//     hours = hours || 12;

//     return `${year}-${month}-${day} ${String(hours).padStart(
//         2,
//         "0"
//     )}:${minutes} ${ampm}`;
// };


// const getPaymentStatus = (status) => {
//     return Number(status) === 1 ? "Paid" : "Unpaid";
// };


// const getImageUrl = (img) => {
//     if (!img) return "";

//     if (
//         img.startsWith("http://") ||
//         img.startsWith("https://")
//     ) {
//         return img;
//     }

//     return `${baseUrl}/${img.replace(/^\/+/, "")}`;
// };


// // =========================================================
// // Component
// // =========================================================

// const GoogleFormList = () => {

//     const pathname = usePathname();
//     const searchParams = useSearchParams();

//     const userId =
//         typeof window !== "undefined"
//             ? localStorage.getItem("userId")
//             : null;

//     const page_group =
//         searchParams.get("page_group") || "";

//     const currentPage =
//         Number(searchParams.get("page")) || 1;


//     // =====================================================
//     // Pagination
//     // =====================================================

//     const [dataPerPage, setDataPerPage] = useState(10);


//     // =====================================================
//     // Search
//     // =====================================================

//     const [name, setName] = useState("");
//     const [whatsapp, setWhatsapp] = useState("");
//     const [category, setCategory] = useState("");

//     const [fromDate, setFromDate] = useState("");
//     const [toDate, setToDate] = useState("");

//     const [searchResults, setSearchResults] = useState([]);
//     const [isSearched, setIsSearched] = useState(false);

//     const [searchLoading, setSearchLoading] =
//         useState(false);


//     // =====================================================
//     // Delete
//     // =====================================================

//     const [deleteLoading, setDeleteLoading] =
//         useState(null);


//     // =====================================================
//     // Payment Status
//     // =====================================================

//     const [paymentLoadingId, setPaymentLoadingId] =
//         useState(null);


//     // =====================================================
//     // Remarks Modal
//     // =====================================================

//     const [showRemarksModal, setShowRemarksModal] =
//         useState(false);

//     const [selectedGoogleForm, setSelectedGoogleForm] =
//         useState(null);

//     const [remarks, setRemarks] = useState("");

//     const [remarksLoading, setRemarksLoading] =
//         useState(false);


//     // =====================================================
//     // Print / PDF Settings
//     // =====================================================

//     const [selectedPrintSize, setSelectedPrintSize] =
//         useState("A4");

//     const [orientation, setOrientation] =
//         useState("landscape");

//     const [fontSize, setFontSize] =
//         useState(9);


//     // =====================================================
//     // Module Permission
//     // =====================================================

//     const [moduleInfo, setModuleInfo] = useState([]);


//     // =====================================================
//     // Google Form List
//     // =====================================================

//     const {
//         data: googleFormResponse,
//         isLoading,
//         refetch,
//     } = useQuery({
//         queryKey: [
//             "googleFormList",
//             currentPage,
//             dataPerPage,
//         ],

//         queryFn: async () => {
//             const response = await axios.get(
//                 `${baseUrl}/Admin/google_form/google_form_list_paigination/${currentPage}/${dataPerPage}`
//             );

//             return response.data;
//         },

//         enabled: true,

//         keepPreviousData: true,
//     });


//     // =====================================================
//     // All Google Form
//     // =====================================================

//     const {
//         data: googleFormAllResponse,
//     } = useQuery({
//         queryKey: ["googleFormAll"],

//         queryFn: async () => {
//             const response = await axios.get(
//                 `${baseUrl}/Admin/google_form/google_form_list`
//             );

//             return response.data;
//         },
//     });


//     // =====================================================
//     // Services / Category List
//     // =====================================================

//     const {
//         data: servicesResponse,
//     } = useQuery({
//         queryKey: ["servicesList"],

//         queryFn: async () => {
//             const response = await axios.get(
//                 `${baseUrl}/Admin/services/services_list`
//             );

//             return response.data;
//         },
//     });


//     // =====================================================
//     // Module Info
//     // =====================================================

//     useEffect(() => {

//         if (!userId) {
//             return;
//         }

//         const getModuleInfo = async () => {

//             try {

//                 const response = await axios.get(
//                     `${baseUrl}/admin/module_info/module_info_all/${userId}`
//                 );

//                 if (response?.data?.success) {

//                     const data =
//                         response?.data?.data || [];

//                     setModuleInfo(data);

//                 } else {

//                     setModuleInfo([]);

//                 }

//             } catch (error) {

//                 console.error(
//                     "Module info error:",
//                     error
//                 );

//                 setModuleInfo([]);

//             }

//         };

//         getModuleInfo();

//     }, [userId]);


//     // =====================================================
//     // Data
//     // =====================================================

//     const googleFormAll = useMemo(() => {

//         if (
//             Array.isArray(
//                 googleFormAllResponse
//             )
//         ) {
//             return googleFormAllResponse;
//         }

//         if (
//             Array.isArray(
//                 googleFormAllResponse?.data
//             )
//         ) {
//             return googleFormAllResponse.data;
//         }

//         if (
//             Array.isArray(
//                 googleFormAllResponse?.result
//             )
//         ) {
//             return googleFormAllResponse.result;
//         }

//         return [];

//     }, [googleFormAllResponse]);


//     const pageUsers = useMemo(() => {

//         if (
//             Array.isArray(
//                 googleFormResponse
//             )
//         ) {
//             return googleFormResponse;
//         }

//         if (
//             Array.isArray(
//                 googleFormResponse?.data
//             )
//         ) {
//             return googleFormResponse.data;
//         }

//         if (
//             Array.isArray(
//                 googleFormResponse?.result
//             )
//         ) {
//             return googleFormResponse.result;
//         }

//         return [];

//     }, [googleFormResponse]);


//     const servicesList = useMemo(() => {

//         if (
//             Array.isArray(
//                 servicesResponse
//             )
//         ) {
//             return servicesResponse;
//         }

//         if (
//             Array.isArray(
//                 servicesResponse?.data
//             )
//         ) {
//             return servicesResponse.data;
//         }

//         if (
//             Array.isArray(
//                 servicesResponse?.result
//             )
//         ) {
//             return servicesResponse.result;
//         }

//         return [];

//     }, [servicesResponse]);


//     // =====================================================
//     // Category Title
//     // =====================================================

//     const getCategoryTitle = (item) => {

//         if (item?.category_title) {
//             return item.category_title;
//         }

//         const found = servicesList.find(
//             (service) =>
//                 String(service?.id) ===
//                 String(item?.category)
//         );

//         return (
//             found?.title ||
//             found?.service_title ||
//             item?.category ||
//             "-"
//         );
//     };


//     // =====================================================
//     // Permission
//     // =====================================================

//     const currentModule = useMemo(() => {

//         return moduleInfo.find(
//             (item) =>
//                 String(
//                     item?.controller_name
//                 ).toLowerCase() ===
//                 "google_form"
//         );

//     }, [moduleInfo]);


//     const filteredBtnIconCreate =
//         currentModule?.create_permission === 1 ||
//         currentModule?.create_permission === "1" ||
//         currentModule?.create === 1 ||
//         currentModule?.create === "1";


//     const filteredBtnIconEdit =
//         currentModule?.edit_permission === 1 ||
//         currentModule?.edit_permission === "1" ||
//         currentModule?.edit === 1 ||
//         currentModule?.edit === "1";


//     const filteredBtnIconDelete =
//         currentModule?.delete_permission === 1 ||
//         currentModule?.delete_permission === "1" ||
//         currentModule?.delete === 1 ||
//         currentModule?.delete === "1";


//     // =====================================================
//     // Search
//     // =====================================================

//     const handleSearch = async (e) => {

//         e?.preventDefault();

//         try {

//             setSearchLoading(true);

//             const payload = {
//                 name: name.trim(),
//                 whatsapp: whatsapp.trim(),
//                 category: category,
//                 fromDate: fromDate || "",
//                 toDate: toDate || "",
//             };


//             const response = await axios.post(
//                 `${baseUrl}/Admin/google_form/google_form_search`,
//                 payload
//             );


//             let result = [];

//             if (
//                 Array.isArray(response?.data)
//             ) {
//                 result = response.data;
//             } else if (
//                 Array.isArray(response?.data?.data)
//             ) {
//                 result = response.data.data;
//             } else if (
//                 Array.isArray(response?.data?.result)
//             ) {
//                 result = response.data.result;
//             }


//             setSearchResults(result);

//             setIsSearched(true);

//         } catch (error) {

//             console.error(
//                 "Search error:",
//                 error
//             );

//             setSearchResults([]);

//             setIsSearched(true);

//         } finally {

//             setSearchLoading(false);

//         }

//     };


//     // =====================================================
//     // Reset Search
//     // =====================================================

//     const handleResetSearch = () => {

//         setName("");
//         setWhatsapp("");
//         setCategory("");
//         setFromDate("");
//         setToDate("");

//         setSearchResults([]);
//         setIsSearched(false);

//     };


//     // =====================================================
//     // Delete
//     // =====================================================

//     const handleDelete = async (id) => {

//         const confirmDelete =
//             window.confirm(
//                 "Are you sure you want to delete this Google Form?"
//             );

//         if (!confirmDelete) {
//             return;
//         }


//         try {

//             setDeleteLoading(id);

//             const response = await axios.post(
//                 `${baseUrl}/Admin/google_form/google_form_delete/${id}`
//             );


//             if (
//                 response?.data?.success
//             ) {

//                 alert(
//                     "Google Form deleted successfully"
//                 );

//                 await refetch();

//                 if (isSearched) {

//                     await handleSearch();

//                 }

//             } else {

//                 alert(
//                     response?.data?.message ||
//                     "Delete failed"
//                 );

//             }

//         } catch (error) {

//             console.error(
//                 "Delete error:",
//                 error
//             );

//             alert(
//                 "Something went wrong while deleting"
//             );

//         } finally {

//             setDeleteLoading(null);

//         }

//     };


//     // =====================================================
//     // Payment Status Toggle
//     // =====================================================

//     const handlePaymentStatusToggle =
//         async (item) => {

//             const currentStatus =
//                 Number(
//                     item?.payment_status
//                 );

//             const newStatus =
//                 currentStatus === 1
//                     ? 0
//                     : 1;


//             try {

//                 setPaymentLoadingId(
//                     item.id
//                 );


//                 const response =
//                     await axios.post(
//                         `${baseUrl}/Admin/google_form/google_form_payment_status_update/${item.id}`,

//                         {
//                             payment_status:
//                                 newStatus,
//                         }
//                     );


//                 if (
//                     response?.data?.success
//                 ) {

//                     await refetch();

//                     if (isSearched) {

//                         await handleSearch();

//                     }

//                 } else {

//                     alert(
//                         response?.data?.message ||
//                         "Payment status update failed"
//                     );

//                 }

//             } catch (error) {

//                 console.error(
//                     "Payment status error:",
//                     error
//                 );

//                 alert(
//                     "Something went wrong"
//                 );

//             } finally {

//                 setPaymentLoadingId(null);

//             }

//         };


//     // =====================================================
//     // Open Remarks Modal
//     // =====================================================

//     const handleOpenRemarksModal =
//         (item) => {

//             setSelectedGoogleForm(
//                 item
//             );

//             setRemarks(
//                 item?.remarks || ""
//             );

//             setShowRemarksModal(true);

//         };


//     // =====================================================
//     // Close Remarks Modal
//     // =====================================================

//     const handleCloseRemarksModal =
//         () => {

//             setShowRemarksModal(false);

//             setSelectedGoogleForm(null);

//             setRemarks("");

//         };


//     // =====================================================
//     // Submit Remarks
//     // =====================================================

//     const handleRemarksSubmit =
//         async (e) => {

//             e.preventDefault();


//             if (
//                 !selectedGoogleForm?.id
//             ) {

//                 return;

//             }


//             try {

//                 setRemarksLoading(true);


//                 const response =
//                     await axios.post(
//                         `${baseUrl}/Admin/google_form/google_form_remarks_update/${selectedGoogleForm.id}`,

//                         {
//                             remarks:
//                                 remarks,
//                         }
//                     );


//                 if (
//                     response?.data?.success
//                 ) {

//                     alert(
//                         "Remarks updated successfully"
//                     );

//                     handleCloseRemarksModal();

//                     await refetch();

//                     if (isSearched) {

//                         await handleSearch();

//                     }

//                 } else {

//                     alert(
//                         response?.data?.message ||
//                         "Remarks update failed"
//                     );

//                 }

//             } catch (error) {

//                 console.error(
//                     "Remarks error:",
//                     error
//                 );

//                 alert(
//                     "Something went wrong"
//                 );

//             } finally {

//                 setRemarksLoading(false);

//             }

//         };


//     // =====================================================
//     // Data for Export
//     // Image বাদ দিয়ে সব data
//     // =====================================================

//     const prepareExportData = (
//         data = []
//     ) => {

//         return data.map(
//             (item, index) => {

//                 return {

//                     SL: index + 1,

//                     Name:
//                         item?.name || "",

//                     "Shop Name":
//                         item?.shop_name || "",

//                     WhatsApp:
//                         item?.whatsapp || "",

//                     Facebook:
//                         item?.facebook || "",

//                     Bio:
//                         item?.bio || "",

//                     "bKash Mobile":
//                         item?.bkash_mobile || "",

//                     "bKash Transaction ID":
//                         item?.bkash_transaction_id ||
//                         "",

//                     Amount:
//                         item?.amount || "",

//                     Category:
//                         getCategoryTitle(item),

//                     Remarks:
//                         item?.remarks || "",

//                     "Payment Status":
//                         getPaymentStatus(
//                             item?.payment_status
//                         ),

//                     "Created By":
//                         item?.created_by_name ||
//                         item?.created_by ||
//                         "",

//                     "Created Date":
//                         formatDateTime(
//                             item?.created_date
//                         ),

//                     "Modified By":
//                         item?.modified_by_name ||
//                         item?.modified_by ||
//                         "",

//                     "Modified Date":
//                         formatDateTime(
//                             item?.modified_date
//                         ),

//                 };

//             }
//         );

//     };


//     // =====================================================
//     // Get Export Data
//     // =====================================================

//     const getCurrentExportData =
//         async () => {

//             if (
//                 isSearched
//             ) {

//                 return searchResults;

//             }


//             try {

//                 const response =
//                     await axios.get(
//                         `${baseUrl}/Admin/google_form/google_form_list`
//                     );


//                 if (
//                     Array.isArray(
//                         response?.data
//                     )
//                 ) {

//                     return response.data;

//                 }

//                 if (
//                     Array.isArray(
//                         response?.data?.data
//                     )
//                 ) {

//                     return response.data.data;

//                 }

//                 if (
//                     Array.isArray(
//                         response?.data?.result
//                     )
//                 ) {

//                     return response.data.result;

//                 }

//                 return [];

//             } catch (error) {

//                 console.error(
//                     "Export data error:",
//                     error
//                 );

//                 return [];

//             }

//         };


//     // =====================================================
//     // Excel
//     // =====================================================

//     const handleExcel = async () => {

//         try {

//             const data =
//                 await getCurrentExportData();

//             const exportData =
//                 prepareExportData(data);


//             if (!exportData.length) {

//                 alert(
//                     "No data found"
//                 );

//                 return;

//             }


//             const worksheet =
//                 XLSX.utils.json_to_sheet(
//                     exportData
//                 );

//             const workbook =
//                 XLSX.utils.book_new();


//             XLSX.utils.book_append_sheet(
//                 workbook,
//                 worksheet,
//                 "Google Form"
//             );


//             XLSX.writeFile(
//                 workbook,
//                 "google_form.xlsx"
//             );

//         } catch (error) {

//             console.error(
//                 "Excel error:",
//                 error
//             );

//         }

//     };


//     // =====================================================
//     // Word
//     // =====================================================

//     const handleWord = async () => {

//         try {

//             const data =
//                 await getCurrentExportData();

//             const exportData =
//                 prepareExportData(data);


//             if (!exportData.length) {

//                 alert(
//                     "No data found"
//                 );

//                 return;

//             }


//             const headers =
//                 Object.keys(
//                     exportData[0]
//                 );


//             const headerRow =
//                 new TableRow({

//                     children:
//                         headers.map(
//                             (header) =>
//                                 new TableCell({

//                                     children: [
//                                         new Paragraph({

//                                             children: [
//                                                 new TextRun(
//                                                     {
//                                                         text: String(
//                                                             header
//                                                         ),
//                                                         bold: true,
//                                                     }
//                                                 ),
//                                             ],

//                                             alignment:
//                                                 AlignmentType.CENTER,

//                                         }),
//                                     ],

//                                 })
//                         ),

//                 });


//             const dataRows =
//                 exportData.map(
//                     (row) =>
//                         new TableRow({

//                             children:
//                                 headers.map(
//                                     (header) =>
//                                         new TableCell({

//                                             children: [
//                                                 new Paragraph(
//                                                     String(
//                                                         row[
//                                                             header
//                                                         ] ?? ""
//                                                     )
//                                                 ),
//                                             ],

//                                         })
//                                 ),

//                         })
//                 );


//             const table =
//                 new Table({

//                     width: {
//                         size: 100,
//                         type:
//                             WidthType.PERCENTAGE,
//                     },

//                     rows: [
//                         headerRow,
//                         ...dataRows,
//                     ],

//                 });


//             const doc =
//                 new Document({

//                     sections: [
//                         {
//                             children: [

//                                 new Paragraph({

//                                     children: [
//                                         new TextRun(
//                                             {
//                                                 text:
//                                                     "Google Form List",
//                                                 bold: true,
//                                                 size: 28,
//                                             }
//                                         ),
//                                     ],

//                                     alignment:
//                                         AlignmentType.CENTER,

//                                 }),

//                                 new Paragraph(""),

//                                 table,

//                             ],
//                         },
//                     ],

//                 });


//             const blob =
//                 await Packer.toBlob(
//                     doc
//                 );


//             const url =
//                 window.URL.createObjectURL(
//                     blob
//                 );


//             const link =
//                 document.createElement(
//                     "a"
//                 );

//             link.href = url;

//             link.download =
//                 "google_form.docx";

//             document.body.appendChild(
//                 link
//             );

//             link.click();

//             document.body.removeChild(
//                 link
//             );

//             window.URL.revokeObjectURL(
//                 url
//             );

//         } catch (error) {

//             console.error(
//                 "Word error:",
//                 error
//             );

//             alert(
//                 "Word file generation failed"
//             );

//         }

//     };


//     // =====================================================
//     // PDF
//     // =====================================================

//     const handlePDF = async () => {

//         try {

//             const data =
//                 await getCurrentExportData();


//             if (!data.length) {

//                 alert(
//                     "No data found"
//                 );

//                 return;

//             }


//             const payload = {

//                 searchResults:
//                     data,

//                 selectedPrintSize:
//                     selectedPrintSize,

//                 orientation:
//                     orientation,

//                 fontSize:
//                     fontSize,

//                 CompanySetup: [
//                     {
//                         company_name:
//                             "",
//                         address:
//                             "",
//                         mobile:
//                             "",
//                         phone:
//                             "",
//                         email:
//                             "",
//                     },
//                 ],

//             };


//             const response =
//                 await axios.post(
//                     `${baseUrl}/Admin/google_form/google_form_pdf`,
//                     payload,
//                     {
//                         responseType:
//                             "blob",
//                     }
//                 );


//             const blob =
//                 new Blob(
//                     [response.data],
//                     {
//                         type:
//                             "application/pdf",
//                     }
//                 );


//             const url =
//                 window.URL.createObjectURL(
//                     blob
//                 );


//             const link =
//                 document.createElement(
//                     "a"
//                 );

//             link.href = url;

//             link.download =
//                 "google_form.pdf";

//             document.body.appendChild(
//                 link
//             );

//             link.click();

//             document.body.removeChild(
//                 link
//             );

//             window.URL.revokeObjectURL(
//                 url
//             );

//         } catch (error) {

//             console.error(
//                 "PDF error:",
//                 error
//             );

//             alert(
//                 "PDF generation failed"
//             );

//         }

//     };


//     // =====================================================
//     // Print
//     // =====================================================

//     const handlePrint = async () => {

//         try {

//             const data =
//                 await getCurrentExportData();


//             if (!data.length) {

//                 alert(
//                     "No data found"
//                 );

//                 return;

//             }


//             const payload = {

//                 searchResults:
//                     data,

//                 selectedPrintSize:
//                     selectedPrintSize,

//                 orientation:
//                     orientation,

//                 fontSize:
//                     fontSize,

//                 CompanySetup: [
//                     {
//                         company_name:
//                             "",
//                         address:
//                             "",
//                         mobile:
//                             "",
//                         phone:
//                             "",
//                         email:
//                             "",
//                     },
//                 ],

//             };


//             const response =
//                 await axios.post(
//                     `${baseUrl}/Admin/google_form/google_form_print`,
//                     payload
//                 );


//             const printWindow =
//                 window.open(
//                     "",
//                     "_blank"
//                 );


//             if (!printWindow) {

//                 alert(
//                     "Please allow popup window"
//                 );

//                 return;

//             }


//             printWindow.document.open();

//             printWindow.document.write(
//                 response.data
//             );

//             printWindow.document.close();

//         } catch (error) {

//             console.error(
//                 "Print error:",
//                 error
//             );

//             alert(
//                 "Print failed"
//             );

//         }

//     };


//     // =====================================================
//     // Current Data
//     // =====================================================

//     const displayData =
//         isSearched
//             ? searchResults
//             : pageUsers;


//     // =====================================================
//     // Render Table Row
//     // =====================================================

//     const renderRow = (
//         item,
//         index
//     ) => {

//         return (

//             <tr key={item?.id || index}>

//                 {/* SL */}

//                 <td>
//                     {isSearched
//                         ? index + 1
//                         : (
//                             (currentPage - 1) *
//                                 dataPerPage
//                         ) +
//                         index +
//                         1}
//                 </td>


//                 {/* Image */}

//                 <td>

//                     {item?.img ? (

//                         <img
//                             src={getImageUrl(
//                                 item.img
//                             )}
//                             alt={
//                                 item?.name ||
//                                 "Image"
//                             }
//                             style={{
//                                 width: "55px",
//                                 height: "55px",
//                                 objectFit:
//                                     "cover",
//                                 borderRadius:
//                                     "5px",
//                                 border:
//                                     "1px solid #ddd",
//                             }}
//                         />

//                     ) : (

//                         <span>
//                             No Image
//                         </span>

//                     )}

//                 </td>


//                 {/* Name */}

//                 <td>
//                     {item?.name || "-"}
//                 </td>


//                 {/* Shop Name */}

//                 <td>
//                     {item?.shop_name || "-"}
//                 </td>


//                 {/* WhatsApp */}

//                 <td>
//                     {item?.whatsapp || "-"}
//                 </td>


//                 {/* Facebook */}

//                 <td>
//                     {item?.facebook || "-"}
//                 </td>


//                 {/* Bio */}

//                 <td
//                     style={{
//                         minWidth:
//                             "200px",
//                     }}
//                 >
//                     {item?.bio || "-"}
//                 </td>


//                 {/* bKash Mobile */}

//                 <td>
//                     {item?.bkash_mobile ||
//                         "-"}
//                 </td>


//                 {/* Transaction ID */}

//                 <td>
//                     {item?.bkash_transaction_id ||
//                         "-"}
//                 </td>


//                 {/* Amount */}

//                 <td>
//                     {item?.amount || "0"}
//                 </td>


//                 {/* Category */}

//                 <td>
//                     {getCategoryTitle(item)}
//                 </td>


//                 {/* Remarks */}

//                 <td
//                     style={{
//                         minWidth:
//                             "180px",
//                     }}
//                 >
//                     {item?.remarks || "-"}
//                 </td>


//                 {/* Payment Status */}

//                 <td>

//                     <div
//                         style={{
//                             display:
//                                 "flex",
//                             alignItems:
//                                 "center",
//                             gap: "8px",
//                         }}
//                     >

//                         <label
//                             style={{
//                                 position:
//                                     "relative",
//                                 display:
//                                     "inline-block",
//                                 width:
//                                     "48px",
//                                 height:
//                                     "24px",
//                                 margin: 0,
//                             }}
//                         >

//                             <input
//                                 type="checkbox"
//                                 checked={
//                                     Number(
//                                         item?.payment_status
//                                     ) === 1
//                                 }
//                                 disabled={
//                                     paymentLoadingId ===
//                                     item?.id
//                                 }
//                                 onChange={() =>
//                                     handlePaymentStatusToggle(
//                                         item
//                                     )
//                                 }
//                                 style={{
//                                     opacity: 0,
//                                     width: 0,
//                                     height: 0,
//                                 }}
//                             />

//                             <span
//                                 style={{
//                                     position:
//                                         "absolute",
//                                     cursor:
//                                         paymentLoadingId ===
//                                         item?.id
//                                             ? "not-allowed"
//                                             : "pointer",
//                                     top: 0,
//                                     left: 0,
//                                     right: 0,
//                                     bottom: 0,
//                                     backgroundColor:
//                                         Number(
//                                             item?.payment_status
//                                         ) === 1
//                                             ? "#28a745"
//                                             : "#ccc",
//                                     transition:
//                                         "0.3s",
//                                     borderRadius:
//                                         "24px",
//                                 }}
//                             >

//                                 <span
//                                     style={{
//                                         position:
//                                             "absolute",
//                                         height:
//                                             "18px",
//                                         width:
//                                             "18px",
//                                         left:
//                                             Number(
//                                                 item?.payment_status
//                                             ) === 1
//                                                 ? "27px"
//                                                 : "3px",
//                                         bottom:
//                                             "3px",
//                                         backgroundColor:
//                                             "#fff",
//                                         transition:
//                                             "0.3s",
//                                         borderRadius:
//                                             "50%",
//                                     }}
//                                 />

//                             </span>

//                         </label>


//                         <span
//                             style={{
//                                 fontSize:
//                                     "12px",
//                                 fontWeight:
//                                     "600",
//                                 color:
//                                     Number(
//                                         item?.payment_status
//                                     ) === 1
//                                         ? "green"
//                                         : "#777",
//                             }}
//                         >
//                             {paymentLoadingId ===
//                             item?.id
//                                 ? "..."
//                                 : getPaymentStatus(
//                                     item?.payment_status
//                                 )}
//                         </span>

//                     </div>

//                 </td>


//                 {/* Created By */}

//                 <td>
//                     {item?.created_by_name ||
//                         item?.created_by ||
//                         "-"}
//                 </td>


//                 {/* Created Date */}

//                 <td>
//                     {formatDateTime(
//                         item?.created_date
//                     )}
//                 </td>


//                 {/* Modified By */}

//                 <td>
//                     {item?.modified_by_name ||
//                         item?.modified_by ||
//                         "-"}
//                 </td>


//                 {/* Modified Date */}

//                 <td>
//                     {formatDateTime(
//                         item?.modified_date
//                     )}
//                 </td>


//                 {/* Action */}

//                 <td>

//                     <div
//                         style={{
//                             display:
//                                 "flex",
//                             gap: "5px",
//                             alignItems:
//                                 "center",
//                         }}
//                     >

//                         {/* Remarks */}

//                         <button
//                             type="button"
//                             className="btn btn-info btn-sm"
//                             onClick={() =>
//                                 handleOpenRemarksModal(
//                                     item
//                                 )
//                             }
//                             title="Remarks"
//                         >
//                             <FaCommentDots />
//                         </button>


//                         {/* Edit */}

//                         {filteredBtnIconEdit && (

//                             <Link
//                                 href={`/Admin/google_form/google_form_edit/${item?.id}?page_group=${page_group}`}
//                                 className="btn btn-primary btn-sm"
//                                 title="Edit"
//                             >
//                                 <FaEdit />
//                             </Link>

//                         )}


//                         {/* Delete */}

//                         {filteredBtnIconDelete && (

//                             <button
//                                 type="button"
//                                 className="btn btn-danger btn-sm"
//                                 disabled={
//                                     deleteLoading ===
//                                     item?.id
//                                 }
//                                 onClick={() =>
//                                     handleDelete(
//                                         item?.id
//                                     )
//                                 }
//                                 title="Delete"
//                             >

//                                 {deleteLoading ===
//                                 item?.id
//                                     ? "..."
//                                     : (
//                                         <FaTrash />
//                                     )}

//                             </button>

//                         )}

//                     </div>

//                 </td>

//             </tr>

//         );

//     };


//     // =====================================================
//     // Total Data
//     // =====================================================

//     const totalData =
//         isSearched
//             ? searchResults.length
//             : googleFormAll.length;


//     const totalPages =
//         Math.ceil(
//             totalData / dataPerPage
//         );


//     // =====================================================
//     // Pagination URLs
//     // =====================================================

//     const makePageUrl = (page) => {

//         const params =
//             new URLSearchParams(
//                 searchParams.toString()
//             );

//         params.set(
//             "page",
//             String(page)
//         );

//         return `${pathname}?${params.toString()}`;

//     };


//     // =====================================================
//     // Loading
//     // =====================================================

//     if (isLoading && !isSearched) {

//         return (

//             <div
//                 className="container-fluid"
//                 style={{
//                     paddingTop:
//                         "30px",
//                     paddingBottom:
//                         "30px",
//                 }}
//             >

//                 <div
//                     className="text-center"
//                 >
//                     Loading...
//                 </div>

//             </div>

//         );

//     }


//     // =====================================================
//     // RETURN
//     // =====================================================

//     return (

//         <>

//             <div className="container-fluid">

//                 {/* ================================================= */}
//                 {/* Header */}
//                 {/* ================================================= */}

//                 <div
//                     className="d-flex justify-content-between align-items-center mb-3"
//                 >

//                     <div>

//                         <h4
//                             style={{
//                                 margin: 0,
//                             }}
//                         >
//                             Google Form List
//                         </h4>

//                         <small
//                             className="text-muted"
//                         >
//                             Total:
//                             {" "}
//                             {totalData}
//                         </small>

//                     </div>


//                     <div>

//                         {filteredBtnIconCreate && (

//                             <Link
//                                 href={`/Admin/google_form/google_form_create?page_group=${page_group}`}
//                                 className="btn btn-success"
//                             >
//                                 <FaPlus
//                                     className="mr-1"
//                                 />
//                                 Add Google Form
//                             </Link>

//                         )}

//                     </div>

//                 </div>


//                 {/* ================================================= */}
//                 {/* Search */}
//                 {/* ================================================= */}

//                 <div
//                     className="card mb-3"
//                 >

//                     <div
//                         className="card-body"
//                     >

//                         <form
//                             onSubmit={
//                                 handleSearch
//                             }
//                         >

//                             <div className="row">

//                                 {/* Name */}

//                                 <div className="col-md-3 mb-2">

//                                     <label>
//                                         <strong>
//                                             Name
//                                         </strong>
//                                     </label>

//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         placeholder="Search by name"
//                                         value={name}
//                                         onChange={(e) =>
//                                             setName(
//                                                 e.target.value
//                                             )
//                                         }
//                                     />

//                                 </div>


//                                 {/* WhatsApp */}

//                                 <div className="col-md-3 mb-2">

//                                     <label>
//                                         <strong>
//                                             WhatsApp
//                                         </strong>
//                                     </label>

//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         placeholder="Search by WhatsApp"
//                                         value={
//                                             whatsapp
//                                         }
//                                         onChange={(e) =>
//                                             setWhatsapp(
//                                                 e.target.value
//                                             )
//                                         }
//                                     />

//                                 </div>


//                                 {/* Category */}

//                                 <div className="col-md-3 mb-2">

//                                     <label>
//                                         <strong>
//                                             Category
//                                         </strong>
//                                     </label>

//                                     <select
//                                         className="form-control"
//                                         value={
//                                             category
//                                         }
//                                         onChange={(e) =>
//                                             setCategory(
//                                                 e.target.value
//                                             )
//                                         }
//                                     >

//                                         <option value="">
//                                             All Category
//                                         </option>

//                                         {servicesList.map(
//                                             (
//                                                 service,
//                                                 index
//                                             ) => (

//                                                 <option
//                                                     key={
//                                                         service?.id ||
//                                                         index
//                                                     }
//                                                     value={
//                                                         service?.id
//                                                     }
//                                                 >
//                                                     {
//                                                         service?.title ||
//                                                         service?.service_title ||
//                                                         "-"
//                                                     }
//                                                 </option>

//                                             )
//                                         )}

//                                     </select>

//                                 </div>


//                                 {/* From Date */}

//                                 <div className="col-md-3 mb-2">

//                                     <label>
//                                         <strong>
//                                             From Date
//                                         </strong>
//                                     </label>

//                                     <DatePicker
//                                         oneTap
//                                         format="yyyy-MM-dd"
//                                         placeholder="From date"
//                                         value={
//                                             fromDate
//                                                 ? new Date(
//                                                     fromDate
//                                                 )
//                                                 : null
//                                         }
//                                         onChange={(date) =>
//                                             setFromDate(
//                                                 date
//                                                     ? formatDate(
//                                                         date
//                                                     )
//                                                     : ""
//                                             )
//                                         }
//                                         style={{
//                                             width:
//                                                 "100%",
//                                         }}
//                                     />

//                                 </div>


//                                 {/* To Date */}

//                                 <div className="col-md-3 mb-2">

//                                     <label>
//                                         <strong>
//                                             To Date
//                                         </strong>
//                                     </label>

//                                     <DatePicker
//                                         oneTap
//                                         format="yyyy-MM-dd"
//                                         placeholder="To date"
//                                         value={
//                                             toDate
//                                                 ? new Date(
//                                                     toDate
//                                                 )
//                                                 : null
//                                         }
//                                         onChange={(date) =>
//                                             setToDate(
//                                                 date
//                                                     ? formatDate(
//                                                         date
//                                                     )
//                                                     : ""
//                                             )
//                                         }
//                                         style={{
//                                             width:
//                                                 "100%",
//                                         }}
//                                     />

//                                 </div>


//                                 {/* Search Buttons */}

//                                 <div
//                                     className="col-md-6 mb-2 d-flex align-items-end"
//                                 >

//                                     <button
//                                         type="submit"
//                                         className="btn btn-primary mr-2"
//                                         disabled={
//                                             searchLoading
//                                         }
//                                     >

//                                         <FaSearch
//                                             className="mr-1"
//                                         />

//                                         {searchLoading
//                                             ? "Searching..."
//                                             : "Search"}

//                                     </button>


//                                     <button
//                                         type="button"
//                                         className="btn btn-secondary"
//                                         onClick={
//                                             handleResetSearch
//                                         }
//                                     >
//                                         Reset
//                                     </button>

//                                 </div>

//                             </div>

//                         </form>

//                     </div>

//                 </div>


//                 {/* ================================================= */}
//                 {/* Export Settings */}
//                 {/* ================================================= */}

//                 <div
//                     className="card mb-3"
//                 >

//                     <div
//                         className="card-body"
//                     >

//                         <div className="row">

//                             {/* Paper Size */}

//                             <div className="col-md-2">

//                                 <label>
//                                     <strong>
//                                         Print Size
//                                     </strong>
//                                 </label>

//                                 <select
//                                     className="form-control"
//                                     value={
//                                         selectedPrintSize
//                                     }
//                                     onChange={(e) =>
//                                         setSelectedPrintSize(
//                                             e.target.value
//                                         )
//                                     }
//                                 >

//                                     <option value="A4">
//                                         A4
//                                     </option>

//                                     <option value="A5">
//                                         A5
//                                     </option>

//                                     <option value="Legal">
//                                         Legal
//                                     </option>

//                                     <option value="Letter">
//                                         Letter
//                                     </option>

//                                 </select>

//                             </div>


//                             {/* Orientation */}

//                             <div className="col-md-2">

//                                 <label>
//                                     <strong>
//                                         Orientation
//                                     </strong>
//                                 </label>

//                                 <select
//                                     className="form-control"
//                                     value={
//                                         orientation
//                                     }
//                                     onChange={(e) =>
//                                         setOrientation(
//                                             e.target.value
//                                         )
//                                     }
//                                 >

//                                     <option value="landscape">
//                                         Landscape
//                                     </option>

//                                     <option value="portrait">
//                                         Portrait
//                                     </option>

//                                 </select>

//                             </div>


//                             {/* Font Size */}

//                             <div className="col-md-2">

//                                 <label>
//                                     <strong>
//                                         Font Size
//                                     </strong>
//                                 </label>

//                                 <input
//                                     type="number"
//                                     className="form-control"
//                                     min="6"
//                                     max="20"
//                                     value={
//                                         fontSize
//                                     }
//                                     onChange={(e) =>
//                                         setFontSize(
//                                             Number(
//                                                 e.target.value
//                                             )
//                                         )
//                                     }
//                                 />

//                             </div>


//                             {/* Export Buttons */}

//                             <div
//                                 className="col-md-6 d-flex align-items-end"
//                             >

//                                 <button
//                                     type="button"
//                                     className="btn btn-danger mr-2"
//                                     onClick={
//                                         handlePDF
//                                     }
//                                 >
//                                     <FaFilePdf
//                                         className="mr-1"
//                                     />
//                                     PDF
//                                 </button>


//                                 <button
//                                     type="button"
//                                     className="btn btn-dark mr-2"
//                                     onClick={
//                                         handlePrint
//                                     }
//                                 >
//                                     <FaPrint
//                                         className="mr-1"
//                                     />
//                                     Print
//                                 </button>


//                                 <button
//                                     type="button"
//                                     className="btn btn-success mr-2"
//                                     onClick={
//                                         handleExcel
//                                     }
//                                 >
//                                     <FaFileExcel
//                                         className="mr-1"
//                                     />
//                                     Excel
//                                 </button>


//                                 <button
//                                     type="button"
//                                     className="btn btn-primary"
//                                     onClick={
//                                         handleWord
//                                     }
//                                 >
//                                     <FaFileWord
//                                         className="mr-1"
//                                     />
//                                     Word
//                                 </button>

//                             </div>

//                         </div>

//                     </div>

//                 </div>


//                 {/* ================================================= */}
//                 {/* Search Result Info */}
//                 {/* ================================================= */}

//                 {isSearched && (

//                     <div
//                         className="alert alert-info"
//                     >

//                         Search Result:
//                         {" "}
//                         <strong>
//                             {searchResults.length}
//                         </strong>

//                     </div>

//                 )}


//                 {/* ================================================= */}
//                 {/* Table */}
//                 {/* ================================================= */}

//                 <div
//                     className="card"
//                 >

//                     <div
//                         className="card-body p-0"
//                     >

//                         <div
//                             className="table-responsive"
//                         >

//                             <table
//                                 className="table table-bordered table-striped table-hover mb-0"
//                                 style={{
//                                     minWidth:
//                                         "2200px",
//                                 }}
//                             >

//                                 <thead
//                                     className="thead-dark"
//                                 >

//                                     <tr>

//                                         <th>
//                                             SL
//                                         </th>

//                                         <th>
//                                             Image
//                                         </th>

//                                         <th>
//                                             Name
//                                         </th>

//                                         <th>
//                                             Shop Name
//                                         </th>

//                                         <th>
//                                             WhatsApp
//                                         </th>

//                                         <th>
//                                             Facebook
//                                         </th>

//                                         <th>
//                                             Bio
//                                         </th>

//                                         <th>
//                                             bKash Mobile
//                                         </th>

//                                         <th>
//                                             bKash Transaction ID
//                                         </th>

//                                         <th>
//                                             Amount
//                                         </th>

//                                         <th>
//                                             Category
//                                         </th>

//                                         <th>
//                                             Remarks
//                                         </th>

//                                         <th>
//                                             Payment Status
//                                         </th>

//                                         <th>
//                                             Created By
//                                         </th>

//                                         <th>
//                                             Created Date
//                                         </th>

//                                         <th>
//                                             Modified By
//                                         </th>

//                                         <th>
//                                             Modified Date
//                                         </th>

//                                         <th>
//                                             Action
//                                         </th>

//                                     </tr>

//                                 </thead>


//                                 <tbody>

//                                     {searchLoading ||
//                                     (isLoading &&
//                                         !isSearched) ? (

//                                         <tr>

//                                             <td
//                                                 colSpan="18"
//                                                 className="text-center"
//                                             >
//                                                 Loading...
//                                             </td>

//                                         </tr>

//                                     ) : displayData.length >
//                                       0 ? (

//                                         displayData.map(
//                                             (
//                                                 item,
//                                                 index
//                                             ) =>
//                                                 renderRow(
//                                                     item,
//                                                     index
//                                                 )
//                                         )

//                                     ) : (

//                                         <tr>

//                                             <td
//                                                 colSpan="18"
//                                                 className="text-center"
//                                             >
//                                                 No data found
//                                             </td>

//                                         </tr>

//                                     )}

//                                 </tbody>

//                             </table>

//                         </div>

//                     </div>

//                 </div>


//                 {/* ================================================= */}
//                 {/* Pagination */}
//                 {/* ================================================= */}

//                 {!isSearched &&
//                     totalPages > 1 && (

//                         <div
//                             className="d-flex justify-content-between align-items-center mt-3"
//                         >

//                             {/* Per Page */}

//                             <div
//                                 className="d-flex align-items-center"
//                             >

//                                 <span className="mr-2">
//                                     Show
//                                 </span>

//                                 <select
//                                     className="form-control"
//                                     style={{
//                                         width:
//                                             "80px",
//                                     }}
//                                     value={
//                                         dataPerPage
//                                     }
//                                     onChange={(e) =>
//                                         setDataPerPage(
//                                             Number(
//                                                 e.target.value
//                                             )
//                                         )
//                                     }
//                                 >

//                                     <option value="10">
//                                         10
//                                     </option>

//                                     <option value="20">
//                                         20
//                                     </option>

//                                     <option value="50">
//                                         50
//                                     </option>

//                                     <option value="100">
//                                         100
//                                     </option>

//                                 </select>

//                                 <span className="ml-2">
//                                     entries
//                                 </span>

//                             </div>


//                             {/* Pagination */}

//                             <nav>

//                                 <ul className="pagination mb-0">

//                                     {/* Previous */}

//                                     <li
//                                         className={`page-item ${
//                                             currentPage <=
//                                             1
//                                                 ? "disabled"
//                                                 : ""
//                                         }`}
//                                     >

//                                         <Link
//                                             className="page-link"
//                                             href={
//                                                 currentPage >
//                                                 1
//                                                     ? makePageUrl(
//                                                         currentPage -
//                                                             1
//                                                     )
//                                                     : "#"
//                                             }
//                                         >
//                                             Previous
//                                         </Link>

//                                     </li>


//                                     {/* Pages */}

//                                     {Array.from(
//                                         {
//                                             length:
//                                                 totalPages,
//                                         },
//                                         (
//                                             _,
//                                             index
//                                         ) =>
//                                             index + 1
//                                     )
//                                         .filter(
//                                             (page) =>
//                                                 page ===
//                                                     1 ||
//                                                 page ===
//                                                     totalPages ||
//                                                 Math.abs(
//                                                     page -
//                                                         currentPage
//                                                 ) <=
//                                                     2
//                                         )
//                                         .map(
//                                             (
//                                                 page,
//                                                 index,
//                                                 arr
//                                             ) => {

//                                                 const previous =
//                                                     arr[
//                                                         index -
//                                                             1
//                                                     ];

//                                                 const showDots =
//                                                     previous &&
//                                                     page -
//                                                         previous >
//                                                         1;

//                                                 return (
//                                                     <React.Fragment
//                                                         key={
//                                                             page
//                                                         }
//                                                     >

//                                                         {showDots && (

//                                                             <li className="page-item disabled">

//                                                                 <span className="page-link">
//                                                                     ...
//                                                                 </span>

//                                                             </li>

//                                                         )}


//                                                         <li
//                                                             className={`page-item ${
//                                                                 currentPage ===
//                                                                 page
//                                                                     ? "active"
//                                                                     : ""
//                                                             }`}
//                                                         >

//                                                             <Link
//                                                                 className="page-link"
//                                                                 href={makePageUrl(
//                                                                     page
//                                                                 )}
//                                                             >
//                                                                 {
//                                                                     page
//                                                                 }
//                                                             </Link>

//                                                         </li>

//                                                     </React.Fragment>
//                                                 );

//                                             }
//                                         )}


//                                     {/* Next */}

//                                     <li
//                                         className={`page-item ${
//                                             currentPage >=
//                                             totalPages
//                                                 ? "disabled"
//                                                 : ""
//                                         }`}
//                                     >

//                                         <Link
//                                             className="page-link"
//                                             href={
//                                                 currentPage <
//                                                 totalPages
//                                                     ? makePageUrl(
//                                                         currentPage +
//                                                             1
//                                                     )
//                                                     : "#"
//                                             }
//                                         >
//                                             Next
//                                         </Link>

//                                     </li>

//                                 </ul>

//                             </nav>

//                         </div>

//                     )}


//             </div>


//             {/* ===================================================== */}
//             {/* Remarks Modal */}
//             {/* ===================================================== */}

//             {showRemarksModal && (

//                 <div
//                     className="modal fade show"
//                     style={{
//                         display:
//                             "block",
//                         backgroundColor:
//                             "rgba(0,0,0,0.5)",
//                         zIndex: 9999,
//                     }}
//                     tabIndex="-1"
//                 >

//                     <div
//                         className="modal-dialog modal-dialog-centered"
//                     >

//                         <div
//                             className="modal-content"
//                         >

//                             {/* Modal Header */}

//                             <div
//                                 className="modal-header"
//                             >

//                                 <h5
//                                     className="modal-title"
//                                 >
//                                     Update Remarks
//                                 </h5>


//                                 <button
//                                     type="button"
//                                     className="close"
//                                     onClick={
//                                         handleCloseRemarksModal
//                                     }
//                                     style={{
//                                         border:
//                                             "none",
//                                         background:
//                                             "transparent",
//                                         fontSize:
//                                             "25px",
//                                     }}
//                                 >
//                                     <FaTimes />
//                                 </button>

//                             </div>


//                             {/* Form */}

//                             <form
//                                 onSubmit={
//                                     handleRemarksSubmit
//                                 }
//                             >

//                                 {/* Body */}

//                                 <div
//                                     className="modal-body"
//                                 >

//                                     {/* User Info */}

//                                     {selectedGoogleForm && (

//                                         <div
//                                             className="mb-3 p-2"
//                                             style={{
//                                                 background:
//                                                     "#f5f5f5",
//                                                 borderRadius:
//                                                     "5px",
//                                             }}
//                                         >

//                                             <div>
//                                                 <strong>
//                                                     Name:
//                                                 </strong>
//                                                 {" "}
//                                                 {
//                                                     selectedGoogleForm?.name ||
//                                                     "-"
//                                                 }
//                                             </div>

//                                             <div>
//                                                 <strong>
//                                                     Shop:
//                                                 </strong>
//                                                 {" "}
//                                                 {
//                                                     selectedGoogleForm?.shop_name ||
//                                                     "-"
//                                                 }
//                                             </div>

//                                             <div>
//                                                 <strong>
//                                                     WhatsApp:
//                                                 </strong>
//                                                 {" "}
//                                                 {
//                                                     selectedGoogleForm?.whatsapp ||
//                                                     "-"
//                                                 }
//                                             </div>

//                                         </div>

//                                     )}


//                                     {/* Textarea */}

//                                     <div
//                                         className="form-group"
//                                     >

//                                         <label>
//                                             <strong>
//                                                 Remarks
//                                             </strong>
//                                         </label>

//                                         <textarea
//                                             className="form-control"
//                                             rows="6"
//                                             value={
//                                                 remarks
//                                             }
//                                             onChange={(
//                                                 e
//                                             ) =>
//                                                 setRemarks(
//                                                     e.target
//                                                         .value
//                                                 )
//                                             }
//                                             placeholder="Write remarks here..."
//                                             autoFocus
//                                         />

//                                     </div>

//                                 </div>


//                                 {/* Footer */}

//                                 <div
//                                     className="modal-footer"
//                                 >

//                                     <button
//                                         type="button"
//                                         className="btn btn-secondary"
//                                         onClick={
//                                             handleCloseRemarksModal
//                                         }
//                                         disabled={
//                                             remarksLoading
//                                         }
//                                     >
//                                         Close
//                                     </button>


//                                     <button
//                                         type="submit"
//                                         className="btn btn-primary"
//                                         disabled={
//                                             remarksLoading
//                                         }
//                                     >

//                                         {remarksLoading
//                                             ? "Submitting..."
//                                             : "Submit"}

//                                     </button>

//                                 </div>

//                             </form>

//                         </div>

//                     </div>

//                 </div>

//             )}


//             {/* ===================================================== */}
//             {/* Modal Backdrop */}
//             {/* ===================================================== */}

//             {showRemarksModal && (

//                 <div
//                     className="modal-backdrop fade show"
//                     style={{
//                         zIndex:
//                             9998,
//                     }}
//                     onClick={
//                         handleCloseRemarksModal
//                     }
//                 />

//             )}

//         </>

//     );

// };


// export default GoogleFormList;