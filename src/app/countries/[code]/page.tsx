import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CountryDetail } from "@/types/country";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface CountryDetailPageProps {
    params: Promise<{ code: string }>;
}

async function getCountry(code: string): Promise<CountryDetail> {
    const res = await fetch(
        `https://restcountries.com/v3.1/alpha/${code}?fields=name,cca3,cca2,region,subregion,population,capital,flags,area,timezones,continents`,
        { next: { revalidate: 3600 } }
    );

    if (res.status === 404) {
        notFound();
    }

    if (!res.ok) {
        throw new Error("Khong the tai chi tiet quoc gia");
    }

    const data = await res.json();
    return Array.isArray(data) ? data[0] : data;
}

export default async function CountryDetailPage({ params }: CountryDetailPageProps) {
    const { code } = await params;
    const country = await getCountry(code);

    return (
        <div className="space-y-6">
            <Link href="/countries" className="inline-block text-sm text-zinc-700 underline">
                Quay lai danh sach quoc gia
            </Link>

            <Card>
                <CardHeader>
                    <div className="relative h-56 w-full overflow-hidden rounded-lg border border-zinc-200 md:h-72">
                        <Image
                            src={country.flags.png}
                            alt={country.flags.alt ?? country.name.common}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 80vw"
                        />
                    </div>
                    <CardTitle className="mt-4 text-2xl">{country.name.common}</CardTitle>
                    <p className="text-zinc-500">{country.name.official}</p>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 text-sm text-zinc-700 md:grid-cols-2">
                    <p>
                        <strong>Country Code:</strong> {country.cca3} ({country.cca2})
                    </p>
                    <p>
                        <strong>Region:</strong> {country.region} / {country.subregion ?? "N/A"}
                    </p>
                    <p>
                        <strong>Capital:</strong> {country.capital?.[0] ?? "N/A"}
                    </p>
                    <p>
                        <strong>Population:</strong> {country.population.toLocaleString("en-US")}
                    </p>
                    <p>
                        <strong>Area:</strong> {country.area.toLocaleString("en-US")} km2
                    </p>
                    <div className="flex items-center gap-2">
                        <strong>Continent:</strong>
                        {(country.continents ?? []).map((continent) => (
                            <Badge key={continent} variant="secondary">
                                {continent}
                            </Badge>
                        ))}
                    </div>
                    <div className="md:col-span-2">
                        <strong>Timezones:</strong>
                        <div className="mt-2 flex flex-wrap gap-2">
                            {country.timezones.map((tz) => (
                                <Badge key={tz} variant="outline">
                                    {tz}
                                </Badge>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
