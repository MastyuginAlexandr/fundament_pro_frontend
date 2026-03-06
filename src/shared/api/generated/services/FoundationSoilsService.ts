/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { FoundationSoil } from '../models/FoundationSoil';
import type { PatchedFoundationSoil } from '../models/PatchedFoundationSoil';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class FoundationSoilsService {
    /**
     * @param ordering Which field to use when ordering the results.
     * @param search A search term.
     * @returns FoundationSoil
     * @throws ApiError
     */
    public static foundationSoilsList(
        ordering?: string,
        search?: string,
    ): CancelablePromise<Array<FoundationSoil>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/foundation-soils/',
            query: {
                'ordering': ordering,
                'search': search,
            },
        });
    }
    /**
     * @param requestBody
     * @returns FoundationSoil
     * @throws ApiError
     */
    public static foundationSoilsCreate(
        requestBody: FoundationSoil,
    ): CancelablePromise<FoundationSoil> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/foundation-soils/',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param foundationId
     * @param soilId
     * @param requestBody
     * @returns FoundationSoil
     * @throws ApiError
     */
    public static foundationSoilsUpdate(
        foundationId: number,
        soilId: number,
        requestBody: FoundationSoil,
    ): CancelablePromise<FoundationSoil> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/foundation-soils/{foundation_id}/{soil_id}/',
            path: {
                'foundation_id': foundationId,
                'soil_id': soilId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param foundationId
     * @param soilId
     * @returns void
     * @throws ApiError
     */
    public static foundationSoilsDestroy(
        foundationId: number,
        soilId: number,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/foundation-soils/{foundation_id}/{soil_id}/',
            path: {
                'foundation_id': foundationId,
                'soil_id': soilId,
            },
        });
    }
    /**
     * @param id A unique integer value identifying this Грунт в фундаменте.
     * @returns FoundationSoil
     * @throws ApiError
     */
    public static foundationSoilsRetrieve(
        id: number,
    ): CancelablePromise<FoundationSoil> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/foundation-soils/{id}/',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id A unique integer value identifying this Грунт в фундаменте.
     * @param requestBody
     * @returns FoundationSoil
     * @throws ApiError
     */
    public static foundationSoilsUpdate2(
        id: number,
        requestBody: FoundationSoil,
    ): CancelablePromise<FoundationSoil> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/foundation-soils/{id}/',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id A unique integer value identifying this Грунт в фундаменте.
     * @param requestBody
     * @returns FoundationSoil
     * @throws ApiError
     */
    public static foundationSoilsPartialUpdate(
        id: number,
        requestBody?: PatchedFoundationSoil,
    ): CancelablePromise<FoundationSoil> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/foundation-soils/{id}/',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id A unique integer value identifying this Грунт в фундаменте.
     * @returns void
     * @throws ApiError
     */
    public static foundationSoilsDestroy2(
        id: number,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/foundation-soils/{id}/',
            path: {
                'id': id,
            },
        });
    }
}
