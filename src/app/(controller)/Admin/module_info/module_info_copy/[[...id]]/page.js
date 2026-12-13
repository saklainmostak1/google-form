
 //ismile
import AdminPageCopyAll from '@/app/(view)/admin/module_info/module_info_copy/page';


const AdminPageCopy = ({ params }) => {
    const [id] = params.id || []
    return (
        <div>

            {
                <AdminPageCopyAll
                    Id={id}
                ></AdminPageCopyAll>
            }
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
            id: [item.id.toString()],
        }));
    } catch (error) {
        console.error('Failed to fetch product data:', error);
        return [];
    }
}
export default AdminPageCopy;