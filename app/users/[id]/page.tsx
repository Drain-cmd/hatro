import { notFound } from "next/navigation";


export const revalidate = 60;

interface UserDetailPageProps {
  params: { id: string };
}

export function generateStaticParams() {
  // Generate pages for the 10 allowed IDs
  return Array.from({ length: 10 }, (_, i) => ({
    id: String(i + 1),
  }));
}

const UserDetailPage = async ({ params }: UserDetailPageProps) => {
  const { id } = await params;

  if (parseInt(id) > 10) {
    notFound();
  }

  return <div>UserDetailPage {id}</div>;
};

export default UserDetailPage;
