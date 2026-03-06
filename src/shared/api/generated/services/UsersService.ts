/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PatchedUserProfile } from '../models/PatchedUserProfile';
import type { UserProfile } from '../models/UserProfile';
import type { UserRegistration } from '../models/UserRegistration';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class UsersService {
    /**
     * @param ordering Which field to use when ordering the results.
     * @param search A search term.
     * @returns UserProfile
     * @throws ApiError
     */
    public static usersList(
        ordering?: string,
        search?: string,
    ): CancelablePromise<Array<UserProfile>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/users/',
            query: {
                'ordering': ordering,
                'search': search,
            },
        });
    }
    /**
     * @param requestBody
     * @returns UserProfile
     * @throws ApiError
     */
    public static usersCreate(
        requestBody?: UserProfile,
    ): CancelablePromise<UserProfile> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/users/',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id A unique integer value identifying this user.
     * @returns UserProfile
     * @throws ApiError
     */
    public static usersRetrieve(
        id: number,
    ): CancelablePromise<UserProfile> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/users/{id}/',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id A unique integer value identifying this user.
     * @param requestBody
     * @returns UserProfile
     * @throws ApiError
     */
    public static usersUpdate(
        id: number,
        requestBody?: UserProfile,
    ): CancelablePromise<UserProfile> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/users/{id}/',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id A unique integer value identifying this user.
     * @param requestBody
     * @returns UserProfile
     * @throws ApiError
     */
    public static usersPartialUpdate(
        id: number,
        requestBody?: PatchedUserProfile,
    ): CancelablePromise<UserProfile> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/users/{id}/',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id A unique integer value identifying this user.
     * @returns void
     * @throws ApiError
     */
    public static usersDestroy(
        id: number,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/users/{id}/',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Вход в систему
     * Аутентифицирует пользователя и создаёт сессию
     * @param requestBody
     * @returns any
     * @throws ApiError
     */
    public static usersLoginCreate(
        requestBody?: any,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/users/login/',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Выход из системы
     * Завершает сессию пользователя
     * @param requestBody
     * @returns any
     * @throws ApiError
     */
    public static usersLogoutCreate(
        requestBody?: UserProfile,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/users/logout/',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Получить профиль
     * Возвращает профиль текущего авторизованного пользователя
     * @returns UserProfile
     * @throws ApiError
     */
    public static usersProfileRetrieve(): CancelablePromise<UserProfile> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/users/profile/',
        });
    }
    /**
     * Получить профиль
     * Возвращает профиль текущего авторизованного пользователя
     * @param requestBody
     * @returns UserProfile
     * @throws ApiError
     */
    public static usersProfileUpdate(
        requestBody?: UserProfile,
    ): CancelablePromise<UserProfile> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/users/profile/',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Регистрация пользователя
     * Регистрирует нового пользователя в системе
     * @param requestBody
     * @returns any
     * @throws ApiError
     */
    public static usersRegisterCreate(
        requestBody: UserRegistration,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/users/register/',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
