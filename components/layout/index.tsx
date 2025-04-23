import { Box, Stack } from "@chakra-ui/layout";
import React, { createContext, useEffect } from "react";
import Navbar from "./navbar";
import Page from "./page";
import Sidebar from "./sidebar";
import { useDisclosure, UseDisclosureReturn } from "@chakra-ui/hooks";
import MobileSidebar from "./sidebar/mobile";
import { useMediaQuery } from "@chakra-ui/media-query";
import useAuthStore from "/lib/store";
import { useRouter } from "next/router";

export const NavContext = createContext<UseDisclosureReturn>(null);

const SiteLayout = ({ children }: any) => {
    const { tokenAdmin } = useAuthStore();
    const sidebarState = useDisclosure();
    const [isSmallScreen] = useMediaQuery("(max-width: 768px)");
    const router = useRouter();

    const hiddenRoutes = ["/sign-in-admin","/sign-in-moderator"];

    // useEffect(() => {
    //     if (!tokenAdmin && !hiddenRoutes.includes(router.pathname)) {
    //         router.push("/sign-in-admin");
    //     }
    // }, [tokenAdmin, router]);

    // if (hiddenRoutes.includes(router.pathname)) return <>{children}</>;
    // if (!tokenAdmin) return null;

    return (
        <NavContext.Provider value={sidebarState}>
            <Box textStyle="light">
                <Navbar />
                <Box pos="relative" h="max-content" m={[2, , 5]}>
                    <Stack direction="row" spacing={{ md: 5 }}>
                        <Sidebar />
                        {isSmallScreen && <MobileSidebar />}
                        <Page>{children}</Page>
                    </Stack>
                </Box>
            </Box>
        </NavContext.Provider>
    );
};

export default SiteLayout;
