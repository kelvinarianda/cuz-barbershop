import StatusBooking from '@/components/jadwal/StatusBooking';

export const metadata = { title: 'Status Booking | Cuz', robots: { index: false } };

export default async function Page({ params }) {
    const { code } = await params;
    return <StatusBooking key={code} code={decodeURIComponent(code)} />;
}
