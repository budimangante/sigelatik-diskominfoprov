import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Web\Superadmin\KategoriTiketController::index
 * @see app/Http/Controllers/Web/Superadmin/KategoriTiketController.php:15
 * @route '/superadmin/kategori-ticket'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/superadmin/kategori-ticket',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\KategoriTiketController::index
 * @see app/Http/Controllers/Web/Superadmin/KategoriTiketController.php:15
 * @route '/superadmin/kategori-ticket'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\KategoriTiketController::index
 * @see app/Http/Controllers/Web/Superadmin/KategoriTiketController.php:15
 * @route '/superadmin/kategori-ticket'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Superadmin\KategoriTiketController::index
 * @see app/Http/Controllers/Web/Superadmin/KategoriTiketController.php:15
 * @route '/superadmin/kategori-ticket'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\KategoriTiketController::index
 * @see app/Http/Controllers/Web/Superadmin/KategoriTiketController.php:15
 * @route '/superadmin/kategori-ticket'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\KategoriTiketController::index
 * @see app/Http/Controllers/Web/Superadmin/KategoriTiketController.php:15
 * @route '/superadmin/kategori-ticket'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Superadmin\KategoriTiketController::index
 * @see app/Http/Controllers/Web/Superadmin/KategoriTiketController.php:15
 * @route '/superadmin/kategori-ticket'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
const KategoriTiketController = { index }

export default KategoriTiketController