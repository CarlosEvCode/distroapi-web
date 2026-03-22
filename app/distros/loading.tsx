import { RouteLoading } from "@/components/ui/route-loading";

export default function DistrosLoading() {
  return (
    <RouteLoading
      title="Loading distributions"
      subtitle="Fetching distro data and filters..."
    />
  );
}
