import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::index
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:20
 * @route '/bidang/forward'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/bidang/forward',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::index
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:20
 * @route '/bidang/forward'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::index
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:20
 * @route '/bidang/forward'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::index
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:20
 * @route '/bidang/forward'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::index
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:20
 * @route '/bidang/forward'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::index
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:20
 * @route '/bidang/forward'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::index
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:20
 * @route '/bidang/forward'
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
/**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::history
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:164
 * @route '/bidang/history'
 */
export const history = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: history.url(options),
    method: 'get',
})

history.definition = {
    methods: ["get","head"],
    url: '/bidang/history',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::history
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:164
 * @route '/bidang/history'
 */
history.url = (options?: RouteQueryOptions) => {
    return history.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::history
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:164
 * @route '/bidang/history'
 */
history.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: history.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::history
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:164
 * @route '/bidang/history'
 */
history.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: history.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::history
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:164
 * @route '/bidang/history'
 */
    const historyForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: history.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::history
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:164
 * @route '/bidang/history'
 */
        historyForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: history.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::history
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:164
 * @route '/bidang/history'
 */
        historyForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: history.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    history.form = historyForm
const ForwardController = { index, store, history }

export default ForwardController