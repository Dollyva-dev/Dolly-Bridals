import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#FAF7F2] text-[#2A211D] flex items-center justify-center px-6 py-20">
      <div className="max-w-md w-full text-center">
        <p className="text-[11px] tracking-[0.24em] uppercase text-[#B68D4C] font-medium">
          404 &bull; PAGE NOT FOUND
        </p>

        <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#2A211D] mt-4 leading-[1.12]">
          This Page Could Not Be Found
        </h1>

        <p className="mt-5 text-sm sm:text-base text-[#6E5E56] font-light leading-relaxed">
          The page you are looking for may have moved. Return to the Dolly
          Bridals atelier to explore our bridal packages, portfolio, and studio
          bookings.
        </p>

        <div className="mt-9">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-7 py-3.5 bg-[#8F4A4A] hover:bg-[#733939] text-[#FAF7F2] text-xs tracking-[0.14em] uppercase font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B68D4C]"
          >
            Return to Dolly Bridals
          </Link>
        </div>
      </div>
    </main>
  );
}
