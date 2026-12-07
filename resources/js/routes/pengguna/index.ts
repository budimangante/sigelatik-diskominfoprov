import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\Web\PenggunaController::cekNip
 * @see app/Http/Controllers/Web/PenggunaController.php:61
 * @route '/superadmin/pengguna/cek-nip'
 */
export const cekNip = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: cekNip.url(options),
    method: 'get',
})

cekNip.definition = {
    methods: ["get","head"],
    url: '/superadmin/pengguna/cek-nip',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\PenggunaController::cekNip
 * @see app/Http/Controllers/Web/PenggunaController.php:61
 * @route '/superadmin/pengguna/cek-nip'
 */
cekNip.url = (options?: RouteQueryOptions) => {
    return cekNip.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\PenggunaController::cekNip
 * @see app/Http/Controllers/Web/PenggunaController.php:61
 * @route '/superadmin/pengguna/cek-nip'
 */
cekNip.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: cekNip.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\PenggunaController::cekNip
 * @see app/Http/Controllers/Web/PenggunaController.php:61
 * @route '/superadmin/pengguna/cek-nip'
 */
cekNip.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: cekNip.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\PenggunaController::cekNip
 * @see app/Http/Controllers/Web/PenggunaController.php:61
 * @route '/superadmin/pengguna/cek-nip'
 */
    const cekNipForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: cekNip.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\PenggunaController::cekNip
 * @see app/Http/Controllers/Web/PenggunaController.php:61
 * @route '/superadmin/pengguna/cek-nip'
 */
        cekNipForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: cekNip.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\PenggunaController::cekNip
 * @see app/Http/Controllers/Web/PenggunaController.php:61
 * @route '/superadmin/pengguna/cek-nip'
 */
        cekNipForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: cekNip.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    cekNip.form = cekNipForm
/**
* @see \App\Http\Controllers\Web\PenggunaController::store
 * @see app/Http/Controllers/Web/PenggunaController.php:98
 * @route '/superadmin/pengguna'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/superadmin/pengguna',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\PenggunaController::store
 * @see app/Http/Controllers/Web/PenggunaController.php:98
 * @route '/superadmin/pengguna'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\PenggunaController::store
 * @see app/Http/Controllers/Web/PenggunaController.php:98
 * @route '/superadmin/pengguna'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\PenggunaController::store
 * @see app/Http/Controllers/Web/PenggunaController.php:98
 * @route '/superadmin/pengguna'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\PenggunaController::store
 * @see app/Http/Controllers/Web/PenggunaController.php:98
 * @route '/superadmin/pengguna'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Web\PenggunaController::update
 * @see app/Http/Controllers/Web/PenggunaController.php:191
 * @route '/superadmin/pengguna/{user}'
 */
export const update = (args: { user: string | number | { id: string | number } } | [user: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/superadmin/pengguna/{user}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Web\PenggunaController::update
 * @see app/Http/Controllers/Web/PenggunaController.php:191
 * @route '/superadmin/pengguna/{user}'
 */
update.url = (args: { user: string | number | { id: string | number } } | [user: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { user: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { user: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    user: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        user: typeof args.user === 'object'
                ? args.user.id
                : args.user,
                }

    return update.definition.url
            .replace('{user}', parsedArgs.user.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\PenggunaController::update
 * @see app/Http/Controllers/Web/PenggunaController.php:191
 * @route '/superadmin/pengguna/{user}'
 */
update.put = (args: { user: string | number | { id: string | number } } | [user: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Web\PenggunaController::update
 * @see app/Http/Controllers/Web/PenggunaController.php:191
 * @route '/superadmin/pengguna/{user}'
 */
    const updateForm = (args: { user: string | number | { id: string | number } } | [user: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\PenggunaController::update
 * @see app/Http/Controllers/Web/PenggunaController.php:191
 * @route '/superadmin/pengguna/{user}'
 */
        updateForm.put = (args: { user: string | number | { id: string | number } } | [user: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
/**
* @see \App\Http\Controllers\Web\PenggunaController::destroy
 * @see app/Http/Controllers/Web/PenggunaController.php:204
 * @route '/superadmin/pengguna/{user}'
 */
export const destroy = (args: { user: string | number | { id: string | number } } | [user: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/superadmin/pengguna/{user}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Web\PenggunaController::destroy
 * @see app/Http/Controllers/Web/PenggunaController.php:204
 * @route '/superadmin/pengguna/{user}'
 */
destroy.url = (args: { user: string | number | { id: string | number } } | [user: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { user: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { user: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    user: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        user: typeof args.user === 'object'
                ? args.user.id
                : args.user,
                }

    return destroy.definition.url
            .replace('{user}', parsedArgs.user.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\PenggunaController::destroy
 * @see app/Http/Controllers/Web/PenggunaController.php:204
 * @route '/superadmin/pengguna/{user}'
 */
destroy.delete = (args: { user: string | number | { id: string | number } } | [user: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Web\PenggunaController::destroy
 * @see app/Http/Controllers/Web/PenggunaController.php:204
 * @route '/superadmin/pengguna/{user}'
 */
    const destroyForm = (args: { user: string | number | { id: string | number } } | [user: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\PenggunaController::destroy
 * @see app/Http/Controllers/Web/PenggunaController.php:204
 * @route '/superadmin/pengguna/{user}'
 */
        destroyForm.delete = (args: { user: string | number | { id: string | number } } | [user: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const pengguna = {
    cekNip: Object.assign(cekNip, cekNip),
store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default pengguna