import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface SiteSettings {
    organizationName: string;
    tagline: string;
    heroImage: ExternalBlob;
    aboutText: string;
}
export interface ContactSubmission {
    id: string;
    name: string;
    email: string;
    message: string;
    timestamp: bigint;
    phone?: string;
}
export interface ServiceListingEntryInternal {
    id: string;
    title: string;
    displayOrder: bigint;
    shortDescription: string;
    photo?: ExternalBlob;
    videoUrl: string;
    longDescription: string;
}
export interface ServiceListingEntry {
    id: string;
    title: string;
    displayOrder: bigint;
    shortDescription: string;
    photo?: ExternalBlob;
    videoUrl: string;
    longDescription: string;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createServiceListingEntry(entry: ServiceListingEntryInternal): Promise<void>;
    deleteServiceListingEntry(id: string): Promise<void>;
    getAllContactSubmissions(): Promise<Array<ContactSubmission>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getServiceListingById(id: string): Promise<ServiceListingEntry>;
    getServiceListingEntries(): Promise<Array<ServiceListingEntry>>;
    getSiteSettings(): Promise<SiteSettings | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitContactForm(submission: ContactSubmission): Promise<void>;
    updateServiceListingEntry(id: string, entry: ServiceListingEntryInternal): Promise<void>;
    updateSiteSettings(settings: SiteSettings): Promise<void>;
}
