import { supabase } from './supabase';

export interface Alert {
    id: string;
    type: 'info' | 'warning' | 'error' | 'success';
    title: string;
    message: string;
    read: boolean;
    priority: 'Low' | 'Medium' | 'High' | 'Critical';
    created_at: string;
    updated_at: string;
    user_service_id?: string;
}

export interface CreateAlertData {
    type: Alert['type'];
    title: string;
    message: string;
    priority?: Alert['priority'];
    user_service_id?: string;
}

export interface UpdateAlertData {
    read?: boolean;
    priority?: Alert['priority'];
    title?: string;
    message?: string;
}

class AlertService {
    /**
     * Fetch all alerts with optional filters
     */
    async getAlerts(options?: {
        unreadOnly?: boolean;
        type?: Alert['type'];
        priority?: Alert['priority'];
        limit?: number;
        orderBy?: 'created_at' | 'priority' | 'type';
        orderDirection?: 'asc' | 'desc';
    }): Promise<Alert[]> {
        try {
            let query = supabase
                .from('alerts')
                .select('*');

            // Apply filters
            if (options?.unreadOnly) {
                query = query.eq('read', false);
            }

            if (options?.type) {
                query = query.eq('type', options.type);
            }

            if (options?.priority) {
                query = query.eq('priority', options.priority);
            }

            // Apply ordering
            const orderBy = options?.orderBy || 'created_at';
            const orderDirection = options?.orderDirection || 'desc';
            query = query.order(orderBy, { ascending: orderDirection === 'asc' });

            // Apply limit
            if (options?.limit) {
                query = query.limit(options.limit);
            }

            const { data, error } = await query;

            if (error) throw error;
            return data || [];
        } catch (error) {
            console.error('Error fetching alerts:', error);
            return [];
        }
    }

    /**
     * Get unread alerts count
     */
    async getUnreadCount(): Promise<number> {
        try {
            const { count, error } = await supabase
                .from('alerts')
                .select('*', { count: 'exact', head: true })
                .eq('read', false);

            if (error) throw error;
            return count || 0;
        } catch (error) {
            console.error('Error getting unread count:', error);
            return 0;
        }
    }

    /**
     * Create a new alert
     */
    async createAlert(alertData: CreateAlertData): Promise<Alert | null> {
        try {
            const { data, error } = await supabase
                .from('alerts')
                .insert([{
                    type: alertData.type,
                    title: alertData.title,
                    message: alertData.message,
                    priority: alertData.priority || 'Medium',
                    user_service_id: alertData.user_service_id,
                    read: false
                }])
                .select()
                .single();

            if (error) throw error;
            return data;
        } catch (error) {
            console.error('Error creating alert:', error);
            return null;
        }
    }

    /**
     * Update an alert
     */
    async updateAlert(alertId: string, updateData: UpdateAlertData): Promise<Alert | null> {
        try {
            const { data, error } = await supabase
                .from('alerts')
                .update(updateData)
                .eq('id', alertId)
                .select()
                .single();

            if (error) throw error;
            return data;
        } catch (error) {
            console.error('Error updating alert:', error);
            return null;
        }
    }

    /**
     * Mark an alert as read
     */
    async markAsRead(alertId: string): Promise<boolean> {
        try {
            const { error } = await supabase
                .from('alerts')
                .update({ read: true })
                .eq('id', alertId);

            if (error) throw error;
            return true;
        } catch (error) {
            console.error('Error marking alert as read:', error);
            return false;
        }
    }

    /**
     * Mark all alerts as read
     */
    async markAllAsRead(): Promise<boolean> {
        try {
            const { error } = await supabase
                .from('alerts')
                .update({ read: true })
                .eq('read', false);

            if (error) throw error;
            return true;
        } catch (error) {
            console.error('Error marking all alerts as read:', error);
            return false;
        }
    }

    /**
     * Delete an alert
     */
    async deleteAlert(alertId: string): Promise<boolean> {
        try {
            const { error } = await supabase
                .from('alerts')
                .delete()
                .eq('id', alertId);

            if (error) throw error;
            return true;
        } catch (error) {
            console.error('Error deleting alert:', error);
            return false;
        }
    }

    /**
     * Create system alerts for common scenarios
     */
    async createSystemAlert(
        type: Alert['type'],
        title: string,
        message: string,
        priority: Alert['priority'] = 'Medium'
    ): Promise<Alert | null> {
        return this.createAlert({
            type,
            title,
            message,
            priority
        });
    }

    /**
     * Create user service related alerts
     */
    async createUserServiceAlert(
        type: Alert['type'],
        title: string,
        message: string,
        userServiceId: string,
        priority: Alert['priority'] = 'Medium'
    ): Promise<Alert | null> {
        return this.createAlert({
            type,
            title,
            message,
            priority,
            user_service_id: userServiceId
        });
    }
}

// Export a singleton instance
export const alertService = new AlertService();

// Export individual functions for convenience
export const {
    getAlerts,
    getUnreadCount,
    createAlert,
    updateAlert,
    markAsRead,
    markAllAsRead,
    deleteAlert,
    createSystemAlert,
    createUserServiceAlert
} = alertService;
