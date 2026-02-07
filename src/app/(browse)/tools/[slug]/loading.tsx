import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="container mx-auto max-w-4xl py-12 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <div className="sticky top-24 space-y-4">
            <Skeleton className="h-40 w-full rounded-xl" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
        <div className="md:col-span-2 space-y-8">
          <div>
            <div className="flex gap-2 mb-4">
              <Skeleton className="h-8 w-24" />
              <Skeleton className="h-8 w-20" />
            </div>
            <Skeleton className="h-12 w-3/4 mb-2" />
            <Skeleton className="h-6 w-full" />
          </div>

          <div className="space-y-4">
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-4/5" />
          </div>

          <div>
            <Skeleton className="h-6 w-1/4 mb-2" />
            <div className="flex flex-wrap gap-2">
              <Skeleton className="h-7 w-20" />
              <Skeleton className="h-7 w-24" />
              <Skeleton className="h-7 w-16" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
