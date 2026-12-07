import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::index
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:96
 * @route '/bidang'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/bidang',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::index
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:96
 * @route '/bidang'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::index
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:96
 * @route '/bidang'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::index
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:96
 * @route '/bidang'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::index
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:96
 * @route '/bidang'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::index
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:96
 * @route '/bidang'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::index
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:96
 * @route '/bidang'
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
* @see \App\Http\Controllers\Web\Bidang\BidangController::assignTeknisi
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:231
 * @route '/bidang/tickets/{ticket}/assign'
 */
export const assignTeknisi = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: assignTeknisi.url(args, options),
    method: 'post',
})

assignTeknisi.definition = {
    methods: ["post"],
    url: '/bidang/tickets/{ticket}/assign',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::assignTeknisi
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:231
 * @route '/bidang/tickets/{ticket}/assign'
 */
assignTeknisi.url = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions) => {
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

    return assignTeknisi.definition.url
            .replace('{ticket}', parsedArgs.ticket.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::assignTeknisi
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:231
 * @route '/bidang/tickets/{ticket}/assign'
 */
assignTeknisi.post = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: assignTeknisi.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::assignTeknisi
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:231
 * @route '/bidang/tickets/{ticket}/assign'
 */
    const assignTeknisiForm = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: assignTeknisi.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::assignTeknisi
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:231
 * @route '/bidang/tickets/{ticket}/assign'
 */
        assignTeknisiForm.post = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: assignTeknisi.url(args, options),
            method: 'post',
        })
    
    assignTeknisi.form = assignTeknisiForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::kategori
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:768
 * @route '/bidang/kategori'
 */
export const kategori = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: kategori.url(options),
    method: 'get',
})

kategori.definition = {
    methods: ["get","head"],
    url: '/bidang/kategori',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::kategori
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:768
 * @route '/bidang/kategori'
 */
kategori.url = (options?: RouteQueryOptions) => {
    return kategori.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::kategori
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:768
 * @route '/bidang/kategori'
 */
kategori.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: kategori.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::kategori
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:768
 * @route '/bidang/kategori'
 */
kategori.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: kategori.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::kategori
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:768
 * @route '/bidang/kategori'
 */
    const kategoriForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: kategori.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::kategori
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:768
 * @route '/bidang/kategori'
 */
        kategoriForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: kategori.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::kategori
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:768
 * @route '/bidang/kategori'
 */
        kategoriForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: kategori.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    kategori.form = kategoriForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::storeCategory
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:818
 * @route '/bidang/kategori'
 */
export const storeCategory = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeCategory.url(options),
    method: 'post',
})

storeCategory.definition = {
    methods: ["post"],
    url: '/bidang/kategori',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::storeCategory
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:818
 * @route '/bidang/kategori'
 */
storeCategory.url = (options?: RouteQueryOptions) => {
    return storeCategory.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::storeCategory
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:818
 * @route '/bidang/kategori'
 */
storeCategory.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeCategory.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::storeCategory
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:818
 * @route '/bidang/kategori'
 */
    const storeCategoryForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeCategory.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::storeCategory
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:818
 * @route '/bidang/kategori'
 */
        storeCategoryForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeCategory.url(options),
            method: 'post',
        })
    
    storeCategory.form = storeCategoryForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::storeService
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:843
 * @route '/bidang/layanan'
 */
export const storeService = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeService.url(options),
    method: 'post',
})

storeService.definition = {
    methods: ["post"],
    url: '/bidang/layanan',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::storeService
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:843
 * @route '/bidang/layanan'
 */
storeService.url = (options?: RouteQueryOptions) => {
    return storeService.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::storeService
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:843
 * @route '/bidang/layanan'
 */
storeService.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeService.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::storeService
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:843
 * @route '/bidang/layanan'
 */
    const storeServiceForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeService.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::storeService
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:843
 * @route '/bidang/layanan'
 */
        storeServiceForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeService.url(options),
            method: 'post',
        })
    
    storeService.form = storeServiceForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::updateSla
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:932
 * @route '/bidang/layanan/{service}/sla'
 */
export const updateSla = (args: { service: string | number } | [service: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: updateSla.url(args, options),
    method: 'patch',
})

updateSla.definition = {
    methods: ["patch"],
    url: '/bidang/layanan/{service}/sla',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::updateSla
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:932
 * @route '/bidang/layanan/{service}/sla'
 */
updateSla.url = (args: { service: string | number } | [service: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { service: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    service: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        service: args.service,
                }

    return updateSla.definition.url
            .replace('{service}', parsedArgs.service.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::updateSla
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:932
 * @route '/bidang/layanan/{service}/sla'
 */
updateSla.patch = (args: { service: string | number } | [service: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: updateSla.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::updateSla
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:932
 * @route '/bidang/layanan/{service}/sla'
 */
    const updateSlaForm = (args: { service: string | number } | [service: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateSla.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::updateSla
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:932
 * @route '/bidang/layanan/{service}/sla'
 */
        updateSlaForm.patch = (args: { service: string | number } | [service: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateSla.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updateSla.form = updateSlaForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::toggleCategoryStatus
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:897
 * @route '/bidang/kategori/{id}/toggle-status'
 */
export const toggleCategoryStatus = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: toggleCategoryStatus.url(args, options),
    method: 'post',
})

toggleCategoryStatus.definition = {
    methods: ["post"],
    url: '/bidang/kategori/{id}/toggle-status',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::toggleCategoryStatus
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:897
 * @route '/bidang/kategori/{id}/toggle-status'
 */
toggleCategoryStatus.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return toggleCategoryStatus.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::toggleCategoryStatus
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:897
 * @route '/bidang/kategori/{id}/toggle-status'
 */
toggleCategoryStatus.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: toggleCategoryStatus.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::toggleCategoryStatus
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:897
 * @route '/bidang/kategori/{id}/toggle-status'
 */
    const toggleCategoryStatusForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: toggleCategoryStatus.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::toggleCategoryStatus
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:897
 * @route '/bidang/kategori/{id}/toggle-status'
 */
        toggleCategoryStatusForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: toggleCategoryStatus.url(args, options),
            method: 'post',
        })
    
    toggleCategoryStatus.form = toggleCategoryStatusForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::toggleServiceStatus
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:912
 * @route '/bidang/layanan/{id}/toggle-status'
 */
export const toggleServiceStatus = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: toggleServiceStatus.url(args, options),
    method: 'post',
})

toggleServiceStatus.definition = {
    methods: ["post"],
    url: '/bidang/layanan/{id}/toggle-status',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::toggleServiceStatus
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:912
 * @route '/bidang/layanan/{id}/toggle-status'
 */
toggleServiceStatus.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return toggleServiceStatus.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::toggleServiceStatus
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:912
 * @route '/bidang/layanan/{id}/toggle-status'
 */
toggleServiceStatus.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: toggleServiceStatus.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::toggleServiceStatus
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:912
 * @route '/bidang/layanan/{id}/toggle-status'
 */
    const toggleServiceStatusForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: toggleServiceStatus.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::toggleServiceStatus
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:912
 * @route '/bidang/layanan/{id}/toggle-status'
 */
        toggleServiceStatusForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: toggleServiceStatus.url(args, options),
            method: 'post',
        })
    
    toggleServiceStatus.form = toggleServiceStatusForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::destroyCategory
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1248
 * @route '/bidang/kategori/{id}'
 */
export const destroyCategory = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyCategory.url(args, options),
    method: 'delete',
})

destroyCategory.definition = {
    methods: ["delete"],
    url: '/bidang/kategori/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::destroyCategory
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1248
 * @route '/bidang/kategori/{id}'
 */
destroyCategory.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return destroyCategory.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::destroyCategory
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1248
 * @route '/bidang/kategori/{id}'
 */
destroyCategory.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyCategory.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::destroyCategory
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1248
 * @route '/bidang/kategori/{id}'
 */
    const destroyCategoryForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroyCategory.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::destroyCategory
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1248
 * @route '/bidang/kategori/{id}'
 */
        destroyCategoryForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroyCategory.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroyCategory.form = destroyCategoryForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::destroyService
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1230
 * @route '/bidang/layanan/{id}'
 */
export const destroyService = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyService.url(args, options),
    method: 'delete',
})

destroyService.definition = {
    methods: ["delete"],
    url: '/bidang/layanan/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::destroyService
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1230
 * @route '/bidang/layanan/{id}'
 */
destroyService.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return destroyService.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::destroyService
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1230
 * @route '/bidang/layanan/{id}'
 */
destroyService.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyService.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::destroyService
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1230
 * @route '/bidang/layanan/{id}'
 */
    const destroyServiceForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroyService.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::destroyService
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1230
 * @route '/bidang/layanan/{id}'
 */
        destroyServiceForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroyService.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroyService.form = destroyServiceForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::sopIndex
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:960
 * @route '/bidang/sop'
 */
export const sopIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: sopIndex.url(options),
    method: 'get',
})

sopIndex.definition = {
    methods: ["get","head"],
    url: '/bidang/sop',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::sopIndex
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:960
 * @route '/bidang/sop'
 */
sopIndex.url = (options?: RouteQueryOptions) => {
    return sopIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::sopIndex
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:960
 * @route '/bidang/sop'
 */
sopIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: sopIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::sopIndex
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:960
 * @route '/bidang/sop'
 */
sopIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: sopIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::sopIndex
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:960
 * @route '/bidang/sop'
 */
    const sopIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: sopIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::sopIndex
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:960
 * @route '/bidang/sop'
 */
        sopIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: sopIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::sopIndex
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:960
 * @route '/bidang/sop'
 */
        sopIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: sopIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    sopIndex.form = sopIndexForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::storeSop
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:998
 * @route '/bidang/sop'
 */
export const storeSop = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeSop.url(options),
    method: 'post',
})

storeSop.definition = {
    methods: ["post"],
    url: '/bidang/sop',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::storeSop
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:998
 * @route '/bidang/sop'
 */
storeSop.url = (options?: RouteQueryOptions) => {
    return storeSop.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::storeSop
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:998
 * @route '/bidang/sop'
 */
storeSop.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeSop.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::storeSop
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:998
 * @route '/bidang/sop'
 */
    const storeSopForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeSop.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::storeSop
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:998
 * @route '/bidang/sop'
 */
        storeSopForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeSop.url(options),
            method: 'post',
        })
    
    storeSop.form = storeSopForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::updateSop
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1049
 * @route '/bidang/sop/{id}/update'
 */
export const updateSop = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateSop.url(args, options),
    method: 'post',
})

updateSop.definition = {
    methods: ["post"],
    url: '/bidang/sop/{id}/update',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::updateSop
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1049
 * @route '/bidang/sop/{id}/update'
 */
updateSop.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return updateSop.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::updateSop
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1049
 * @route '/bidang/sop/{id}/update'
 */
updateSop.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateSop.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::updateSop
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1049
 * @route '/bidang/sop/{id}/update'
 */
    const updateSopForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateSop.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::updateSop
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1049
 * @route '/bidang/sop/{id}/update'
 */
        updateSopForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateSop.url(args, options),
            method: 'post',
        })
    
    updateSop.form = updateSopForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::storeSopStep
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1099
 * @route '/bidang/sop/{id}/step'
 */
export const storeSopStep = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeSopStep.url(args, options),
    method: 'post',
})

storeSopStep.definition = {
    methods: ["post"],
    url: '/bidang/sop/{id}/step',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::storeSopStep
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1099
 * @route '/bidang/sop/{id}/step'
 */
storeSopStep.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return storeSopStep.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::storeSopStep
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1099
 * @route '/bidang/sop/{id}/step'
 */
storeSopStep.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeSopStep.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::storeSopStep
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1099
 * @route '/bidang/sop/{id}/step'
 */
    const storeSopStepForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeSopStep.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::storeSopStep
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1099
 * @route '/bidang/sop/{id}/step'
 */
        storeSopStepForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeSopStep.url(args, options),
            method: 'post',
        })
    
    storeSopStep.form = storeSopStepForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::viewPdf
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:971
 * @route '/bidang/sop/{slug}/view'
 */
export const viewPdf = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: viewPdf.url(args, options),
    method: 'get',
})

viewPdf.definition = {
    methods: ["get","head"],
    url: '/bidang/sop/{slug}/view',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::viewPdf
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:971
 * @route '/bidang/sop/{slug}/view'
 */
viewPdf.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { slug: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    slug: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        slug: args.slug,
                }

    return viewPdf.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::viewPdf
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:971
 * @route '/bidang/sop/{slug}/view'
 */
viewPdf.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: viewPdf.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::viewPdf
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:971
 * @route '/bidang/sop/{slug}/view'
 */
viewPdf.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: viewPdf.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::viewPdf
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:971
 * @route '/bidang/sop/{slug}/view'
 */
    const viewPdfForm = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: viewPdf.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::viewPdf
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:971
 * @route '/bidang/sop/{slug}/view'
 */
        viewPdfForm.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: viewPdf.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::viewPdf
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:971
 * @route '/bidang/sop/{slug}/view'
 */
        viewPdfForm.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: viewPdf.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    viewPdf.form = viewPdfForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::updateSopStep
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1114
 * @route '/bidang/sop/step/{stepId}/update'
 */
export const updateSopStep = (args: { stepId: string | number } | [stepId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateSopStep.url(args, options),
    method: 'post',
})

updateSopStep.definition = {
    methods: ["post"],
    url: '/bidang/sop/step/{stepId}/update',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::updateSopStep
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1114
 * @route '/bidang/sop/step/{stepId}/update'
 */
updateSopStep.url = (args: { stepId: string | number } | [stepId: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { stepId: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    stepId: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        stepId: args.stepId,
                }

    return updateSopStep.definition.url
            .replace('{stepId}', parsedArgs.stepId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::updateSopStep
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1114
 * @route '/bidang/sop/step/{stepId}/update'
 */
updateSopStep.post = (args: { stepId: string | number } | [stepId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateSopStep.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::updateSopStep
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1114
 * @route '/bidang/sop/step/{stepId}/update'
 */
    const updateSopStepForm = (args: { stepId: string | number } | [stepId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateSopStep.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::updateSopStep
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1114
 * @route '/bidang/sop/step/{stepId}/update'
 */
        updateSopStepForm.post = (args: { stepId: string | number } | [stepId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateSopStep.url(args, options),
            method: 'post',
        })
    
    updateSopStep.form = updateSopStepForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::destroySopStep
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1123
 * @route '/bidang/sop/step/{stepId}'
 */
export const destroySopStep = (args: { stepId: string | number } | [stepId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroySopStep.url(args, options),
    method: 'delete',
})

destroySopStep.definition = {
    methods: ["delete"],
    url: '/bidang/sop/step/{stepId}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::destroySopStep
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1123
 * @route '/bidang/sop/step/{stepId}'
 */
destroySopStep.url = (args: { stepId: string | number } | [stepId: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { stepId: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    stepId: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        stepId: args.stepId,
                }

    return destroySopStep.definition.url
            .replace('{stepId}', parsedArgs.stepId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::destroySopStep
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1123
 * @route '/bidang/sop/step/{stepId}'
 */
destroySopStep.delete = (args: { stepId: string | number } | [stepId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroySopStep.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::destroySopStep
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1123
 * @route '/bidang/sop/step/{stepId}'
 */
    const destroySopStepForm = (args: { stepId: string | number } | [stepId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroySopStep.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::destroySopStep
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1123
 * @route '/bidang/sop/step/{stepId}'
 */
        destroySopStepForm.delete = (args: { stepId: string | number } | [stepId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroySopStep.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroySopStep.form = destroySopStepForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::triageIndex
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:345
 * @route '/bidang/triage'
 */
export const triageIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: triageIndex.url(options),
    method: 'get',
})

triageIndex.definition = {
    methods: ["get","head"],
    url: '/bidang/triage',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::triageIndex
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:345
 * @route '/bidang/triage'
 */
triageIndex.url = (options?: RouteQueryOptions) => {
    return triageIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::triageIndex
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:345
 * @route '/bidang/triage'
 */
triageIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: triageIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::triageIndex
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:345
 * @route '/bidang/triage'
 */
triageIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: triageIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::triageIndex
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:345
 * @route '/bidang/triage'
 */
    const triageIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: triageIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::triageIndex
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:345
 * @route '/bidang/triage'
 */
        triageIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: triageIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::triageIndex
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:345
 * @route '/bidang/triage'
 */
        triageIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: triageIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    triageIndex.form = triageIndexForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::processTriage
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:496
 * @route '/bidang/triage/{ticket}/process'
 */
export const processTriage = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: processTriage.url(args, options),
    method: 'post',
})

processTriage.definition = {
    methods: ["post"],
    url: '/bidang/triage/{ticket}/process',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::processTriage
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:496
 * @route '/bidang/triage/{ticket}/process'
 */
processTriage.url = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions) => {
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

    return processTriage.definition.url
            .replace('{ticket}', parsedArgs.ticket.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::processTriage
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:496
 * @route '/bidang/triage/{ticket}/process'
 */
processTriage.post = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: processTriage.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::processTriage
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:496
 * @route '/bidang/triage/{ticket}/process'
 */
    const processTriageForm = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: processTriage.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::processTriage
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:496
 * @route '/bidang/triage/{ticket}/process'
 */
        processTriageForm.post = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: processTriage.url(args, options),
            method: 'post',
        })
    
    processTriage.form = processTriageForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::pendingTriage
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:621
 * @route '/bidang/triage/{ticket}/pending'
 */
export const pendingTriage = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: pendingTriage.url(args, options),
    method: 'post',
})

pendingTriage.definition = {
    methods: ["post"],
    url: '/bidang/triage/{ticket}/pending',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::pendingTriage
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:621
 * @route '/bidang/triage/{ticket}/pending'
 */
pendingTriage.url = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions) => {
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

    return pendingTriage.definition.url
            .replace('{ticket}', parsedArgs.ticket.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::pendingTriage
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:621
 * @route '/bidang/triage/{ticket}/pending'
 */
pendingTriage.post = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: pendingTriage.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::pendingTriage
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:621
 * @route '/bidang/triage/{ticket}/pending'
 */
    const pendingTriageForm = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: pendingTriage.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::pendingTriage
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:621
 * @route '/bidang/triage/{ticket}/pending'
 */
        pendingTriageForm.post = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: pendingTriage.url(args, options),
            method: 'post',
        })
    
    pendingTriage.form = pendingTriageForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::reassignTeknisi
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:655
 * @route '/bidang/triage/{ticket}/reassign'
 */
export const reassignTeknisi = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reassignTeknisi.url(args, options),
    method: 'post',
})

reassignTeknisi.definition = {
    methods: ["post"],
    url: '/bidang/triage/{ticket}/reassign',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::reassignTeknisi
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:655
 * @route '/bidang/triage/{ticket}/reassign'
 */
reassignTeknisi.url = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions) => {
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

    return reassignTeknisi.definition.url
            .replace('{ticket}', parsedArgs.ticket.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::reassignTeknisi
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:655
 * @route '/bidang/triage/{ticket}/reassign'
 */
reassignTeknisi.post = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reassignTeknisi.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::reassignTeknisi
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:655
 * @route '/bidang/triage/{ticket}/reassign'
 */
    const reassignTeknisiForm = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: reassignTeknisi.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::reassignTeknisi
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:655
 * @route '/bidang/triage/{ticket}/reassign'
 */
        reassignTeknisiForm.post = (args: { ticket: string | number | { ticket_number: string | number } } | [ticket: string | number | { ticket_number: string | number } ] | string | number | { ticket_number: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: reassignTeknisi.url(args, options),
            method: 'post',
        })
    
    reassignTeknisi.form = reassignTeknisiForm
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
const BidangController = { index, assignTeknisi, kategori, storeCategory, storeService, updateSla, toggleCategoryStatus, toggleServiceStatus, destroyCategory, destroyService, sopIndex, storeSop, updateSop, storeSopStep, viewPdf, updateSopStep, destroySopStep, triageIndex, processTriage, pendingTriage, reassignTeknisi, tambahSla }

export default BidangController