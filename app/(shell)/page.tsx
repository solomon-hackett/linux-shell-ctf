import { Metadata } from "next";
import Terminal from "@/app/ui/terminal";

type Props = {
  searchParams: Promise<{ path: string | undefined }>;
};

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const { path } = await searchParams;
  return {
    title: `${path}`,
  };
}

export default async function Page(props: {
  searchParams?: Promise<{
    path?: string;
  }>;
}) {
  const searchParams = await props.searchParams;
  const path = searchParams?.path || "/home";
  return (
    <main>
      <Terminal path={path} />
    </main>
  );
}
