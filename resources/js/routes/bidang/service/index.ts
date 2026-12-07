import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::store
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:843
 * @route '/bidang/layanan'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/bidang/layanan',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::store
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:843
 * @route '/bidang/layanan'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::store
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:843
 * @route '/bidang/layanan'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::store
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:843
 * @route '/bidang/layanan'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::store
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:843
 * @route '/bidang/layanan'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::updateSla
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:932
 * @route '/bidang/layanan/{service}/sla'
 */
export const updateSla = (args: { service: string | number } | [service: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: updateSla.url(args, options),
    method: 'patch',
})

updateSla.definition = {
    methods: ["patch"],
    url: '/bidang/layanan/{service}/sla',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::updateSla
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:932
 * @route '/bidang/layanan/{service}/sla'
 */
updateSla.url = (args: { service: string | number } | [service: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { service: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    service: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        service: args.service,
                }

    return updateSla.definition.url
            .replace('{service}', parsedArgs.service.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::updateSla
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:932
 * @route '/bidang/layanan/{service}/sla'
 */
updateSla.patch = (args: { service: string | number } | [service: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: updateSla.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::updateSla
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:932
 * @route '/bidang/layanan/{service}/sla'
 */
    const updateSlaForm = (args: { service: string | number } | [service: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateSla.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::updateSla
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:932
 * @route '/bidang/layanan/{service}/sla'
 */
        updateSlaForm.patch = (args: { service: string | number } | [service: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateSla.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updateSla.form = updateSlaForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::toggleStatus
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:912
 * @route '/bidang/layanan/{id}/toggle-status'
 */
export const toggleStatus = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: toggleStatus.url(args, options),
    method: 'post',
})

toggleStatus.definition = {
    methods: ["post"],
    url: '/bidang/layanan/{id}/toggle-status',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::toggleStatus
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:912
 * @route '/bidang/layanan/{id}/toggle-status'
 */
toggleStatus.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return toggleStatus.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::toggleStatus
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:912
 * @route '/bidang/layanan/{id}/toggle-status'
 */
toggleStatus.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: toggleStatus.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::toggleStatus
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:912
 * @route '/bidang/layanan/{id}/toggle-status'
 */
    const toggleStatusForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: toggleStatus.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::toggleStatus
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:912
 * @route '/bidang/layanan/{id}/toggle-status'
 */
        toggleStatusForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: toggleStatus.url(args, options),
            method: 'post',
        })
    
    toggleStatus.form = toggleStatusForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::destroy
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1230
 * @route '/bidang/layanan/{id}'
 */
export const destroy = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/bidang/layanan/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::destroy
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1230
 * @route '/bidang/layanan/{id}'
 */
destroy.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return destroy.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::destroy
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1230
 * @route '/bidang/layanan/{id}'
 */
destroy.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::destroy
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1230
 * @route '/bidang/layanan/{id}'
 */
    const destroyForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::destroy
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1230
 * @route '/bidang/layanan/{id}'
 */
        destroyForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const service = {
    store: Object.assign(store, store),
updateSla: Object.assign(updateSla, updateSla),
toggleStatus: Object.assign(toggleStatus, toggleStatus),
destroy: Object.assign(destroy, destroy),
}

export default service