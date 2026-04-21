export interface CountryName {
    common: string;
    official: string;
}

export interface CountryFlags {
    png: string;
    svg: string;
    alt?: string;
}

export interface Country {
    name: CountryName;
    cca2: string;
    cca3: string;
    region: string;
    population: number;
    capital?: string[];
    flags: CountryFlags;
}

export interface CountryDetail extends Country {
    subregion?: string;
    area: number;
    timezones: string[];
    continents: string[];
}
