'use client'
import { useSearchParams } from 'next/navigation';
export const dynamic = 'force-dynamic';
//ismile
import React, { useState, useEffect } from 'react';
import '../../../../(view)/admin_layout/modal/fa.css'
import axios from 'axios';
import Link from 'next/link';
import { FaDownload, FaTimes, FaUpload } from 'react-icons/fa';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import * as XLSX from "xlsx";
import Swal from "sweetalert2";
const ExcelJS = require('exceljs');
import '../../../admin_layout/modal/fa.css'

const ServiceCreate = () => {


    const [page_group, setPage_group] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('pageGroup') || '';
        }
        return '';
    });

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const storedUserId = localStorage.getItem('pageGroup');
            setPage_group(storedUserId);
        }
    }, []);

    const [created, setUserId] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('userId') || '';
        }
        return '';
    });

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const storedUserId = localStorage.getItem('userId');
            setUserId(storedUserId);
        }
    }, []);


    const { data: servicess = [], isLoading, refetch
    } = useQuery({
        queryKey: ['servicess'],
        queryFn: async () => {
            const res = await fetch(`https://foundationapi.nexpabd.com/Admin/services/services_list`)

            const data = await res.json()
            return data
        }
    })

    // console.log (servicess)


    let [fields, setFields] = useState([{
        title: '', status: '',
        file_path: '', description: '', created_by: created
    }]);

    const [numToAdd, setNumToAdd] = useState(1);

    const [selectedFile, setSelectedFile] = useState(Array(fields.length).fill(null));

    const [rowError, setRowErrors] = useState([]);

    const [sameservicesName, setSameservicesName] = useState([])


    const barnd_change = (index, event) => {

        const newFields = [...fields];

        if (event.target.type === 'file') {
            newFields[index][event.target.name] = event.target.files[0];

        } else {
            newFields[index][event.target.name] = event.target.value;

        }
        const brandName = newFields[index]['title'];
        if (brandName) {
            setRowErrors(""); // Clear the error message

        }


        const matchingBrand = servicess.find(item => item.title.toLowerCase() === brandName.toLowerCase());
        if (!matchingBrand) {
            setSameservicesName('');
            // You can also set an error state to show the message in the UI instead of using alert
        }

        // const matchingBrand = brands.find(item => item.brand_name.toLowerCase() === brandName.toLowerCase());
        // if (matchingBrand) {
        //     setSameBrandName('Brand name already exists!');
        //     // You can also set an error state to show the message in the UI instead of using alert
        // }
        // else {
        //     setSameBrandName("")
        // }


        setFields(newFields);


    };

    // add one more form
    const services_add_more = () => {
        const numToAddInt = parseInt(numToAdd);
        if (!isNaN(numToAddInt) && numToAddInt > 0) {
            const newInputValues = [...fields];
            for (let i = 0; i < numToAddInt; i++) {
                newInputValues.push({
                    title: '',
                    created_by: created,
                    status: ""
                });
            }
            setFields(newInputValues);
            setNumToAdd(1);
        }
    };


    // remove one form
    const services_remove_field = (index) => {

        const confirmDelete = window.confirm('Sure you want to delete this?');

        if (confirmDelete) {
            const newSelectedFiles = [...selectedFile];
            const newFields = [...fields];

            newFields.splice(index, 1);
            setFields(newFields);

            newSelectedFiles.splice(index, 1);
            setSelectedFile(newSelectedFiles);
        }


    };



    const services_create = (event) => {

        event.preventDefault();

        const newErrors = new Array(fields.length).fill('');
        const isValid = fields.every((inputValue, index) => {
            if (!inputValue.title.trim()) {
                newErrors[index] = 'services Name must be filled.';
                return false;
            }
            return true;
        });

        if (!isValid) {
            setRowErrors(newErrors);
            return;
        }
        setRowErrors(new Array(fields.length).fill(''));



        const normalizeservicesName = (name) => {
            return name?.trim().replace(/\s+/g, '');
        };

        if (fields.length === 1) {
            const newErrorSameservicesName = new Array(fields.length).fill('');
            const isValidsSameservices = fields.every((inputValue, index) => {
                const isExistingservices = servicess.find(item => normalizeservicesName(item.title.toLowerCase()) === normalizeservicesName(inputValue.title.toLowerCase()));
                if (isExistingservices) {
                    newErrorSameservicesName[index] = 'services name already exists!';
                    return false;
                }
                return true;
            });

            if (!isValidsSameservices) {
                setSameservicesName(newErrorSameservicesName);
                return;
            }
            setSameservicesName(new Array(fields.length).fill(''));
        } else if (fields.length > 1) {
            const newErrorSameservicesName = new Array(fields.length).fill('');
            let errorMessageSet = false;

            fields.forEach((inputValue, index) => {
                const isExistingservices = servicess.find(item => normalizeservicesName(item.title.toLowerCase()) === normalizeservicesName(inputValue.title.toLowerCase()));
                if (isExistingservices && !errorMessageSet) {
                    newErrorSameservicesName[index] = 'services name already exists!';
                    errorMessageSet = true;
                }
            });

            setSameservicesName(newErrorSameservicesName);
        }

        const normalizedservicesNames = fields.map(inputValue => normalizeservicesName(inputValue.title.toLowerCase()));
        const uniqueservicesNames = Array.from(new Set(normalizedservicesNames));
        const uniqueFields = uniqueservicesNames.map(servicesName => {
            const index = normalizedservicesNames.indexOf(servicesName);
            return fields[index];
        });

        fetch(`https://foundationapi.nexpabd.com/Admin/services/services_create`, {
            method: 'POST',
            headers: {
                'content-type': 'application/json',
            },
            body: JSON.stringify(uniqueFields),
        })
            .then((Response) =>
                Response.json()
            )
            .then((data) => {
                if (data[0]?.affectedRows > 0) {
                    sessionStorage.setItem("message", "Data saved successfully!");
                    router.push('/Admin/services/services_all');
                }
                // console.log (data)

            })
            .catch((error) => console.error(error));
    }




    const router = useRouter();


    const [status, setStatus] = useState([]);
    useEffect(() => {
        fetch(`https://foundationapi.nexpabd.com/status/all_status`)
            .then(res => res.json())
            .then(data => setStatus(data))
    }, [])










    return (
        <div class="container-fluid">
            <div class=" row ">

                <div className='col-12 p-4'>
                    <div className='card'>
                        <div className="card-default">
                            <div className="card-header custom-card-header py-1 clearfix bg-gradient-primary text-white">
                                <h5 className="card-title card-header-color font-weight-bold mb-0  float-left mt-1">Create Services</h5>
                                <div className="card-title card-header-color font-weight-bold mb-0  float-right ">
                                    <Link href={`/Admin/services/services_all?page_group=${page_group}`} className="btn btn-sm btn-info h-50">Services List</Link>
                                </div>
                            </div>

                            <div className="alert alert-warning mb-0 mx-4 mt-4 text-danger font-weight-bold" role="alert">
                                (<small><sup><i className="text-danger fas fa-star"></i></sup></small>) field required
                            </div>
                            <div className="card-body">
                                <div>
                                    <div className="card-header bg-gradient-primary custom-card-header py-1 clearfix  text-light">
                                        <div className="card-title  card-header-color font-weight-bold mb-0 float-left mt-1">
                                            <strong>Services Title</strong>
                                        </div>
                                        <div className="card-title card-header-color font-weight-bold mb-0 float-right">

                                            <div className="input-group">
                                                <input style={{ width: '80px', marginTop: '1px', color: 'black' }} type="number" min="1" className="form-control-sm" placeholder="Enter number of forms to add" value={numToAdd} onChange={(event) => setNumToAdd(event.target.value)} />
                                                <div className="input-group-append">
                                                    <button type="button" className="btn btn-info btn-sm py-1 add_more " onClick={services_add_more}>
                                                        Add More
                                                    </button>
                                                </div>
                                            </div>

                                        </div>
                                    </div>
                                    <div>
                                        <form className="form-horizontal" onSubmit={services_create}>
                                            <div className="form-group row">
                                                {
                                                    fields.map((field, index) => (

                                                        <div key={index} className={`services-item d-lg-flex d-md-flex col-lg-12 mx-auto justify-content-between mt-2`}>

                                                            <div className='col-lg-6  border'>

                                                                {/* <label className='font-weight-bold'>Services Title<small><sup><small><i class="text-danger fas fa-star"></i></small></sup></small></label> */}

                                                                <input
                                                                    type="text"

                                                                    name="title"
                                                                    className="form-control form-control-sm mb-2 mt-2"
                                                                    placeholder="Enter Services Titel"
                                                                    value={field.title}
                                                                    onChange={(e) => barnd_change(index, e)}
                                                                    maxLength={256}
                                                                />
                                                                {/* <small className="text-muted">{field.title.length} / 255</small> */}
                                                                {field.title.length > 255 && (
                                                                    <p className='text-danger'>services name cannot more than 255 characters.</p>
                                                                )}
                                                                {
                                                                    rowError[index] && <p className='text-danger'>{rowError[index]}</p>
                                                                }
                                                                {
                                                                    sameservicesName[index] && <p className='text-danger'>{sameservicesName}</p>
                                                                }

                                                            </div>

                                                            <div className='col-lg-3 border'>
                                                                <select name="status"
                                                                    value={field.status}
                                                                    onChange={(e) => barnd_change(index, e)}
                                                                    className="form-control form-control-sm mb-2 mt-2">
                                                                    <option value="">Select Status</option>
                                                                    <option value="1">Active</option>
                                                                    <option value="2">Inactive</option>
                                                                </select>

                                                            </div>
                                                            <div className='col-lg-3 border'>
                                                                {/* <label className='font-weight-bold'>Action</label> */}
                                                                <button type="button" className="btn btn-danger btn-sm form-control form-control-sm mb-2 mt-2" onClick={() => services_remove_field(index)} >
                                                                    <i className="fas fa-trash-alt"></i>
                                                                </button>

                                                            </div>

                                                        </div>
                                                    ))
                                                }

                                            </div>
                                            <div className="form-group row">
                                                <div className="offset-md-3 col-sm-6">
                                                    <input type="submit" name="create" className="btn btn-success btn-sm" value="Submit" />
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>


    );
};

export default ServiceCreate;





// const newError = new Array(fields.length).fill('');
// const isValids = fields.every((inputValue, index) => {
//     if (!inputValue.file_path.trim()) {
//         newError[index] = 'This must be filled.';
//         return false;
//     }
//     return true;
// });

// if (!isValids) {
//     setError(newError);
//     return;
// }
// setError(new Array(fields.length).fill(''));

// 'use client'
//ismile
// import React, { useState } from 'react';
// import * as XLSX from "xlsx";

// const servicesCreate = () => {

//     const [fileData, setFileData] = useState([]);

//     const services_file_upload = (e) => {
//         const files = e.target.files;
//         const newData = [];

//         for (let i = 0; i < files.length; i++) {
//             const reader = new FileReader();
//             reader.onload = (e) => {
//                 const data = e.target.result;
//                 const workbook = XLSX.read(data, { type: "binary" });
//                 const sheetName = workbook.SheetNames[0];
//                 const sheet = workbook.Sheets[sheetName];
//                 const rows = XLSX.utils.sheet_to_json(sheet, { header: 1 });
//                 newData.push(rows);
//                 if (newData.length === files.length) {
//                     setFileData([...fileData, ...newData]);
//                 }
//             };
//             reader.readAsBinaryString(files[i]);
//         }
//     };

//     return (
//          <div>
//             <input type="file" multiple accept=".xlsx, .xls" onChange={services_file_upload} />
//             <div>
//                 {fileData.map((data, fileIndex) => (
//                     <div key={fileIndex}>
//                         {/* <h2>File {fileIndex + 1}</h2> */}
//                         {data.map((row, rowIndex) => (
//                             <div key={rowIndex}>
//                                 {row.map((cell, cellIndex) => (
//                                     <input
//                                         key={cellIndex}
//                                         type="text"
//                                         defaultValue={cell}
//                                         onChange={(e) => {
//                                             const newData = [...fileData];
//                                             newData[fileIndex][rowIndex][cellIndex] = e.target.value;
//                                             setFileData(newData);
//                                         }}
//                                     />
//                                 ))}
//                             </div>
//                         ))}
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// };

// export default servicesCreate;
