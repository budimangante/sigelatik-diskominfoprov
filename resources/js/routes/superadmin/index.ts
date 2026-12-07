import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
import forward427126 from './forward'
/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::index
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:27
 * @route '/superadmin'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/superadmin',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::index
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:27
 * @route '/superadmin'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::index
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:27
 * @route '/superadmin'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::index
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:27
 * @route '/superadmin'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::index
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:27
 * @route '/superadmin'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::index
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:27
 * @route '/superadmin'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::index
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:27
 * @route '/superadmin'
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
* @see \App\Http\Controllers\Web\Superadmin\SuperadminForwardController::forward
 * @see app/Http/Controllers/Web/Superadmin/SuperadminForwardController.php:22
 * @route '/superadmin/forward-ticket'
 */
export const forward = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: forward.url(options),
    method: 'get',
})

forward.definition = {
    methods: ["get","head"],
    url: '/superadmin/forward-ticket',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\SuperadminForwardController::forward
 * @see app/Http/Controllers/Web/Superadmin/SuperadminForwardController.php:22
 * @route '/superadmin/forward-ticket'
 */
forward.url = (options?: RouteQueryOptions) => {
    return forward.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\SuperadminForwardController::forward
 * @see app/Http/Controllers/Web/Superadmin/SuperadminForwardController.php:22
 * @route '/superadmin/forward-ticket'
 */
forward.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: forward.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Superadmin\SuperadminForwardController::forward
 * @see app/Http/Controllers/Web/Superadmin/SuperadminForwardController.php:22
 * @route '/superadmin/forward-ticket'
 */
forward.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: forward.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\SuperadminForwardController::forward
 * @see app/Http/Controllers/Web/Superadmin/SuperadminForwardController.php:22
 * @route '/superadmin/forward-ticket'
 */
    const forwardForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: forward.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\SuperadminForwardController::forward
 * @see app/Http/Controllers/Web/Superadmin/SuperadminForwardController.php:22
 * @route '/superadmin/forward-ticket'
 */
        forwardForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: forward.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Superadmin\SuperadminForwardController::forward
 * @see app/Http/Controllers/Web/Superadmin/SuperadminForwardController.php:22
 * @route '/superadmin/forward-ticket'
 */
        forwardForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: forward.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    forward.form = forwardForm
const superadmin = {
    index: Object.assign(index, index),
forward: Object.assign(forward, forward427126),
}

export default superadmin