import { useEffect } from 'react';
import { useRouter } from 'next/router';
import useAuthStore from './store';
import { Text } from '@chakra-ui/react';

export function withAuth<T>(Component: React.ComponentType<T>, allowedRoles: string[]) {
    return function Protected(props: T) {
        const router = useRouter();
        const { tokenAdmin, role, logout } = useAuthStore();

        useEffect(() => {
            if (!tokenAdmin) {
                router.replace('/login');
                return;
            }

            if (!allowedRoles.includes(role || '')) {
                logout();
                const fallback = role === 'admin'
                    ? '/admin-dashboard'
                    : role === 'moderator'
                        ? '/moderator-dashboard'
                        : '/login';
                router.replace(fallback);
            }
        }, [tokenAdmin, role]);

        if (!tokenAdmin || !allowedRoles.includes(role || '')) {
            return <Text p={6}>Checking permissions…</Text>;
        }

        return <Component {...props} />;
    };
}
