import VerificationOTP from '@/app/(view)/admin/users/verification_code/page';
import React from 'react';

const VerificationCode = ({params}) => {
    const [id] = params.segments || []    
    // console.log (id) 
    return (
        <div>
            <VerificationOTP
            id={id}
            ></VerificationOTP>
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
export default VerificationCode;