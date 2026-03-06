/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PatchedSoil } from '../models/PatchedSoil';
import type { Soil } from '../models/Soil';
import type { SoilImage } from '../models/SoilImage';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class SoilsService {
    /**
     * @param name
     * @param ordering Which field to use when ordering the results.
     * @param resistance
     * @param resistanceMax
     * @param resistanceMin
     * @param search A search term.
     * @returns Soil
     * @throws ApiError
     */
    public static soilsList(
        name?: string,
        ordering?: string,
        resistance?: number,
        resistanceMax?: number,
        resistanceMin?: number,
        search?: string,
    ): CancelablePromise<Array<Soil>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/soils/',
            query: {
                'name': name,
                'ordering': ordering,
                'resistance': resistance,
                'resistance_max': resistanceMax,
                'resistance_min': resistanceMin,
                'search': search,
            },
        });
    }
    /**
     * @param requestBody
     * @returns Soil
     * @throws ApiError
     */
    public static soilsCreate(
        requestBody: Soil,
    ): CancelablePromise<Soil> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/soils/',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id A unique integer value identifying this Тип грунта.
     * @returns Soil
     * @throws ApiError
     */
    public static soilsRetrieve(
        id: number,
    ): CancelablePromise<Soil> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/soils/{id}/',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id A unique integer value identifying this Тип грунта.
     * @param requestBody
     * @returns Soil
     * @throws ApiError
     */
    public static soilsUpdate(
        id: number,
        requestBody: Soil,
    ): CancelablePromise<Soil> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/soils/{id}/',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id A unique integer value identifying this Тип грунта.
     * @param requestBody
     * @returns Soil
     * @throws ApiError
     */
    public static soilsPartialUpdate(
        id: number,
        requestBody?: PatchedSoil,
    ): CancelablePromise<Soil> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/soils/{id}/',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Удалить грунт
     * Логически удаляет грунт
     * @param id A unique integer value identifying this Тип грунта.
     * @returns void
     * @throws ApiError
     */
    public static soilsDestroy(
        id: number,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/soils/{id}/',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Добавить грунт в фундамент
     * Добавляет грунт в черновик заявки текущего пользователя. Если черновика нет, создаёт новый.
     * @param id A unique integer value identifying this Тип грунта.
     * @param requestBody
     * @returns any
     * @throws ApiError
     */
    public static soilsAddToFoundationCreate(
        id: number,
        requestBody: Soil,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/soils/{id}/add-to-foundation/',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Загрузить изображение грунта
     * Загружает изображение для грунта в MinIO
     * @param id A unique integer value identifying this Тип грунта.
     * @param requestBody
     * @returns any
     * @throws ApiError
     */
    public static soilsImageCreate(
        id: number,
        requestBody: SoilImage,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/soils/{id}/image/',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
