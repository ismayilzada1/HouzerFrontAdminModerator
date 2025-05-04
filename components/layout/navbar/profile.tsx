import { Avatar, AvatarBadge } from "@chakra-ui/avatar";
import { HStack } from "@chakra-ui/layout";
import React from "react";
import useAuthStore from "/lib/store";
import {lowercaseSVGElements} from "framer-motion/types/render/svg/lowercase-elements";

const Profile = () => {
    const { user } = useAuthStore();

    const displayName = user?.name || "Unknown";
    const avatarSrc = user?.profileImage || "";


    return (
        <HStack alignItems="center">
            <Avatar name={displayName} src={avatarSrc} size="sm">
                <AvatarBadge boxSize="1.25em" bg="green.500" />
            </Avatar>
        </HStack>
    );
};

export default Profile;
