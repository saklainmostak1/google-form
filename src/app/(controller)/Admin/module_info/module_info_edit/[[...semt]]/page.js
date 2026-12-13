


import AdminPageEditAll from '@/app/(view)/admin/module_info/module_info_edit/page';
import React from 'react';

const AdminPageEdit = ({ params }) => {
    const [id] = params.semt || []

   
    return (
        <div>
          <AdminPageEditAll
                        id={id}
                       
                    ></AdminPageEditAll>
             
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
            semt: [item.id.toString()],
        }));
    } catch (error) {
        console.error('Failed to fetch product data:', error);
        return [];
    }
}
export default AdminPageEdit;