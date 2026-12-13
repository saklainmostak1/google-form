'use client'
import { useSearchParams } from 'next/navigation';
export const dynamic = 'force-dynamic';
//ismile
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { FaTimes, FaUpload } from 'react-icons/fa';
import '../../../admin_layout/modal/fa.css'


const EditServices = ({ id }) => {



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

    const [modified, setUserId] = useState(() => {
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



    const { data: servicess = [], isLoading, refetch } = useQuery({
        queryKey: ['servicess'],
        queryFn: async () => {
            const res = await fetch(`https://foundationapi.nexpabd.com/Admin/services/services_list`);
            const data = await res.json();
            // Filter out the services with id 
            const filteredservicess = data.filter(services => services.id !== parseInt(id));
            return filteredservicess;
        }
    });

    // console.log (servicess);

    const [servicesSingle, setservicesSingle] = useState([])
    useEffect(() => {
        fetch(`https://foundationapi.nexpabd.com/Admin/services/services_all/${id}`)
            .then(Response => Response.json())
            .then(data => setservicesSingle(data))
    }, [id])

    // console.log (servicesSingle[0])




    const [servicesData, setservicesData] = useState({
        title: '',
        status: '',
        modified_by: ''
    });


    const [selectedFile, setSelectedFile] = useState(Array(servicesData.length).fill(null));




    useEffect(() => {

        setservicesData({
            title: servicesSingle[0]?.title || '',
            status: servicesSingle[0]?.status || '',

            modified_by: modified
        });

    }, [servicesSingle, modified, selectedFile]);

    // console.log (servicesData, selectedFile?.name)

    const [sameservicesName, setSameservicesName] = useState([])
    const [servicesName, setservicesName] = useState('')
    const [error, setError] = useState([]);

    const services_input_change = (event) => {
        const name = event.target.name
        const value = event.target.value
        const attribute = { ...servicesData }
        attribute[name] = value
        setservicesData(attribute)
        // setSameservicesName('')
        const existingservices = servicess.find((services) => services?.title?.toLowerCase() === servicesData?.title?.toLowerCase());
        if (!existingservices) {
            // Show error message
            setSameservicesName("");
        }

        const servicesName = attribute['title']
        if (!servicesName || servicesName === '') {
            setservicesName('Please enter a services name.');
        } else {
            setservicesName("");
        }

    };

    const router = useRouter()

    const services_update = (e) => {
        e.preventDefault()
        if (!servicesData.title) {
            setservicesName('Please enter a services name.');
            return; // Prevent further execution
        }


        const existingservices = servicess.find((services) => services.title.toLowerCase() === servicesData.title.toLowerCase());
        if (existingservices) {
            // Show error message
            setSameservicesName("services name already exists. Please choose a different services name.");

        }

        else {

            fetch(`https://foundationapi.nexpabd.com/Admin/services/services_edit/${id}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(servicesData)
            })
                .then(response => response.json())
                .then(data => {
                    // console.log (data);
                    if (data.affectedRows > 0) {
                        sessionStorage.setItem("message", "Data Update successfully!");
                        router.push('/Admin/services/services_all')

                    }
                    // Handle success or show a success message to the user
                })
                .catch(error => {
                    console.error('Error updating services:', error);
                    // Handle error or show an error message to the user
                });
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
                            <div class="card-header py-1  custom-card-header clearfix bg-gradient-primary text-white">
                                <h5 class="card-title font-weight-bold mb-0 card-header-color float-left mt-1">Update Services</h5>
                                <div class="card-title font-weight-bold mb-0 card-header-color float-right">
                                    <Link href={`/Admin/services/services_all?page_group=${page_group}`} class="btn btn-sm btn-info"> Services List</Link></div>
                            </div>
                            <form action="" onSubmit={services_update}>

                                <div class="card-body">


                                    <div class="form-group row">
                                        <label class="col-form-label col-md-3"><strong>Services Title<small><sup><small><i class="text-danger fas fa-star"></i></small></sup></small>:</strong></label>
                                        <div class="col-md-6">
                                            <input type="text" name="title" defaultValue={servicesData.title} onChange={services_input_change}
                                                class="form-control form-control-sm  required "
                                                placeholder='services Name'
                                                maxLength={256}
                                            />
                                            {
                                                sameservicesName && (
                                                    <p className='text-danger'>{sameservicesName}</p>
                                                )
                                            }
                                            {
                                                servicesName && (
                                                    <p className='text-danger'>{servicesName}</p>
                                                )
                                            }
                                            {servicesData.title.length > 255 && (
                                                <p className='text-danger'>services name cannot more than 255 characters.</p>
                                            )}

                                        </div>
                                    </div>
                                    <div class="form-group row">
                                        <label class="col-form-label col-md-3"><strong>Services Title<small><sup><small><i class="text-danger fas fa-star"></i></small></sup></small>:</strong></label>
                                        <div class="col-md-6">
                                            <select name="status"
                                                value={servicesData.status}
                                                onChange={services_input_change}
                                                className="form-control form-control-sm mb-2 mt-2">
                                                <option value="">Select Status</option>
                                                <option value="1">Active</option>
                                                <option value="2">Inactive</option>
                                            </select>

                                        </div>
                                    </div>




                                    <div className="form-group row">
                                        <div className="offset-md-3 col-sm-6">

                                            <input type="submit" name="create" className="btn btn-success btn-sm" value="Submit" />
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

export default EditServices;
