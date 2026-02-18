import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface FAQEntry {
    question: string;
    answer: string;
}
export type Time = bigint;
export interface ProductSchema {
    features: Array<string>;
    familySibling: string;
    category: string;
}
export interface SEOEntry {
    url: string;
    title: string;
}
export interface ProjectSettings {
    usabilityPromise: string;
    longevity: string;
    effectivenessPromise: string;
    additionalMessaging: string;
    easeOfIntegration: string;
}
export interface ProjectMeta {
    id: string;
    status: ProjectStatus;
    isService: boolean;
    title: string;
    owner: Principal;
    timestamp: Time;
}
export interface ProjectContent {
    faqEntries: Array<FAQEntry>;
    schemaBlock: string;
    h1Outline: Array<string>;
    pricingPackages?: Array<string>;
    guarantees: Array<string>;
    valueProps: Array<string>;
    inboundLinks: Array<SEOEntry>;
    experiencePoints: Array<string>;
    proofElements: Array<string>;
    h2Outline: Array<string>;
    seoTitleOptions: Array<string>;
    outboundLinks: Array<SEOEntry>;
    metaDescriptions: Array<string>;
    mainProductSchema: ProductSchema;
    productVariants: Array<ProductSchema>;
}
export interface UserProfile {
    name: string;
}
export enum ProjectStatus {
    active = "active",
    completed = "completed",
    draft = "draft",
    archived = "archived"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    fetchProjectContent(projectId: string): Promise<ProjectContent>;
    fetchProjectMeta(projectId: string): Promise<ProjectMeta>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    listSortedProjects(): Promise<Array<ProjectMeta>>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveProjectContent(projectId: string, content: ProjectContent): Promise<void>;
    saveProjectSettings(settings: ProjectSettings): Promise<void>;
    updateProjectMeta(id: string, title: string, isService: boolean, status: ProjectStatus): Promise<void>;
}
