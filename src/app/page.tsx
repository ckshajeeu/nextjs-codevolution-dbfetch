import Search from "@/components/search";



export default async function Home() {

  return (
    <>
      <div className="flex items-center justify-center mt-20">
        <div className="w-100">
          <Search />
        </div>
      </div>
    </>
  );
}
