import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::baca
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:53
 * @route '/superadmin/notifikasi/{id}/baca'
 */
export const baca = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: baca.url(args, options),
    method: 'post',
})

baca.definition = {
    methods: ["post"],
    url: '/superadmin/notifikasi/{id}/baca',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::baca
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:53
 * @route '/superadmin/notifikasi/{id}/baca'
 */
baca.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return baca.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::baca
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:53
 * @route '/superadmin/notifikasi/{id}/baca'
 */
baca.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: baca.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::baca
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:53
 * @route '/superadmin/notifikasi/{id}/baca'
 */
    const bacaForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: baca.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::baca
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:53
 * @route '/superadmin/notifikasi/{id}/baca'
 */
        bacaForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: baca.url(args, options),
            method: 'post',
        })
    
    baca.form = bacaForm
/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::bacaSemua
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:70
 * @route '/superadmin/notifikasi/baca-semua'
 */
export const bacaSemua = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: bacaSemua.url(options),
    method: 'post',
})

bacaSemua.definition = {
    methods: ["post"],
    url: '/superadmin/notifikasi/baca-semua',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::bacaSemua
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:70
 * @route '/superadmin/notifikasi/baca-semua'
 */
bacaSemua.url = (options?: RouteQueryOptions) => {
    return bacaSemua.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::bacaSemua
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:70
 * @route '/superadmin/notifikasi/baca-semua'
 */
bacaSemua.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: bacaSemua.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::bacaSemua
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:70
 * @route '/superadmin/notifikasi/baca-semua'
 */
    const bacaSemuaForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: bacaSemua.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::bacaSemua
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:70
 * @route '/superadmin/notifikasi/baca-semua'
 */
        bacaSemuaForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: bacaSemua.url(options),
            method: 'post',
        })
    
    bacaSemua.form = bacaSemuaForm
/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::destroy
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:80
 * @route '/superadmin/notifikasi/{id}'
 */
export const destroy = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/superadmin/notifikasi/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::destroy
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:80
 * @route '/superadmin/notifikasi/{id}'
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
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::destroy
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:80
 * @route '/superadmin/notifikasi/{id}'
 */
destroy.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::destroy
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:80
 * @route '/superadmin/notifikasi/{id}'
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
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::destroy
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:80
 * @route '/superadmin/notifikasi/{id}'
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
/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::broadcast
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:90
 * @route '/superadmin/notifikasi/broadcast'
 */
export const broadcast = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: broadcast.url(options),
    method: 'post',
})

broadcast.definition = {
    methods: ["post"],
    url: '/superadmin/notifikasi/broadcast',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::broadcast
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:90
 * @route '/superadmin/notifikasi/broadcast'
 */
broadcast.url = (options?: RouteQueryOptions) => {
    return broadcast.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::broadcast
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:90
 * @route '/superadmin/notifikasi/broadcast'
 */
broadcast.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: broadcast.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::broadcast
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:90
 * @route '/superadmin/notifikasi/broadcast'
 */
    const broadcastForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: broadcast.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::broadcast
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:90
 * @route '/superadmin/notifikasi/broadcast'
 */
        broadcastForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: broadcast.url(options),
            method: 'post',
        })
    
    broadcast.form = broadcastForm
const notifikasi = {
    baca: Object.assign(baca, baca),
bacaSemua: Object.assign(bacaSemua, bacaSemua),
destroy: Object.assign(destroy, destroy),
broadcast: Object.assign(broadcast, broadcast),
}

export default notifikasi