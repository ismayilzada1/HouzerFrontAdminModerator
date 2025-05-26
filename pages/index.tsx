import {Grid, GridItem, SimpleGrid, Stack, Text} from "@chakra-ui/layout";
import { NextSeo } from "next-seo";
import PageHeader from "../components/page-header";
import {Icon} from "@chakra-ui/icon";
import {IoIosArrowDown} from "react-icons/io";
import {RiDashboardLine} from "react-icons/ri";
import useAuthStore from "../lib/store";
import {useEffect} from "react";
import { useRouter } from "next/router";

export default function Dashboard() {

    const router = useRouter();
    const { tokenAdmin, role, logout } = useAuthStore();

    useEffect(() => {
        if (role === "admin") {
            router.replace("/dashboard-admin");
        } else if (role === "moderator") {
            router.replace("/dashboard-moderator");
        }
    }, [role, router]);

    if (role === "admin" || role === "moderator") return null;

    return (
    <>
      <NextSeo title="Dashboard" description="App Dashboard" />
        <PageHeader>
            <PageHeader.Title>Dashboard</PageHeader.Title>
            <PageHeader.Description>Dashboard</PageHeader.Description>
            <PageHeader.Actions>
                <Stack direction="row">
                    <Stack direction="row" alignItems="center">
                        <Text>This week</Text>
                        <Icon as={IoIosArrowDown} />
                    </Stack>
                    <Stack direction="row" alignItems="center">
                        <Text>Change view</Text>
                        <Icon as={RiDashboardLine} fontSize="2xl" />
                    </Stack>
                </Stack>
            </PageHeader.Actions>
        </PageHeader>
      <Grid
        w="full"
        gap={8}
        templateColumns={["repeat(1, 1fr)",  "auto 300px"]}
      >
        <SimpleGrid columns={12} w="full">
          <GridItem colSpan={12}>
          </GridItem>
        </SimpleGrid>
      </Grid>
    </>
  );
}
