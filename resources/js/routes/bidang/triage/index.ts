import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::process
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:496
 * @route '/bidang/triage/{ticket}/process'
 */
export const process = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: process.url(args, options),
    method: 'post',
})

process.definition = {
    methods: ["post"],
    url: '/bidang/triage/{ticket}/process',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::process
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:496
 * @route '/bidang/triage/{ticket}/process'
 */
process.url = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions) => {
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

    return process.definition.url
            .replace('{ticket}', parsedArgs.ticket.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::process
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:496
 * @route '/bidang/triage/{ticket}/process'
 */
process.post = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: process.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::process
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:496
 * @route '/bidang/triage/{ticket}/process'
 */
    const processForm = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: process.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::process
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:496
 * @route '/bidang/triage/{ticket}/process'
 */
        processForm.post = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: process.url(args, options),
            method: 'post',
        })
    
    process.form = processForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::pending
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:621
 * @route '/bidang/triage/{ticket}/pending'
 */
export const pending = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: pending.url(args, options),
    method: 'post',
})

pending.definition = {
    methods: ["post"],
    url: '/bidang/triage/{ticket}/pending',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::pending
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:621
 * @route '/bidang/triage/{ticket}/pending'
 */
pending.url = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions) => {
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

    return pending.definition.url
            .replace('{ticket}', parsedArgs.ticket.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::pending
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:621
 * @route '/bidang/triage/{ticket}/pending'
 */
pending.post = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: pending.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::pending
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:621
 * @route '/bidang/triage/{ticket}/pending'
 */
    const pendingForm = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: pending.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::pending
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:621
 * @route '/bidang/triage/{ticket}/pending'
 */
        pendingForm.post = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: pending.url(args, options),
            method: 'post',
        })
    
    pending.form = pendingForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::reassign
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:655
 * @route '/bidang/triage/{ticket}/reassign'
 */
export const reassign = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reassign.url(args, options),
    method: 'post',
})

reassign.definition = {
    methods: ["post"],
    url: '/bidang/triage/{ticket}/reassign',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::reassign
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:655
 * @route '/bidang/triage/{ticket}/reassign'
 */
reassign.url = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions) => {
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

    return reassign.definition.url
            .replace('{ticket}', parsedArgs.ticket.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::reassign
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:655
 * @route '/bidang/triage/{ticket}/reassign'
 */
reassign.post = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reassign.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::reassign
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:655
 * @route '/bidang/triage/{ticket}/reassign'
 */
    const reassignForm = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: reassign.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::reassign
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:655
 * @route '/bidang/triage/{ticket}/reassign'
 */
        reassignForm.post = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: reassign.url(args, options),
            method: 'post',
        })
    
    reassign.form = reassignForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::tambahSla
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1141
 * @route '/bidang/triage/{ticket}/tambahsla'
 */
export const tambahSla = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: tambahSla.url(args, options),
    method: 'post',
})

tambahSla.definition = {
    methods: ["post"],
    url: '/bidang/triage/{ticket}/tambahsla',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::tambahSla
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1141
 * @route '/bidang/triage/{ticket}/tambahsla'
 */
tambahSla.url = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions) => {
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

    return tambahSla.definition.url
            .replace('{ticket}', parsedArgs.ticket.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::tambahSla
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1141
 * @route '/bidang/triage/{ticket}/tambahsla'
 */
tambahSla.post = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: tambahSla.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::tambahSla
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1141
 * @route '/bidang/triage/{ticket}/tambahsla'
 */
    const tambahSlaForm = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: tambahSla.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::tambahSla
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1141
 * @route '/bidang/triage/{ticket}/tambahsla'
 */
        tambahSlaForm.post = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: tambahSla.url(args, options),
            method: 'post',
        })
    
    tambahSla.form = tambahSlaForm
const triage = {
    process: Object.assign(process, process),
pending: Object.assign(pending, pending),
reassign: Object.assign(reassign, reassign),
tambahSla: Object.assign(tambahSla, tambahSla),
}

export default triage