import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Web\AuthController::showLoginForm
 * @see app/Http/Controllers/Web/AuthController.php:20
 * @route '/login'
 */
export const showLoginForm = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showLoginForm.url(options),
    method: 'get',
})

showLoginForm.definition = {
    methods: ["get","head"],
    url: '/login',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\AuthController::showLoginForm
 * @see app/Http/Controllers/Web/AuthController.php:20
 * @route '/login'
 */
showLoginForm.url = (options?: RouteQueryOptions) => {
    return showLoginForm.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\AuthController::showLoginForm
 * @see app/Http/Controllers/Web/AuthController.php:20
 * @route '/login'
 */
showLoginForm.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showLoginForm.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\AuthController::showLoginForm
 * @see app/Http/Controllers/Web/AuthController.php:20
 * @route '/login'
 */
showLoginForm.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: showLoginForm.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\AuthController::showLoginForm
 * @see app/Http/Controllers/Web/AuthController.php:20
 * @route '/login'
 */
    const showLoginFormForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: showLoginForm.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\AuthController::showLoginForm
 * @see app/Http/Controllers/Web/AuthController.php:20
 * @route '/login'
 */
        showLoginFormForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: showLoginForm.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\AuthController::showLoginForm
 * @see app/Http/Controllers/Web/AuthController.php:20
 * @route '/login'
 */
        showLoginFormForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: showLoginForm.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    showLoginForm.form = showLoginFormForm
/**
* @see \App\Http\Controllers\Web\AuthController::login
 * @see app/Http/Controllers/Web/AuthController.php:34
 * @route '/login'
 */
export const login = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: login.url(options),
    method: 'post',
})

login.definition = {
    methods: ["post"],
    url: '/login',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\AuthController::login
 * @see app/Http/Controllers/Web/AuthController.php:34
 * @route '/login'
 */
login.url = (options?: RouteQueryOptions) => {
    return login.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\AuthController::login
 * @see app/Http/Controllers/Web/AuthController.php:34
 * @route '/login'
 */
login.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: login.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\AuthController::login
 * @see app/Http/Controllers/Web/AuthController.php:34
 * @route '/login'
 */
    const loginForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: login.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\AuthController::login
 * @see app/Http/Controllers/Web/AuthController.php:34
 * @route '/login'
 */
        loginForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: login.url(options),
            method: 'post',
        })
    
    login.form = loginForm
/**
* @see \App\Http\Controllers\Web\AuthController::logout
 * @see app/Http/Controllers/Web/AuthController.php:243
 * @route '/logout'
 */
export const logout = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: logout.url(options),
    method: 'post',
})

logout.definition = {
    methods: ["post"],
    url: '/logout',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\AuthController::logout
 * @see app/Http/Controllers/Web/AuthController.php:243
 * @route '/logout'
 */
logout.url = (options?: RouteQueryOptions) => {
    return logout.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\AuthController::logout
 * @see app/Http/Controllers/Web/AuthController.php:243
 * @route '/logout'
 */
logout.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: logout.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\AuthController::logout
 * @see app/Http/Controllers/Web/AuthController.php:243
 * @route '/logout'
 */
    const logoutForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: logout.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\AuthController::logout
 * @see app/Http/Controllers/Web/AuthController.php:243
 * @route '/logout'
 */
        logoutForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: logout.url(options),
            method: 'post',
        })
    
    logout.form = logoutForm
/**
* @see \App\Http\Controllers\Web\AuthController::showRegisterForm
 * @see app/Http/Controllers/Web/AuthController.php:180
 * @route '/registrasi'
 */
export const showRegisterForm = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showRegisterForm.url(options),
    method: 'get',
})

showRegisterForm.definition = {
    methods: ["get","head"],
    url: '/registrasi',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\AuthController::showRegisterForm
 * @see app/Http/Controllers/Web/AuthController.php:180
 * @route '/registrasi'
 */
showRegisterForm.url = (options?: RouteQueryOptions) => {
    return showRegisterForm.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\AuthController::showRegisterForm
 * @see app/Http/Controllers/Web/AuthController.php:180
 * @route '/registrasi'
 */
showRegisterForm.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showRegisterForm.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\AuthController::showRegisterForm
 * @see app/Http/Controllers/Web/AuthController.php:180
 * @route '/registrasi'
 */
showRegisterForm.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: showRegisterForm.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\AuthController::showRegisterForm
 * @see app/Http/Controllers/Web/AuthController.php:180
 * @route '/registrasi'
 */
    const showRegisterFormForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: showRegisterForm.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\AuthController::showRegisterForm
 * @see app/Http/Controllers/Web/AuthController.php:180
 * @route '/registrasi'
 */
        showRegisterFormForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: showRegisterForm.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\AuthController::showRegisterForm
 * @see app/Http/Controllers/Web/AuthController.php:180
 * @route '/registrasi'
 */
        showRegisterFormForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: showRegisterForm.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    showRegisterForm.form = showRegisterFormForm
/**
* @see \App\Http\Controllers\Web\AuthController::register
 * @see app/Http/Controllers/Web/AuthController.php:188
 * @route '/registrasi'
 */
export const register = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: register.url(options),
    method: 'post',
})

register.definition = {
    methods: ["post"],
    url: '/registrasi',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\AuthController::register
 * @see app/Http/Controllers/Web/AuthController.php:188
 * @route '/registrasi'
 */
register.url = (options?: RouteQueryOptions) => {
    return register.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\AuthController::register
 * @see app/Http/Controllers/Web/AuthController.php:188
 * @route '/registrasi'
 */
register.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: register.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\AuthController::register
 * @see app/Http/Controllers/Web/AuthController.php:188
 * @route '/registrasi'
 */
    const registerForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: register.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\AuthController::register
 * @see app/Http/Controllers/Web/AuthController.php:188
 * @route '/registrasi'
 */
        registerForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: register.url(options),
            method: 'post',
        })
    
    register.form = registerForm
const AuthController = { showLoginForm, login, logout, showRegisterForm, register }

export default AuthController