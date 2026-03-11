import { Country } from "./country";

export interface Location {
    id: number,
    streetAddress: string,
    postalCode: string,
    city: string,
    stateProvince: string,
    country: Country | null
}