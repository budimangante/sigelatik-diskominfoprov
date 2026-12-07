import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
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
const forward = {
    store: Object.assign(store, store),
}

export default forward