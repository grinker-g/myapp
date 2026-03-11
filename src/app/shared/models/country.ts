import { Region } from "./region";

export interface Country {
    id: string,
    countryName: string,
    region: Region | null
}