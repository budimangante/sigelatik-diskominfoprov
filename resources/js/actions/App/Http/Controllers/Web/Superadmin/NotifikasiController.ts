import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::notifikasiIndex
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:17
 * @route '/superadmin/notifikasi'
 */
export const notifikasiIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: notifikasiIndex.url(options),
    method: 'get',
})

notifikasiIndex.definition = {
    methods: ["get","head"],
    url: '/superadmin/notifikasi',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::notifikasiIndex
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:17
 * @route '/superadmin/notifikasi'
 */
notifikasiIndex.url = (options?: RouteQueryOptions) => {
    return notifikasiIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::notifikasiIndex
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:17
 * @route '/superadmin/notifikasi'
 */
notifikasiIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: notifikasiIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::notifikasiIndex
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:17
 * @route '/superadmin/notifikasi'
 */
notifikasiIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: notifikasiIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::notifikasiIndex
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:17
 * @route '/superadmin/notifikasi'
 */
    const notifikasiIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: notifikasiIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::notifikasiIndex
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:17
 * @route '/superadmin/notifikasi'
 */
        notifikasiIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: notifikasiIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::notifikasiIndex
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:17
 * @route '/superadmin/notifikasi'
 */
        notifikasiIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: notifikasiIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    notifikasiIndex.form = notifikasiIndexForm
/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::markNotificationAsRead
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:53
 * @route '/superadmin/notifikasi/{id}/baca'
 */
export const markNotificationAsRead = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: markNotificationAsRead.url(args, options),
    method: 'post',
})

markNotificationAsRead.definition = {
    methods: ["post"],
    url: '/superadmin/notifikasi/{id}/baca',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::markNotificationAsRead
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:53
 * @route '/superadmin/notifikasi/{id}/baca'
 */
markNotificationAsRead.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return markNotificationAsRead.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::markNotificationAsRead
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:53
 * @route '/superadmin/notifikasi/{id}/baca'
 */
markNotificationAsRead.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: markNotificationAsRead.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::markNotificationAsRead
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:53
 * @route '/superadmin/notifikasi/{id}/baca'
 */
    const markNotificationAsReadForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: markNotificationAsRead.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::markNotificationAsRead
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:53
 * @route '/superadmin/notifikasi/{id}/baca'
 */
        markNotificationAsReadForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: markNotificationAsRead.url(args, options),
            method: 'post',
        })
    
    markNotificationAsRead.form = markNotificationAsReadForm
/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::markAllNotificationsAsRead
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:70
 * @route '/superadmin/notifikasi/baca-semua'
 */
export const markAllNotificationsAsRead = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: markAllNotificationsAsRead.url(options),
    method: 'post',
})

markAllNotificationsAsRead.definition = {
    methods: ["post"],
    url: '/superadmin/notifikasi/baca-semua',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::markAllNotificationsAsRead
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:70
 * @route '/superadmin/notifikasi/baca-semua'
 */
markAllNotificationsAsRead.url = (options?: RouteQueryOptions) => {
    return markAllNotificationsAsRead.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::markAllNotificationsAsRead
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:70
 * @route '/superadmin/notifikasi/baca-semua'
 */
markAllNotificationsAsRead.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: markAllNotificationsAsRead.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::markAllNotificationsAsRead
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:70
 * @route '/superadmin/notifikasi/baca-semua'
 */
    const markAllNotificationsAsReadForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: markAllNotificationsAsRead.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::markAllNotificationsAsRead
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:70
 * @route '/superadmin/notifikasi/baca-semua'
 */
        markAllNotificationsAsReadForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: markAllNotificationsAsRead.url(options),
            method: 'post',
        })
    
    markAllNotificationsAsRead.form = markAllNotificationsAsReadForm
/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::destroyNotification
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:80
 * @route '/superadmin/notifikasi/{id}'
 */
export const destroyNotification = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyNotification.url(args, options),
    method: 'delete',
})

destroyNotification.definition = {
    methods: ["delete"],
    url: '/superadmin/notifikasi/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::destroyNotification
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:80
 * @route '/superadmin/notifikasi/{id}'
 */
destroyNotification.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return destroyNotification.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::destroyNotification
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:80
 * @route '/superadmin/notifikasi/{id}'
 */
destroyNotification.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyNotification.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::destroyNotification
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:80
 * @route '/superadmin/notifikasi/{id}'
 */
    const destroyNotificationForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroyNotification.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::destroyNotification
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:80
 * @route '/superadmin/notifikasi/{id}'
 */
        destroyNotificationForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroyNotification.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroyNotification.form = destroyNotificationForm
/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::broadcastNotification
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:90
 * @route '/superadmin/notifikasi/broadcast'
 */
export const broadcastNotification = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: broadcastNotification.url(options),
    method: 'post',
})

broadcastNotification.definition = {
    methods: ["post"],
    url: '/superadmin/notifikasi/broadcast',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::broadcastNotification
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:90
 * @route '/superadmin/notifikasi/broadcast'
 */
broadcastNotification.url = (options?: RouteQueryOptions) => {
    return broadcastNotification.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::broadcastNotification
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:90
 * @route '/superadmin/notifikasi/broadcast'
 */
broadcastNotification.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: broadcastNotification.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::broadcastNotification
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:90
 * @route '/superadmin/notifikasi/broadcast'
 */
    const broadcastNotificationForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: broadcastNotification.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::broadcastNotification
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:90
 * @route '/superadmin/notifikasi/broadcast'
 */
        broadcastNotificationForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: broadcastNotification.url(options),
            method: 'post',
        })
    
    broadcastNotification.form = broadcastNotificationForm
const NotifikasiController = { notifikasiIndex, markNotificationAsRead, markAllNotificationsAsRead, destroyNotification, broadcastNotification }

export default NotifikasiController