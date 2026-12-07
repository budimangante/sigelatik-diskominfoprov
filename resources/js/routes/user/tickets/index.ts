import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Web\User\UserController::create
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user/tiket/buat'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/user/tiket/buat',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\User\UserController::create
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user/tiket/buat'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\User\UserController::create
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user/tiket/buat'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\User\UserController::create
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user/tiket/buat'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\User\UserController::create
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user/tiket/buat'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\User\UserController::create
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user/tiket/buat'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\User\UserController::create
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user/tiket/buat'
 */
        createForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    create.form = createForm
/**
* @see \App\Http\Controllers\Web\User\UserController::store
 * @see app/Http/Controllers/Web/User/UserController.php:46
 * @route '/user/tiket/simpan'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/user/tiket/simpan',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\User\UserController::store
 * @see app/Http/Controllers/Web/User/UserController.php:46
 * @route '/user/tiket/simpan'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\User\UserController::store
 * @see app/Http/Controllers/Web/User/UserController.php:46
 * @route '/user/tiket/simpan'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\User\UserController::store
 * @see app/Http/Controllers/Web/User/UserController.php:46
 * @route '/user/tiket/simpan'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\User\UserController::store
 * @see app/Http/Controllers/Web/User/UserController.php:46
 * @route '/user/tiket/simpan'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Web\User\UserController::index
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tickets'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/user/tickets',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\User\UserController::index
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tickets'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\User\UserController::index
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tickets'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\User\UserController::index
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tickets'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\User\UserController::index
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tickets'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\User\UserController::index
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tickets'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\User\UserController::index
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tickets'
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
const tickets = {
    create: Object.assign(create, create),
store: Object.assign(store, store),
index: Object.assign(index, index),
}

export default tickets