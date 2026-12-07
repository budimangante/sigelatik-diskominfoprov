import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::index
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:22
 * @route '/superadmin/daftar-ticket'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/superadmin/daftar-ticket',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::index
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:22
 * @route '/superadmin/daftar-ticket'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::index
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:22
 * @route '/superadmin/daftar-ticket'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::index
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:22
 * @route '/superadmin/daftar-ticket'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::index
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:22
 * @route '/superadmin/daftar-ticket'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::index
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:22
 * @route '/superadmin/daftar-ticket'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::index
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:22
 * @route '/superadmin/daftar-ticket'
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
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::store
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:97
 * @route '/superadmin/daftar-ticket'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/superadmin/daftar-ticket',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::store
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:97
 * @route '/superadmin/daftar-ticket'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::store
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:97
 * @route '/superadmin/daftar-ticket'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::store
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:97
 * @route '/superadmin/daftar-ticket'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::store
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:97
 * @route '/superadmin/daftar-ticket'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::update
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:198
 * @route '/superadmin/daftar-ticket/{ticket}'
 */
export const update = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/superadmin/daftar-ticket/{ticket}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::update
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:198
 * @route '/superadmin/daftar-ticket/{ticket}'
 */
update.url = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { ticket: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'ticket_number' in args) {
            args = { ticket: args.ticket_number }
        }
    
    if (Array.isArray(args)) {
        args = {
                    ticket: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        ticket: typeof args.ticket === 'object'
                ? args.ticket.ticket_number
                : args.ticket,
                }

    return update.definition.url
            .replace('{ticket}', parsedArgs.ticket.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::update
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:198
 * @route '/superadmin/daftar-ticket/{ticket}'
 */
update.put = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::update
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:198
 * @route '/superadmin/daftar-ticket/{ticket}'
 */
    const updateForm = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::update
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:198
 * @route '/superadmin/daftar-ticket/{ticket}'
 */
        updateForm.put = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::destroy
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:255
 * @route '/superadmin/daftar-ticket/{ticket}'
 */
export const destroy = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/superadmin/daftar-ticket/{ticket}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::destroy
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:255
 * @route '/superadmin/daftar-ticket/{ticket}'
 */
destroy.url = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { ticket: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'ticket_number' in args) {
            args = { ticket: args.ticket_number }
        }
    
    if (Array.isArray(args)) {
        args = {
                    ticket: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        ticket: typeof args.ticket === 'object'
                ? args.ticket.ticket_number
                : args.ticket,
                }

    return destroy.definition.url
            .replace('{ticket}', parsedArgs.ticket.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::destroy
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:255
 * @route '/superadmin/daftar-ticket/{ticket}'
 */
destroy.delete = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::destroy
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:255
 * @route '/superadmin/daftar-ticket/{ticket}'
 */
    const destroyForm = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::destroy
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:255
 * @route '/superadmin/daftar-ticket/{ticket}'
 */
        destroyForm.delete = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const DaftarTiketController = { index, store, update, destroy }

export default DaftarTiketController