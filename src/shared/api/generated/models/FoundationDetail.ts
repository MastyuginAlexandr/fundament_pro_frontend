/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { FoundationSoil } from './FoundationSoil';
import type { StatusEnum } from './StatusEnum';
export type FoundationDetail = {
    readonly id: number;
    readonly status: StatusEnum;
    readonly created_at: string;
    readonly created_at_display: string;
    readonly creator: number;
    readonly creator_username: string;
    readonly formed_at: string | null;
    readonly formed_at_display: string;
    readonly completed_at: string | null;
    readonly completed_at_display: string;
    readonly moderator: number | null;
    readonly moderator_username: string | null;
    required_load?: string | null;
    readonly total_depth: string | null;
    readonly piles_count: number | null;
    readonly services: Array<FoundationSoil>;
};

