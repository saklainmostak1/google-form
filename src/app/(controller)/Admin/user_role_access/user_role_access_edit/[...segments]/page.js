import React from 'react';
import UpdateUserRoleAccess from '../../../../../(view)/admin/user_role_access/user_role_access_update/page';

const EditUserRoleAccess = ({params}) => {

    const [id] = params.segments || []
    // console.log (id)


    return (
        <div>
            <UpdateUserRoleAccess
            id={id}
            ></UpdateUserRoleAccess>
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
export default EditUserRoleAccess;