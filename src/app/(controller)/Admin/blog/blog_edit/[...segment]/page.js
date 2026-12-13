
import BlogUpdate from '@/app/(view)/admin/blog/blog_update/page';

import React from 'react';

const EditBlog = ({params}) => {
    const [id] = params.segment || [];
    console.log(id);
    return (
        <div>
            <BlogUpdate
            id={id}
            ></BlogUpdate>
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
            segment: [item.id.toString()],
        }));
    } catch (error) {
        console.error('Failed to fetch product data:', error);
        return [];
    }
}
export default EditBlog;