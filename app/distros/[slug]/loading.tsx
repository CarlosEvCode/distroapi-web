import { RouteLoading } from "@/components/ui/route-loading";

export default function DistroDetailLoading() {
  return (
    <RouteLoading
      title="Loading distro details"
      subtitle="Preparing release history and technical profile..."
    />
  );
}
