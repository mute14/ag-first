export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            items: {
                Row: {
                    id: string
                    name: string
                    description: string | null
                    barcode_value: string
                    total_quantity: number
                    available_quantity: number
                    image_url: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    name: string
                    description?: string | null
                    barcode_value: string
                    total_quantity: number
                    available_quantity?: number
                    image_url?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    name?: string
                    description?: string | null
                    barcode_value?: string
                    total_quantity?: number
                    available_quantity?: number
                    image_url?: string | null
                    created_at?: string
                }
            }
            profiles: {
                Row: {
                    id: string
                    email: string
                    role: 'admin' | 'user'
                    full_name: string | null
                }
                Insert: {
                    id: string
                    email: string
                    role?: 'admin' | 'user'
                    full_name?: string | null
                }
                Update: {
                    id?: string
                    email?: string
                    role?: 'admin' | 'user'
                    full_name?: string | null
                }
            }
            reservations: {
                Row: {
                    id: string
                    user_id: string
                    item_id: string
                    start_date: string
                    end_date: string
                    status: 'pending' | 'active' | 'completed' | 'cancelled'
                    created_at: string
                }
                Insert: {
                    id?: string
                    user_id: string
                    item_id: string
                    start_date: string
                    end_date: string
                    status?: 'pending' | 'active' | 'completed' | 'cancelled'
                    created_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    item_id?: string
                    start_date?: string
                    end_date?: string
                    status?: 'pending' | 'active' | 'completed' | 'cancelled'
                    created_at?: string
                }
            }
            transactions: {
                Row: {
                    id: string
                    user_id: string
                    item_id: string
                    type: 'checkout' | 'return'
                    created_at: string
                }
                Insert: {
                    id?: string
                    user_id: string
                    item_id: string
                    type: 'checkout' | 'return'
                    created_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    item_id?: string
                    type?: 'checkout' | 'return'
                    created_at?: string
                }
            }
        }
    }
}
