/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CartIcon } from '../models/CartIcon';
import type { Foundation } from '../models/Foundation';
import type { FoundationDetail } from '../models/FoundationDetail';
import type { FoundationUpdate } from '../models/FoundationUpdate';
import type { PatchedFoundationUpdate } from '../models/PatchedFoundationUpdate';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class FoundationsService {
    /**
     * Получить список заявок
     * Возвращает список заявок. Гости получают 401/403. Создатели видят только свои заявки. Модераторы видят все заявки.
     * @param formedAtFrom
     * @param formedAtTo
     * @param ordering Which field to use when ordering the results.
     * @param search A search term.
     * @param status * `черновик` - Черновик
     * * `удалён` - Удалён
     * * `сформирован` - Сформирован
     * * `завершён` - Завершён
     * * `отклонён` - Отклонён
     * @returns Foundation
     * @throws ApiError
     */
    public static foundationsList(
        formedAtFrom?: string,
        formedAtTo?: string,
        ordering?: string,
        search?: string,
        status?: 'завершён' | 'отклонён' | 'сформирован' | 'удалён' | 'черновик',
    ): CancelablePromise<Array<Foundation>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/foundations/',
            query: {
                'formed_at_from': formedAtFrom,
                'formed_at_to': formedAtTo,
                'ordering': ordering,
                'search': search,
                'status': status,
            },
        });
    }
    /**
     * @param requestBody
     * @returns Foundation
     * @throws ApiError
     */
    public static foundationsCreate(
        requestBody?: Foundation,
    ): CancelablePromise<Foundation> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/foundations/',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Получить детали заявки
     * Возвращает детальную информацию о заявке. Создатель видит только свои заявки, модератор - все.
     * @param id A unique integer value identifying this Фундамент.
     * @returns FoundationDetail
     * @throws ApiError
     */
    public static foundationsRetrieve(
        id: number,
    ): CancelablePromise<FoundationDetail> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/foundations/{id}/',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Обновить заявку
     * Обновляет заявку. Доступно только создателю для черновиков.
     * @param id A unique integer value identifying this Фундамент.
     * @param requestBody
     * @returns FoundationDetail
     * @throws ApiError
     */
    public static foundationsUpdate(
        id: number,
        requestBody?: FoundationUpdate,
    ): CancelablePromise<FoundationDetail> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/foundations/{id}/',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id A unique integer value identifying this Фундамент.
     * @param requestBody
     * @returns FoundationUpdate
     * @throws ApiError
     */
    public static foundationsPartialUpdate(
        id: number,
        requestBody?: PatchedFoundationUpdate,
    ): CancelablePromise<FoundationUpdate> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/foundations/{id}/',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Удалить заявку
     * Логически удаляет черновик. Доступно только создателю.
     * @param id A unique integer value identifying this Фундамент.
     * @returns void
     * @throws ApiError
     */
    public static foundationsDestroy(
        id: number,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/foundations/{id}/',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Завершить или отклонить заявку
     * Завершает или отклоняет сформированную заявку. Доступно только модератору. Создатель получает 403.
     * @param id A unique integer value identifying this Фундамент.
     * @param requestBody
     * @returns FoundationDetail
     * @throws ApiError
     */
    public static foundationsCompleteUpdate(
        id: number,
        requestBody?: any,
    ): CancelablePromise<FoundationDetail> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/foundations/{id}/complete/',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Сформировать заявку
     * Переводит черновик в статус "сформирован". Доступно только создателю.
     * @param id A unique integer value identifying this Фундамент.
     * @param requestBody
     * @returns FoundationDetail
     * @throws ApiError
     */
    public static foundationsFormUpdate(
        id: number,
        requestBody?: Foundation,
    ): CancelablePromise<FoundationDetail> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/foundations/{id}/form/',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Получить иконку корзины
     * Возвращает информацию о черновике текущего пользователя
     * @returns CartIcon
     * @throws ApiError
     */
    public static foundationsCartIconRetrieve(): CancelablePromise<CartIcon> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/foundations/cart-icon/',
        });
    }
}
