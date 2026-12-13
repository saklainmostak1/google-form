

import EditServices from '@/app/(view)/admin/services/service_update/page';
import React from 'react';

const ServicesEdit = ({params}) => {

    const [id] = params.segments || []    
    // console.log (id) 


    return (
        <div>
            <EditServices
            id={id}
            ></EditServices>
        </div>
    );
};
export async function generateStaticParams() {
    try {
        const res = await fetch('https://jsonplaceholder.typicode.com/todos', {
            cache: 'no-store'
        });
        const data = await res.json();

        // console.log ('Static paths generated:', data);

        return data.map((item) => ({
            segments: [item.id.toString()],
        }));
    } catch (error) {
        console.error('Failed to fetch product data:', error);
        return [];
    }
}
export default ServicesEdit;