import { isFeatureEnabled } from "@/utils/envCheck";
import Link from "next/link";

interface HomeProps {
  readonly enableCreate: boolean;
  readonly enableDelete: boolean;
}

export default function Home({ enableCreate, enableDelete }: HomeProps) {
  return (
    <div className="flex flex-col gap-3 p-3">
      {LinkComponent("List", "task-list")}
      {enableCreate && LinkComponent("Create Task", "task-creator")}
      {enableDelete && LinkComponent("Delete Task", "task-delete")}
    </div>
  );
}

export async function getServerSideProps() {
  return {
    props: {
      enableCreate: isFeatureEnabled("ENABLE_CREATE"),
      enableDelete: isFeatureEnabled("ENABLE_CREATE"),
    },
  };
}

const LinkComponent = (name: string, href: string) => (
  <Link
    style={{ width: "6rem" }}
    className="flex flex-col gap-1 bg-zinc-800 rounded-md p-1 text-center"
    href={href}
  >
    {name}
  </Link>
);
