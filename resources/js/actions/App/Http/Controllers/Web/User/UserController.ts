import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Web\User\UserController::createTicket
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user'
 */
const createTicket4f74708015d25e186d2d80ed42af2d9a = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: createTicket4f74708015d25e186d2d80ed42af2d9a.url(options),
    method: 'get',
})

createTicket4f74708015d25e186d2d80ed42af2d9a.definition = {
    methods: ["get","head"],
    url: '/user',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\User\UserController::createTicket
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user'
 */
createTicket4f74708015d25e186d2d80ed42af2d9a.url = (options?: RouteQueryOptions) => {
    return createTicket4f74708015d25e186d2d80ed42af2d9a.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\User\UserController::createTicket
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user'
 */
createTicket4f74708015d25e186d2d80ed42af2d9a.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: createTicket4f74708015d25e186d2d80ed42af2d9a.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\User\UserController::createTicket
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user'
 */
createTicket4f74708015d25e186d2d80ed42af2d9a.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: createTicket4f74708015d25e186d2d80ed42af2d9a.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\User\UserController::createTicket
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user'
 */
    const createTicket4f74708015d25e186d2d80ed42af2d9aForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: createTicket4f74708015d25e186d2d80ed42af2d9a.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\User\UserController::createTicket
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user'
 */
        createTicket4f74708015d25e186d2d80ed42af2d9aForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: createTicket4f74708015d25e186d2d80ed42af2d9a.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\User\UserController::createTicket
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user'
 */
        createTicket4f74708015d25e186d2d80ed42af2d9aForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: createTicket4f74708015d25e186d2d80ed42af2d9a.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    createTicket4f74708015d25e186d2d80ed42af2d9a.form = createTicket4f74708015d25e186d2d80ed42af2d9aForm
    /**
* @see \App\Http\Controllers\Web\User\UserController::createTicket
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user/tiket/buat'
 */
const createTicket419116618f31f6559d18eb0cb62cb305 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: createTicket419116618f31f6559d18eb0cb62cb305.url(options),
    method: 'get',
})

createTicket419116618f31f6559d18eb0cb62cb305.definition = {
    methods: ["get","head"],
    url: '/user/tiket/buat',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\User\UserController::createTicket
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user/tiket/buat'
 */
createTicket419116618f31f6559d18eb0cb62cb305.url = (options?: RouteQueryOptions) => {
    return createTicket419116618f31f6559d18eb0cb62cb305.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\User\UserController::createTicket
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user/tiket/buat'
 */
createTicket419116618f31f6559d18eb0cb62cb305.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: createTicket419116618f31f6559d18eb0cb62cb305.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\User\UserController::createTicket
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user/tiket/buat'
 */
createTicket419116618f31f6559d18eb0cb62cb305.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: createTicket419116618f31f6559d18eb0cb62cb305.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\User\UserController::createTicket
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user/tiket/buat'
 */
    const createTicket419116618f31f6559d18eb0cb62cb305Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: createTicket419116618f31f6559d18eb0cb62cb305.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\User\UserController::createTicket
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user/tiket/buat'
 */
        createTicket419116618f31f6559d18eb0cb62cb305Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: createTicket419116618f31f6559d18eb0cb62cb305.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\User\UserController::createTicket
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user/tiket/buat'
 */
        createTicket419116618f31f6559d18eb0cb62cb305Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: createTicket419116618f31f6559d18eb0cb62cb305.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    createTicket419116618f31f6559d18eb0cb62cb305.form = createTicket419116618f31f6559d18eb0cb62cb305Form

/**
* Multiple routes resolve to \App\Http\Controllers\Web\User\UserController::createTicket, so this export is a
* dictionary keyed by URI rather than a callable. Call a specific route with `createTicket['<uri>'](...)`,
* or import the route by name from your generated `routes/` directory.
*/
export const createTicket = {
    '/user': createTicket4f74708015d25e186d2d80ed42af2d9a,
    '/user/tiket/buat': createTicket419116618f31f6559d18eb0cb62cb305,
}

/**
* @see \App\Http\Controllers\Web\User\UserController::storeTicket
 * @see app/Http/Controllers/Web/User/UserController.php:46
 * @route '/user/tiket/simpan'
 */
export const storeTicket = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeTicket.url(options),
    method: 'post',
})

storeTicket.definition = {
    methods: ["post"],
    url: '/user/tiket/simpan',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\User\UserController::storeTicket
 * @see app/Http/Controllers/Web/User/UserController.php:46
 * @route '/user/tiket/simpan'
 */
storeTicket.url = (options?: RouteQueryOptions) => {
    return storeTicket.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\User\UserController::storeTicket
 * @see app/Http/Controllers/Web/User/UserController.php:46
 * @route '/user/tiket/simpan'
 */
storeTicket.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeTicket.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\User\UserController::storeTicket
 * @see app/Http/Controllers/Web/User/UserController.php:46
 * @route '/user/tiket/simpan'
 */
    const storeTicketForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeTicket.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\User\UserController::storeTicket
 * @see app/Http/Controllers/Web/User/UserController.php:46
 * @route '/user/tiket/simpan'
 */
        storeTicketForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeTicket.url(options),
            method: 'post',
        })
    
    storeTicket.form = storeTicketForm
/**
* @see \App\Http\Controllers\Web\User\UserController::myTickets
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tiket'
 */
const myTickets763ae7910265e48b17c6c62ca1fbec49 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: myTickets763ae7910265e48b17c6c62ca1fbec49.url(options),
    method: 'get',
})

myTickets763ae7910265e48b17c6c62ca1fbec49.definition = {
    methods: ["get","head"],
    url: '/user/tiket',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\User\UserController::myTickets
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tiket'
 */
myTickets763ae7910265e48b17c6c62ca1fbec49.url = (options?: RouteQueryOptions) => {
    return myTickets763ae7910265e48b17c6c62ca1fbec49.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\User\UserController::myTickets
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tiket'
 */
myTickets763ae7910265e48b17c6c62ca1fbec49.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: myTickets763ae7910265e48b17c6c62ca1fbec49.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\User\UserController::myTickets
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tiket'
 */
myTickets763ae7910265e48b17c6c62ca1fbec49.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: myTickets763ae7910265e48b17c6c62ca1fbec49.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\User\UserController::myTickets
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tiket'
 */
    const myTickets763ae7910265e48b17c6c62ca1fbec49Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: myTickets763ae7910265e48b17c6c62ca1fbec49.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\User\UserController::myTickets
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tiket'
 */
        myTickets763ae7910265e48b17c6c62ca1fbec49Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: myTickets763ae7910265e48b17c6c62ca1fbec49.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\User\UserController::myTickets
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tiket'
 */
        myTickets763ae7910265e48b17c6c62ca1fbec49Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: myTickets763ae7910265e48b17c6c62ca1fbec49.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    myTickets763ae7910265e48b17c6c62ca1fbec49.form = myTickets763ae7910265e48b17c6c62ca1fbec49Form
    /**
* @see \App\Http\Controllers\Web\User\UserController::myTickets
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tickets'
 */
const myTickets0727cf606496147d8ec28c8bee557aed = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: myTickets0727cf606496147d8ec28c8bee557aed.url(options),
    method: 'get',
})

myTickets0727cf606496147d8ec28c8bee557aed.definition = {
    methods: ["get","head"],
    url: '/user/tickets',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\User\UserController::myTickets
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tickets'
 */
myTickets0727cf606496147d8ec28c8bee557aed.url = (options?: RouteQueryOptions) => {
    return myTickets0727cf606496147d8ec28c8bee557aed.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\User\UserController::myTickets
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tickets'
 */
myTickets0727cf606496147d8ec28c8bee557aed.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: myTickets0727cf606496147d8ec28c8bee557aed.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\User\UserController::myTickets
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tickets'
 */
myTickets0727cf606496147d8ec28c8bee557aed.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: myTickets0727cf606496147d8ec28c8bee557aed.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\User\UserController::myTickets
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tickets'
 */
    const myTickets0727cf606496147d8ec28c8bee557aedForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: myTickets0727cf606496147d8ec28c8bee557aed.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\User\UserController::myTickets
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tickets'
 */
        myTickets0727cf606496147d8ec28c8bee557aedForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: myTickets0727cf606496147d8ec28c8bee557aed.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\User\UserController::myTickets
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tickets'
 */
        myTickets0727cf606496147d8ec28c8bee557aedForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: myTickets0727cf606496147d8ec28c8bee557aed.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    myTickets0727cf606496147d8ec28c8bee557aed.form = myTickets0727cf606496147d8ec28c8bee557aedForm

/**
* Multiple routes resolve to \App\Http\Controllers\Web\User\UserController::myTickets, so this export is a
* dictionary keyed by URI rather than a callable. Call a specific route with `myTickets['<uri>'](...)`,
* or import the route by name from your generated `routes/` directory.
*/
export const myTickets = {
    '/user/tiket': myTickets763ae7910265e48b17c6c62ca1fbec49,
    '/user/tickets': myTickets0727cf606496147d8ec28c8bee557aed,
}

/**
* @see \App\Http\Controllers\Web\User\UserController::chat
 * @see app/Http/Controllers/Web/User/UserController.php:304
 * @route '/user/chat'
 */
export const chat = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: chat.url(options),
    method: 'get',
})

chat.definition = {
    methods: ["get","head"],
    url: '/user/chat',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\User\UserController::chat
 * @see app/Http/Controllers/Web/User/UserController.php:304
 * @route '/user/chat'
 */
chat.url = (options?: RouteQueryOptions) => {
    return chat.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\User\UserController::chat
 * @see app/Http/Controllers/Web/User/UserController.php:304
 * @route '/user/chat'
 */
chat.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: chat.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\User\UserController::chat
 * @see app/Http/Controllers/Web/User/UserController.php:304
 * @route '/user/chat'
 */
chat.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: chat.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\User\UserController::chat
 * @see app/Http/Controllers/Web/User/UserController.php:304
 * @route '/user/chat'
 */
    const chatForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: chat.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\User\UserController::chat
 * @see app/Http/Controllers/Web/User/UserController.php:304
 * @route '/user/chat'
 */
        chatForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: chat.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\User\UserController::chat
 * @see app/Http/Controllers/Web/User/UserController.php:304
 * @route '/user/chat'
 */
        chatForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: chat.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    chat.form = chatForm
const UserController = { createTicket, storeTicket, myTickets, chat }

export default UserController