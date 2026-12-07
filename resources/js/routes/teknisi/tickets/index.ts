import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::start
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:249
 * @route '/teknisi/tickets/{ticket}/start'
 */
export const start = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: start.url(args, options),
    method: 'post',
})

start.definition = {
    methods: ["post"],
    url: '/teknisi/tickets/{ticket}/start',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::start
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:249
 * @route '/teknisi/tickets/{ticket}/start'
 */
start.url = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions) => {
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

    return start.definition.url
            .replace('{ticket}', parsedArgs.ticket.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::start
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:249
 * @route '/teknisi/tickets/{ticket}/start'
 */
start.post = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: start.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::start
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:249
 * @route '/teknisi/tickets/{ticket}/start'
 */
    const startForm = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: start.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::start
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:249
 * @route '/teknisi/tickets/{ticket}/start'
 */
        startForm.post = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: start.url(args, options),
            method: 'post',
        })
    
    start.form = startForm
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
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::progress
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:281
 * @route '/teknisi/tickets/{ticket}/progress'
 */
export const progress = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: progress.url(args, options),
    method: 'post',
})

progress.definition = {
    methods: ["post"],
    url: '/teknisi/tickets/{ticket}/progress',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::progress
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:281
 * @route '/teknisi/tickets/{ticket}/progress'
 */
progress.url = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions) => {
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

    return progress.definition.url
            .replace('{ticket}', parsedArgs.ticket.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::progress
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:281
 * @route '/teknisi/tickets/{ticket}/progress'
 */
progress.post = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: progress.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::progress
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:281
 * @route '/teknisi/tickets/{ticket}/progress'
 */
    const progressForm = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: progress.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::progress
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:281
 * @route '/teknisi/tickets/{ticket}/progress'
 */
        progressForm.post = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: progress.url(args, options),
            method: 'post',
        })
    
    progress.form = progressForm
const tickets = {
    start: Object.assign(start, start),
show: Object.assign(show, show),
progress: Object.assign(progress, progress),
}

export default tickets