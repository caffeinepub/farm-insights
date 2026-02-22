import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface FarmInput {
    inputCost: number;
    expectedSalePrice: number;
    area: number;
    cropType: string;
    expectedYield: number;
}
export interface AcademySection {
    title: string;
    content: string;
}
export interface UserProfile {
    farmLocation?: string;
    primaryCrops?: string;
    name: string;
}
export interface ForecastResult {
    message: string;
    success: boolean;
    profitMargin: number;
    expectedRevenue: number;
    adjustedYield: number;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addAcademySection(section: AcademySection): Promise<bigint>;
    addForecast(forecast: string): Promise<bigint>;
    addMarketForecast(crop: string, expectedPrice: number, priceDirection: string, confidenceRange: number, timespan: number): Promise<bigint>;
    addMultipleAcademySections(sections: Array<AcademySection>): Promise<Array<bigint>>;
    addMultipleForecasts(forecastsArray: Array<string>): Promise<Array<bigint>>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    clearAllAcademySections(): Promise<void>;
    clearAllForecasts(): Promise<void>;
    getAcademySection(id: bigint): Promise<AcademySection | null>;
    getAllAcademySections(): Promise<Array<[bigint, AcademySection]>>;
    getAllMarketForecasts(): Promise<Array<[bigint, string]>>;
    getAllVegetablePrices(): Promise<Array<[string, bigint]>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getClosestCrop(cropType: string): Promise<string | null>;
    getDataFromStorage(_vegetable: string): Promise<string>;
    getForecastsWithIds(): Promise<Array<[bigint, string]>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    listForecasts(): Promise<Array<string>>;
    predictProfitLoss(input: FarmInput): Promise<ForecastResult>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
