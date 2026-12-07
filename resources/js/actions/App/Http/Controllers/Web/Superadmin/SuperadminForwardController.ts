import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Web\Superadmin\SuperadminForwardController::index
 * @see app/Http/Controllers/Web/Superadmin/SuperadminForwardController.php:22
 * @route '/superadmin/forward-ticket'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/superadmin/forward-ticket',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\SuperadminForwardController::index
 * @see app/Http/Controllers/Web/Superadmin/SuperadminForwardController.php:22
 * @route '/superadmin/forward-ticket'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\SuperadminForwardController::index
 * @see app/Http/Controllers/Web/Superadmin/SuperadminForwardController.php:22
 * @route '/superadmin/forward-ticket'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Superadmin\SuperadminForwardController::index
 * @see app/Http/Controllers/Web/Superadmin/SuperadminForwardController.php:22
 * @route '/superadmin/forward-ticket'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\SuperadminForwardController::index
 * @see app/Http/Controllers/Web/Superadmin/SuperadminForwardController.php:22
 * @route '/superadmin/forward-ticket'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\SuperadminForwardController::index
 * @see app/Http/Controllers/Web/Superadmin/SuperadminForwardController.php:22
 * @route '/superadmin/forward-ticket'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Superadmin\SuperadminForwardController::index
 * @see app/Http/Controllers/Web/Superadmin/SuperadminForwardController.php:22
 * @route '/superadmin/forward-ticket'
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
/**
* @see \App\Http\Controllers\Web\Superadmin\SuperadminForwardController::store
 * @see app/Http/Controllers/Web/Superadmin/SuperadminForwardController.php:93
 * @route '/superadmin/forward-ticket'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/superadmin/forward-ticket',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\SuperadminForwardController::store
 * @see app/Http/Controllers/Web/Superadmin/SuperadminForwardController.php:93
 * @route '/superadmin/forward-ticket'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\SuperadminForwardController::store
 * @see app/Http/Controllers/Web/Superadmin/SuperadminForwardController.php:93
 * @route '/superadmin/forward-ticket'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\SuperadminForwardController::store
 * @see app/Http/Controllers/Web/Superadmin/SuperadminForwardController.php:93
 * @route '/superadmin/forward-ticket'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\SuperadminForwardController::store
 * @see app/Http/Controllers/Web/Superadmin/SuperadminForwardController.php:93
 * @route '/superadmin/forward-ticket'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
const SuperadminForwardController = { index, store }

export default SuperadminForwardController