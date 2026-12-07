import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Web\Superadmin\PrioritasTiketController::prioritasIndex
 * @see app/Http/Controllers/Web/Superadmin/PrioritasTiketController.php:11
 * @route '/superadmin/prioritas-ticket'
 */
export const prioritasIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: prioritasIndex.url(options),
    method: 'get',
})

prioritasIndex.definition = {
    methods: ["get","head"],
    url: '/superadmin/prioritas-ticket',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\PrioritasTiketController::prioritasIndex
 * @see app/Http/Controllers/Web/Superadmin/PrioritasTiketController.php:11
 * @route '/superadmin/prioritas-ticket'
 */
prioritasIndex.url = (options?: RouteQueryOptions) => {
    return prioritasIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\PrioritasTiketController::prioritasIndex
 * @see app/Http/Controllers/Web/Superadmin/PrioritasTiketController.php:11
 * @route '/superadmin/prioritas-ticket'
 */
prioritasIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: prioritasIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Superadmin\PrioritasTiketController::prioritasIndex
 * @see app/Http/Controllers/Web/Superadmin/PrioritasTiketController.php:11
 * @route '/superadmin/prioritas-ticket'
 */
prioritasIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: prioritasIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\PrioritasTiketController::prioritasIndex
 * @see app/Http/Controllers/Web/Superadmin/PrioritasTiketController.php:11
 * @route '/superadmin/prioritas-ticket'
 */
    const prioritasIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: prioritasIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\PrioritasTiketController::prioritasIndex
 * @see app/Http/Controllers/Web/Superadmin/PrioritasTiketController.php:11
 * @route '/superadmin/prioritas-ticket'
 */
        prioritasIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: prioritasIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Superadmin\PrioritasTiketController::prioritasIndex
 * @see app/Http/Controllers/Web/Superadmin/PrioritasTiketController.php:11
 * @route '/superadmin/prioritas-ticket'
 */
        prioritasIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: prioritasIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    prioritasIndex.form = prioritasIndexForm
const PrioritasTiketController = { prioritasIndex }

export default PrioritasTiketController