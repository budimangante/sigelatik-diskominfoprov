import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults, validateParameters } from './../wayfinder'
/**
* @see \App\Http\Controllers\Web\AuthController::login
 * @see app/Http/Controllers/Web/AuthController.php:20
 * @route '/login'
 */
export const login = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: login.url(options),
    method: 'get',
})

login.definition = {
    methods: ["get","head"],
    url: '/login',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\AuthController::login
 * @see app/Http/Controllers/Web/AuthController.php:20
 * @route '/login'
 */
login.url = (options?: RouteQueryOptions) => {
    return login.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\AuthController::login
 * @see app/Http/Controllers/Web/AuthController.php:20
 * @route '/login'
 */
login.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: login.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\AuthController::login
 * @see app/Http/Controllers/Web/AuthController.php:20
 * @route '/login'
 */
login.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: login.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\AuthController::login
 * @see app/Http/Controllers/Web/AuthController.php:20
 * @route '/login'
 */
    const loginForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: login.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\AuthController::login
 * @see app/Http/Controllers/Web/AuthController.php:20
 * @route '/login'
 */
        loginForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: login.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\AuthController::login
 * @see app/Http/Controllers/Web/AuthController.php:20
 * @route '/login'
 */
        loginForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: login.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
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
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
 * @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
 * @route '/register'
 */
export const register = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: register.url(options),
    method: 'get',
})

register.definition = {
    methods: ["get","head"],
    url: '/register',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
 * @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
 * @route '/register'
 */
register.url = (options?: RouteQueryOptions) => {
    return register.definition.url + queryParams(options)
}

/**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
 * @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
 * @route '/register'
 */
register.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: register.url(options),
    method: 'get',
})
/**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
 * @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
 * @route '/register'
 */
register.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: register.url(options),
    method: 'head',
})

    /**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
 * @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
 * @route '/register'
 */
    const registerForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: register.url(options),
        method: 'get',
    })

            /**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
 * @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
 * @route '/register'
 */
        registerForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: register.url(options),
            method: 'get',
        })
            /**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
 * @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
 * @route '/register'
 */
        registerForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: register.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    register.form = registerForm
/**
 * @see routes/web.php:30
 * @route '/{section?}'
 */
export const beranda = (args?: { section?: string | number } | [section: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: beranda.url(args, options),
    method: 'get',
})

beranda.definition = {
    methods: ["get","head"],
    url: '/{section?}',
} satisfies RouteDefinition<["get","head"]>

/**
 * @see routes/web.php:30
 * @route '/{section?}'
 */
beranda.url = (args?: { section?: string | number } | [section: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { section: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    section: args[0],
                }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
            "section",
        ])

    const parsedArgs = {
                        section: args?.section,
                }

    return beranda.definition.url
            .replace('{section?}', parsedArgs.section?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see routes/web.php:30
 * @route '/{section?}'
 */
beranda.get = (args?: { section?: string | number } | [section: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: beranda.url(args, options),
    method: 'get',
})
/**
 * @see routes/web.php:30
 * @route '/{section?}'
 */
beranda.head = (args?: { section?: string | number } | [section: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: beranda.url(args, options),
    method: 'head',
})

    /**
 * @see routes/web.php:30
 * @route '/{section?}'
 */
    const berandaForm = (args?: { section?: string | number } | [section: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: beranda.url(args, options),
        method: 'get',
    })

            /**
 * @see routes/web.php:30
 * @route '/{section?}'
 */
        berandaForm.get = (args?: { section?: string | number } | [section: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: beranda.url(args, options),
            method: 'get',
        })
            /**
 * @see routes/web.php:30
 * @route '/{section?}'
 */
        berandaForm.head = (args?: { section?: string | number } | [section: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: beranda.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    beranda.form = berandaForm
/**
 * @see routes/web.php:36
 * @route '/home'
 */
export const home = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: home.url(options),
    method: 'get',
})

home.definition = {
    methods: ["get","head"],
    url: '/home',
} satisfies RouteDefinition<["get","head"]>

/**
 * @see routes/web.php:36
 * @route '/home'
 */
home.url = (options?: RouteQueryOptions) => {
    return home.definition.url + queryParams(options)
}

/**
 * @see routes/web.php:36
 * @route '/home'
 */
home.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: home.url(options),
    method: 'get',
})
/**
 * @see routes/web.php:36
 * @route '/home'
 */
home.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: home.url(options),
    method: 'head',
})

    /**
 * @see routes/web.php:36
 * @route '/home'
 */
    const homeForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: home.url(options),
        method: 'get',
    })

            /**
 * @see routes/web.php:36
 * @route '/home'
 */
        homeForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: home.url(options),
            method: 'get',
        })
            /**
 * @see routes/web.php:36
 * @route '/home'
 */
        homeForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: home.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    home.form = homeForm
/**
 * @see routes/web.php:37
 * @route '/dashboard'
 */
export const dashboard = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dashboard.url(options),
    method: 'get',
})

dashboard.definition = {
    methods: ["get","head"],
    url: '/dashboard',
} satisfies RouteDefinition<["get","head"]>

/**
 * @see routes/web.php:37
 * @route '/dashboard'
 */
dashboard.url = (options?: RouteQueryOptions) => {
    return dashboard.definition.url + queryParams(options)
}

/**
 * @see routes/web.php:37
 * @route '/dashboard'
 */
dashboard.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dashboard.url(options),
    method: 'get',
})
/**
 * @see routes/web.php:37
 * @route '/dashboard'
 */
dashboard.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: dashboard.url(options),
    method: 'head',
})

    /**
 * @see routes/web.php:37
 * @route '/dashboard'
 */
    const dashboardForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: dashboard.url(options),
        method: 'get',
    })

            /**
 * @see routes/web.php:37
 * @route '/dashboard'
 */
        dashboardForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: dashboard.url(options),
            method: 'get',
        })
            /**
 * @see routes/web.php:37
 * @route '/dashboard'
 */
        dashboardForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: dashboard.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    dashboard.form = dashboardForm
/**
* @see \App\Http\Controllers\Web\AuthController::registrasi
 * @see app/Http/Controllers/Web/AuthController.php:180
 * @route '/registrasi'
 */
export const registrasi = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: registrasi.url(options),
    method: 'get',
})

registrasi.definition = {
    methods: ["get","head"],
    url: '/registrasi',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\AuthController::registrasi
 * @see app/Http/Controllers/Web/AuthController.php:180
 * @route '/registrasi'
 */
registrasi.url = (options?: RouteQueryOptions) => {
    return registrasi.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\AuthController::registrasi
 * @see app/Http/Controllers/Web/AuthController.php:180
 * @route '/registrasi'
 */
registrasi.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: registrasi.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\AuthController::registrasi
 * @see app/Http/Controllers/Web/AuthController.php:180
 * @route '/registrasi'
 */
registrasi.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: registrasi.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\AuthController::registrasi
 * @see app/Http/Controllers/Web/AuthController.php:180
 * @route '/registrasi'
 */
    const registrasiForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: registrasi.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\AuthController::registrasi
 * @see app/Http/Controllers/Web/AuthController.php:180
 * @route '/registrasi'
 */
        registrasiForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: registrasi.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\AuthController::registrasi
 * @see app/Http/Controllers/Web/AuthController.php:180
 * @route '/registrasi'
 */
        registrasiForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: registrasi.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    registrasi.form = registrasiForm
/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::notifikasi
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:17
 * @route '/superadmin/notifikasi'
 */
export const notifikasi = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: notifikasi.url(options),
    method: 'get',
})

notifikasi.definition = {
    methods: ["get","head"],
    url: '/superadmin/notifikasi',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::notifikasi
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:17
 * @route '/superadmin/notifikasi'
 */
notifikasi.url = (options?: RouteQueryOptions) => {
    return notifikasi.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::notifikasi
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:17
 * @route '/superadmin/notifikasi'
 */
notifikasi.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: notifikasi.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::notifikasi
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:17
 * @route '/superadmin/notifikasi'
 */
notifikasi.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: notifikasi.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::notifikasi
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:17
 * @route '/superadmin/notifikasi'
 */
    const notifikasiForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: notifikasi.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::notifikasi
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:17
 * @route '/superadmin/notifikasi'
 */
        notifikasiForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: notifikasi.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Superadmin\NotifikasiController::notifikasi
 * @see app/Http/Controllers/Web/Superadmin/NotifikasiController.php:17
 * @route '/superadmin/notifikasi'
 */
        notifikasiForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: notifikasi.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    notifikasi.form = notifikasiForm
/**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::perangkat
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:13
 * @route '/superadmin/perangkat'
 */
export const perangkat = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: perangkat.url(options),
    method: 'get',
})

perangkat.definition = {
    methods: ["get","head"],
    url: '/superadmin/perangkat',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::perangkat
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:13
 * @route '/superadmin/perangkat'
 */
perangkat.url = (options?: RouteQueryOptions) => {
    return perangkat.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::perangkat
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:13
 * @route '/superadmin/perangkat'
 */
perangkat.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: perangkat.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::perangkat
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:13
 * @route '/superadmin/perangkat'
 */
perangkat.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: perangkat.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::perangkat
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:13
 * @route '/superadmin/perangkat'
 */
    const perangkatForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: perangkat.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::perangkat
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:13
 * @route '/superadmin/perangkat'
 */
        perangkatForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: perangkat.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Superadmin\PerangkatDaerahController::perangkat
 * @see app/Http/Controllers/Web/Superadmin/PerangkatDaerahController.php:13
 * @route '/superadmin/perangkat'
 */
        perangkatForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: perangkat.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    perangkat.form = perangkatForm
/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::bidang
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:71
 * @route '/superadmin/bidang'
 */
export const bidang = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: bidang.url(options),
    method: 'get',
})

bidang.definition = {
    methods: ["get","head"],
    url: '/superadmin/bidang',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::bidang
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:71
 * @route '/superadmin/bidang'
 */
bidang.url = (options?: RouteQueryOptions) => {
    return bidang.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::bidang
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:71
 * @route '/superadmin/bidang'
 */
bidang.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: bidang.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::bidang
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:71
 * @route '/superadmin/bidang'
 */
bidang.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: bidang.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::bidang
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:71
 * @route '/superadmin/bidang'
 */
    const bidangForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: bidang.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::bidang
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:71
 * @route '/superadmin/bidang'
 */
        bidangForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: bidang.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::bidang
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:71
 * @route '/superadmin/bidang'
 */
        bidangForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: bidang.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    bidang.form = bidangForm
/**
* @see \App\Http\Controllers\Web\PenggunaController::pengguna
 * @see app/Http/Controllers/Web/PenggunaController.php:22
 * @route '/superadmin/pengguna'
 */
export const pengguna = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pengguna.url(options),
    method: 'get',
})

pengguna.definition = {
    methods: ["get","head"],
    url: '/superadmin/pengguna',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\PenggunaController::pengguna
 * @see app/Http/Controllers/Web/PenggunaController.php:22
 * @route '/superadmin/pengguna'
 */
pengguna.url = (options?: RouteQueryOptions) => {
    return pengguna.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\PenggunaController::pengguna
 * @see app/Http/Controllers/Web/PenggunaController.php:22
 * @route '/superadmin/pengguna'
 */
pengguna.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pengguna.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\PenggunaController::pengguna
 * @see app/Http/Controllers/Web/PenggunaController.php:22
 * @route '/superadmin/pengguna'
 */
pengguna.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: pengguna.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\PenggunaController::pengguna
 * @see app/Http/Controllers/Web/PenggunaController.php:22
 * @route '/superadmin/pengguna'
 */
    const penggunaForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: pengguna.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\PenggunaController::pengguna
 * @see app/Http/Controllers/Web/PenggunaController.php:22
 * @route '/superadmin/pengguna'
 */
        penggunaForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: pengguna.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\PenggunaController::pengguna
 * @see app/Http/Controllers/Web/PenggunaController.php:22
 * @route '/superadmin/pengguna'
 */
        penggunaForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: pengguna.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    pengguna.form = penggunaForm