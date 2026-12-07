import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Web\PenggunaController::penggunaIndex
 * @see app/Http/Controllers/Web/PenggunaController.php:22
 * @route '/superadmin/pengguna'
 */
export const penggunaIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: penggunaIndex.url(options),
    method: 'get',
})

penggunaIndex.definition = {
    methods: ["get","head"],
    url: '/superadmin/pengguna',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\PenggunaController::penggunaIndex
 * @see app/Http/Controllers/Web/PenggunaController.php:22
 * @route '/superadmin/pengguna'
 */
penggunaIndex.url = (options?: RouteQueryOptions) => {
    return penggunaIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\PenggunaController::penggunaIndex
 * @see app/Http/Controllers/Web/PenggunaController.php:22
 * @route '/superadmin/pengguna'
 */
penggunaIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: penggunaIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\PenggunaController::penggunaIndex
 * @see app/Http/Controllers/Web/PenggunaController.php:22
 * @route '/superadmin/pengguna'
 */
penggunaIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: penggunaIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\PenggunaController::penggunaIndex
 * @see app/Http/Controllers/Web/PenggunaController.php:22
 * @route '/superadmin/pengguna'
 */
    const penggunaIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: penggunaIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\PenggunaController::penggunaIndex
 * @see app/Http/Controllers/Web/PenggunaController.php:22
 * @route '/superadmin/pengguna'
 */
        penggunaIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: penggunaIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\PenggunaController::penggunaIndex
 * @see app/Http/Controllers/Web/PenggunaController.php:22
 * @route '/superadmin/pengguna'
 */
        penggunaIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: penggunaIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    penggunaIndex.form = penggunaIndexForm
/**
* @see \App\Http\Controllers\Web\PenggunaController::cekNipBkd
 * @see app/Http/Controllers/Web/PenggunaController.php:61
 * @route '/superadmin/pengguna/cek-nip'
 */
export const cekNipBkd = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: cekNipBkd.url(options),
    method: 'get',
})

cekNipBkd.definition = {
    methods: ["get","head"],
    url: '/superadmin/pengguna/cek-nip',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\PenggunaController::cekNipBkd
 * @see app/Http/Controllers/Web/PenggunaController.php:61
 * @route '/superadmin/pengguna/cek-nip'
 */
cekNipBkd.url = (options?: RouteQueryOptions) => {
    return cekNipBkd.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\PenggunaController::cekNipBkd
 * @see app/Http/Controllers/Web/PenggunaController.php:61
 * @route '/superadmin/pengguna/cek-nip'
 */
cekNipBkd.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: cekNipBkd.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\PenggunaController::cekNipBkd
 * @see app/Http/Controllers/Web/PenggunaController.php:61
 * @route '/superadmin/pengguna/cek-nip'
 */
cekNipBkd.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: cekNipBkd.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\PenggunaController::cekNipBkd
 * @see app/Http/Controllers/Web/PenggunaController.php:61
 * @route '/superadmin/pengguna/cek-nip'
 */
    const cekNipBkdForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: cekNipBkd.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\PenggunaController::cekNipBkd
 * @see app/Http/Controllers/Web/PenggunaController.php:61
 * @route '/superadmin/pengguna/cek-nip'
 */
        cekNipBkdForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: cekNipBkd.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\PenggunaController::cekNipBkd
 * @see app/Http/Controllers/Web/PenggunaController.php:61
 * @route '/superadmin/pengguna/cek-nip'
 */
        cekNipBkdForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: cekNipBkd.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    cekNipBkd.form = cekNipBkdForm
/**
* @see \App\Http\Controllers\Web\PenggunaController::storePengguna
 * @see app/Http/Controllers/Web/PenggunaController.php:98
 * @route '/superadmin/pengguna'
 */
export const storePengguna = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storePengguna.url(options),
    method: 'post',
})

storePengguna.definition = {
    methods: ["post"],
    url: '/superadmin/pengguna',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\PenggunaController::storePengguna
 * @see app/Http/Controllers/Web/PenggunaController.php:98
 * @route '/superadmin/pengguna'
 */
storePengguna.url = (options?: RouteQueryOptions) => {
    return storePengguna.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\PenggunaController::storePengguna
 * @see app/Http/Controllers/Web/PenggunaController.php:98
 * @route '/superadmin/pengguna'
 */
storePengguna.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storePengguna.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\PenggunaController::storePengguna
 * @see app/Http/Controllers/Web/PenggunaController.php:98
 * @route '/superadmin/pengguna'
 */
    const storePenggunaForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storePengguna.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\PenggunaController::storePengguna
 * @see app/Http/Controllers/Web/PenggunaController.php:98
 * @route '/superadmin/pengguna'
 */
        storePenggunaForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storePengguna.url(options),
            method: 'post',
        })
    
    storePengguna.form = storePenggunaForm
/**
* @see \App\Http\Controllers\Web\PenggunaController::updatePengguna
 * @see app/Http/Controllers/Web/PenggunaController.php:191
 * @route '/superadmin/pengguna/{user}'
 */
export const updatePengguna = (args: { user: string | number | { id: string | number } } | [user: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updatePengguna.url(args, options),
    method: 'put',
})

updatePengguna.definition = {
    methods: ["put"],
    url: '/superadmin/pengguna/{user}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Web\PenggunaController::updatePengguna
 * @see app/Http/Controllers/Web/PenggunaController.php:191
 * @route '/superadmin/pengguna/{user}'
 */
updatePengguna.url = (args: { user: string | number | { id: string | number } } | [user: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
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

    return updatePengguna.definition.url
            .replace('{user}', parsedArgs.user.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\PenggunaController::updatePengguna
 * @see app/Http/Controllers/Web/PenggunaController.php:191
 * @route '/superadmin/pengguna/{user}'
 */
updatePengguna.put = (args: { user: string | number | { id: string | number } } | [user: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updatePengguna.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Web\PenggunaController::updatePengguna
 * @see app/Http/Controllers/Web/PenggunaController.php:191
 * @route '/superadmin/pengguna/{user}'
 */
    const updatePenggunaForm = (args: { user: string | number | { id: string | number } } | [user: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updatePengguna.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\PenggunaController::updatePengguna
 * @see app/Http/Controllers/Web/PenggunaController.php:191
 * @route '/superadmin/pengguna/{user}'
 */
        updatePenggunaForm.put = (args: { user: string | number | { id: string | number } } | [user: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updatePengguna.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updatePengguna.form = updatePenggunaForm
/**
* @see \App\Http\Controllers\Web\PenggunaController::destroyPengguna
 * @see app/Http/Controllers/Web/PenggunaController.php:204
 * @route '/superadmin/pengguna/{user}'
 */
export const destroyPengguna = (args: { user: string | number | { id: string | number } } | [user: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyPengguna.url(args, options),
    method: 'delete',
})

destroyPengguna.definition = {
    methods: ["delete"],
    url: '/superadmin/pengguna/{user}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Web\PenggunaController::destroyPengguna
 * @see app/Http/Controllers/Web/PenggunaController.php:204
 * @route '/superadmin/pengguna/{user}'
 */
destroyPengguna.url = (args: { user: string | number | { id: string | number } } | [user: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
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

    return destroyPengguna.definition.url
            .replace('{user}', parsedArgs.user.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\PenggunaController::destroyPengguna
 * @see app/Http/Controllers/Web/PenggunaController.php:204
 * @route '/superadmin/pengguna/{user}'
 */
destroyPengguna.delete = (args: { user: string | number | { id: string | number } } | [user: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyPengguna.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Web\PenggunaController::destroyPengguna
 * @see app/Http/Controllers/Web/PenggunaController.php:204
 * @route '/superadmin/pengguna/{user}'
 */
    const destroyPenggunaForm = (args: { user: string | number | { id: string | number } } | [user: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroyPengguna.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\PenggunaController::destroyPengguna
 * @see app/Http/Controllers/Web/PenggunaController.php:204
 * @route '/superadmin/pengguna/{user}'
 */
        destroyPenggunaForm.delete = (args: { user: string | number | { id: string | number } } | [user: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroyPengguna.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroyPengguna.form = destroyPenggunaForm
const PenggunaController = { penggunaIndex, cekNipBkd, storePengguna, updatePengguna, destroyPengguna }

export default PenggunaController