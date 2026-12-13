'use client'

//ismile
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FaTimes, FaUpload } from 'react-icons/fa';
import { DatePicker } from 'rsuite';
import "react-quill/dist/quill.snow.css";
import dynamic from "next/dynamic"; // Next.js example
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });
import ReactCrop from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';
import Cropper from "cropperjs";          // must be v1.x  →  npm install cropperjs@1.6.2
import "cropperjs/dist/cropper.css";

const BlogUpdate = ({ id }) => {


    const [editorContent, setEditorContent] = useState("");

    const [page_group, setPageGroup] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('pageGroup') || '';
        }
        return '';
    });

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const storedUserId = localStorage.getItem('pageGroup');
            setPageGroup(storedUserId);
        }
    }, []);


    const [created, setCreated] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('userId') || '';
        }
        return '';
    });

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const storedUserId = localStorage.getItem('userId');
            setCreated(storedUserId);
        }
    }, []);



    const [assetInfo, setAssetInfo] = useState({
        blog_name: '', description: '', created_by: created, img: '', meta_keyword: "", amount_status: "", status: "", meta_description: ""
    });





    const { data: blogSingle = [], } = useQuery({
        queryKey: ['blogSingle'],
        queryFn: async () => {
            const res = await fetch(`https://foundationapi.nexpabd.com/Admin/blog/blog_all/${id}`);
            const data = await res.json();
            // Filter out the brand with id 
            // const filteredBrands = data.filter(brand => brand.id !== parseInt(id));
            return data;
        }
    });


    useEffect(() => {
        if (blogSingle?.length > 0) {
            const blog = blogSingle[0];

            setAssetInfo({
                blog_name: blog?.blog_name || '',
                meta_description: blog?.meta_description || '',
                created_by: created,
                img: blog?.img || '',
                meta_keyword: blog?.meta_keyword || '',
                amount_status: blog?.amount_status || '',
                status: blog?.status || '',
            });

            setEditorContent(blog?.description || '');
        }
    }, [blogSingle, created]);



    const [brandName, setBrandName] = useState('')

    const [descriptionLimit, setDescriptionLimit] = useState(false);
    const [keywordLimit, setKeywordLimit] = useState(false);

    const brand_input_change = (e) => {
        const { name, value } = e.target;
        let newValue = value;



        setAssetInfo((prev) => ({
            ...prev,
            [name]: newValue,

        }));
    };
    const router = useRouter()

    const brand_update = (e) => {
        e.preventDefault();
        const form = e.target; // Access the form

        if (!assetInfo.blog_name) {
            setBrandName('Please enter a blog name.');
            return; // Prevent further execution
        }


        // Retrieve the form's image value
        const data = {
            editorContent, assetInfo
        }
        // Make the fetch request
        console.log(data)
        fetch(`https://foundationapi.nexpabd.com/Admin/blog/blog_edit/${id}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
            .then(response => response.json())
            .then(data => {
                console.log(data);
                if (data) {
                    sessionStorage.setItem("message", "Data Update successfully!");
                    router.push(`/Admin/blog/blog_all?page_group=${page_group}`);
                }
            })
            .catch(error => {
                console.error('Error updating brand:', error);
            });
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
                        console.log(`File ${filePathToDelete} deleted successfully`);
                        // Update assetInfo to remove the file path
                        setAssetInfo(prevData => ({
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



    const [status, setStatus] = useState([]);
    useEffect(() => {
        fetch(`https://foundationapi.nexpabd.com/status/all_status`)
            .then(res => res.json())
            .then(data => setStatus(data))
    }, [])





    // ================= Upload Function =================
    const uploads = async (file, newName) => {
        const formData = new FormData();
        formData.append("files", file, newName);

        try {
            await axios.post(
                "https://foundationapi.nexpabd.com/blog/blog_image",
                formData
            );
        } catch (err) {
            console.log(err);
        }
    };

    // ================= Image Upload =================
    const handleImageUpload = () => {
        const input = document.createElement("input");
        input.setAttribute("type", "file");
        input.setAttribute("accept", "image/*");
        input.setAttribute("multiple", true);
        input.click();

        input.onchange = async () => {
            const files = Array.from(input.files);

            if (!files.length) return;

            const quill = document.querySelector(".ql-editor");

            for (let file of files) {
                const now = new Date();
                const uniqueId = Date.now();

                const year = now.getFullYear();
                const month = String(now.getMonth() + 1).padStart(2, "0");
                const day = String(now.getDate()).padStart(2, "0");
                const hour = String(now.getHours()).padStart(2, "0");
                const minute = String(now.getMinutes()).padStart(2, "0");

                const extension = file.name.split(".").pop();
                const fileName = file.name.split(".")[0];

                const newName = `${fileName}(${uniqueId}).${extension}`;

                const filePath = `blog/${year}/${month}/${day}/${hour}/${minute}/${newName}`;

                // upload image
                await uploads(file, newName);

                const imageUrl = `https://foundationapi.nexpabd.com/${filePath}`;

                // editor এ image insert হবে
                if (quill) {
                    const range =
                        window.getSelection()?.anchorOffset || 0;

                    setEditorContent((prev) => {
                        return prev + `<p><img src="${imageUrl}" /></p>`;
                    });
                }
            }
        };
    };

    // ================= Text Change =================
    const handleEditorChange = (content) => {
        setEditorContent(content);
    };

    // ================= Toolbar =================
    const modules = useMemo(
        () => ({
            toolbar: {
                container: [
                    [{ font: [] }, { size: [] }],
                    ["bold", "italic", "underline", "strike"],
                    [{ color: [] }, { background: [] }],
                    [{ script: "sub" }, { script: "super" }],
                    ["blockquote", "code-block"],
                    [{ header: 1 }, { header: 2 }],
                    ["link", "image", "video"],
                    [{ list: "ordered" }, { list: "bullet" }],
                    [{ indent: "-1" }, { indent: "+1" }],
                    [{ align: [] }],
                    ["clean"],
                ],
                handlers: {
                    image: handleImageUpload,
                },
            },
        }),
        []
    );

    const formats = [
        "font",
        "size",
        "bold",
        "italic",
        "underline",
        "strike",
        "color",
        "background",
        "script",
        "blockquote",
        "code-block",
        "header",
        "link",
        "image",
        "video",
        "list",
        "bullet",
        "indent",
        "align",
    ];




    const [selectedFile, setSelectedFile] = useState(Array(assetInfo.length).fill(null));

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
            setAssetInfo((prevAssetInfo) => ({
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



    const brand_image_removes = (index) => {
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
                        setAssetInfo(prevData => ({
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






    return (
        // col-md-12
        // <div class=" body-content bg-light">
        <div class="container-fluid">
            <div class=" row ">


                <div className='col-12 p-4'>
                    <div className='card'>
                        <div class=" border-primary shadow-sm border-0">
                            <div class="card-header  card_header_bg py-1  custom-card-header  card_header_bg clearfix bg-gradient-primary text-white">
                                {/* <h5 class="card-title font-weight-bold mb-0 card-header-color float-left mt-1">blog Creates</h5> */}
                                <div class="card-title font-weight-bold mb-0 card-header-color float-right">
                                    <Link href={`/Admin/blog/blog_all?page_group=${page_group}`} class="btn btn-sm btn-info"> blog List</Link></div>
                            </div>
                            <form action="" onSubmit={brand_update}>
                                <div class="card-body">
                                    <div class=" row no-gutters">
                                        <div class="col-md-12">
                                            <div class="form-group row">

                                                <label class="col-form-label col-md-3"><strong>Title  Name<small><sup><small><i class="text-danger fas fa-star"></i></small></sup></small>:</strong></label>
                                                <div class="col-md-8">
                                                    <input type="text" name="blog_name" value={assetInfo.blog_name} onChange={brand_input_change}
                                                        class="form-control form-control-sm  required "
                                                        placeholder='Enter  Name'
                                                        maxLength={256}
                                                    />

                                                    {
                                                        brandName && (
                                                            <p className='text-danger'>{brandName}</p>
                                                        )
                                                    }
                                                    {assetInfo.blog_name.length > 255 && (
                                                        <p className='text-danger'> name cannot more than 255 characters.</p>
                                                    )}

                                                </div>
                                            </div>



                                            <div class="form-group row">
                                                <label class="col-form-label col-md-3"><strong>Description:</strong></label>
                                                <div className='form-group col-md-8'>

                                                    <ReactQuill
                                                        value={editorContent} // clean version দেখাবে
                                                        onChange={handleEditorChange}

                                                        modules={modules}
                                                        formats={formats}
                                                        theme="snow"
                                                    />
                                                    {/* <small className="text-muted">{assetInfo.meta_keyword.length} / 500</small> */}
                                                </div>
                                            </div>

                                            <div className="form-group row">
                                                <label className="col-form-label col-md-3">
                                                    <strong>Meta Description:</strong>
                                                </label>

                                                <div className="form-group col-md-8">
                                                    <textarea type="text" name="meta_description" value={assetInfo.meta_description} onChange={brand_input_change}
                                                        class="form-control form-control-sm  required "
                                                        placeholder='Enter  meta description'
                                                        rows={5}
                                                    />


                                                </div>
                                            </div>

                                            <div className="form-group row">
                                                <label className="col-form-label col-md-3">
                                                    <strong>Amount:</strong>
                                                </label>

                                                <div className="form-group col-md-8">
                                                    <input
                                                        value={assetInfo.meta_keyword}
                                                        onChange={brand_input_change}
                                                        name="meta_keyword"
                                                        className="form-control form-control-sm"
                                                        placeholder="Enter meta amount"

                                                    />
                                                    <select value={assetInfo.amount_status}
                                                        onChange={brand_input_change} className="form-control form-control-sm" name="amount_status" id="">
                                                        <option value="">Select</option>
                                                        <option value="1">Active</option>
                                                        <option value="2">Inactive</option>
                                                    </select>

                                                    {/* Counter */}
                                                    <small className="text-muted">
                                                        {assetInfo.meta_keyword.trim() === ""
                                                            ? 0
                                                            : assetInfo.meta_keyword.trim().split(/\s+/).length} / 10 words
                                                    </small>

                                                    {/* Max Message */}
                                                    {keywordLimit && (
                                                        <div className="text-danger small">
                                                            Max length exceeded (10 words allowed)
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="form-group row">
                                                <label className="col-form-label col-md-3">
                                                    <strong>Status:</strong>
                                                </label>

                                                <div className="form-group col-md-8">
                                                    <select value={assetInfo.status}
                                                        onChange={brand_input_change} className="form-control form-control-sm" name="status" id="">
                                                        <option value="">Select</option>
                                                        <option value="1">Active</option>
                                                        <option value="2">Inactive</option>
                                                    </select>



                                                </div>
                                            </div>


                                            <div class="form-group row">
                                                <label class="col-form-label col-md-3"><strong> Image:</strong></label>
                                                <div class="col-md-8">

                                                    <div>
                                                        <span class="btn btn-success btn-sm " >
                                                            <label for="fileInput" className='mb-0' ><FaUpload></FaUpload><span className='ml-1'>Select Image</span></label>
                                                            <input
                                                                // multiple
                                                                // name="img"
                                                                onChange={brand_file_change}
                                                                type="file" id="fileInput" style={{ display: "none" }} />
                                                        </span>
                                                    </div>

                                                    {selectedFile[0] ?
                                                        <>
                                                            <img className="w-75 mb-2 img-thumbnail" onChange={(e) => brand_file_change(e)} src={URL.createObjectURL(selectedFile[0])} alt="Uploaded File" />

                                                            <input type="hidden" name="file_path" value={selectedFile[0].path} />
                                                            <button onClick={brand_image_remove} type="button" className="btn btn-danger btn-sm position-absolute float-right ml-n4" ><FaTimes></FaTimes></button>
                                                        </>
                                                        :
                                                        <>
                                                            {
                                                                assetInfo.img ?
                                                                    <>

                                                                        <img
                                                                            className="w-75"
                                                                            src={`https://foundationapi.nexpabd.com/${assetInfo.img}`}
                                                                            alt="Uploaded File"
                                                                        />
                                                                        <button
                                                                            onClick={brand_image_remove}
                                                                            type="button"
                                                                            className="btn btn-danger btn-sm position-absolute float-right ml-n4"
                                                                        >
                                                                            <FaTimes />
                                                                        </button>
                                                                    </>
                                                                    :
                                                                    ''
                                                            }
                                                        </>
                                                    }
                                                    {
                                                        file_size_error && (
                                                            <p className='text-danger'>{file_size_error}</p>
                                                        )
                                                    }

                                                </div>
                                            </div>







                                        </div>

                                        {/* date  */}

                                        <div className="form-group row">
                                            <div className="offset-md-3 col-sm-6">

                                                <input type="submit" name="create" className="btn btn-success btn-sm" value="Submit" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlogUpdate;
