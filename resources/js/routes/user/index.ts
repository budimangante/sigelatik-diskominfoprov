import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
import tickets from './tickets'
/**
* @see \App\Http\Controllers\Web\User\UserController::index
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/user',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\User\UserController::index
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\User\UserController::index
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\User\UserController::index
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\User\UserController::index
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\User\UserController::index
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\User\UserController::index
 * @see app/Http/Controllers/Web/User/UserController.php:28
 * @route '/user'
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
* @see \App\Http\Controllers\Web\User\UserController::tiket
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tiket'
 */
export const tiket = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: tiket.url(options),
    method: 'get',
})

tiket.definition = {
    methods: ["get","head"],
    url: '/user/tiket',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\User\UserController::tiket
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tiket'
 */
tiket.url = (options?: RouteQueryOptions) => {
    return tiket.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\User\UserController::tiket
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tiket'
 */
tiket.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: tiket.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\User\UserController::tiket
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tiket'
 */
tiket.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: tiket.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\User\UserController::tiket
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tiket'
 */
    const tiketForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: tiket.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\User\UserController::tiket
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tiket'
 */
        tiketForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: tiket.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\User\UserController::tiket
 * @see app/Http/Controllers/Web/User/UserController.php:248
 * @route '/user/tiket'
 */
        tiketForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: tiket.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    tiket.form = tiketForm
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
const user = {
    index: Object.assign(index, index),
tickets: Object.assign(tickets, tickets),
tiket: Object.assign(tiket, tiket),
chat: Object.assign(chat, chat),
}

export default user