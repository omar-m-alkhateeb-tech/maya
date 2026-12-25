import CustomersTable from '@/app/ui/customers/table';
import { fetchCustomer } from '@/app/lib/data';
export const metadata = { title: 'بياناتي' };
export default async function Page() {
  const customer = await fetchCustomer();
  return <CustomersTable customer={customer} />;
}
