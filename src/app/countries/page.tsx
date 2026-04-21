import Link from "next/link";
import Image from "next/image";
import { Country } from "@/types/country";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

async function getCountries(): Promise<Country[]> {
    const res = await fetch(
        "https://restcountries.com/v3.1/all?fields=name,cca3,cca2,region,population,capital,flags",
        { next: { revalidate: 3600 } }
    );

    if (!res.ok) {
        throw new Error("Khong the tai danh sach quoc gia");
    }

    return res.json();
}

export default async function CountriesPage() {
    const countries = await getCountries();
    const sorted = countries.sort((a, b) =>
        a.name.common.localeCompare(b.name.common)
    );

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Countries Explorer</h1>
                <p className="mt-1 text-zinc-500">
                    Bai tap nop diem: danh sach + chi tiet voi public API REST Countries
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {sorted.slice(0, 60).map((country) => (
                    <Link key={country.cca3} href={`/countries/${country.cca3}`}>
                        <Card className="h-full transition-shadow hover:shadow-md">
                            <CardHeader>
                                <div className="relative h-36 w-full overflow-hidden rounded-md border border-zinc-200">
                                    <Image
                                        src={country.flags.png}
                                        alt={country.flags.alt ?? country.name.common}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                    />
                                </div>
                                <CardTitle className="mt-3">{country.name.common}</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2 text-sm text-zinc-600">
                                <div className="flex justify-between">
                                    <span>Region</span>
                                    <Badge variant="secondary">{country.region}</Badge>
                                </div>
                                <p>Capital: {country.capital?.[0] ?? "N/A"}</p>
                                <p>Population: {country.population.toLocaleString("en-US")}</p>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    );
}
