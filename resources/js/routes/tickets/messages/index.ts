import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Web\TicketMessageController::index
 * @see app/Http/Controllers/Web/TicketMessageController.php:16
 * @route '/tickets/{ticket}/messages'
 */
export const index = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/tickets/{ticket}/messages',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\TicketMessageController::index
 * @see app/Http/Controllers/Web/TicketMessageController.php:16
 * @route '/tickets/{ticket}/messages'
 */
index.url = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions) => {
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

    return index.definition.url
            .replace('{ticket}', parsedArgs.ticket.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\TicketMessageController::index
 * @see app/Http/Controllers/Web/TicketMessageController.php:16
 * @route '/tickets/{ticket}/messages'
 */
index.get = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\TicketMessageController::index
 * @see app/Http/Controllers/Web/TicketMessageController.php:16
 * @route '/tickets/{ticket}/messages'
 */
index.head = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\TicketMessageController::index
 * @see app/Http/Controllers/Web/TicketMessageController.php:16
 * @route '/tickets/{ticket}/messages'
 */
    const indexForm = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\TicketMessageController::index
 * @see app/Http/Controllers/Web/TicketMessageController.php:16
 * @route '/tickets/{ticket}/messages'
 */
        indexForm.get = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\TicketMessageController::index
 * @see app/Http/Controllers/Web/TicketMessageController.php:16
 * @route '/tickets/{ticket}/messages'
 */
        indexForm.head = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
/**
* @see \App\Http\Controllers\Web\TicketMessageController::store
 * @see app/Http/Controllers/Web/TicketMessageController.php:53
 * @route '/tickets/{ticket}/messages'
 */
export const store = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/tickets/{ticket}/messages',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\TicketMessageController::store
 * @see app/Http/Controllers/Web/TicketMessageController.php:53
 * @route '/tickets/{ticket}/messages'
 */
store.url = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions) => {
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

    return store.definition.url
            .replace('{ticket}', parsedArgs.ticket.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\TicketMessageController::store
 * @see app/Http/Controllers/Web/TicketMessageController.php:53
 * @route '/tickets/{ticket}/messages'
 */
store.post = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\TicketMessageController::store
 * @see app/Http/Controllers/Web/TicketMessageController.php:53
 * @route '/tickets/{ticket}/messages'
 */
    const storeForm = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\TicketMessageController::store
 * @see app/Http/Controllers/Web/TicketMessageController.php:53
 * @route '/tickets/{ticket}/messages'
 */
        storeForm.post = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(args, options),
            method: 'post',
        })
    
    store.form = storeForm
const messages = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
}

export default messages