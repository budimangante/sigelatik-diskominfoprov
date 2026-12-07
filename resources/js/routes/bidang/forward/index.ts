import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::store
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:90
 * @route '/bidang/forward'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/bidang/forward',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::store
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:90
 * @route '/bidang/forward'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::store
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:90
 * @route '/bidang/forward'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::store
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:90
 * @route '/bidang/forward'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::store
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:90
 * @route '/bidang/forward'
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