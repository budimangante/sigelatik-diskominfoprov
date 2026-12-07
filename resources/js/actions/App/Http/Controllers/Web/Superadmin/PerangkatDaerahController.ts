import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::perangkatIndex
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:13
 * @route '/superadmin/perangkat'
 */
export const perangkatIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: perangkatIndex.url(options),
    method: 'get',
})

perangkatIndex.definition = {
    methods: ["get","head"],
    url: '/superadmin/perangkat',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::perangkatIndex
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:13
 * @route '/superadmin/perangkat'
 */
perangkatIndex.url = (options?: RouteQueryOptions) => {
    return perangkatIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::perangkatIndex
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:13
 * @route '/superadmin/perangkat'
 */
perangkatIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: perangkatIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::perangkatIndex
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:13
 * @route '/superadmin/perangkat'
 */
perangkatIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: perangkatIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::perangkatIndex
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:13
 * @route '/superadmin/perangkat'
 */
    const perangkatIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: perangkatIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::perangkatIndex
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:13
 * @route '/superadmin/perangkat'
 */
        perangkatIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: perangkatIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::perangkatIndex
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:13
 * @route '/superadmin/perangkat'
 */
        perangkatIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: perangkatIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    perangkatIndex.form = perangkatIndexForm
/**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::storePerangkat
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:32
 * @route '/superadmin/perangkat'
 */
export const storePerangkat = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storePerangkat.url(options),
    method: 'post',
})

storePerangkat.definition = {
    methods: ["post"],
    url: '/superadmin/perangkat',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::storePerangkat
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:32
 * @route '/superadmin/perangkat'
 */
storePerangkat.url = (options?: RouteQueryOptions) => {
    return storePerangkat.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::storePerangkat
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:32
 * @route '/superadmin/perangkat'
 */
storePerangkat.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storePerangkat.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::storePerangkat
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:32
 * @route '/superadmin/perangkat'
 */
    const storePerangkatForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storePerangkat.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::storePerangkat
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:32
 * @route '/superadmin/perangkat'
 */
        storePerangkatForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storePerangkat.url(options),
            method: 'post',
        })
    
    storePerangkat.form = storePerangkatForm
/**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::updatePerangkat
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:47
 * @route '/superadmin/perangkat/{perangkatDaerah}'
 */
export const updatePerangkat = (args: { perangkatDaerah: string | number | { id: string | number } } | [perangkatDaerah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updatePerangkat.url(args, options),
    method: 'put',
})

updatePerangkat.definition = {
    methods: ["put"],
    url: '/superadmin/perangkat/{perangkatDaerah}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::updatePerangkat
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:47
 * @route '/superadmin/perangkat/{perangkatDaerah}'
 */
updatePerangkat.url = (args: { perangkatDaerah: string | number | { id: string | number } } | [perangkatDaerah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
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

    return updatePerangkat.definition.url
            .replace('{perangkatDaerah}', parsedArgs.perangkatDaerah.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::updatePerangkat
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:47
 * @route '/superadmin/perangkat/{perangkatDaerah}'
 */
updatePerangkat.put = (args: { perangkatDaerah: string | number | { id: string | number } } | [perangkatDaerah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updatePerangkat.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::updatePerangkat
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:47
 * @route '/superadmin/perangkat/{perangkatDaerah}'
 */
    const updatePerangkatForm = (args: { perangkatDaerah: string | number | { id: string | number } } | [perangkatDaerah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updatePerangkat.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::updatePerangkat
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:47
 * @route '/superadmin/perangkat/{perangkatDaerah}'
 */
        updatePerangkatForm.put = (args: { perangkatDaerah: string | number | { id: string | number } } | [perangkatDaerah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updatePerangkat.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updatePerangkat.form = updatePerangkatForm
/**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::destroyPerangkat
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:62
 * @route '/superadmin/perangkat/{perangkatDaerah}'
 */
export const destroyPerangkat = (args: { perangkatDaerah: string | number | { id: string | number } } | [perangkatDaerah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyPerangkat.url(args, options),
    method: 'delete',
})

destroyPerangkat.definition = {
    methods: ["delete"],
    url: '/superadmin/perangkat/{perangkatDaerah}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::destroyPerangkat
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:62
 * @route '/superadmin/perangkat/{perangkatDaerah}'
 */
destroyPerangkat.url = (args: { perangkatDaerah: string | number | { id: string | number } } | [perangkatDaerah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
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

    return destroyPerangkat.definition.url
            .replace('{perangkatDaerah}', parsedArgs.perangkatDaerah.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::destroyPerangkat
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:62
 * @route '/superadmin/perangkat/{perangkatDaerah}'
 */
destroyPerangkat.delete = (args: { perangkatDaerah: string | number | { id: string | number } } | [perangkatDaerah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyPerangkat.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::destroyPerangkat
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:62
 * @route '/superadmin/perangkat/{perangkatDaerah}'
 */
    const destroyPerangkatForm = (args: { perangkatDaerah: string | number | { id: string | number } } | [perangkatDaerah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroyPerangkat.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::destroyPerangkat
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:62
 * @route '/superadmin/perangkat/{perangkatDaerah}'
 */
        destroyPerangkatForm.delete = (args: { perangkatDaerah: string | number | { id: string | number } } | [perangkatDaerah: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroyPerangkat.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroyPerangkat.form = destroyPerangkatForm
const PerangkatDaerahController = { perangkatIndex, storePerangkat, updatePerangkat, destroyPerangkat }

export default PerangkatDaerahController