export default function MediaLoading() {
  return (
    <div className="h-fit w-full bg-primary pb-16">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 pt-16 sm:px-6 lg:px-8">
        <div className="h-10 w-2/3 animate-pulse rounded bg-[#393628]" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-[#393628]" />
      </div>
      <div className="mx-auto mt-10 flex w-full max-w-4xl justify-center gap-3 px-4">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="h-11 w-24 animate-pulse rounded-lg bg-[#393628]" />
        ))}
      </div>
      <div className="mx-auto mt-8 grid w-full max-w-screen-xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="h-96 animate-pulse rounded-2xl bg-[#201F18]" />
        ))}
      </div>
    </div>
  );
}
