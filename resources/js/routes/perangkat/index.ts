import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::store
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:32
 * @route '/superadmin/perangkat'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/superadmin/perangkat',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::store
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:32
 * @route '/superadmin/perangkat'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::store
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:32
 * @route '/superadmin/perangkat'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::store
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:32
 * @route '/superadmin/perangkat'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::store
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:32
 * @route '/superadmin/perangkat'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::update
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:47
 * @route '/superadmin/perangkat/{perangkatDaerah}'
 */
export const update = (args: { perangkatDaerah: string | number | { id: string | number } } | [perangkatDaerah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/superadmin/perangkat/{perangkatDaerah}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::update
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:47
 * @route '/superadmin/perangkat/{perangkatDaerah}'
 */
update.url = (args: { perangkatDaerah: string | number | { id: string | number } } | [perangkatDaerah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { perangkatDaerah: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { perangkatDaerah: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    perangkatDaerah: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        perangkatDaerah: typeof args.perangkatDaerah === 'object'
                ? args.perangkatDaerah.id
                : args.perangkatDaerah,
                }

    return update.definition.url
            .replace('{perangkatDaerah}', parsedArgs.perangkatDaerah.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::update
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:47
 * @route '/superadmin/perangkat/{perangkatDaerah}'
 */
update.put = (args: { perangkatDaerah: string | number | { id: string | number } } | [perangkatDaerah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::update
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:47
 * @route '/superadmin/perangkat/{perangkatDaerah}'
 */
    const updateForm = (args: { perangkatDaerah: string | number | { id: string | number } } | [perangkatDaerah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::update
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:47
 * @route '/superadmin/perangkat/{perangkatDaerah}'
 */
        updateForm.put = (args: { perangkatDaerah: string | number | { id: string | number } } | [perangkatDaerah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::destroy
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:62
 * @route '/superadmin/perangkat/{perangkatDaerah}'
 */
export const destroy = (args: { perangkatDaerah: string | number | { id: string | number } } | [perangkatDaerah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/superadmin/perangkat/{perangkatDaerah}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::destroy
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:62
 * @route '/superadmin/perangkat/{perangkatDaerah}'
 */
destroy.url = (args: { perangkatDaerah: string | number | { id: string | number } } | [perangkatDaerah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { perangkatDaerah: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { perangkatDaerah: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    perangkatDaerah: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        perangkatDaerah: typeof args.perangkatDaerah === 'object'
                ? args.perangkatDaerah.id
                : args.perangkatDaerah,
                }

    return destroy.definition.url
            .replace('{perangkatDaerah}', parsedArgs.perangkatDaerah.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::destroy
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:62
 * @route '/superadmin/perangkat/{perangkatDaerah}'
 */
destroy.delete = (args: { perangkatDaerah: string | number | { id: string | number } } | [perangkatDaerah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::destroy
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:62
 * @route '/superadmin/perangkat/{perangkatDaerah}'
 */
    const destroyForm = (args: { perangkatDaerah: string | number | { id: string | number } } | [perangkatDaerah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::destroy
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:62
 * @route '/superadmin/perangkat/{perangkatDaerah}'
 */
        destroyForm.delete = (args: { perangkatDaerah: string | number | { id: string | number } } | [perangkatDaerah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const perangkat = {
    store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default perangkat