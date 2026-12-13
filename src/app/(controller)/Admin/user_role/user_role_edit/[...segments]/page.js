import UserRoleEdit from '@/app/(view)/admin/user_roles/user_role_edit/page';
import React from 'react';

const UserRoleEdits = ({params}) => {
    const [id] = params.segments || []    
    // console.log (id) 
    return (
        <div>
            <UserRoleEdit
            id={id}
            ></UserRoleEdit>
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

        return data?.map((item) => ({
            segments: [item.id.toString()],
        }));
    } catch (error) {
        console.error('Failed to fetch product data:', error);
        return [];
    }
}
export default UserRoleEdits;