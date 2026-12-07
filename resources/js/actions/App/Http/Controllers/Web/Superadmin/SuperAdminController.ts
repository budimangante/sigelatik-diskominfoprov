import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../../wayfinder'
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
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::bidangIndex
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:71
 * @route '/superadmin/bidang'
 */
export const bidangIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: bidangIndex.url(options),
    method: 'get',
})

bidangIndex.definition = {
    methods: ["get","head"],
    url: '/superadmin/bidang',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::bidangIndex
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:71
 * @route '/superadmin/bidang'
 */
bidangIndex.url = (options?: RouteQueryOptions) => {
    return bidangIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::bidangIndex
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:71
 * @route '/superadmin/bidang'
 */
bidangIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: bidangIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::bidangIndex
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:71
 * @route '/superadmin/bidang'
 */
bidangIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: bidangIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::bidangIndex
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:71
 * @route '/superadmin/bidang'
 */
    const bidangIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: bidangIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::bidangIndex
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:71
 * @route '/superadmin/bidang'
 */
        bidangIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: bidangIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::bidangIndex
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:71
 * @route '/superadmin/bidang'
 */
        bidangIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: bidangIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    bidangIndex.form = bidangIndexForm
/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::storeBidang
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:96
 * @route '/superadmin/bidang'
 */
export const storeBidang = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeBidang.url(options),
    method: 'post',
})

storeBidang.definition = {
    methods: ["post"],
    url: '/superadmin/bidang',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::storeBidang
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:96
 * @route '/superadmin/bidang'
 */
storeBidang.url = (options?: RouteQueryOptions) => {
    return storeBidang.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::storeBidang
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:96
 * @route '/superadmin/bidang'
 */
storeBidang.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeBidang.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::storeBidang
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:96
 * @route '/superadmin/bidang'
 */
    const storeBidangForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeBidang.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::storeBidang
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:96
 * @route '/superadmin/bidang'
 */
        storeBidangForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeBidang.url(options),
            method: 'post',
        })
    
    storeBidang.form = storeBidangForm
/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::updateBidang
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:115
 * @route '/superadmin/bidang/{bidang}'
 */
export const updateBidang = (args: { bidang: string | number | { id: string | number } } | [bidang: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateBidang.url(args, options),
    method: 'put',
})

updateBidang.definition = {
    methods: ["put"],
    url: '/superadmin/bidang/{bidang}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::updateBidang
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:115
 * @route '/superadmin/bidang/{bidang}'
 */
updateBidang.url = (args: { bidang: string | number | { id: string | number } } | [bidang: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { bidang: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { bidang: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    bidang: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        bidang: typeof args.bidang === 'object'
                ? args.bidang.id
                : args.bidang,
                }

    return updateBidang.definition.url
            .replace('{bidang}', parsedArgs.bidang.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::updateBidang
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:115
 * @route '/superadmin/bidang/{bidang}'
 */
updateBidang.put = (args: { bidang: string | number | { id: string | number } } | [bidang: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateBidang.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::updateBidang
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:115
 * @route '/superadmin/bidang/{bidang}'
 */
    const updateBidangForm = (args: { bidang: string | number | { id: string | number } } | [bidang: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateBidang.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::updateBidang
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:115
 * @route '/superadmin/bidang/{bidang}'
 */
        updateBidangForm.put = (args: { bidang: string | number | { id: string | number } } | [bidang: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateBidang.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updateBidang.form = updateBidangForm
/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::destroyBidang
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:133
 * @route '/superadmin/bidang/{bidang}'
 */
export const destroyBidang = (args: { bidang: string | number | { id: string | number } } | [bidang: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyBidang.url(args, options),
    method: 'delete',
})

destroyBidang.definition = {
    methods: ["delete"],
    url: '/superadmin/bidang/{bidang}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::destroyBidang
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:133
 * @route '/superadmin/bidang/{bidang}'
 */
destroyBidang.url = (args: { bidang: string | number | { id: string | number } } | [bidang: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { bidang: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { bidang: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    bidang: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        bidang: typeof args.bidang === 'object'
                ? args.bidang.id
                : args.bidang,
                }

    return destroyBidang.definition.url
            .replace('{bidang}', parsedArgs.bidang.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::destroyBidang
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:133
 * @route '/superadmin/bidang/{bidang}'
 */
destroyBidang.delete = (args: { bidang: string | number | { id: string | number } } | [bidang: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyBidang.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::destroyBidang
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:133
 * @route '/superadmin/bidang/{bidang}'
 */
    const destroyBidangForm = (args: { bidang: string | number | { id: string | number } } | [bidang: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroyBidang.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::destroyBidang
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:133
 * @route '/superadmin/bidang/{bidang}'
 */
        destroyBidangForm.delete = (args: { bidang: string | number | { id: string | number } } | [bidang: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroyBidang.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroyBidang.form = destroyBidangForm
const SuperAdminController = { index, bidangIndex, storeBidang, updateBidang, destroyBidang }

export default SuperAdminController