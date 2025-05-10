import { RiDashboardLine } from "react-icons/ri";
import { FaBuilding , FaUserAlt, FaUsersCog,FaExclamationTriangle } from "react-icons/fa";
import { BsFillHouseDoorFill, BsFillPersonLinesFill } from "react-icons/bs";
export const getRoutesByRole = (role: string | null) => {
    if (role === "admin") {
        return [
            { name: "Dashboard", href: "/dashboard-admin", icon: RiDashboardLine },
        ];
    }
    if (role === "moderator") {
        return [
            { name: "Dashboard", href: "/dashboard-moderator", icon: RiDashboardLine },
        ];
    }
    return [];
};

export const getIntegrationsByRole = (role: string | null) => {
    if (role === "admin") {
        return [
            { name: "Announcements", href: "/announcements", scheme: "telegram", icon: BsFillHouseDoorFill },
            { name: "Add Moderator", href: "/add-moderator", scheme: "telegram", icon: FaUsersCog },
            { name: "Remove Moderator", href: "/remove-moderator", scheme: "telegram", icon: FaUsersCog },
            { name: "Users", href: "/users", scheme: "telegram", icon: FaUserAlt },
            { name: "Agencies", href: "/agencies", scheme: "telegram", icon: FaBuilding  },
            { name: "Reported Announcements", href: "/reported-announcements", scheme: "telegram", icon: FaExclamationTriangle  },

        ];
    }
    if (role === "moderator") {
        return [
            { name: "Announcements", href: "/announcements", scheme: "telegram", icon: BsFillHouseDoorFill },
            { name: "Agencies", href: "/agencies", scheme: "telegram", icon: FaBuilding  },
            { name: "Reported Announcements", href: "/reported-announcements", scheme: "telegram", icon: FaExclamationTriangle  },


        ];
    }
    return [];
};
