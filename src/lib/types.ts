export interface Deal {
    id: string
    ern: string
    heading: string
    description: string
    catalog_page: number
    catalog_view_id?: null
    pricing: {
        price: number
        pre_price?: null
        currency: string
    }
    quantity: {
        unit: {
            symbol: string
            si: {
                symbol: string
                factor: number
            }
        }
        size: {
            from: number
            to: number
        }
        pieces: {
            from: number
            to: number
            min?: null
            max: number
        }
    }
    images: {
        thumb: string
        view: string
        zoom: string
    }
    links: {
        webshop?: null
    }
    run_from: string
    run_till: string
    display_run_till: boolean
    publish: string
    dealer_url: string
    dealer_id: string
    dealer: {
        id: string
        ern: string
        graph_id?: null
        name: string
        website: string
        description: string
        description_markdown: string
        logo: string
        color: string
        pageflip: {
            logo: string
            color: string
        }
        category_ids: {}
        country: {
            id: string
            unsubscribe_print_url?: null
        }
        markets: {
            0: {
                slug: string
                country_code: string
            }
        }
        favorite_count: number
        facebook_page_id?: null
        youtube_user_id?: null
        twitter_handle?: null
    }
    store_url?: null
    store_id?: null
    catalog_url: string
    catalog_id: string
    branding: {
        name: string
        website: string
        description: string
        color: string
        logo: string
        pageflip: {
            color: string
            logo: string
        }
    }
    category_ids: {}
}
