import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::index
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:75
 * @route '/teknisi'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/teknisi',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::index
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:75
 * @route '/teknisi'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::index
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:75
 * @route '/teknisi'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::index
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:75
 * @route '/teknisi'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::index
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:75
 * @route '/teknisi'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::index
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:75
 * @route '/teknisi'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::index
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:75
 * @route '/teknisi'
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
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::historyIndex
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:405
 * @route '/teknisi/history-teknisi'
 */
export const historyIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: historyIndex.url(options),
    method: 'get',
})

historyIndex.definition = {
    methods: ["get","head"],
    url: '/teknisi/history-teknisi',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::historyIndex
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:405
 * @route '/teknisi/history-teknisi'
 */
historyIndex.url = (options?: RouteQueryOptions) => {
    return historyIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::historyIndex
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:405
 * @route '/teknisi/history-teknisi'
 */
historyIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: historyIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::historyIndex
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:405
 * @route '/teknisi/history-teknisi'
 */
historyIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: historyIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::historyIndex
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:405
 * @route '/teknisi/history-teknisi'
 */
    const historyIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: historyIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::historyIndex
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:405
 * @route '/teknisi/history-teknisi'
 */
        historyIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: historyIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::historyIndex
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:405
 * @route '/teknisi/history-teknisi'
 */
        historyIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: historyIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    historyIndex.form = historyIndexForm
/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::startWork
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:249
 * @route '/teknisi/tickets/{ticket}/start'
 */
export const startWork = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: startWork.url(args, options),
    method: 'post',
})

startWork.definition = {
    methods: ["post"],
    url: '/teknisi/tickets/{ticket}/start',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::startWork
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:249
 * @route '/teknisi/tickets/{ticket}/start'
 */
startWork.url = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions) => {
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

    return startWork.definition.url
            .replace('{ticket}', parsedArgs.ticket.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::startWork
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:249
 * @route '/teknisi/tickets/{ticket}/start'
 */
startWork.post = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: startWork.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::startWork
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:249
 * @route '/teknisi/tickets/{ticket}/start'
 */
    const startWorkForm = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: startWork.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::startWork
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:249
 * @route '/teknisi/tickets/{ticket}/start'
 */
        startWorkForm.post = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: startWork.url(args, options),
            method: 'post',
        })
    
    startWork.form = startWorkForm
/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::show
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:176
 * @route '/teknisi/tickets/{ticket}'
 */
export const show = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/teknisi/tickets/{ticket}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::show
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:176
 * @route '/teknisi/tickets/{ticket}'
 */
show.url = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions) => {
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

    return show.definition.url
            .replace('{ticket}', parsedArgs.ticket.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::show
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:176
 * @route '/teknisi/tickets/{ticket}'
 */
show.get = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::show
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:176
 * @route '/teknisi/tickets/{ticket}'
 */
show.head = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::show
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:176
 * @route '/teknisi/tickets/{ticket}'
 */
    const showForm = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::show
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:176
 * @route '/teknisi/tickets/{ticket}'
 */
        showForm.get = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::show
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:176
 * @route '/teknisi/tickets/{ticket}'
 */
        showForm.head = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::updateProgress
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:281
 * @route '/teknisi/tickets/{ticket}/progress'
 */
export const updateProgress = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateProgress.url(args, options),
    method: 'post',
})

updateProgress.definition = {
    methods: ["post"],
    url: '/teknisi/tickets/{ticket}/progress',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::updateProgress
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:281
 * @route '/teknisi/tickets/{ticket}/progress'
 */
updateProgress.url = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions) => {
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

    return updateProgress.definition.url
            .replace('{ticket}', parsedArgs.ticket.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::updateProgress
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:281
 * @route '/teknisi/tickets/{ticket}/progress'
 */
updateProgress.post = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateProgress.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::updateProgress
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:281
 * @route '/teknisi/tickets/{ticket}/progress'
 */
    const updateProgressForm = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateProgress.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::updateProgress
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:281
 * @route '/teknisi/tickets/{ticket}/progress'
 */
        updateProgressForm.post = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateProgress.url(args, options),
            method: 'post',
        })
    
    updateProgress.form = updateProgressForm
/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::historyShow
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:448
 * @route '/teknisi/history-teknisi/{ticket}'
 */
export const historyShow = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: historyShow.url(args, options),
    method: 'get',
})

historyShow.definition = {
    methods: ["get","head"],
    url: '/teknisi/history-teknisi/{ticket}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::historyShow
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:448
 * @route '/teknisi/history-teknisi/{ticket}'
 */
historyShow.url = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions) => {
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

    return historyShow.definition.url
            .replace('{ticket}', parsedArgs.ticket.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::historyShow
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:448
 * @route '/teknisi/history-teknisi/{ticket}'
 */
historyShow.get = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: historyShow.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::historyShow
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:448
 * @route '/teknisi/history-teknisi/{ticket}'
 */
historyShow.head = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: historyShow.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::historyShow
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:448
 * @route '/teknisi/history-teknisi/{ticket}'
 */
    const historyShowForm = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: historyShow.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::historyShow
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:448
 * @route '/teknisi/history-teknisi/{ticket}'
 */
        historyShowForm.get = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: historyShow.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::historyShow
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:448
 * @route '/teknisi/history-teknisi/{ticket}'
 */
        historyShowForm.head = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: historyShow.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    historyShow.form = historyShowForm
const TeknisiController = { index, historyIndex, startWork, show, updateProgress, historyShow }

export default TeknisiController