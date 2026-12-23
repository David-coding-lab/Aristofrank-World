export default function VideoProductionLoading() {
  return (
    <div className="h-fit w-full bg-primary pb-16">
      <div className="h-72 w-full animate-pulse bg-[#201F18] sm:h-96" />
      <div className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto h-8 w-2/3 max-w-xl animate-pulse rounded bg-[#393628]" />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="h-56 animate-pulse rounded-2xl bg-[#201F18]" />
          ))}
        </div>
      </div>
      <div className="mx-auto mt-16 w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto h-8 w-1/2 animate-pulse rounded bg-[#393628]" />
        <div className="mt-8 aspect-video w-full animate-pulse rounded-2xl bg-[#201F18]" />
      </div>
    </div>
  );
}
